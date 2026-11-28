'use strict';

// Behavioral tests of the browser-loaded, free-order learning-session engine.
// Run: node --test tests/office.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
for (const file of ['cases.js', 'office-session.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs', file), 'utf8'), sandbox, { filename: file });
}
const engine = sandbox.window.OfficeSession;
const copy = value => JSON.parse(JSON.stringify(value));
const cases = copy(sandbox.window.GAME_CASES);
const numbers = [0, 1, 2, 3, 4, 5];

function start(variants, seed = 21) {
  const state = copy(engine.fresh(seed));
  state.started = true;
  if (variants) state.variants = [...variants];
  return state;
}
function variant(state, i) { return cases[i].variants[state.variants[i]]; }
function choices(state, i, quality = 'strong', correct = true) {
  const v = variant(state, i);
  return { v, diagnosis: v.diagnoses.find(d => d.correct === correct), action: v.actions.find(a => a.quality === quality) };
}
function prepare(state, i, quality = 'strong', correct = true) {
  const found = choices(state, i, quality, correct);
  assert.equal(engine.inspect(state, i, found.v.evidence[0].id, cases), true);
  assert.equal(engine.inspect(state, i, found.v.evidence[1].id, cases), true);
  assert.equal(engine.diagnose(state, i, found.diagnosis.id, cases), true);
  return found;
}
function playRoom(state, i, quality = 'strong', correct = true) {
  const found = prepare(state, i, quality, correct);
  assert.equal(engine.commit(state, i, found.action.id, cases), true);
  return found;
}
function finishRooms(state, order = numbers, decisions = {}) {
  for (const i of order) {
    const decision = decisions[i] || {};
    playRoom(state, i, decision.quality || 'strong', decision.correct !== false);
  }
  assert.equal(engine.startReview(state), true);
  return state;
}
function completeReview(state, answers = [true, true, true]) {
  for (let i = 0; i < 3; i++) {
    assert.equal(state.reviewIndex, i);
    const c = cases[state.reviewIds[i]];
    const option = c.transferOptions.findIndex(o => o.correct === answers[i]);
    assert.equal(engine.answerReview(state, option, cases), true);
    assert.equal(state.reviewAnswers[i].correct, answers[i]);
    assert.equal(engine.nextReview(state), true);
  }
  assert.equal(state.finished, true);
  assert.ok(Number.isFinite(Date.parse(state.completedAt)));
  return state;
}
function resumable(state, context = '') {
  assert.equal(engine.valid(state, cases), true, context);
  assert.equal(engine.valid(copy(state), cases), true, `JSON round trip: ${context}`);
  assert.ok(state.progress >= 0 && state.progress <= 100, `bounded progress: ${context}`);
  assert.ok(state.trust >= 0 && state.trust <= 100, `bounded trust: ${context}`);
}
function rejectedWithoutMutation(state, fn, message = '') {
  const before = copy(state);
  assert.equal(fn(), false, message);
  assert.deepEqual(copy(state), before, `rejection must not mutate state: ${message}`);
}
function* permutations(list) {
  if (!list.length) { yield []; return; }
  for (let i = 0; i < list.length; i++) {
    for (const tail of permutations(list.slice(0, i).concat(list.slice(i + 1)))) yield [list[i], ...tail];
  }
}
const orders = [...permutations(numbers)];

test('browser export exists and 1,000 deterministic starts balance three patterns with three real constraints', () => {
  assert.ok(engine);
  const seen = new Set();
  for (let seed = 0; seed < 1000; seed++) {
    const a = copy(engine.fresh(seed));
    assert.deepEqual(a, copy(engine.fresh(seed)), `seed ${seed} is reproducible`);
    assert.equal(a.variants.filter(v => v === 0).length, 3);
    assert.equal(a.variants.filter(v => v === 1).length, 3);
    assert.equal(a.encounters.length, 6);
    assert.equal(a.progress, 0);
    assert.equal(a.trust, 70);
    assert.equal(a.started, false);
    seen.add(a.variants.join(''));
    resumable(a);
  }
  assert.ok(seen.size > 1, 'replaying must vary the cases');
  const a = start(), b = start();
  engine.inspect(a, 4, 'work', cases);
  assert.deepEqual(b.encounters.map(e => e.opened), Array.from({ length: 6 }, () => []), 'fresh sessions cannot share mutable clue arrays');
});

