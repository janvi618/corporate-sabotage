'use strict';

// Behavioral coverage for the conversation edition: the content contract, the
// one-room-at-a-time flow, and the resumable state it shares with the office.
// Run: node tests/game.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/cases.js'), 'utf8'), sandbox, { filename: 'cases.js' });
const cases = JSON.parse(JSON.stringify(sandbox.window.GAME_CASES));
const engine = require(path.join(root, 'docs/engine.js'));
const stakes = require(path.join(root, 'docs/stakes.js'));
const link = { from: 'yuki', to: 'dee' };
let checks = 0;

function test(name, fn) {
  try { fn(); checks++; console.log(`PASS ${name}`); }
  catch (err) { console.error(`FAIL ${name}`); throw err; }
}
function copy(value) { return JSON.parse(JSON.stringify(value)); }
function start(variants) {
  const state = engine.fresh(21);
  state.screen = 'play';
  if (variants) state.variants = [...variants];
  return state;
}
function checkState(state) {
  assert.ok(engine.valid(state, cases), 'state must remain resumable');
  assert.ok(engine.valid(copy(state), cases), 'JSON round-trip must remain resumable');
  assert.ok(state.progress >= 0 && state.progress <= 100, 'progress must remain bounded');
  assert.ok(state.trust >= 0 && state.trust <= 100, 'trust must remain bounded');
}
function unchanged(state, fn, message) {
  const before = copy(state);
  assert.equal(!!fn(), false, message);
  assert.deepEqual(copy(state), before, message);
}
// Reads the free sources, then makes the chosen reading and response.
function decide(state, quality = 'strong', correct = true) {
  const { v, e } = engine.current(state, cases);
  if (quality === 'forced') { assert.ok(engine.force(state, cases)); return; }
  for (const x of v.evidence) engine.inspect(state, x.id, cases);
  assert.ok(e.opened.length >= 1);
  assert.ok(engine.toDiagnosis(state, cases));
  state.pickDiagnosis = v.diagnoses.find(d => d.correct === correct).id;
  assert.ok(engine.chooseDiagnosis(state, cases));
  state.pickAction = v.actions.find(a => a.quality === quality).id;
  assert.ok(engine.commit(state, cases));
}
// Plays the six rooms. `plan(i)` returns [quality, correct]; `mid` chooses at the midpoint.
function finishCases(state, plan = () => ['strong', true], mid = 'stand') {
  let guard = 0;
  while (state.screen === 'play' || state.screen === 'midpoint') {
    assert.ok(guard++ < 20, 'the visit must end');
    if (state.screen === 'midpoint') { assert.ok(engine.midChoose(state, state.mid.offer !== null ? mid : 'stand', cases)); checkState(state); continue; }
    const [quality, correct] = plan(state.caseIndex);
    decide(state, quality, correct);
    assert.equal(engine.current(state, cases).e.phase, 'feedback');
    checkState(state);
    assert.ok(engine.next(state, cases));
    checkState(state);
  }
  assert.equal(state.screen, 'board');
  assert.equal(state.history.length, 6);
  return state;
}
function finishBoard(state, { lead = 0, stance, correct = true } = {}) {
  assert.ok(engine.boardLead(state, lead)); checkState(state);
  assert.ok(engine.boardStance(state, stance || (state.board.challenge >= 0 ? 'level' : 'plain'))); checkState(state);
  const option = cases[state.board.transferId].transferOptions.findIndex(o => o.correct === correct);
  assert.ok(engine.boardAnswer(state, option, cases)); checkState(state);
  assert.ok(engine.finish(state)); checkState(state);
  assert.equal(state.screen, 'results');
  assert.ok(Number.isFinite(Date.parse(state.completedAt)));
  return state;
}

