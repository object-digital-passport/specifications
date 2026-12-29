import { expect } from 'chai';
import { DAY, HOUR, Z, at, build, contractKey, deploy, eoa, ethers, event, hash, issue, mineAt, now, register, relayer, rpc, sameBlock, send, stranger } from '../support/helpers.js';

const K = eoa('K'), K2 = eoa('K2'), K3 = eoa('K3'), R = eoa('R'), R2 = eoa('R2');
let core, snapshot;
const fails = async (call, error) => expect(core.connect(relayer)[call.method](...call.args)).to.be.revertedWithCustomError(core, error);
const profile = id => core.getProfile(id);
before(async () => { core = await deploy('ODPCorePrototype'); });
beforeEach(async () => { snapshot = await rpc('evm_snapshot'); });
afterEach(async () => { await rpc('evm_revert', snapshot); });

describe('profiles and signatures', () => {
  for (const type of ['A', 'B', 'C']) it(`registers ${type} with and without a reserve key`, async () => {
    const id = await register(core, { type, key: K }), p = await profile(id);
    expect(id).match(new RegExp(`^${type}(-\\d{3}){4}$`));
    expect([p.workingKey, p.workingRevision, p.reserveKey, p.reserveRevision, p.pendingId]).deep.eq([K.hash, 1n, Z, 0n, 0n]);
    const q = await profile(await register(core, { type, key: K, reserve: R }));
    expect([q.reserveKey, q.reserveRevision, q.reserveNonce]).deep.eq([R.hash, 1n, 0n]);
  });
  it('rejects another type, an equal reserve key, a replay and a foreign signature', async () => {
    await fails(await build.register(core, { type: 'P', key: K }), 'InvalidProfileType');
    await fails(await build.register(core, { key: K, reserve: K }), 'KeyAlreadyKnown');
    const call = await build.register(core, { key: K }); await send(core, call); await fails(call, 'AlreadyAccepted');
    await fails(await build.register(core, { key: { ...K, sign: K2.sign } }), 'InvalidSignature');
  });
  it('binds a signature to network, core, profile, revision, parameters, deadline and executor', async () => {
    const id = await register(core, { key: K }), other = await register(core, { key: K }), core2 = await deploy('ODPCorePrototype');
    await fails(await build.changeReserve(core, { id, key: K, to: R, domain: { chainId: 137 } }), 'InvalidSignature');
    await fails(await build.changeReserve(core, { id, key: K, to: R, domain: { verifyingContract: await core2.getAddress() } }), 'InvalidSignature');
    const call = await build.changeReserve(core, { id, key: K, to: R });
    await fails({ ...call, args: [other, ...call.args.slice(1)] }, 'InvalidSignature');
    await fails({ ...call, args: [id, call.args[1], R2.hash] }, 'InvalidSignature');
    await fails({ ...call, args: [id, { ...call.args[1], nonce: 5 }, R.hash] }, 'InvalidSignature');
    await fails(await build.changeReserve(core, { id, key: K, rev: 2, to: R }), 'KeyNotInForce');
    await fails(await build.changeReserve(core, { id, key: K2, to: R }), 'KeyNotInForce');
    await fails({ ...call, args: ['A-000-000-000-000', ...call.args.slice(1)] }, 'UnknownProfile');
    await fails({ ...call, args: [id + '\0', ...call.args.slice(1)] }, 'UnknownProfile');
    const t = await now() + 100, dated = await build.changeReserve(core, { id, key: K, to: R, deadline: t });
    await at(t + 1); await fails(dated, 'Expired');
    const only = await build.changeReserve(core, { id: other, key: K, to: R, executor: stranger.address });
    await fails(only, 'WrongExecutor'); await send(core, only, stranger);
    expect((await profile(other)).pendingKey).eq(R.hash);
  });
  it('accepts at the deadline second and records the acceptance with revision and order', async () => {
    const id = await register(core, { key: K }), t = await now() + 100, call = await build.changeReserve(core, { id, key: K, to: R, deadline: t });
    await at(t); await send(core, call);
    const a = await core.getAcceptance(call.digest); expect([a.acceptedAt, a.keyRevision]).deep.eq([BigInt(t), 1n]); expect(a.order).greaterThan(1n);
  });
  it('moves between an ordinary wallet and an ERC-1271 account; the old one loses its rights', async () => {
    const wallet = await deploy('ODPTestSigner', ethers.dataSlice(K2.signer, 0)), C = await contractKey(wallet, K2.sign);
    const id = await register(core, { key: K, reserve: R });
    await send(core, await build.changeWorking(core, { id, key: K, to: C }));
    await fails(await build.changeWorking(core, { id, key: K, rev: 2, to: K3 }), 'KeyNotInForce');
    await fails(await build.changeWorking(core, { id, key: { ...C, sign: K3.sign }, rev: 2, to: K3 }), 'InvalidSignature');
    await issue(core, { id, key: C, rev: 2 });
    await send(core, await build.changeWorking(core, { id, key: C, rev: 2, to: K3 }));
    expect((await profile(id)).workingKey).eq(K3.hash);
  });
});