test('all 64 variant combinations complete in all 720 room orders (46,080 sessions)', () => {
  assert.equal(orders.length, 720);
  for (let mask = 0; mask < 64; mask++) {
    const variants = numbers.map(i => (mask >>> i) & 1);
    const strong = numbers.map(i => cases[i].variants[variants[i]].actions.find(a => a.quality === 'strong'));
    const expectedProgress = Math.min(100, strong.reduce((sum, action) => sum + action.effects.progress, 0));
    const expectedTrust = Math.min(100, 70 + strong.reduce((sum, action) => sum + action.effects.trust, 0));
    for (const order of orders) {
      const state = completeReview(finishRooms(start(variants), order));
      const context = `variants=${mask}; order=${order.join('')}`;
      assert.equal(state.history.length, 6, context);
      assert.deepEqual(state.history.map(h => h.caseIndex), order, context);
      assert.ok(state.history.every(h => h.diagnosisCorrect && h.quality === 'strong'), context);
      assert.equal(state.progress, expectedProgress, context);
      assert.equal(state.trust, expectedTrust, context);
      assert.equal(engine.outcome(state), 'strong', context);
      assert.equal(state.reviewAnswers.length, 3, context);
      assert.ok(state.reviewAnswers.every(a => a.correct), context);
      assert.equal(engine.valid(state, cases), true, context);
    }
  }
});

test('rooms retain independent investigations and can be resumed or completed in any order', () => {
  const state = start();
  assert.equal(engine.inspect(state, 5, 'conversation', cases), true);
  assert.equal(engine.inspect(state, 1, 'timeline', cases), true);
  assert.equal(engine.inspect(state, 5, 'work', cases), true);
  assert.deepEqual(state.encounters[1].opened, ['timeline']);
  const resumed = copy(state);
  const fifth = choices(resumed, 5);
  assert.equal(engine.diagnose(resumed, 5, fifth.diagnosis.id, cases), true);
  assert.equal(engine.commit(resumed, 5, fifth.action.id, cases), true);
  playRoom(resumed, 3);
  assert.deepEqual(resumed.history.map(h => h.caseIndex), [5, 3]);
  assert.deepEqual(resumed.encounters[1].opened, ['timeline']);
  assert.equal(state.history.length, 0, 'resuming a serialized save does not mutate the source object');
  resumable(resumed);
});

test('each room allows two distinct clues; reopening is free and invalid or third clues do nothing', () => {
  for (const i of numbers) {
    const state = start();
    for (const id of [null, undefined, '', 'missing', '__proto__', 0]) {
      rejectedWithoutMutation(state, () => engine.inspect(state, i, id, cases), `room ${i}, clue ${String(id)}`);
    }
    assert.equal(engine.inspect(state, i, 'work', cases), true);
    assert.equal(engine.inspect(state, i, 'work', cases), true);
    assert.deepEqual(state.encounters[i].opened, ['work']);
    assert.equal(engine.inspect(state, i, 'conversation', cases), true);
    assert.equal(engine.inspect(state, i, 'work', cases), true);
    rejectedWithoutMutation(state, () => engine.inspect(state, i, 'timeline', cases));
    assert.deepEqual(state.encounters[i].opened, ['work', 'conversation']);
    assert.equal(state.progress, 0);
    assert.equal(state.trust, 70);
    resumable(state);
  }
});

test('diagnosis and action are gated by evidence and phase, and every room can score only once', () => {
  for (const i of numbers) {
    const state = start();
    const { diagnosis, action } = choices(state, i);
    rejectedWithoutMutation(state, () => engine.commit(state, i, action.id, cases));
    rejectedWithoutMutation(state, () => engine.diagnose(state, i, diagnosis.id, cases));
    engine.inspect(state, i, 'work', cases);
    rejectedWithoutMutation(state, () => engine.diagnose(state, i, diagnosis.id, cases));
    engine.inspect(state, i, 'timeline', cases);
    rejectedWithoutMutation(state, () => engine.commit(state, i, action.id, cases));
    for (const bad of [null, undefined, '', 'missing', 0]) {
      rejectedWithoutMutation(state, () => engine.diagnose(state, i, bad, cases));
    }
    assert.equal(engine.diagnose(state, i, diagnosis.id, cases), true);
    rejectedWithoutMutation(state, () => engine.inspect(state, i, 'conversation', cases));
    rejectedWithoutMutation(state, () => engine.diagnose(state, i, diagnosis.id, cases));
    for (const bad of [null, undefined, '', 'missing', 0]) {
      rejectedWithoutMutation(state, () => engine.commit(state, i, bad, cases));
    }
    assert.equal(engine.commit(state, i, action.id, cases), true);
    rejectedWithoutMutation(state, () => engine.commit(state, i, action.id, cases));
    rejectedWithoutMutation(state, () => engine.diagnose(state, i, diagnosis.id, cases));
    rejectedWithoutMutation(state, () => engine.inspect(state, i, 'work', cases));
    assert.equal(state.history.length, 1);
    assert.equal(state.progress, action.effects.progress);
    assert.equal(state.trust, 70 + action.effects.trust);
    assert.notEqual(state.history[0].effects, action.effects, 'history owns its effect snapshot');
    resumable(state);
  }
});

