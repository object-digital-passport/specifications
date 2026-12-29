import { expect } from 'chai';
import { DAY, at, build, deploy, eoa, event, now, register, relayer, rpc, send } from './helpers.js';
import { land as modelLand, send as modelSend, start, thief as modelThief, tick as modelTick } from './key-rules.mjs';

// Walks every state the approved model can reach (not a sample) and runs the real contract beside it. In each state
// the complete set of results of everything the holder of the working key can try must equal the model's set.
const same = o => JSON.stringify(Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : 1)));
export const compareWithModel = reserve => describe(`contract equals the key-rule model, ${reserve ? 'with' : 'without'} a reserve key`, () => {
  it('in every reachable state', async function () {
    this.timeout(600_000);
    const core = await deploy('ODPCorePrototype'), K = eoa('K'), R = eoa('R'), keys = new Map([[K.hash, { ...K, by: 'S' }], [R.hash, { ...R, by: 'H' }]]);
    let count = 0, sent = 0; const fresh = by => { const k = { ...eoa(`${by}${count++}`), by }; keys.set(k.hash, k); return k; };
    const id = await register(core, { key: K, reserve: reserve ? R : undefined }); let time = await now();
    const attempt = async call => { sent++; await at(time); try { return await send(core, call, relayer, { gasLimit: 2_000_000 }); } catch (e) { if (!/revert/i.test(e.message)) throw e; return null; } };
    // x: what the contract does not store: the signed transaction in flight and who closed the profile
    async function project(x) {
      const p = await core.getProfile(id), closed = p.closedAt !== 0n; let captured = false, last = {};
      for (const role of [0, 1]) for (let rev = 1; ; rev++) { let k; try { k = await core.getKey(id, role, rev); } catch { break; } last[role] = keys.get(k.signerHash).by; if (role === 0 && last[0] === 'T') captured = true; }
      return { ctrl: last[0], res: last[1] ?? 'N', pend: p.pendingId ? { k: p.pendingRole ? 'res' : 'rot', by: keys.get(p.pendingKey).by, left: (Number(p.pendingEffectiveAt) - time) / DAY } : null, tx: x.tx?.kind ?? null, closed: closed ? x.closed : null, captured };
    }
    const norm = s => same({ ...s, pend: s.pend && { k: s.pend.k, by: s.pend.by, left: s.pend.left } });
    async function thiefCalls() {
      const p = await core.getProfile(id), w = keys.get(p.workingKey), r = keys.get(p.reserveKey), calls = [];
      if (w && w.by !== 'H') { const o = { id, key: w, rev: p.workingRevision };
        calls.push(await build.changeWorking(core, { ...o, to: fresh('T') }), await build.changeReserve(core, { ...o, to: fresh('T') }), await build.close(core, o), await build.cancel(core, { ...o, requestId: p.pendingId }));
        if (!p.pendingId) calls.pop(); }
      if (r?.by === 'T') calls.push(await build.close(core, { id, key: r, rev: p.reserveRevision, nonce: p.reserveNonce }));
      if (p.pendingId && keys.get(p.pendingKey).by === 'T') calls.push(await build.changeWorking(core, { id, key: keys.get(p.pendingKey), rev: p.workingRevision + 1n, to: fresh('T') })); // too early: must fail
      return calls;
    }
    async function authorCall(kind) {
      const p = await core.getProfile(id);
      return { kind, call: kind === 'rec' ? await build.recover(core, { id, key: keys.get(p.reserveKey), rev: p.reserveRevision, nonce: p.reserveNonce, to: fresh('H'), reserve: fresh('H') }) : await build.close(core, { id, key: K, rev: p.workingRevision }) };
    }
    // Model order of a day: thief, clock, thief, landing of yesterday's transaction, optional new sending. Every step is a separate edge here.
    const seen = new Set();
    async function visit(model, x) {
      const label = norm(model); expect(norm(await project(x)), 'state').eq(label); if (seen.has(label)) return; seen.add(label);
      const edge = async (next, run) => { const s = await rpc('evm_snapshot'), t = time, y = await run(); await visit(next, y); time = t; await rpc('evm_revert', s); };
      // 1. Thief: compare complete sets of results.
      const expected = new Map(modelThief(model, {}).map(s => [norm(s), s])), got = new Map();
      for (const call of model.closed ? [] : await thiefCalls()) { const s = await rpc('evm_snapshot'); if (await attempt(call)) { const y = { ...x, closed: call.method === 'closeProfile' ? 'T' : x.closed }; got.set(norm(await project(y)), [call, y]); } await rpc('evm_revert', s); }
      expect([...got.keys()].sort(), 'moves from ' + label).deep.eq([...expected.keys()].sort());
      for (const [k, [call, y]] of got) await edge(expected.get(k), async () => { await attempt(call); return y; });
      // 2. Clock. 3. Landing of the transaction signed earlier. 4. A new author's transaction.
      if (!model.closed) await edge(modelTick(model), async () => { time += DAY; await at(time); await rpc('evm_mine'); return x; });
      if (model.tx) await edge(modelLand(model), async () => { const ok = await attempt(x.tx.call); return { tx: null, closed: x.closed ?? (ok && x.tx.kind === 'close' ? 'H' : null) }; });
      const sendState = modelSend(model); if (norm(sendState) !== label) await edge(sendState, async () => ({ ...x, tx: await authorCall(sendState.tx) }));
    }
    await visit(start(reserve), { tx: null, closed: null });
    console.log(`      ${seen.size} states, ${sent} contract calls`); expect(seen.size).greaterThan(reserve ? 100 : 20);
  });
});
