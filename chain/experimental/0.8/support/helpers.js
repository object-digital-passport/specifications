import { network } from 'hardhat';

export const connection = await network.create();
export const { ethers } = connection;
export const [relayer, stranger] = await ethers.getSigners();
export const Z = ethers.ZeroHash, ZA = ethers.ZeroAddress, DAY = 86400, HOUR = 3600;
export const hash = s => ethers.id(s);
export const rpc = (method, ...params) => ethers.provider.send(method, params);
export const now = async () => (await ethers.provider.getBlock('latest')).timestamp;
export const at = t => rpc('evm_setNextBlockTimestamp', Number(t));
export const mineAt = async t => { await at(t); await rpc('evm_mine'); };
export async function deploy(name, ...args) {
  const c = await (await ethers.getContractFactory(name)).deploy(...args); await c.waitForDeployment(); return c;
}

// ─── Keys: `signer` is the public description, `sign` signs a digest. Seeds are public test data. ───────────────
const key = (signer, sign) => ({ signer, hash: ethers.keccak256(signer), sign });
export const eoa = seed => { const k = new ethers.SigningKey(hash('ODP public test key ' + seed)); return key(ethers.computeAddress(k).toLowerCase(), d => k.sign(d).serialized); };
export const contractKey = async (contract, sign = () => '0x', suffix = '0x') => key(ethers.concat([await contract.getAddress(), suffix]), sign);
/** Non-zero pseudo-random bytes: zero bytes would understate calldata gas. */
export const noise = (n, seed) => ethers.hexlify(Uint8Array.from({ length: n }, (_, i) => i % 32 ? (i * 197 + seed * 31) % 255 + 1 : (i / 32 * 73 + seed) % 255 + 1));
export const standInKey = (verifier, keyBytes, signatureBytes, seed = 1) => {
  const k = noise(keyBytes, seed);
  return contractKey(verifier, d => ethers.concat([ethers.keccak256(ethers.concat([k, d])), noise(signatureBytes - 32, seed + 7)]), k);
};