test('invalid room indexes reject safely without creating an unsavable history', () => {
  const invalid = [-1, 6, 0.5, NaN, Infinity, null, undefined, '0', 'length', '__proto__', {}, []];
  for (const bad of invalid) {
    const state = start();
    const found = prepare(state, 0);
    for (const operation of [
      () => engine.inspect(state, bad, 'work', cases),
      () => engine.diagnose(state, bad, found.diagnosis.id, cases),
      () => engine.commit(state, bad, found.action.id, cases)
    ]) rejectedWithoutMutation(state, operation, `room index ${String(bad)}`);
  }
});

test('every natural phase survives save/restore, including partially visited rooms and review feedback', () => {
  let state = start([0, 1, 0, 1, 0, 1]);
  resumable(state, 'before play');
  for (const i of [4, 1, 5, 0, 3, 2]) {
    const { diagnosis, action } = choices(state, i);
    for (const clue of ['work', 'timeline']) {
      assert.equal(engine.inspect(state, i, clue, cases), true);
      resumable(state, 'one or two clues');
      state = copy(state);
    }
    assert.equal(engine.diagnose(state, i, diagnosis.id, cases), true);
    resumable(state, 'diagnosis selected');
    state = copy(state);
    assert.equal(engine.commit(state, i, action.id, cases), true);
    resumable(state, 'room feedback');
    state = copy(state);
  }
  assert.equal(engine.startReview(state), true);
  resumable(state, 'review starts');
  for (let i = 0; i < 3; i++) {
    state = copy(state);
    const c = cases[state.reviewIds[i]];
    assert.equal(engine.answerReview(state, c.transferOptions.findIndex(o => o.correct), cases), true);
    resumable(state, 'review answer revealed');
    state = copy(state);
    assert.equal(engine.nextReview(state), true);
    resumable(state, 'review advanced or finished');
  }
});

test('review starts only after all six distinct rooms and prioritizes three targeted mistakes', () => {
  const state = start();
  for (const i of [5, 3, 4, 0, 1]) {
    rejectedWithoutMutation(state, () => engine.startReview(state));
    playRoom(state, i, i === 3 ? 'mixed' : 'strong', i !== 5);
  }
  rejectedWithoutMutation(state, () => engine.startReview(state));
  playRoom(state, 2, 'weak', false);
  assert.equal(engine.startReview(state), true);
  assert.deepEqual([...state.reviewIds], [5, 3, 2], 'diagnosis miss, weaker action, and combined miss are each targeted once');
  const before = copy(state);
  assert.equal(engine.startReview(state), true);
  assert.deepEqual(copy(state), before, 'starting the review twice does not reshuffle or erase it');
  const clean = finishRooms(start());
  assert.deepEqual([...clean.reviewIds], [0, 2, 5]);
  const oneMistake = finishRooms(start(), [4, 3, 2, 1, 0, 5], { 4: { correct: false } });
  assert.equal(oneMistake.reviewIds[0], 4);
  assert.equal(new Set(oneMistake.reviewIds).size, 3);
});

test('review rejects out-of-order and duplicate answers and cannot change the simulation score', () => {
  const state = start();
  rejectedWithoutMutation(state, () => engine.answerReview(state, 0, cases));
  rejectedWithoutMutation(state, () => engine.nextReview(state));
  finishRooms(state, numbers, { 2: { correct: false }, 4: { quality: 'mixed' } });
  const score = [state.progress, state.trust];
  for (let i = 0; i < 3; i++) {
    rejectedWithoutMutation(state, () => engine.nextReview(state));
    const c = cases[state.reviewIds[i]], correct = i !== 1;
    const option = c.transferOptions.findIndex(o => o.correct === correct);
    assert.equal(engine.answerReview(state, option, cases), true);
    assert.equal(state.reviewAnswers[i].correct, correct);
    rejectedWithoutMutation(state, () => engine.answerReview(state, option, cases));
    assert.equal(engine.nextReview(state), true);
  }
  assert.deepEqual(state.reviewAnswers.map(a => a.correct), [true, false, true]);
  assert.deepEqual([state.progress, state.trust], score);
  rejectedWithoutMutation(state, () => engine.answerReview(state, 0, cases));
  rejectedWithoutMutation(state, () => engine.nextReview(state));
  resumable(state);
});

