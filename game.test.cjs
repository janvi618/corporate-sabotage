'use strict';

// Behavioral coverage for the learning loop, content contract, and resumable state.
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
function select(state, quality = 'strong', correct = true) {
  const { v } = engine.current(state, cases);
  state.phase = 'act';
  state.diagnosisId = v.diagnoses.find(d => d.correct === correct).id;
  state.actionId = v.actions.find(a => a.quality === quality).id;
}
function checkState(state) {
  assert.ok(engine.valid(state, cases), 'state must remain resumable');
  assert.ok(engine.valid(copy(state), cases), 'JSON round-trip must remain resumable');
  assert.ok(state.progress >= 0 && state.progress <= 100, 'progress must remain bounded');
  assert.ok(state.trust >= 0 && state.trust <= 100, 'trust must remain bounded');
}
function finishCases(state, quality = 'strong', mistakes = []) {
  for (let i = 0; i < cases.length; i++) {
    assert.equal(state.caseIndex, i);
    const { v } = engine.current(state, cases);
    assert.ok(engine.inspect(state, v.evidence[0].id, cases));
    assert.ok(engine.inspect(state, v.evidence[1].id, cases));
    select(state, quality, !mistakes.includes(i));
    assert.ok(engine.commit(state, cases));
    assert.equal(state.history.length, i + 1);
    assert.equal(state.phase, 'feedback');
    checkState(state);
    assert.ok(engine.next(state, cases));
    checkState(state);
  }
  assert.equal(state.screen, 'transfer');
  assert.equal(state.transferIds.length, 3);
  assert.equal(new Set(state.transferIds).size, 3);
  return state;
}
function finishTransfer(state, correct = true) {
  for (let i = 0; i < 3; i++) {
    assert.equal(state.transferIndex, i);
    const c = cases[state.transferIds[i]];
    const option = c.transferOptions.findIndex(o => o.correct === correct);
    assert.ok(engine.answerTransfer(state, option, cases));
    assert.equal(state.transferAnswers.length, i + 1);
    assert.equal(state.transferAnswers[i].correct, correct);
    assert.ok(engine.nextTransfer(state));
    checkState(state);
  }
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

test('all 64 variant combinations reach results through six cases and three transfer questions', () => {
  for (let mask = 0; mask < 64; mask++) {
    const variants = cases.map((_, i) => (mask >>> i) & 1);
    const state = finishTransfer(finishCases(start(variants)));
    assert.equal(state.history.length, 6);
    assert.equal(state.transferAnswers.length, 3);
    assert.ok(state.history.every(h => h.diagnosisCorrect && h.quality === 'strong'));
    assert.ok(state.transferAnswers.every(a => a.correct));
    assert.ok(state.progress >= 65, `combination ${mask} must support a thriving strong strategy`);
    assert.ok(state.trust >= 50);
    assert.equal(engine.outcome(state), 'thriving');
  }
});

test('an action can be committed only once and its history is an independent snapshot', () => {
  const state = start();
  engine.inspect(state, 'work', cases);
  select(state);
  assert.ok(engine.commit(state, cases));
  const after = copy(state);
  assert.equal(engine.commit(state, cases), false);
  assert.deepEqual(state, after);
  state.opened.push('conversation');
  assert.deepEqual(state.history[0].opened, ['work']);
});

test('two distinct clues are allowed, while reopening is free and invalid clues cost nothing', () => {
  const state = start();
  const before = copy(state);
  assert.equal(engine.inspect(state, 'nonexistent-clue', cases), false);
  assert.deepEqual(state, before);
  assert.ok(engine.inspect(state, 'work', cases));
  assert.ok(engine.inspect(state, 'timeline', cases));
  const two = copy(state);
  assert.equal(engine.inspect(state, 'conversation', cases), false);
  assert.deepEqual(state, two);
  assert.ok(engine.inspect(state, 'work', cases));
  assert.equal(state.opened.length, 2);
  assert.equal(state.activeEvidence, 'work');
  state.phase = 'act';
  const acting = copy(state);
  assert.equal(engine.inspect(state, 'conversation', cases), false);
  assert.deepEqual(state, acting);
});

test('invalid or incomplete decisions cannot spend an action or change the simulation', () => {
  for (const field of ['diagnosisId', 'actionId']) {
    for (const bad of [null, 'not-a-real-choice']) {
      const state = start();
      select(state);
      state[field] = bad;
      const before = copy(state);
      assert.equal(engine.commit(state, cases), false);
      assert.deepEqual(state, before);
    }
  }
  const state = start();
  select(state);
  state.phase = 'investigate';
  const before = copy(state);
  assert.equal(engine.commit(state, cases), false);
  assert.deepEqual(state, before);
});

test('case transitions require feedback and reset evidence and selections', () => {
  const state = start();
  const before = copy(state);
  assert.equal(engine.next(state, cases), false);
  assert.deepEqual(state, before);
  engine.inspect(state, 'conversation', cases);
  select(state);
  engine.commit(state, cases);
  assert.ok(engine.next(state, cases));
  assert.equal(state.caseIndex, 1);
  assert.equal(state.phase, 'investigate');
  assert.deepEqual(state.opened, []);
  assert.equal(state.activeEvidence, null);
  assert.equal(state.diagnosisId, null);
  assert.equal(state.actionId, null);
});

test('transfer answers reject invalid choices and cannot be counted twice', () => {
  const state = finishCases(start());
  const before = copy(state);
  assert.equal(engine.answerTransfer(state, -1, cases), false);
  assert.equal(engine.answerTransfer(state, 3, cases), false);
  assert.deepEqual(state, before);
  assert.equal(engine.nextTransfer(state), false);
  assert.deepEqual(state, before);
  const c = cases[state.transferIds[0]];
  const option = c.transferOptions.findIndex(o => o.correct);
  assert.ok(engine.answerTransfer(state, option, cases));
  const answered = copy(state);
  assert.equal(engine.answerTransfer(state, option, cases), false);
  assert.deepEqual(state, answered);
});

test('saved state survives serialization and rejects corrupt core state', () => {
  const original = start([0, 1, 0, 1, 0, 1]);
  engine.inspect(original, 'work', cases);
  const resumed = copy(original);
  assert.ok(engine.valid(resumed, cases));
  assert.deepEqual(resumed, original);
  select(resumed);
  assert.ok(engine.commit(resumed, cases));
  assert.equal(resumed.history.length, 1);
  assert.equal(original.history.length, 0);
  const corruptions = [
    null, {}, { ...original, version: 999 }, { ...original, seed: NaN },
    { ...original, screen: 'unknown' }, { ...original, caseIndex: -1 },
    { ...original, caseIndex: 6 }, { ...original, variants: [0, 1] },
    { ...original, variants: [0, 1, 0, 1, 0, 2] },
    { ...original, history: null }, { ...original, opened: null },
    { ...original, progress: Infinity }, { ...original, trust: NaN }
  ];
  for (const corrupt of corruptions) assert.equal(engine.valid(corrupt, cases), false);
});

test('trust and progress clamp at their limits rather than exceeding the scale', () => {
  const high = start(); high.progress = 99; high.trust = 99;
  select(high); assert.ok(engine.commit(high, cases));
  assert.equal(high.progress, 100); assert.equal(high.trust, 100);
  const low = start(); low.progress = 0; low.trust = 0;
  select(low, 'weak'); assert.ok(engine.commit(low, cases));
  assert.equal(low.trust, 0); checkState(low);
});

test('practice prioritizes missed diagnoses and weaker actions before default topics', () => {
  const diagnosisMisses = finishCases(start(), 'strong', [1, 4]);
  assert.deepEqual(diagnosisMisses.transferIds.slice(0, 2), [1, 4]);
  assert.equal(new Set(diagnosisMisses.transferIds).size, 3);
  const actionMiss = start();
  for (let i = 0; i < 6; i++) {
    select(actionMiss, i === 3 ? 'mixed' : 'strong');
    engine.commit(actionMiss, cases); engine.next(actionMiss, cases);
  }
  assert.equal(actionMiss.transferIds[0], 3);
  const clean = finishCases(start());
  assert.deepEqual(clean.transferIds, [0, 2, 5]);
});

test('weak choices produce a different ending even when later transfer answers are correct', () => {
  const strong = finishTransfer(finishCases(start([0, 1, 0, 1, 0, 1])));
  const weak = finishTransfer(finishCases(start([0, 1, 0, 1, 0, 1]), 'weak', [0, 1, 2, 3, 4, 5]));
  assert.equal(engine.outcome(strong), 'thriving');
  assert.equal(engine.outcome(weak), 'stalled');
  assert.ok(strong.progress > weak.progress);
  assert.ok(strong.trust > weak.trust);
  assert.ok(weak.transferAnswers.every(a => a.correct), 'a learner can still recover in practice');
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