// ─── Signed messages, encoded by ethers independently of the contract. ─────────────────────────────────────────
const f = s => s.split(',').map(x => { const [type, name] = x.split(' '); return { type, name }; });
const Authority = f('string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor');
const PassportRequest = f('string profileId,bytes32 operationId,string title,string shortDescription,uint32 contentAlgorithm,bytes32 contentDigest,uint64 editionQuantity,uint32 unitsAlgorithm,bytes32 unitsDigest,address activationContract,string[] coIssuers');
const ACTIONS = {
  Register: 'bytes1 profileType,bytes32 workingKey,bytes32 reserveKey', ChangeWorkingKey: 'bytes32 newKey', ChangeReserveKey: 'bytes32 newKey',
  CancelKeyChange: 'uint40 requestId', Recover: 'bytes32 newWorkingKey,bytes32 newReserveKey,uint40 theftFrom', CloseProfile: '',
  RevokePassport: 'string passportId,uint32 reasonAlgorithm,bytes32 reasonDigest', FinalizePrint: 'string passportId', Issue: 'PassportRequest request',
};
let nonce = 1000n;
export async function domainOf(core, over = {}) {
  return { name: 'ODP 0.8 core prototype (experimental)', chainId: (await ethers.provider.getNetwork()).chainId, verifyingContract: await core.getAddress(), ...over };
}
/** o: id, key, rev, nonce, deadline, executor, domain */
export async function sign(core, action, o, fields) {
  const authority = { profileId: o.id ?? '', keyRevision: o.rev ?? 1, nonce: o.nonce ?? nonce++, deadline: o.deadline ?? 2n ** 40n, executor: o.executor ?? ZA };
  const types = { Authority, [action]: [{ type: 'Authority', name: 'authority' }, ...(ACTIONS[action] ? f(ACTIONS[action]) : [])], ...(action === 'Issue' && { PassportRequest }) };
  const digest = ethers.TypedDataEncoder.hash(await domainOf(core, o.domain), types, { authority, ...fields });
  const { profileId, ...rest } = authority;
  return { digest, auth: { ...rest, signer: o.key.signer, signature: o.key.sign(digest) } };
}
// Every builder returns { method, args, digest }: signed once, sent by anyone, now or later.
export const build = {
  async register(core, { type = 'A', reserve, ...o }) {
    const t = ethers.hexlify(ethers.toUtf8Bytes(type)), r = reserve?.hash ?? Z;
    const s = await sign(core, 'Register', o, { profileType: t, workingKey: o.key.hash, reserveKey: r });
    return { method: 'register', args: [t, r, s.auth], digest: s.digest };
  },
  async changeWorking(core, { to, proof, ...o }) {
    const s = await sign(core, 'ChangeWorkingKey', o, { newKey: to.hash });
    return { method: 'changeWorkingKey', args: [o.id, s.auth, to.signer, (proof ?? to).sign(s.digest)], digest: s.digest };
  },
  async changeReserve(core, { to, ...o }) {
    const s = await sign(core, 'ChangeReserveKey', o, { newKey: to.hash });
    return { method: 'changeReserveKey', args: [o.id, s.auth, to.hash], digest: s.digest };
  },
  async cancel(core, { requestId, ...o }) {
    const s = await sign(core, 'CancelKeyChange', o, { requestId });
    return { method: 'cancelKeyChange', args: [o.id, s.auth, requestId], digest: s.digest };
  },
  async recover(core, { to, proof, reserve, theftFrom = 0, nonce = 0, ...o }) {
    const s = await sign(core, 'Recover', { nonce, ...o }, { newWorkingKey: to.hash, newReserveKey: reserve.hash, theftFrom });
    return { method: 'recover', args: [o.id, s.auth, to.signer, (proof ?? to).sign(s.digest), reserve.hash, theftFrom], digest: s.digest };
  },
  async close(core, o) { const s = await sign(core, 'CloseProfile', o, {}); return { method: 'closeProfile', args: [o.id, s.auth], digest: s.digest }; },
  async revoke(core, { passport, algorithm = 1, reason = hash('reason'), ...o }) {
    const s = await sign(core, 'RevokePassport', o, { passportId: passport, reasonAlgorithm: algorithm, reasonDigest: reason });
    return { method: 'revokePassport', args: [passport, algorithm, reason, s.auth], digest: s.digest };
  },
  async finalize(core, { passport, ...o }) {
    const s = await sign(core, 'FinalizePrint', o, { passportId: passport }); return { method: 'finalizePrint', args: [passport, s.auth], digest: s.digest };
  },
  /** co: [{ id, key, rev }] in ascending ID order */
  async issue(core, { op = ethers.hexlify(ethers.randomBytes(32)), co = [], request = {}, ...o }) {
    const r = { profileId: o.id, operationId: op, title: 'Object', shortDescription: 'Description', contentAlgorithm: 1, contentDigest: hash('content'),
      editionQuantity: 0, unitsAlgorithm: 0, unitsDigest: Z, activationContract: ZA, coIssuers: co.map(x => x.id), ...request };
    const signed = []; for (const x of [o, ...co]) signed.push((await sign(core, 'Issue', { nonce: BigInt(op), deadline: o.deadline, executor: o.executor, domain: o.domain, ...x }, { request: r })).auth);
    return { method: 'issue', args: [r, signed], op };
  },
};
export const send = async (core, call, from = relayer, over = {}) => (await core.connect(from)[call.method](...call.args, over)).wait();
export const event = (c, r, name) => r.logs.map(l => { try { return c.interface.parseLog(l); } catch { return null; } }).find(x => x?.name === name)?.args;
export const text = b => ethers.toUtf8String(b);
export async function register(core, o) { return text(event(core, await send(core, await build.register(core, o)), 'ProfileRegistered').profileId); }
export async function issue(core, o) { return text(event(core, await send(core, await build.issue(core, o)), 'PassportIssued').passportId); }
/** Both calls in one block, in the given order. Returns receipts (status 0 = reverted). */
export async function sameBlock(core, calls, time) {
  await rpc('evm_setAutomine', false);
  try {
    const from = await relayer.getNonce(), hashes = [];
    for (let i = 0; i < calls.length; i++) hashes.push((await relayer.sendTransaction({ to: await core.getAddress(), data: core.interface.encodeFunctionData(calls[i].method, calls[i].args), nonce: from + i, gasLimit: 3_000_000 })).hash);
    await mineAt(time ?? await now() + 1);
    const receipts = await Promise.all(hashes.map(h => ethers.provider.getTransactionReceipt(h)));
    if (new Set(receipts.map(r => r.blockNumber)).size !== 1 || receipts.some((r, i) => r.index !== i)) throw new Error('not one ordered block');
    return receipts.map(r => r.status);
  } finally { await rpc('evm_setAutomine', true); }
}