test('six distinct cases contain twelve complete, playable variants', () => {
  assert.equal(cases.length, 6);
  assert.equal(new Set(cases.map(c => c.id)).size, 6);
  assert.equal(new Set(cases.map(c => c.pattern)).size, 6);
  let variants = 0;
  for (const c of cases) {
    for (const key of ['id', 'name', 'role', 'department', 'location', 'portrait', 'pattern', 'opening', 'mission', 'takeaway', 'transferQuestion']) {
      assert.equal(typeof c[key], 'string', `${c.id}.${key}`);
      assert.ok(c[key].trim(), `${c.id}.${key} must not be empty`);
    }
    assert.equal(c.variants.length, 2);
    assert.deepEqual(c.variants.map(v => v.kind), ['pattern', 'constraint']);
    assert.equal(c.transferOptions.length, 3);
    assert.equal(c.transferOptions.filter(o => o.correct).length, 1);
    c.transferOptions.forEach(o => assert.ok(o.label && o.why));
    for (const v of c.variants) {
      variants++;
      assert.ok(v.brief);
      assert.equal(v.evidence.length, 3);
      assert.deepEqual(v.evidence.map(e => e.id).sort(), ['conversation', 'timeline', 'work']);
      v.evidence.forEach(e => assert.ok(e.label && e.title && e.text));
      assert.equal(v.diagnoses.length, 3);
      assert.equal(v.diagnoses.filter(d => d.correct).length, 1);
      assert.equal(new Set(v.diagnoses.map(d => d.id)).size, 3);
      v.diagnoses.forEach(d => assert.ok(d.label && d.why));
      assert.equal(v.actions.length, 4);
      assert.equal(new Set(v.actions.map(a => a.id)).size, 4);
      assert.equal(v.actions.filter(a => a.quality === 'strong').length, 1);
      assert.ok(v.actions.some(a => a.quality === 'weak'));
      assert.ok(v.actions.some(a => a.quality === 'mixed'));
      for (const a of v.actions) {
        assert.ok(a.label && a.detail && a.outcome && a.title && a.lesson);
        assert.ok(['strong', 'mixed', 'weak'].includes(a.quality));
        assert.ok(Number.isInteger(a.effects.progress));
        assert.ok(Number.isInteger(a.effects.trust));
        assert.ok(a.effects.progress >= 0 && a.effects.progress <= 17);
        assert.ok(a.effects.trust >= -8 && a.effects.trust <= 6);
        if (a.quality === 'strong') {
          assert.ok(a.effects.progress >= 12);
          assert.ok(a.effects.trust >= 3);
        }
      }
    }
  }
  assert.equal(variants, 12);
});

test('all 64 variant combinations reach results through six rooms, the midpoint and the board', () => {
  for (let mask = 0; mask < 64; mask++) {
    const variants = cases.map((_, i) => (mask >>> i) & 1);
    const state = finishBoard(finishCases(start(variants)));
    assert.equal(state.history.length, 6);
    assert.ok(state.history.every(h => h.diagnosisCorrect && h.quality === 'strong'));
    assert.equal(state.board.transferAnswer.correct, true);
    assert.ok(state.mid && state.mid.seen, 'the midpoint was shown');
    assert.ok(state.progress >= 65, `combination ${mask} must support a thriving strong strategy`);
    assert.ok(state.trust >= 50);
    assert.equal(engine.outcome(state), 'thriving');
  }
});

test('a response can be committed only once and its record is an independent snapshot', () => {
  const state = start();
  decide(state);
  unchanged(state, () => engine.commit(state, cases), 'a second commit');
  unchanged(state, () => engine.force(state, cases), 'an order after a decision');
  const record = copy(state.history[0]);
  state.pickAction = 'something-else';
  assert.deepEqual(state.history[0], record);
});

test('two sources are free, a third must be pressed for, and invalid sources cost nothing', () => {
  const state = start();
  unchanged(state, () => engine.inspect(state, 'nonexistent-clue', cases), 'unknown source');
  assert.ok(engine.inspect(state, 'work', cases));
  assert.ok(engine.inspect(state, 'timeline', cases));
  unchanged(state, () => engine.inspect(state, 'conversation', cases), 'the third is not free');
  assert.ok(engine.inspect(state, 'work', cases), 'reopening is free');
  assert.equal(state.activeEvidence, 'work');
  assert.equal(engine.current(state, cases).e.opened.length, 2);
  assert.ok(engine.inspect(state, 'conversation', cases, true), 'pressing opens it');
  assert.ok(engine.toDiagnosis(state, cases));
  unchanged(state, () => engine.inspect(state, 'work', cases), 'sources close once diagnosing');
  const { v } = engine.current(state, cases);
  state.pickDiagnosis = v.diagnoses[0].id; assert.ok(engine.chooseDiagnosis(state, cases));
  state.pickAction = v.actions[0].id; assert.ok(engine.commit(state, cases));
  assert.equal(state.history[0].paid, 1);
  assert.equal(state.trust, stakes.RULES.startTrust + v.actions[0].effects.trust - stakes.RULES.peek);
  checkState(state);
});