describe('changes with delay', () => {
  for (const [what, make] of [['the working key', (id) => build.changeWorking(core, { id, key: K, to: K2 })], ['a first reserve key', (id) => build.changeReserve(core, { id, key: K, to: R })]])
    it(`without a reserve key ${what} takes effect by itself after 7 days`, async () => {
      const id = await register(core, { key: K }); await send(core, await make(id));
      const T = await now() + 7 * DAY, before = await profile(id);
      expect([before.workingKey, before.reserveRevision, Number(before.pendingEffectiveAt)]).deep.eq([K.hash, 0n, T]);
      await mineAt(T - 1); expect((await profile(id)).pendingId).eq(before.pendingId);
      await mineAt(T); const p = await profile(id); expect(p.pendingId).eq(0n);
      expect([p.workingKey, p.reserveKey]).deep.eq(what === 'the working key' ? [K2.hash, Z] : [K.hash, R.hash]);
    });
  it('replaces a reserve key requested by the working key after 30 days, not before', async () => {
    const id = await register(core, { key: K, reserve: R }); await send(core, await build.changeReserve(core, { id, key: K, to: R2 }));
    const T = await now() + 30 * DAY, old = await build.recover(core, { id, key: R, to: K2, reserve: K3 }), s = await rpc('evm_snapshot');
    await at(T - 1); await send(core, old); expect((await profile(id)).workingKey).eq(K2.hash);
    await rpc('evm_revert', s); await at(T); await fails(old, 'KeyNotInForce');
    await send(core, await build.recover(core, { id, key: R2, rev: 2, to: K2, reserve: K3 }));
    expect((await profile(id)).reserveRevision).eq(3n);
  });
  it('allows one pending change, a full delay per request and cancellation only before T', async () => {
    const id = await register(core, { key: K }); await send(core, await build.changeWorking(core, { id, key: K, to: K2 }));
    await fails(await build.changeReserve(core, { id, key: K, to: R }), 'ChangePending');
    await fails(await build.changeWorking(core, { id, key: K, to: K3 }), 'ChangePending');
    const first = (await profile(id)).pendingId; let T = await now() + 7 * DAY;
    await fails(await build.cancel(core, { id, key: K, requestId: first + 1n }), 'NoSuchPendingChange');
    const cancel = await build.cancel(core, { id, key: K, requestId: first }), s = await rpc('evm_snapshot');
    await at(T); await fails(cancel, 'KeyNotInForce');
    await rpc('evm_revert', s); await at(T - 1); await send(core, cancel);
    await send(core, await build.changeWorking(core, { id, key: K, to: K2 })); // the same key may be proposed again
    const p = await profile(id); expect(Number(p.pendingEffectiveAt)).eq(await now() + 7 * DAY); expect(p.pendingId).not.eq(first);
    await fails(await build.cancel(core, { id, key: K, requestId: first }), 'NoSuchPendingChange');
  });
  it('does not cancel a reserve key that is already in force', async () => {
    const id = await register(core, { key: K }); await send(core, await build.changeReserve(core, { id, key: K, to: R }));
    const { pendingId, pendingEffectiveAt } = await profile(id);
    await at(pendingEffectiveAt); await fails(await build.cancel(core, { id, key: K, requestId: pendingId }), 'NoSuchPendingChange');
  });
  it('T within one block: the new key acts, the old one does not', async () => {
    const id = await register(core, { key: K }); await send(core, await build.changeWorking(core, { id, key: K, to: K2 })); const T = await now() + 7 * DAY;
    expect(await sameBlock(core, [await build.issue(core, { id, key: K }), await build.issue(core, { id, key: K2, rev: 2 })], T)).deep.eq([0, 1]);
  });
  it('with a reserve key replaces the working key at once and cancels the pending change', async () => {
    const id = await register(core, { key: K, reserve: R }); await send(core, await build.changeReserve(core, { id, key: K, to: R2 }));
    const unused = await build.issue(core, { id, key: K });
    await send(core, await build.changeWorking(core, { id, key: K, to: K2 }));
    const p = await profile(id); expect([p.workingKey, p.reserveKey, p.pendingId, p.reserveRevision, p.reserveNonce]).deep.eq([K2.hash, R.hash, 0n, 1n, 0n]);
    await fails(unused, 'KeyNotInForce');
    await mineAt(await now() + 31 * DAY); expect((await profile(id)).reserveKey).eq(R.hash);
  });
  it('requires proof of the new working key and rejects current and retired keys in both roles', async () => {
    const id = await register(core, { key: K, reserve: R });
    await fails(await build.changeWorking(core, { id, key: K, to: K2, proof: K }), 'InvalidNewKeySignature');
    await fails(await build.changeWorking(core, { id, key: K, to: K }), 'KeyAlreadyKnown');
    await fails(await build.changeWorking(core, { id, key: K, to: R }), 'KeyAlreadyKnown');
    await fails(await build.changeReserve(core, { id, key: K, to: K }), 'KeyAlreadyKnown');
    await fails(await build.changeReserve(core, { id, key: K, to: { hash: Z } }), 'InvalidKey');
    await send(core, await build.changeWorking(core, { id, key: K, to: K2 }));
    await fails(await build.changeWorking(core, { id, key: K2, rev: 2, to: K }), 'KeyAlreadyKnown');
    await send(core, await build.recover(core, { id, key: R, to: K3, reserve: R2 }));
    await fails(await build.changeReserve(core, { id, key: K3, rev: 3, to: R }), 'KeyAlreadyKnown');
    await fails(await build.changeWorking(core, { id, key: K3, rev: 3, to: K2 }), 'KeyAlreadyKnown');
  });
});