test('invalid review indexes cannot consume an answer or poison a saved session', () => {
  const state = finishRooms(start());
  for (const bad of [-1, 3, 0.5, NaN, Infinity, null, undefined, '0', 'length', 'map', '__proto__', {}, []]) {
    rejectedWithoutMutation(state, () => engine.answerReview(state, bad, cases), `review choice ${String(bad)}`);
    resumable(state);
  }
});

test('weak interventions remain weak even after all transfer answers are correct', () => {
  for (let mask = 0; mask < 64; mask++) {
    const variants = numbers.map(i => (mask >>> i) & 1);
    const decisions = Object.fromEntries(numbers.map(i => [i, { quality: 'weak', correct: false }]));
    const state = completeReview(finishRooms(start(variants), numbers, decisions));
    assert.equal(engine.outcome(state), 'weak', `variant combination ${mask}`);
    assert.ok(state.reviewAnswers.every(a => a.correct));
    resumable(state);
  }
});

test('outcomes require both progress and trust at the documented boundary', () => {
  const casesAtBoundary = [
    [65, 50, 'strong'], [100, 50, 'strong'], [65, 100, 'strong'],
    [64.99, 50, 'mixed'], [65, 49.99, 'mixed'],
    [40, 35, 'mixed'], [100, 35, 'mixed'], [40, 100, 'mixed'],
    [39.99, 100, 'weak'], [100, 34.99, 'weak'], [0, 0, 'weak']
  ];
  for (const [progress, trust, expected] of casesAtBoundary) {
    assert.equal(engine.outcome({ progress, trust }), expected, `${progress}/${trust}`);
  }
});

test('score changes saturate at 0 and 100 instead of overflowing', () => {
  const high = start(); high.progress = 99; high.trust = 99;
  playRoom(high, 0);
  assert.equal(high.progress, 100);
  assert.equal(high.trust, 100);
  const low = start(); low.progress = 0; low.trust = 0;
  playRoom(low, 0, 'weak');
  assert.equal(low.trust, 0);
  assert.ok(low.progress >= 0 && low.progress <= 100);
});

test('corrupt save structures are rejected as false, never accepted or thrown', () => {
  const fresh = start();
  const completed = completeReview(finishRooms(start()));
  const malformed = [
    ['null root', null], ['empty root', {}],
    ['wrong version', { ...fresh, version: 999 }], ['noninteger seed', { ...fresh, seed: 1.5 }],
    ['invalid started', { ...fresh, started: 'yes' }], ['short variants', { ...fresh, variants: [0, 1] }],
    ['invalid variant', { ...fresh, variants: [0, 1, 0, 1, 0, 2] }],
    ['missing encounters', { ...fresh, encounters: null }], ['missing history', { ...fresh, history: null }],
    ['null history entry', { ...fresh, history: [null] }], ['undefined history entry', { ...fresh, history: [undefined] }],
    ['negative progress', { ...fresh, progress: -1 }], ['infinite progress', { ...fresh, progress: Infinity }],
    ['excess trust', { ...fresh, trust: 101 }], ['NaN trust', { ...fresh, trust: NaN }],
    ['null review answer', { ...completed, reviewAnswers: [null, ...completed.reviewAnswers.slice(1)] }],
    ['undefined review answer', { ...completed, reviewAnswers: [undefined, ...completed.reviewAnswers.slice(1)] }]
  ];
  const duplicateClues = copy(fresh); duplicateClues.encounters[0].opened = ['work', 'work'];
  malformed.push(['duplicate clues', duplicateClues]);
  const impossiblePhase = copy(fresh); impossiblePhase.encounters[0].phase = 'act';
  malformed.push(['action without evidence or diagnosis', impossiblePhase]);
  const duplicateRoom = copy(completed); duplicateRoom.history[1] = copy(duplicateRoom.history[0]);
  malformed.push(['duplicate room history', duplicateRoom]);
  const falseCorrect = copy(completed); falseCorrect.reviewAnswers[0].correct = false;
  malformed.push(['forged answer correctness', falseCorrect]);
  for (const [label, state] of malformed) {
    assert.doesNotThrow(() => engine.valid(state, cases), label);
    assert.equal(engine.valid(state, cases), false, label);
  }
});

