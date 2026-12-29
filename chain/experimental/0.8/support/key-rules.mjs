// Copy of the approved key-rule model; changes: transitions exported for the comparison with the contract, version label in the next line.
// Exhaustive check of the proposed 0.8 profile-key rules. Unit: one day. No cryptography, no gas, no network.
// The thief holds the working key K. The author also holds K, and the reserve R if one was set.
// Author's transactions land one day after they are sent; the thief acts any number of times in between.
// Every thief move is optional, before and after the author's transaction lands, so both orders are covered.
import assert from 'node:assert/strict';
const SHORT = 7, LONG = 30, HORIZON = 80;
// ctrl: who can use the working key: 'S' both, 'H' author only, 'T' thief only. res: 'N' none, 'H' author, 'T' thief
// pend: the single pending request; tx: author's transaction in flight ('rec' | 'close' | 'stale'); captured: thief ever had sole control
export const start = reserve => ({ ctrl: 'S', res: reserve ? 'H' : 'N', pend: null, tx: null, closed: null, captured: false });
const uniq = a => [...new Map(a.map(s => [JSON.stringify(s), s])).values()];
export const apply = (s, p) => p.k === 'rot'
  ? { ...s, ctrl: p.by, pend: null, captured: s.captured || p.by === 'T' }
  : { ...s, res: p.by, pend: null };
export function thief(s, rules) {
  if (s.closed || !(s.ctrl === 'S' || s.ctrl === 'T')) return [];
  const out = [];
  if (s.res === 'N') {
    if (!s.pend) for (const k of ['rot', 'res']) out.push(rules.noDelay ? apply(s, { k, by: 'T' }) : { ...s, pend: { k, by: 'T', left: SHORT } });
    out.push({ ...s, closed: 'T', pend: null });
  } else {
    const r = apply(s, { k: 'rot', by: 'T' });                                        // K replaces K at once and drops the request
    out.push(rules.recoveryTiedToWorkingKey && s.tx === 'rec' ? { ...r, tx: 'stale' } : r);
    if (!s.pend) out.push({ ...s, pend: { k: 'res', by: 'T', left: LONG } });         // K replaces R after LONG
    if (s.res === 'T') out.push({ ...s, closed: 'T', pend: null });
  }
  if (s.pend) out.push({ ...s, pend: null });
  return out;
}
function closure(states, rules) {
  const seen = new Map(states.map(s => [JSON.stringify(s), s])), q = [...seen.values()];
  while (q.length) for (const n of thief(q.pop(), rules)) { const k = JSON.stringify(n); if (!seen.has(k)) { seen.set(k, n); q.push(n); } }
  return [...seen.values()];
}
export const send = s => s.closed || s.tx ? s : s.res === 'H' ? { ...s, tx: 'rec' } : s.ctrl === 'S' ? { ...s, tx: 'close' } : s;
export function land(s) {                                                                    // accepted only if the key is still in force
  const t = { ...s, tx: null };
  if (s.closed) return t;
  if (s.tx === 'rec' && s.res === 'H') return { ...t, ctrl: 'H', pend: null };        // new K and new R in one operation
  if (s.tx === 'close' && s.ctrl === 'S' && s.res !== 'T') return { ...t, closed: 'H', pend: null };
  return t;
}
export const tick = s => !s.pend ? s : s.pend.left > 1 ? { ...s, pend: { ...s.pend, left: s.pend.left - 1 } } : apply(s, s.pend); // in force at T, no transaction
export function run(reserve, every, rules = {}) {
  const results = new Set();
  for (let phase = 0; phase < every; phase++) {
    let st = [start(reserve)];
    for (let d = 0; d < HORIZON; d++) {
      st = uniq(closure(st, rules).map(tick));                                        // thief first, then the clock
      st = uniq(closure(st, rules).map(land));                                        // thief again, then yesterday's transaction
      if (d % every === phase) st = uniq(st.map(send));
    }
    for (const s of st) results.add(s.res === 'T' || (s.ctrl === 'T' && s.res !== 'H') ? 'THIEF'
      : s.closed ? `closed by ${s.closed === 'H' ? 'author' : 'thief'}${s.captured ? ' after capture' : ''}`
      : s.ctrl === 'H' ? 'author' : 'thief still in control');
  }
  return [...results].sort();
}
const limit = (reserve, rules) => { let n = 0; for (let e = 1; e <= 35; e++) { if (run(reserve, e, rules).includes('THIEF')) break; n = e; } return n; };
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const withR = limit(true), noR = limit(false);
  console.log('reserve set:    longest safe interval between looks, days:', withR, run(true, withR), '| next:', run(true, withR + 1));
  console.log('no reserve:     longest safe interval between looks, days:', noR, run(false, noR), '| next:', run(false, noR + 1));
  const tied = run(true, 1, { recoveryTiedToWorkingKey: true }), naive = run(false, 1, { noDelay: true });
  console.log('recovery tied to working-key revision, daily looks:', tied);
  console.log('no reserve and no delay, daily looks:', naive);
  assert(withR >= 27 && withR < 30); assert(noR >= 5 && noR < 7);
  assert(!run(false, noR).some(x => /after capture|THIEF/.test(x)));
  assert(tied.includes('thief still in control')); assert.deepEqual(run(true, 1), ['author']); assert(naive.includes('THIEF'));
  console.log('ok');
}
