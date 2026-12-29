import { expect } from 'chai';
import { DAY, HOUR, Z, ZA, at, build, contractKey, deploy, domainOf, eoa, ethers, event, hash, issue, now, register, relayer, rpc, send, standInKey, stranger, text } from '../support/helpers.js';

const K = eoa('K'), K2 = eoa('K2'), K3 = eoa('K3'), R = eoa('R'), WINDOW = 72 * HOUR;
let core, id, b, snapshot;
const fails = async (call, error, from = relayer) => expect(core.connect(from)[call.method](...call.args)).to.be.revertedWithCustomError(core, error);
before(async () => { core = await deploy('ODPCorePrototype'); id = await register(core, { key: K, reserve: R }); b = await register(core, { type: 'B', key: K }); });
beforeEach(async () => { snapshot = await rpc('evm_snapshot'); });
afterEach(async () => { await rpc('evm_revert', snapshot); });

describe('passports', () => {
  it('stores public text, digest with algorithm number and key revision', async () => {
    const passport = await issue(core, { id, key: K, request: { title: 'я'.repeat(64), shortDescription: 'd'.repeat(256) } }), p = await core.getPassport(passport);
    expect(passport).match(/^ODP-\d{4}-\d{2}-\d{9}$/); const d = new Date(await now() * 1000);
    expect(passport.slice(4, 11)).eq(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`);
    expect([text(p.profileId), p.title, p.shortDescription.length, p.keyRevision, p.contentAlgorithm, p.contentDigest, p.coIssuers.length]).deep.eq([id, 'я'.repeat(64), 256, 1n, 1n, hash('content'), 0]);
  });
  it('accepts an unknown algorithm number and enforces the limits of 0.7', async () => {
    const p = await core.getPassport(await issue(core, { id, key: K, request: { contentAlgorithm: 4294967295 } })); expect(p.contentAlgorithm).eq(4294967295n);
    for (const request of [{ title: '' }, { title: 't'.repeat(129) }, { shortDescription: '' }, { shortDescription: 'd'.repeat(257) }]) await fails(await build.issue(core, { id, key: K, request }), 'InvalidText');
    await fails(await build.issue(core, { id, key: K, request: { contentDigest: Z } }), 'InvalidDigest');
  });
  it('returns the first result for a repeated request, also after a key change and closure; rejects another one', async () => {
    const call = await build.issue(core, { id, key: K, deadline: await now() + DAY }), first = text(event(core, await send(core, call), 'PassportIssued').passportId);
    const again = async c => { expect(await core.issue.staticCall(...c.args)).eq(first); expect((await send(core, c)).logs.length).eq(0); };
    await again(call); await fails(await build.issue(core, { id, key: K, op: call.op, request: { title: 'Other' } }), 'OperationConflict');
    await send(core, await build.changeWorking(core, { id, key: K, to: K2 })); await at(await now() + 2 * DAY); await again(call); await again(await build.issue(core, { id, key: K2, rev: 2, op: call.op }));
    await send(core, await build.close(core, { id, key: R, nonce: 0 })); await again(call);
    expect((await core.getOperation(id, call.op)).passportId).eq(first); expect((await core.getOperation(id, hash('none'))).passportId).eq('');
    expect(text(event(core, await send(core, await build.issue(core, { id: b, key: K, op: call.op })), 'PassportIssued').passportId)).not.eq(first); // IDs of operations are per profile
  });
  it('requires the operation ID as the signed number', async () => {
    const call = await build.issue(core, { id, key: K }); call.args[1][0].nonce = 1; await fails(call, 'WrongNonce');
  });
  it('revokes up to 72 hours inclusive, for every type and also after a key change', async () => {
    for (const type of ['A', 'B', 'C']) for (const [offset, ok] of [[-1, true], [0, true], [1, false]]) {
      const s = await rpc('evm_snapshot'), who = await register(core, { type, key: K, reserve: R }), passport = await issue(core, { id: who, key: K }), t = await now();
      await send(core, await build.changeWorking(core, { id: who, key: K, to: K2 })); const call = await build.revoke(core, { id: who, key: K2, rev: 2, passport, algorithm: 9 });
      await at(t + WINDOW + offset); if (!ok) await fails(call, 'RevocationPeriodOver'); else {
        await send(core, call); const p = await core.getPassport(passport); expect([p.revokedAt, p.revokedByRevision, p.reasonAlgorithm, p.reasonDigest]).deep.eq([BigInt(t + WINDOW + offset), 2n, 9n, hash('reason')]);
      }
      await rpc('evm_revert', s);
    }
  });
  it('finalization closes revocation, revocation excludes finalization, only the issuer acts', async () => {
    const x = await issue(core, { id, key: K }), y = await issue(core, { id, key: K });
    await fails(await build.revoke(core, { id: b, key: K, passport: x }), 'InvalidSignature'); await fails(await build.revoke(core, { id, key: K2, passport: x }), 'KeyNotInForce'); await fails(await build.revoke(core, { id, key: K, passport: x, reason: Z }), 'InvalidDigest');
    await send(core, await build.finalize(core, { id, key: K, passport: x })); await fails(await build.revoke(core, { id, key: K, passport: x }), 'PassportIsFinalized'); await fails(await build.finalize(core, { id, key: K, passport: x }), 'PassportIsFinalized');
    await send(core, await build.revoke(core, { id, key: K, passport: y })); await fails(await build.finalize(core, { id, key: K, passport: y }), 'PassportIsRevoked'); await fails(await build.revoke(core, { id, key: K, passport: y }), 'PassportIsRevoked');
    await expect(core.getPassport('ODP-2026-01-000000000')).to.be.revertedWithCustomError(core, 'UnknownPassport');
  });
  it('allows an edition only for type B and fixes quantity, units and activation contract', async () => {
    const edition = { editionQuantity: 50, unitsAlgorithm: 7, unitsDigest: hash('units'), activationContract: stranger.address };
    const p = await core.getPassport(await issue(core, { id: b, key: K, request: edition })); expect([p.editionQuantity, p.unitsAlgorithm, p.unitsDigest, p.activationContract]).deep.eq([50n, 7n, hash('units'), stranger.address]);
    const c = await register(core, { type: 'C', key: K }); for (const who of [id, c]) await fails(await build.issue(core, { id: who, key: K, request: edition }), 'InvalidEdition');
    for (const part of [{ editionQuantity: 0 }, { unitsDigest: Z }, { activationContract: ZA }]) await fails(await build.issue(core, { id: b, key: K, request: { ...edition, ...part } }), 'InvalidEdition');
  });
  it('issues jointly only with valid signatures of all named profiles', async () => {
    const co = [{ id: await register(core, { type: 'C', key: K2 }), key: K2 }, { id: b, key: K }].sort((x, y) => x.id < y.id ? -1 : 1);
    const p = await core.getPassport(await issue(core, { id, key: K, co })); expect(p.coIssuers.map(x => [text(x.profileId), x.keyRevision])).deep.eq(co.map(x => [x.id, 1n]));
    await fails(await build.issue(core, { id, key: K, co: [co[0], { ...co[1], key: { ...co[1].key, sign: K3.sign } }] }), 'InvalidSignature');
    await fails(await build.issue(core, { id, key: K, co: [...co].reverse() }), 'InvalidCoIssuers'); await fails(await build.issue(core, { id, key: K, co: [co[0], co[0]] }), 'InvalidCoIssuers'); await fails(await build.issue(core, { id, key: K, co: [{ id, key: K }] }), 'InvalidCoIssuers');
    const short = await build.issue(core, { id, key: K, co }); short.args[1].pop(); await fails(short, 'InvalidCoIssuers');
    const stripped = await build.issue(core, { id, key: K, co }); stripped.args[0].coIssuers = []; stripped.args[1].length = 1; await fails(stripped, 'InvalidSignature');
    const many = []; for (let i = 0; i < 8; i++) many.push({ id: await register(core, { key: K }), key: K }); many.sort((x, y) => x.id < y.id ? -1 : 1);
    await fails(await build.issue(core, { id, key: K, co: many }), 'InvalidCoIssuers'); await issue(core, { id, key: K, co: many.slice(1) });
  });
  it('has ERC-165 and no administrator, transfer or upgrade entry point', async () => {
    const reads = (await ethers.getContractFactory('ODPCorePrototype')).interface, names = ['getProfile', 'getKey', 'getKeyAt', 'getTheftMark', 'getPassport', 'getOperation', 'getAcceptance', 'isAuthorized', 'checkSignature'];
    const interfaceId = ethers.toBeHex(names.reduce((x, n) => x ^ BigInt(reads.getFunction(n).selector), 0n), 4);
    for (const [i, ok] of [['0x01ffc9a7', true], [interfaceId, true], ['0xffffffff', false]]) expect(await core.supportsInterface(i)).eq(ok);
    const writes = reads.fragments.filter(x => x.type === 'function' && !['view', 'pure'].includes(x.stateMutability)).map(x => x.name).sort();
    expect(writes).deep.eq(['cancelKeyChange', 'changeReserveKey', 'changeWorkingKey', 'closeProfile', 'finalizePrint', 'issue', 'recover', 'register', 'revokePassport']);
  });
});

const MODE = { Owner: 0, Always: 1, Wrong: 2, Revert: 3, BurnGas: 4, HugeReturn: 5, LongReturn: 6, Reenter: 7, Heavy: 8 };
describe('signature checking contracts', () => {
  for (const [kind, suffix] of [['ERC-1271', '0x'], ['ERC-7913', '0x1234']]) it(`${kind}: a hostile contract harms only the profile that chose it, within the gas cap`, async () => {
    const bad = await deploy('ODPTestSigner', ZA), B = await contractKey(bad, () => '0x01', suffix); await bad.setMode(MODE.Always);
    const mine = await register(core, { key: B }), passport = await issue(core, { id: mine, key: B }), before = await core.getPassport(passport);
    for (const mode of ['Wrong', 'Revert', 'BurnGas', 'HugeReturn', 'LongReturn']) {
      await bad.setMode(MODE[mode]); await fails(await build.issue(core, { id: mine, key: B }), 'InvalidSignature');
      const call = await build.issue(core, { id: mine, key: B }), tx = await relayer.sendTransaction({ to: await core.getAddress(), data: core.interface.encodeFunctionData(call.method, call.args), gasLimit: 12_000_000 }).catch(e => e);
      const receipt = await ethers.provider.getTransactionReceipt(tx.hash ?? (await ethers.provider.getBlock('latest')).transactions[0]); expect(receipt.status).eq(0); expect(receipt.gasUsed).lessThan(7_800_000n);
      await issue(core, { id, key: K }); // another profile is not affected
    }
    expect(await core.getPassport(passport)).deep.eq(before); // a changed answer does not change the past
  });
  it('a verifier cannot re-enter: the same call succeeds only outside the check', async () => {
    const v = await deploy('ODPTestSigner', ZA), V = await contractKey(v, () => '0x01', '0x55'); await v.setMode(MODE.Reenter);
    const inner = await build.issue(core, { id, key: K }); await v.setCallback(await core.getAddress(), core.interface.encodeFunctionData(inner.method, inner.args));
    await register(core, { key: V }); expect((await core.getOperation(id, inner.op)).passportId).eq(''); await send(core, inner);
  });
  it('reports insufficient gas instead of an invalid signature', async () => {
    const v = await deploy('ODPTestSigner', ZA), V = await contractKey(v, () => '0x01', '0x55'); await v.setMode(MODE.Heavy); const args = [V.signer, hash('x'), '0x01'];
    expect(await core.checkSignature(...args)).eq(true); await expect(core.checkSignature.staticCall(...args, { gasLimit: 400_000 })).to.be.revertedWithCustomError(core, 'InsufficientVerificationGas');
  });
  it('rejects accounts without code, precompiles that echo input, and oversized data', async () => {
    const d = hash('x'); for (const signer of [K2.signer, '0x' + '00'.repeat(20), '0x' + '00'.repeat(19) + '04', '0x' + '00'.repeat(19) + '0455', '0x1234', '0x']) expect(await core.checkSignature(signer, d, K.sign(d))).eq(false);
    const v = await deploy('ODPTestSigner', ZA); await v.setMode(MODE.Always); const a = await v.getAddress(), big = n => '0x' + 'ab'.repeat(n);
    expect(await core.checkSignature(ethers.concat([a, big(4076)]), d, big(8192))).eq(true); expect(await core.checkSignature(ethers.concat([a, big(4077)]), d, '0x')).eq(false); expect(await core.checkSignature(a, d, big(8193))).eq(false);
  });
  it('moves from ECDSA to large ERC-7913 signatures and recovers with two of them (stand-in verifier)', async () => {
    const v = await deploy('ODPTestVerifierStandIn'), [P, Q, S] = await Promise.all([1, 2, 3].map(i => standInKey(v, 1952, 3309, i)));
    const who = await register(core, { key: K, reserve: P }); await send(core, await build.changeWorking(core, { id: who, key: K, to: S }));
    await fails(await build.issue(core, { id: who, key: { ...S, sign: P.sign }, rev: 2 }), 'InvalidSignature'); await issue(core, { id: who, key: S, rev: 2 });
    await send(core, await build.recover(core, { id: who, key: P, to: Q, reserve: R })); await issue(core, { id: who, key: Q, rev: 3 });
  });
});

describe('extensions created after the core', () => {
  const Claim = 'address core,string profileId,uint32 keyRevision,string passportId,bytes32 data,uint256 nonce,uint64 deadline'.split(',').map(x => { const [type, name] = x.split(' '); return { type, name }; });
  async function claim(ext, key, over = {}, domain = {}) {
    const m = { core: await core.getAddress(), profileId: id, keyRevision: 1, data: hash('data'), nonce: 1, deadline: 2n ** 40n, ...over };
    const digest = ethers.TypedDataEncoder.hash({ ...await domainOf(ext), name: 'ODP test extension', ...domain }, { Claim }, m); const { core: _, ...c } = m; return { ...c, signer: key.signer, signature: key.sign(digest) };
  }
  it('acts for a profile only with its signature for this extension, once', async () => {
    const passportId = await issue(core, { id, key: K }), ext = await deploy('ODPTestExtension', await core.getAddress()), ext2 = await deploy('ODPTestExtension', await core.getAddress());
    const good = await claim(ext, K, { passportId }); await (await ext.connect(stranger).claim(good)).wait(); expect(await ext.claims(ethers.solidityPackedKeccak256(['string', 'string'], [id, passportId]))).eq(hash('data'));
    await expect(ext.claim(good)).to.be.revertedWith('spent'); await expect(ext2.claim(good)).to.be.revertedWith('not authorized');
    await expect(ext.claim(await claim(ext, K2, { passportId, nonce: 2 }))).to.be.revertedWith('not authorized'); await expect(ext.claim({ ...good, nonce: 3 })).to.be.revertedWith('not authorized');
    await expect(ext.claim(await claim(ext, K, { passportId: 'ODP-2026-01-000000000', nonce: 4 }))).to.be.revertedWithCustomError(core, 'UnknownPassport');
    const old = await claim(ext, K, { passportId, nonce: 5 }); await send(core, await build.changeWorking(core, { id, key: K, to: K2 })); await expect(ext.claim(old)).to.be.revertedWith('not authorized');
  });
  it('issues and records in one transaction as the only allowed executor', async () => {
    const ext = await deploy('ODPTestExtension', await core.getAddress()), call = await build.issue(core, { id, key: K, executor: await ext.getAddress() });
    await fails(call, 'WrongExecutor', stranger);
    const data = core.interface.encodeFunctionData(call.method, call.args), c = await claim(ext, K, { passportId: '', nonce: BigInt(call.op) }), foreign = await claim(ext, K, { passportId: '', nonce: 9 });
    await expect(ext.issueAndClaim(data, { ...c, data: hash('substituted') })).to.be.revertedWith('not authorized'); await expect(ext.issueAndClaim(data, foreign)).to.be.revertedWith('other issue');
    expect((await core.getOperation(id, call.op)).passportId).eq(''); await (await ext.connect(stranger).issueAndClaim(data, c)).wait();
    const { passportId } = await core.getOperation(id, call.op); expect(await ext.claims(ethers.solidityPackedKeccak256(['string', 'string'], [id, passportId]))).eq(hash('data'));
    await expect(ext.issueAndClaim(data, c)).to.be.revertedWith('spent');
  });
  it('a broken extension named in an edition cannot stop the core', async () => {
    const broken = await (await deploy('ODPTestBrokenExtension')).getAddress(), request = { editionQuantity: 2, unitsAlgorithm: 1, unitsDigest: hash('u'), activationContract: broken };
    const passport = await issue(core, { id: b, key: K, request }); await send(core, await build.revoke(core, { id: b, key: K, passport })); expect((await core.getPassport(passport)).activationContract).eq(broken);
  });
});
