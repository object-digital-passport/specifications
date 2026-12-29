// Real transactions on the local simulated network; gas is receipt.gasUsed. Writes measurements.json and measurements.md.
import fs from 'node:fs';
import { artifacts, config } from 'hardhat';
import { DAY, build, connection, deploy, eoa, ethers, event, hash, now, register, send, standInKey, stranger, text } from './support/helpers.js';

const SHORT = { title: 'T'.repeat(32), shortDescription: 'D'.repeat(128) }, MAX = { title: 'T'.repeat(128), shortDescription: 'D'.repeat(256) };
const edition = { editionQuantity: 100, unitsAlgorithm: 1, unitsDigest: hash('units'), activationContract: stranger.address };
const core = await deploy('ODPCorePrototype'), v = await deploy('ODPTestVerifierStandIn');
const K = eoa('K'), N = eoa('N'), R = eoa('R'), R2 = eoa('R2'), gas = []; let op = 0;
const measure = async (name, call) => { const r = await send(core, call); gas.push({ operation: name, gas: Number(r.gasUsed), calldataBytes: ethers.dataLength(core.interface.encodeFunctionData(call.method, call.args)) }); return r; };
const profile = (type, reserve, key = K) => register(core, { type, key, reserve });
const issueCall = (id, request = {}, o = {}) => build.issue(core, { id, key: K, op: hash('op' + op++), request: { ...SHORT, ...request }, ...o });
const passport = async (name, call) => text(event(core, await measure(name, call), 'PassportIssued').passportId);

await profile('A', R); // the first use of the global sequence slot is not part of any figure
for (const type of ['A', 'B', 'C']) for (const reserve of [undefined, R]) await measure(`register ${type}, ${reserve ? 'with' : 'without'} reserve key`, await build.register(core, { type, key: K, reserve }));
const a = await profile('A', R), b = await profile('B', R), c = await profile('C', R);
const first = await issueCall(a), pa = await passport('issue A', first), pb = await passport('issue B, no edition', await issueCall(b));
await passport('issue B, with edition', await issueCall(b, edition)); await passport('issue C', await issueCall(c));
await passport('issue A, longest text (128 + 256 bytes)', await issueCall(a, MAX)); await measure('repeat of an accepted issue', first);
await passport('joint issue, 2 profiles', await issueCall(a, {}, { co: [{ id: b, key: K }] })); await passport('joint issue, 3 profiles', await issueCall(a, {}, { co: [{ id: b, key: K }, { id: c, key: K }] }));
await measure('finalize print', await build.finalize(core, { id: a, key: K, passport: pa })); await measure('revoke', await build.revoke(core, { id: b, key: K, passport: pb }));

const plain = await profile('A'), other = await profile('A'), third = await profile('A');
await measure('change working key, no reserve key (request, 7 days)', await build.changeWorking(core, { id: plain, key: K, to: N }));
await measure('set first reserve key (request, 7 days)', await build.changeReserve(core, { id: other, key: K, to: R }));
await measure('cancel a pending change', await build.cancel(core, { id: other, key: K, requestId: (await core.getProfile(other)).pendingId }));
await measure('change working key, reserve key set (immediate)', await build.changeWorking(core, { id: a, key: K, to: N }));
await measure('replace reserve key (request, 30 days)', await build.changeReserve(core, { id: b, key: K, to: R2 }));
await measure('recover, pending change cancelled', await build.recover(core, { id: b, key: R, to: N, reserve: eoa('R3') }));
await measure('recover, no pending change', await build.recover(core, { id: a, key: R, to: eoa('N2'), reserve: R2 }));
await measure('recover with theft claim', await build.recover(core, { id: c, key: R, to: N, reserve: R2, theftFrom: await now() - DAY }));
await measure('close by working key', await build.close(core, { id: third, key: K })); await measure('close by reserve key', await build.close(core, { id: c, key: R2, rev: 2, nonce: 1 }));

const small = await standInKey(v, 32, 65, 1), large = await standInKey(v, 1952, 3309, 2), long = await standInKey(v, 32, 5300, 3), large2 = await standInKey(v, 1952, 3309, 4);
for (const [name, key] of [['32-byte key, 65-byte signature', small], ['1952-byte key, 3309-byte signature (5261 together)', large], ['32-byte key, 5300-byte signature', long]]) await passport(`issue A, stand-in ERC-7913: ${name}`, await issueCall(await profile('A', undefined, key), {}, { key }));
const pq = await profile('A', large); await measure('recover, two stand-in ERC-7913 signatures (5261 bytes each with key)', await build.recover(core, { id: pq, key: large, to: large2, reserve: R2 }));