test('saved scores and effect snapshots cannot contradict the committed actions', () => {
  const state = start();
  playRoom(state, 4);
  resumable(state);
  for (const field of ['progress', 'trust']) {
    const corrupt = copy(state); corrupt[field] = corrupt[field] + 1;
    assert.equal(engine.valid(corrupt, cases), false, `forged ${field}`);
  }
  const forgedEffect = copy(state); forgedEffect.history[0].effects.progress = 100;
  assert.equal(engine.valid(forgedEffect, cases), false, 'forged effect snapshot');
  const wrongCase = copy(state); wrongCase.history[0].caseId = 'different-person';
  assert.equal(engine.valid(wrongCase, cases), false, 'history must name the room that was played');
});

test('saved review state cannot skip questions, invent a reveal, or evade targeted practice', () => {
  const fresh = start();
  for (const patch of [{ reviewIndex: 1 }, { reviewRevealed: true }, { finished: true }]) {
    assert.equal(engine.valid({ ...fresh, ...patch }, cases), false, JSON.stringify(patch));
  }
  const practice = finishRooms(start(), numbers, { 1: { correct: false }, 4: { quality: 'weak' } });
  const skippedMistakes = copy(practice); skippedMistakes.reviewIds = [0, 2, 5];
  assert.equal(engine.valid(skippedMistakes, cases), false, 'stored practice cannot silently replace targeted mistakes');
  const unfinished = copy(practice); unfinished.finished = true;
  assert.equal(engine.valid(unfinished, cases), false);
});

test('the UI can open diagnosis, revisit its sources, and then select an intervention', () => {
  const state = start();
  engine.inspect(state, 2, 'work', cases);
  engine.inspect(state, 2, 'timeline', cases);
  state.encounters[2].phase = 'diagnose';
  resumable(state, 'UI diagnosis screen');
  state.encounters[2].phase = 'investigate';
  assert.equal(engine.inspect(state, 2, 'work', cases), true);
  resumable(state, 'UI revisits original evidence');
  state.encounters[2].phase = 'diagnose';
  const { diagnosis, action } = choices(state, 2);
  assert.equal(engine.diagnose(state, 2, diagnosis.id, cases), true);
  assert.equal(engine.commit(state, 2, action.id, cases), true);
  resumable(state, 'UI completes the room');
});

test('save validation replays saturation in visit order rather than clamping a final sum', () => {
  const suppliedCases = copy(cases);
  suppliedCases[0].variants[0].actions.find(a => a.quality === 'strong').effects = { progress: 140, trust: 50 };
  suppliedCases[1].variants[0].actions.find(a => a.quality === 'strong').effects = { progress: -130, trust: -50 };
  for (const [order, expected] of [[[0, 1], [0, 50]], [[1, 0], [100, 70]]]) {
    const state = start([0, 0, 0, 0, 0, 0]);
    for (const i of order) {
      const v = suppliedCases[i].variants[0];
      assert.equal(engine.inspect(state, i, 'work', suppliedCases), true);
      assert.equal(engine.inspect(state, i, 'timeline', suppliedCases), true);
      assert.equal(engine.diagnose(state, i, v.diagnoses.find(d => d.correct).id, suppliedCases), true);
      assert.equal(engine.commit(state, i, v.actions.find(a => a.quality === 'strong').id, suppliedCases), true);
    }
    assert.deepEqual([state.progress, state.trust], expected);
    assert.equal(engine.valid(copy(state), suppliedCases), true);
  }
});

test('sparse arrays and incomplete finish metadata cannot produce saves that fail after serialization', () => {
  const evidenceHole = start(); evidenceHole.encounters[0].opened = Array(1);
  assert.equal(engine.valid(evidenceHole, cases), false);
  rejectedWithoutMutation(evidenceHole, () => engine.inspect(evidenceHole, 0, 'work', cases));
  const reviewHole = finishRooms(start()); reviewHole.reviewIds = Array(3);
  assert.equal(engine.valid(reviewHole, cases), false);
  rejectedWithoutMutation(reviewHole, () => engine.answerReview(reviewHole, 0, cases));
  const historyHole = finishRooms(start()); delete historyHole.history[0]; historyHole.reviewIds = [];
  assert.equal(engine.valid(historyHole, cases), false);
  rejectedWithoutMutation(historyHole, () => engine.startReview(historyHole));
  const finished = completeReview(finishRooms(start()));
  delete finished.completedAt;
  assert.equal(engine.valid(finished, cases), false);
  finished.completedAt = 'not a timestamp';
  assert.equal(engine.valid(finished, cases), false);
  assert.equal(engine.valid(start(), null), false);
});