describe('recovery, theft claim and closure', () => {
  it('recovers in one operation, cancels the pending change and cannot be replayed', async () => {
    const id = await register(core, { key: K, reserve: R }); await send(core, await build.changeReserve(core, { id, key: K, to: K2 }));
    const call = await build.recover(core, { id, key: R, to: K3, reserve: R2 });
    await fails(await build.recover(core, { id, key: K, to: K3, reserve: R2 }), 'KeyNotInForce');
    await fails(await build.recover(core, { id, key: R, nonce: 1, to: K3, reserve: R2 }), 'WrongNonce');
    await fails(await build.recover(core, { id, key: R, to: K3, proof: K, reserve: R2 }), 'InvalidNewKeySignature');
    await fails(await build.recover(core, { id, key: R, to: K3, reserve: K3 }), 'KeyAlreadyKnown');
    await fails(await build.recover(core, { id, key: R, to: K3, reserve: { hash: Z } }), 'InvalidKey');
    await send(core, call); const p = await profile(id);
    expect([p.workingKey, p.reserveKey, p.pendingId, p.workingRevision, p.reserveRevision, p.reserveNonce]).deep.eq([K3.hash, R2.hash, 0n, 2n, 2n, 1n]);
    await fails(call, 'KeyNotInForce');
  });
  it('one block, both orders: the working key cannot block a signed recovery', async () => {
    const id = await register(core, { key: K, reserve: R });
    const rotate = await build.changeWorking(core, { id, key: K, to: K2 }), recover = await build.recover(core, { id, key: R, to: K3, reserve: R2 }), s = await rpc('evm_snapshot');
    expect(await sameBlock(core, [rotate, recover])).deep.eq([1, 1]); expect((await profile(id)).workingKey).eq(K3.hash);
    await rpc('evm_revert', s);
    expect(await sameBlock(core, [recover, rotate])).deep.eq([1, 0]); expect((await profile(id)).workingKey).eq(K3.hash);
  });
  it('a thief who sees the recovery cannot block it by proposing its new keys first', async () => {
    const id = await register(core, { key: K, reserve: R }), recover = await build.recover(core, { id, key: R, to: K3, reserve: R2 });
    for (const to of [K3, R2]) {
      const s = await rpc('evm_snapshot');
      expect(await sameBlock(core, [await build.changeReserve(core, { id, key: K, to }), recover])).deep.eq([1, 1]);
      await rpc('evm_revert', s);
    }
  });
  it('one block, both orders: a request with the same number cannot block a signed closure', async () => {
    const id = await register(core, { key: K }), nonce = 77, close = await build.close(core, { id, key: K, nonce }), request = await build.changeReserve(core, { id, key: K, to: R, nonce });
    const s = await rpc('evm_snapshot'); expect(await sameBlock(core, [request, close])).deep.eq([1, 1]); expect((await profile(id)).pendingId).eq(0n);
    await rpc('evm_revert', s); expect(await sameBlock(core, [close, request])).deep.eq([1, 0]);
  });
  it('one block, both orders: another action with the same number cannot block a signed cancellation', async () => {
    const id = await register(core, { key: K }), passport = await issue(core, { id, key: K }), nonce = 77; await send(core, await build.changeReserve(core, { id, key: K, to: R }));
    const cancel = await build.cancel(core, { id, key: K, nonce, requestId: (await profile(id)).pendingId }), other = await build.finalize(core, { id, key: K, nonce, passport });
    for (const calls of [[other, cancel], [cancel, other]]) { const s = await rpc('evm_snapshot'); expect(await sameBlock(core, calls)).deep.eq([1, 1]); expect((await profile(id)).pendingId).eq(0n); await rpc('evm_revert', s); }
  });
  it('a theft claim covers records of every revision from its date until recovery and nothing else', async () => {
    const id = await register(core, { key: K, reserve: R }), records = [await issue(core, { id, key: K })]; await mineAt(await now() + DAY); const theftFrom = await now() + 1; await at(theftFrom);
    records.push(await issue(core, { id, key: K })); await send(core, await build.changeWorking(core, { id, key: K, to: K2 }));
    const last = await build.issue(core, { id, key: K2, rev: 2 }), recover = await build.recover(core, { id, key: R, to: K3, reserve: R2, theftFrom }), after = await build.issue(core, { id, key: K3, rev: 3 });
    expect(await sameBlock(core, [last, recover, after])).deep.eq([1, 1, 1]); // same second: the revision separates them
    for (const c of [last, after]) records.push((await core.getOperation(id, c.op)).passportId);
    const m = await core.getTheftMark(id, 0), covered = [];
    for (const x of records) { const p = await core.getPassport(x); expect(p.revokedAt).eq(0n); covered.push(p.issuedAt >= m.from && p.keyRevision <= m.lastRevision); }
    expect(covered).deep.eq([false, true, true, false]);
  });
  it('records a theft claim up to 90 days back, boundary included', async () => {
    const id = await register(core, { key: K, reserve: R }); await send(core, await build.changeWorking(core, { id, key: K, to: K2 }));
    const t = await now() + 200 * DAY, s = await rpc('evm_snapshot');
    for (const [theftFrom, ok] of [[t - 90 * DAY - 1, false], [t - 90 * DAY, true], [t - 90 * DAY + 1, true], [t, true], [t + 1, false]]) {
      const call = await build.recover(core, { id, key: R, to: K3, reserve: R2, theftFrom }), inner = await rpc('evm_snapshot');
      await at(t); if (!ok) await fails(call, 'InvalidTheftDate'); else {
        await send(core, call); const m = await core.getTheftMark(id, 0);
        expect([m.from, m.recordedAt, m.lastRevision]).deep.eq([BigInt(theftFrom), BigInt(t), 2n]); expect((await profile(id)).theftMarks).eq(1n);
      }
      await rpc('evm_revert', inner);
    }
    await rpc('evm_revert', s); await send(core, await build.recover(core, { id, key: R, to: K3, reserve: R2 })); expect((await profile(id)).theftMarks).eq(0n);
  });
  it('closes by the working key without a reserve key, otherwise only by the reserve key', async () => {
    const a = await register(core, { key: K }); await send(core, await build.close(core, { id: a, key: K }));
    const b = await register(core, { key: K, reserve: R });
    await fails(await build.close(core, { id: b, key: K }), 'KeyNotInForce'); await fails(await build.close(core, { id: b, key: R, nonce: 4 }), 'WrongNonce');
    await send(core, await build.close(core, { id: b, key: R, nonce: 0 }));
  });
  it('closure stops every action, a pending change and extension authorization; records stay', async () => {
    const id = await register(core, { key: K, reserve: R }), passport = await issue(core, { id, key: K }), before = await core.getPassport(passport);
    await send(core, await build.changeReserve(core, { id, key: K, to: R2 })); const { pendingId } = await profile(id);
    const digest = hash('extension'), can = () => core.isAuthorized(id, 1, K.signer, digest, K.sign(digest)); expect(await can()).eq(true);
    await send(core, await build.close(core, { id, key: R, nonce: 0 })); const closed = await now();
    for (const call of [await build.issue(core, { id, key: K }), await build.revoke(core, { id, key: K, passport }), await build.finalize(core, { id, key: K, passport }), await build.changeWorking(core, { id, key: K, to: K2 }),
      await build.changeReserve(core, { id, key: K, to: R2 }), await build.cancel(core, { id, key: K, requestId: pendingId }), await build.recover(core, { id, key: R, nonce: 1, to: K2, reserve: R2 }), await build.close(core, { id, key: R, nonce: 1 })]) await fails(call, 'ProfileIsClosed');
    await mineAt(closed + 40 * DAY); const p = await profile(id);
    expect([p.closedAt, p.pendingId, p.workingRevision, p.reserveRevision]).deep.eq([BigInt(closed), 0n, 0n, 0n]); expect(await can()).eq(false);
    expect(await core.getPassport(passport)).deep.eq(before); expect((await core.getKey(id, 0, 1)).until).eq(BigInt(closed));
  });
  it('answers history by the same rule, also for a change that took effect without a transaction', async () => {
    const id = await register(core, { key: K }), t0 = await now(); await send(core, await build.changeReserve(core, { id, key: K, to: R })); const T = await now() + 7 * DAY;
    await expect(core.getKey(id, 1, 1)).to.be.revertedWithCustomError(core, 'UnknownRevision');
    await mineAt(T + 5); const times = []; let key = K;
    for (let i = 2; i < 9; i++) { const to = eoa('h' + i); await at(T + i * HOUR); await send(core, await build.changeWorking(core, { id, key, rev: i - 1, to })); times.push([T + i * HOUR, to.hash, BigInt(i)]); key = to; }
    expect([...await core.getKeyAt(id, 1, T - 1)]).deep.eq([Z, 0n]); expect([...await core.getKeyAt(id, 1, T)]).deep.eq([R.hash, 1n]);
    expect([...await core.getKeyAt(id, 0, t0 - 1)]).deep.eq([Z, 0n]); expect([...await core.getKeyAt(id, 0, t0)]).deep.eq([K.hash, 1n]);
    for (const [t, h, rev] of times) { expect([...await core.getKeyAt(id, 0, t)]).deep.eq([h, rev]); expect((await core.getKeyAt(id, 0, t - 1)).revision).eq(rev - 1n); }
    const k = await core.getKey(id, 0, 2); expect([k.from, k.until]).deep.eq([BigInt(times[0][0]), BigInt(times[1][0])]);
    await expect(core.getKeyAt(id, 0, await now() + 1000)).to.be.revertedWithCustomError(core, 'FutureTime');
  });
});