const g = Object.fromEntries(gas.map(x => [x.operation, x.gas])), base = g['issue A'];
const increments = {
  'joint issue, second profile': g['joint issue, 2 profiles'] - base, 'joint issue, third profile': g['joint issue, 3 profiles'] - g['joint issue, 2 profiles'],
  'stand-in ERC-7913, 5261 bytes of key and signature, against ECDSA': g['issue A, stand-in ERC-7913: 1952-byte key, 3309-byte signature (5261 together)'] - base,
  'stand-in ERC-7913, 5300-byte signature, against ECDSA': g['issue A, stand-in ERC-7913: 32-byte key, 5300-byte signature'] - base,
};
const bytes = h => (h.length - 2) / 2, sizes = [];
for (const [name, role] of [['ODPCorePrototype', 'core'], ['ODPTestSigner', 'test only'], ['ODPTestVerifierStandIn', 'test only'], ['ODPTestExtension', 'test only'], ['ODPTestBrokenExtension', 'test only']]) {
  const x = await artifacts.readArtifact(name), runtime = bytes(x.deployedBytecode), initcode = bytes(x.bytecode);
  if (Object.keys(x.linkReferences).length) throw new Error('external library in ' + name);
  sizes.push({ contract: name, role, runtime, runtimeShare: +(runtime / 24576 * 100).toFixed(1), runtimeMargin: 24576 - runtime, initcode, initcodeShare: +(initcode / 49152 * 100).toFixed(1), initcodeMargin: 49152 - initcode });
}
const compiler = config.solidity.profiles.default.compilers[0], { optimizer, viaIR, evmVersion, metadata } = compiler.settings;
const deployment = await core.deploymentTransaction().wait();
const report = {
  status: 'experimental prototype, local simulated network only', compiler: { version: compiler.version, optimizer, viaIR, evmVersion, metadata },
  network: { type: 'hardhat edr-simulated', hardfork: connection.networkConfig.hardfork, chainId: Number((await ethers.provider.getNetwork()).chainId) },
  conditions: { title: 32, shortDescription: 128, unit: 'bytes', signatures: 'ECDSA, 65 bytes, unless stated otherwise', theftClaim: 'one', standIn: 'ODPTestVerifierStandIn is not cryptography: figures include carrying and hashing the data, not a post-quantum check', variation: 'IDs, digests and signatures differ between runs; expect differences of some hundred gas' },
  libraries: 'ODPSigners and ODPPassportLib are internal and included in the core; nothing is linked or deployed separately', limits: { runtimeEIP170: 24576, initcodeEIP3860: 49152 }, sizes, deploymentGas: Number(deployment.gasUsed), gas, increments,
};
const here = new URL('.', import.meta.url), n = x => x.toLocaleString('en-US'), row = (...x) => `| ${x.join(' | ')} |`;
fs.writeFileSync(new URL('measurements.json', here), JSON.stringify(report, null, 2) + '\n');
fs.writeFileSync(new URL('measurements.md', here), ['# Measurements', '', 'Generated by `measure.js`; the same data with conditions is in `measurements.json`.',
  `Compiler: solc ${compiler.version}, optimizer runs ${optimizer.runs}, viaIR ${viaIR}, EVM ${evmVersion}. Network: Hardhat simulated, ${report.network.hardfork}.`, 'Text: title 32 bytes, short description 128 bytes unless stated. Signatures: ECDSA unless stated.', '',
  row('Contract', 'Runtime', '% of 24,576', 'Margin', 'Initcode', '% of 49,152', 'Margin'), row('---', '---:', '---:', '---:', '---:', '---:', '---:'),
  ...sizes.map(s => row(s.contract + (s.role === 'core' ? '' : ' (test only)'), n(s.runtime), s.runtimeShare, n(s.runtimeMargin), n(s.initcode), s.initcodeShare, n(s.initcodeMargin))), '',
  row('Operation', 'Gas', 'Calldata, bytes'), row('---', '---:', '---:'), row('deployment of the core', n(report.deploymentGas), ''), ...gas.map(x => row(x.operation, n(x.gas), n(x.calldataBytes))), '',
  row('Increment', 'Gas'), row('---', '---:'), ...Object.entries(increments).map(([k, x]) => row(k, n(x))), '', `The stand-in verifier is not cryptography. A real post-quantum check adds its own computation.`, ''].join('\n'));
console.log(fs.readFileSync(new URL('measurements.md', here), 'utf8'));