test('invalid or incomplete decisions cannot spend a response or change the simulation', () => {
  const state = start();
  const { v } = engine.current(state, cases);
  unchanged(state, () => engine.toDiagnosis(state, cases), 'nothing read');
  engine.inspect(state, 'work', cases); engine.inspect(state, 'timeline', cases);
  assert.ok(engine.toDiagnosis(state, cases));
  for (const bad of [null, 'not-a-real-choice']) { state.pickDiagnosis = bad; unchanged(state, () => engine.chooseDiagnosis(state, cases), `diagnosis ${bad}`); }
  unchanged(state, () => engine.commit(state, cases), 'no response while diagnosing');
  state.pickDiagnosis = v.diagnoses[0].id; assert.ok(engine.chooseDiagnosis(state, cases));
  for (const bad of [null, 'not-a-real-choice']) { state.pickAction = bad; unchanged(state, () => engine.commit(state, cases), `action ${bad}`); }
  assert.ok(engine.backToDiagnosis(state, cases));
  assert.equal(engine.current(state, cases).e.phase, 'diagnose');
  assert.ok(engine.backToEvidence(state, cases));
  assert.equal(engine.current(state, cases).e.phase, 'investigate');
  checkState(state);
});

test('moving on requires a decision and clears the selections for the next room', () => {
  const state = start();
  unchanged(state, () => engine.next(state, cases), 'no decision yet');
  decide(state);
  assert.ok(engine.next(state, cases));
  assert.equal(state.caseIndex, 1);
  assert.equal(engine.current(state, cases).e.phase, 'investigate');
  assert.deepEqual(engine.current(state, cases).e.opened, []);
  assert.deepEqual([state.activeEvidence, state.pickDiagnosis, state.pickAction], [null, null, null]);
});

test('pulling rank needs no reading and puts the result on paper', () => {
  const state = start();
  assert.ok(engine.force(state, cases));
  assert.equal(state.history[0].quality, 'forced');
  assert.equal(state.progress, stakes.RULES.pressure.progress);
  assert.equal(state.trust, stakes.RULES.startTrust + stakes.RULES.pressure.trust);
  assert.equal(engine.score(state).real, 0);
  checkState(state);
  const all = finishBoard(finishCases(start(), () => ['forced', false]), { stance: 'defend' });
  assert.equal(all.progress, 0, 'six orders hold nothing once trust is gone');
  assert.equal(engine.outcome(all), 'stalled');
});

test('the midpoint interrupts after the third decision, and a decision can be reopened once', () => {
  const state = start();
  decide(state, 'weak', false); assert.ok(engine.next(state, cases));
  decide(state); assert.ok(engine.next(state, cases));
  decide(state); assert.ok(engine.next(state, cases));
  assert.equal(state.screen, 'midpoint');
  assert.equal(state.mid.offer, 0);
  checkState(state);
  const stood = copy(state);
  assert.ok(engine.midChoose(stood, 'stand', cases));
  assert.deepEqual([stood.screen, stood.caseIndex, stood.mid.choice], ['play', 3, 'stand']);
  assert.ok(engine.midChoose(state, 'reopen', cases));
  assert.deepEqual([state.screen, state.caseIndex, state.history.length], ['play', 0, 2]);
  assert.equal(engine.current(state, cases).e.opened.length, 3, 'everything is open the second time');
  checkState(state);
  decide(state);
  assert.equal(state.history.at(-1).reopened, true);
  assert.ok(engine.next(state, cases));
  assert.deepEqual([state.screen, state.caseIndex], ['play', 3], 'play resumes at the next undecided room');
  finishBoard(finishCases(state));
  assert.equal(engine.outcome(state), 'thriving');
});

test('what one room says can be put to the next, for free', () => {
  const state = start();
  unchanged(state, () => engine.linkOpen(state, link, cases), 'not in the first room');
  decide(state); assert.ok(engine.next(state, cases));
  assert.ok(engine.linkAvailable(state, link, cases));
  assert.ok(engine.linkOpen(state, link, cases));
  assert.equal(state.activeEvidence, 'link');
  assert.deepEqual(engine.current(state, cases).e.opened, []);
  checkState(state);
});

test('the board runs in order and each answer is counted once', () => {
  const state = finishCases(start(), i => [i === 2 ? 'weak' : 'strong', i !== 2]);
  assert.equal(state.board.challenge, 2);
  unchanged(state, () => engine.boardStance(state, 'level'), 'lead first');
  unchanged(state, () => engine.boardAnswer(state, 0, cases), 'no question yet');
  unchanged(state, () => engine.finish(state), 'nothing answered');
  assert.ok(engine.boardLead(state, 0));
  unchanged(state, () => engine.boardLead(state, 1), 'one lead');
  unchanged(state, () => engine.boardStance(state, 'round'), 'wrong kind of answer');
  assert.ok(engine.boardStance(state, 'defend'));
  unchanged(state, () => engine.boardAnswer(state, -1, cases));
  unchanged(state, () => engine.boardAnswer(state, 3, cases));
  assert.ok(engine.boardAnswer(state, 0, cases));
  unchanged(state, () => engine.boardAnswer(state, 1, cases), 'one answer');
  assert.ok(engine.finish(state));
  unchanged(state, () => engine.finish(state));
  checkState(state);
});

test('saved state survives serialization and rejects corrupt core state', () => {
  const original = start([0, 1, 0, 1, 0, 1]);
  engine.inspect(original, 'work', cases);
  const resumed = copy(original);
  assert.ok(engine.valid(resumed, cases));
  assert.deepEqual(resumed, copy(original));
  decide(resumed);
  assert.equal(resumed.history.length, 1);
  assert.equal(original.history.length, 0);
  const corruptions = [
    null, {}, { ...original, version: 999 }, { ...original, classic: 1 }, { ...original, seed: NaN },
    { ...original, screen: 'unknown' }, { ...original, screen: 'board' }, { ...original, screen: 'results' }, { ...original, screen: 'midpoint' },
    { ...original, caseIndex: -1 }, { ...original, caseIndex: 6 }, { ...original, variants: [0, 1] },
    { ...original, variants: [0, 1, 0, 1, 0, 2] }, { ...original, history: null }, { ...original, encounters: null },
    { ...original, pickAction: 7 }, { ...original, progress: Infinity }, { ...original, trust: NaN }, { ...original, trust: 71 }
  ];
  for (const corrupt of corruptions) assert.equal(engine.valid(corrupt, cases), false);
  assert.doesNotThrow(() => engine.valid({ classic: engine.VERSION, get version() { throw new Error('hostile'); } }, cases));
});

test('trust and progress stay within the scale however the visit goes', () => {
  const high = finishBoard(finishCases(start()));
  assert.ok(high.progress <= 100 && high.trust === 100);
  const low = finishCases(start(), i => [i < 5 ? 'forced' : 'weak', false]);
  assert.equal(low.trust, 0);
  checkState(low);
});

test('the new situation prioritizes missed diagnoses and weaker responses before default topics', () => {
  const diagnosisMiss = finishCases(start(), i => ['strong', i !== 4]);
  assert.equal(diagnosisMiss.board.transferId, 4);
  const actionMiss = finishCases(start(), i => [i === 3 ? 'mixed' : 'strong', true]);
  assert.equal(actionMiss.board.transferId, 3);
  assert.equal(actionMiss.board.challenge, 3);
  const clean = finishCases(start());
  assert.equal(clean.board.transferId, 0);
  assert.equal(clean.board.challenge, -1);
});

test('weak choices produce a different ending even when the new situation is answered well', () => {
  const strong = finishBoard(finishCases(start([0, 1, 0, 1, 0, 1])));
  const weak = finishBoard(finishCases(start([0, 1, 0, 1, 0, 1]), () => ['weak', false]));
  assert.equal(engine.outcome(strong), 'thriving');
  assert.equal(engine.outcome(weak), 'stalled');
  assert.ok(strong.progress > weak.progress);
  assert.ok(strong.trust > weak.trust);
  assert.equal(weak.board.transferAnswer.correct, true, 'a learner can still recover in practice');
});

test('100 seeded starts each include three pattern cases and three genuine constraints', () => {
  const seen = new Set();
  for (let seed = 0; seed < 100; seed++) {
    const state = engine.fresh(seed);
    assert.equal(state.variants.filter(x => x === 0).length, 3);
    assert.equal(state.variants.filter(x => x === 1).length, 3);
    assert.deepEqual(state.variants, engine.fresh(seed).variants, 'seeded starts must be reproducible');
    seen.add(state.variants.join(''));
    checkState(state);
  }
  assert.ok(seen.size > 1, 'replays must vary');
});

console.log(`\n${checks} behavioral checks passed, including all 64 scenario combinations.`);
