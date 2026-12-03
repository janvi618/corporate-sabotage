'use strict';

// Behavioral tests of the browser-loaded, free-order session engine and the
// stakes rules it applies: sources, pressure, the midpoint and the board.
// Run: node --test tests/office.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
for (const file of ['cases.js', 'stakes.js', 'office-session.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs', file), 'utf8'), sandbox, { filename: file });
}
const engine = sandbox.window.OfficeSession, stakes = sandbox.window.Stakes, RULES = stakes.RULES;
const copy = value => JSON.parse(JSON.stringify(value));
const cases = copy(sandbox.window.GAME_CASES);
const numbers = [0, 1, 2, 3, 4, 5];
const link = { from: 'yuki', to: 'dee' };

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
// Opens every source the room offers for free, then `extra` more that are pressed for.
function read(state, i, extra = 0) {
  const v = variant(state, i);
  let paid = 0;
  for (const e of v.evidence) {
    if (engine.inspect(state, i, e.id, cases)) continue;
    if (paid < extra) { assert.equal(engine.inspect(state, i, e.id, cases, true), true); paid++; }
  }
  return state.encounters[i];
}
function prepare(state, i, quality = 'strong', correct = true, extra = 0) {
  const found = choices(state, i, quality, correct);
  read(state, i, extra);
  assert.equal(engine.diagnose(state, i, found.diagnosis.id, cases), true);
  return found;
}
function playRoom(state, i, quality = 'strong', correct = true, extra = 0) {
  if (quality === 'forced') { assert.equal(engine.force(state, i, cases), true); return null; }
  const found = prepare(state, i, quality, correct, extra);
  assert.equal(engine.commit(state, i, found.action.id, cases), true);
  return found;
}
function finishRooms(state, order = numbers, decisions = {}) {
  for (const i of order) {
    const decision = decisions[i] || {};
    playRoom(state, i, decision.quality || 'strong', decision.correct !== false, decision.extra || 0);
  }
  return state;
}
function board(state, { lead = 0, stance, answer = true } = {}) {
  assert.equal(engine.startBoard(state), true);
  assert.equal(engine.boardLead(state, lead), true);
  const chosen = stance || (state.board.challenge >= 0 ? 'level' : 'plain');
  assert.equal(engine.boardStance(state, chosen), true);
  const option = cases[state.board.transferId].transferOptions.findIndex(o => o.correct === answer);
  assert.equal(engine.boardAnswer(state, option, cases), true);
  assert.equal(engine.finish(state), true);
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
  assert.equal(typeof engine.fresh, 'function');
  assert.equal(typeof stakes.tally, 'function');
  for (let seed = 1; seed <= 1000; seed++) {
    const state = engine.fresh(seed);
    assert.equal(state.variants.filter(v => v === 0).length, 3, `seed ${seed}`);
    assert.equal(state.variants.filter(v => v === 1).length, 3, `seed ${seed}`);
    assert.deepEqual(engine.fresh(seed).variants, state.variants, `seed ${seed} must be repeatable`);
    resumable(state, `fresh seed ${seed}`);
  }
});

test('all 64 variant combinations complete in all 720 room orders (46,080 sessions)', () => {
  const qualities = ['strong', 'mixed', 'weak', 'forced'];
  const stances = { room: stakes.ROOM_STANCES, clean: stakes.CLEAN_STANCES };
  let sessions = 0;
  for (let mask = 0; mask < 64; mask++) {
    const variants = numbers.map(i => (mask >> i) & 1);
    orders.forEach((order, n) => {
      const state = start(variants, mask * 720 + n + 1);
      order.forEach((room, step) => {
        // A different mix of careful, partial, weak and ordered rooms in every session.
        const quality = qualities[(mask + n + step * 3) % 4];
        playRoom(state, room, quality, (mask + step) % 3 !== 0, (n + step) % 5 === 0 ? 1 : 0);
        if (state.mid && state.mid.choice === null && state.mid.offer !== null && (mask + n) % 7 === 0) {
          const offered = state.mid.offer;
          assert.equal(engine.reopen(state, cases), true);
          playRoom(state, offered, 'strong');
        }
      });
      assert.equal(state.history.length, 6);
      assert.equal(engine.startBoard(state), true);
      const kind = state.board.challenge >= 0 ? 'room' : 'clean';
      board(state, { lead: order[n % 6], stance: stances[kind][(mask + n) % 3], answer: n % 2 === 0 });
      // The heavy check: the scores equal a replay, and the save reloads.
      assert.equal(engine.valid(state, cases), true, `mask ${mask} order ${order}`);
      if (n % 60 === 0) assert.equal(engine.valid(copy(state), cases), true);
      sessions++;
    });
  }
  assert.equal(sessions, 46080);
});

test('rooms retain independent investigations and can be resumed or completed in any order', () => {
  const state = start([0, 1, 0, 1, 0, 1]);
  assert.equal(engine.inspect(state, 3, variant(state, 3).evidence[0].id, cases), true);
  assert.equal(engine.inspect(state, 1, variant(state, 1).evidence[2].id, cases), true);
  assert.deepEqual(state.encounters[3].opened, [variant(state, 3).evidence[0].id]);
  assert.deepEqual(state.encounters[1].opened, [variant(state, 1).evidence[2].id]);
  assert.deepEqual(state.encounters[0].opened, []);
  resumable(state, 'two rooms partly read');
  playRoom(state, 5);
  playRoom(state, 3);
  assert.deepEqual(state.history.map(h => h.caseIndex), [5, 3]);
  assert.equal(state.encounters[1].phase, 'investigate');
  resumable(state, 'two rooms decided out of order');
});

test('two sources are free, reopening is free, and a third opens only when it is pressed for', () => {
  const state = start();
  const v = variant(state, 0), [a, b, c] = v.evidence.map(e => e.id);
  assert.equal(engine.inspect(state, 0, a, cases), true);
  assert.equal(state.encounters[0].free, 2);
  assert.equal(engine.inspect(state, 0, a, cases), true, 'reopening is free');
  assert.equal(engine.inspect(state, 0, b, cases), true);
  rejectedWithoutMutation(state, () => engine.inspect(state, 0, c, cases), 'a third source is not free');
  rejectedWithoutMutation(state, () => engine.inspect(state, 0, 'not-a-source', cases, true));
  assert.equal(engine.inspect(state, 0, c, cases, true), true, 'pressing opens it');
  assert.deepEqual(state.encounters[0].opened, [a, b, c]);
  assert.equal(state.trust, RULES.startTrust, 'the price is paid when the room is left');
  const found = choices(state, 0);
  assert.equal(engine.diagnose(state, 0, found.diagnosis.id, cases), true);
  assert.equal(engine.commit(state, 0, found.action.id, cases), true);
  assert.equal(state.history[0].paid, 1);
  assert.equal(state.trust, RULES.startTrust + found.action.effects.trust - RULES.peek);
  resumable(state, 'pressed for a third source');
});

test('low trust makes a room guarded: one free source, and more only by pressing', () => {
  const state = start();
  playRoom(state, 0, 'forced'); playRoom(state, 1, 'forced');
  assert.ok(state.trust < RULES.guardedBelow);
  const v = variant(state, 2), [a, b] = v.evidence.map(e => e.id);
  assert.equal(engine.inspect(state, 2, a, cases), true);
  assert.equal(state.encounters[2].free, 1);
  rejectedWithoutMutation(state, () => engine.inspect(state, 2, b, cases), 'the second source is no longer free');
  assert.equal(engine.interpret(state, 2, cases), true, 'one source is enough to go on with');
  assert.equal(engine.revisit(state, 2, cases), true);
  assert.equal(engine.inspect(state, 2, b, cases, true), true);
  const found = choices(state, 2);
  const before = state.trust;
  assert.equal(engine.diagnose(state, 2, found.diagnosis.id, cases), true);
  assert.equal(engine.commit(state, 2, found.action.id, cases), true);
  assert.equal(state.trust, before + found.action.effects.trust - RULES.peek);
  // A room entered before trust fell keeps the two sources it offered.
  const calm = start();
  assert.equal(engine.inspect(calm, 5, variant(calm, 5).evidence[0].id, cases), true);
  playRoom(calm, 0, 'forced'); playRoom(calm, 1, 'forced');
  assert.equal(engine.inspect(calm, 5, variant(calm, 5).evidence[1].id, cases), true);
  resumable(state, 'guarded room'); resumable(calm, 'room entered earlier');
});

test('diagnosis and action are gated by evidence and phase, and every room can score only once', () => {
  const state = start();
  const found = choices(state, 0);
  rejectedWithoutMutation(state, () => engine.interpret(state, 0, cases), 'nothing read yet');
  rejectedWithoutMutation(state, () => engine.diagnose(state, 0, found.diagnosis.id, cases));
  rejectedWithoutMutation(state, () => engine.commit(state, 0, found.action.id, cases));
  assert.equal(engine.inspect(state, 0, found.v.evidence[0].id, cases), true);
  rejectedWithoutMutation(state, () => engine.diagnose(state, 0, found.diagnosis.id, cases), 'one of two free sources read');
  assert.equal(engine.inspect(state, 0, found.v.evidence[1].id, cases), true);
  rejectedWithoutMutation(state, () => engine.diagnose(state, 0, 'not-a-diagnosis', cases));
  assert.equal(engine.diagnose(state, 0, found.diagnosis.id, cases), true);
  rejectedWithoutMutation(state, () => engine.inspect(state, 0, found.v.evidence[2].id, cases, true), 'sources close once a reading is chosen');
  assert.equal(engine.reconsider(state, 0, cases), true);
  assert.equal(state.encounters[0].phase, 'diagnose');
  assert.equal(state.encounters[0].diagnosisId, null);
  resumable(state, 'reconsidering');
  assert.equal(engine.diagnose(state, 0, found.diagnosis.id, cases), true);
  rejectedWithoutMutation(state, () => engine.commit(state, 0, 'not-an-action', cases));
  assert.equal(engine.commit(state, 0, found.action.id, cases), true);
  rejectedWithoutMutation(state, () => engine.commit(state, 0, found.action.id, cases), 'a room scores once');
  rejectedWithoutMutation(state, () => engine.force(state, 0, cases), 'an order cannot follow a decision');
  rejectedWithoutMutation(state, () => engine.reconsider(state, 0, cases));
  assert.equal(state.history.length, 1);
  resumable(state, 'one room decided');
});

test('pulling rank closes a room at any step without reading, on paper and at a cost in trust', () => {
  const unread = start();
  assert.equal(engine.force(unread, 4, cases), true);
  const h = unread.history[0];
  assert.deepEqual([h.quality, h.actionId, h.diagnosisId, h.diagnosisCorrect, h.opened.length], ['forced', RULES.pressure.id, null, false, 0]);
  assert.equal(unread.progress, RULES.pressure.progress);
  assert.equal(unread.trust, RULES.startTrust + RULES.pressure.trust);
  assert.deepEqual([engine.score(unread).real, engine.score(unread).paper], [0, RULES.pressure.progress]);
  resumable(unread, 'ordered without reading');

  const midRead = start();
  assert.equal(engine.inspect(midRead, 2, variant(midRead, 2).evidence[0].id, cases), true);
  assert.equal(engine.force(midRead, 2, cases), true);
  resumable(midRead, 'ordered after one source');

  const decidedReading = start();
  const found = prepare(decidedReading, 1);
  assert.equal(engine.force(decidedReading, 1, cases), true);
  assert.equal(decidedReading.history[0].diagnosisId, found.diagnosis.id, 'a reading already chosen is kept');
  assert.equal(decidedReading.history[0].diagnosisCorrect, true);
  resumable(decidedReading, 'ordered after diagnosing');
  const action = stakes.pressureAction(cases[1]);
  for (const key of ['label', 'detail', 'title', 'outcome', 'lesson', 'spoken']) assert.ok(action[key] && !/\{\w+\}/.test(action[key]), `pressure ${key} is filled in`);
});

test('work on paper holds at the board only in proportion to trust', () => {
  const all = start();
  finishRooms(all, numbers, Object.fromEntries(numbers.map(i => [i, { quality: 'forced' }])));
  assert.equal(all.progress, 100, 'the number shown during the visit');
  assert.equal(all.trust, 0);
  board(all, { stance: 'defend' });
  assert.equal(all.progress, 0, 'none of it holds');
  assert.equal(engine.outcome(all), 'weak');
  resumable(all, 'six orders');

  const one = start();
  finishRooms(one, numbers, { 0: { quality: 'forced' } });
  const shown = one.progress;
  board(one, { lead: 1, stance: 'defend' });
  const t = engine.score(one);
  assert.equal(t.paper, RULES.pressure.progress);
  assert.equal(t.held, Math.round(t.paper * t.trust / 100));
  assert.equal(one.progress, Math.min(100, t.real + t.held));
  assert.ok(one.progress <= shown);
  resumable(one, 'one order defended');

  const honest = start();
  finishRooms(honest, numbers, { 0: { quality: 'forced' } });
  board(honest, { lead: 1, stance: 'level' });
  assert.equal(engine.score(honest).paper, 0, 'saying what is true takes the order off the slide');
  assert.ok(honest.trust > one.trust);
  resumable(honest, 'one order withdrawn');
});

test('the midpoint arrives with the third decision and brings back the weakest unread room', () => {
  const state = start();
  playRoom(state, 4); playRoom(state, 2, 'weak', false);
  assert.equal(state.mid, null);
  playRoom(state, 0, 'mixed');
  assert.ok(state.mid);
  assert.deepEqual([state.mid.seen, state.mid.offer, state.mid.choice, state.mid.goodwill], [false, 2, null, false]);
  assert.ok(!state.history.find(h => h.caseIndex === 2).opened.includes(state.mid.source), 'the source that comes back was not read');
  assert.ok(state.mid.target >= 60 && state.mid.target <= 100);
  assert.equal(engine.seeMid(state), true);
  assert.equal(engine.seeMid(state), false);
  resumable(state, 'midpoint seen');

  const stood = copy(state);
  assert.equal(engine.stand(stood), true);
  rejectedWithoutMutation(stood, () => engine.reopen(stood, cases), 'a decision left standing cannot be reopened');
  rejectedWithoutMutation(stood, () => engine.stand(stood));
  resumable(stood, 'decision left standing');

  const trustBefore = state.trust;
  assert.equal(engine.reopen(state, cases), true);
  assert.deepEqual(state.history.map(h => h.caseIndex), [4, 0]);
  const e = state.encounters[2];
  assert.deepEqual([e.phase, e.opened.length, e.free, e.again, e.diagnosisId, e.actionId], ['investigate', 3, 3, true, null, null]);
  assert.ok(state.trust > trustBefore, 'the weak call no longer counts');
  resumable(state, 'reopened');
  rejectedWithoutMutation(state, () => engine.reopen(state, cases), 'only once');
  rejectedWithoutMutation(state, () => engine.startBoard(state), 'five rooms are not six');
  const found = choices(state, 2);
  const before = state.trust;
  assert.equal(engine.diagnose(state, 2, found.diagnosis.id, cases), true);
  assert.equal(engine.commit(state, 2, found.action.id, cases), true);
  assert.deepEqual([state.history[2].reopened, state.history[2].paid], [true, 0]);
  assert.equal(state.trust, Math.min(100, before + found.action.effects.trust - RULES.reopen));
  resumable(state, 'decided again');
});

test('three strong rooms earn a good word: the next room opens every source for free', () => {
  const state = start();
  playRoom(state, 0); playRoom(state, 1); playRoom(state, 2);
  assert.deepEqual([state.mid.offer, state.mid.source, state.mid.goodwill], [null, null, true]);
  rejectedWithoutMutation(state, () => engine.stand(state), 'nothing to decide');
  rejectedWithoutMutation(state, () => engine.reopen(state, cases));
  const v = variant(state, 5);
  for (const e of v.evidence) assert.equal(engine.inspect(state, 5, e.id, cases), true);
  assert.equal(state.encounters[5].free, 3);
  assert.equal(state.mid.goodwill, false, 'the good word is spent on one room');
  assert.equal(engine.inspect(state, 3, variant(state, 3).evidence[0].id, cases), true);
  assert.equal(state.encounters[3].free, 2);
  playRoom(state, 5);
  assert.equal(state.history.at(-1).paid, 0);
  resumable(state, 'good word used');
});

test('a detail from one room unlocks one free question in another, and only there', () => {
  const state = start();
  rejectedWithoutMutation(state, () => engine.linkOpen(state, 1, link, cases), 'the first room has not been decided');
  playRoom(state, 0, 'weak', false);
  assert.equal(engine.linkAvailable(state, 1, link, cases), true);
  rejectedWithoutMutation(state, () => engine.linkOpen(state, 3, link, cases), 'only the linked room');
  rejectedWithoutMutation(state, () => engine.linkOpen(state, 1, null, cases));
  assert.equal(engine.linkOpen(state, 1, link, cases), true);
  assert.equal(state.encounters[1].link, true);
  assert.deepEqual(state.encounters[1].opened, [], 'it does not count as a source');
  playRoom(state, 1);
  assert.equal(state.history[1].paid, 0);
  rejectedWithoutMutation(state, () => engine.linkOpen(state, 1, link, cases), 'closed once the room is decided');
  resumable(state, 'link used');
});

test('the board opens after six rooms and runs in order: lead, stance, one new situation', () => {
  const state = start();
  finishRooms(state, [3, 1, 4, 0, 5]);
  rejectedWithoutMutation(state, () => engine.startBoard(state));
  playRoom(state, 2, 'weak', false);
  assert.equal(engine.startBoard(state), true);
  assert.deepEqual([state.board.stage, state.board.challenge, state.board.transferId], ['lead', 2, 2]);
  resumable(state, 'board opened');
  rejectedWithoutMutation(state, () => engine.boardStance(state, 'level'), 'lead comes first');
  rejectedWithoutMutation(state, () => engine.boardAnswer(state, 0, cases));
  rejectedWithoutMutation(state, () => engine.finish(state));
  rejectedWithoutMutation(state, () => engine.boardLead(state, 9));
  rejectedWithoutMutation(state, () => engine.force(state, 2, cases), 'the floor is closed');
  const before = state.trust;
  assert.equal(engine.boardLead(state, 3), true);
  assert.equal(state.trust, Math.min(100, before + RULES.lead.strong));
  resumable(state, 'lead chosen');
  rejectedWithoutMutation(state, () => engine.boardLead(state, 1), 'one lead');
  rejectedWithoutMutation(state, () => engine.boardStance(state, 'round'), 'that answer belongs to a clean visit');
  rejectedWithoutMutation(state, () => engine.boardStance(state, 'nonsense'));
  const afterLead = { trust: state.trust, progress: state.progress };
  assert.equal(engine.boardStance(state, 'level'), true);
  assert.equal(state.trust, Math.min(100, afterLead.trust + RULES.stance.level.trust));
  assert.equal(state.progress, Math.max(0, afterLead.progress + RULES.stance.level.progress));
  resumable(state, 'stance taken');
  rejectedWithoutMutation(state, () => engine.finish(state), 'the new situation is still unanswered');
  rejectedWithoutMutation(state, () => engine.boardAnswer(state, 99, cases));
  rejectedWithoutMutation(state, () => engine.boardAnswer(state, -1, cases));
  const wrong = cases[2].transferOptions.findIndex(o => !o.correct);
  const scores = [state.progress, state.trust];
  assert.equal(engine.boardAnswer(state, wrong, cases), true);
  assert.deepEqual([state.progress, state.trust], scores, 'the new situation never changes the score');
  rejectedWithoutMutation(state, () => engine.boardAnswer(state, 0, cases), 'one answer');
  resumable(state, 'answered');
  assert.equal(engine.finish(state), true);
  rejectedWithoutMutation(state, () => engine.finish(state));
  rejectedWithoutMutation(state, () => engine.inspect(state, 0, variant(state, 0).evidence[2].id, cases, true), 'a finished visit is closed');
  resumable(state, 'finished');
});

test('a clean visit is asked a different question, and each answer has its own price', () => {
  const results = {};
  for (const stance of stakes.CLEAN_STANCES) {
    const state = finishRooms(start());
    assert.equal(engine.startBoard(state), true);
    assert.equal(state.board.challenge, -1);
    rejectedWithoutMutation(state, () => { engine.boardLead(state, 0); const ok = engine.boardStance(state, 'defend'); state.board.lead = null; state.board.stage = 'lead'; return ok; });
    board(state, { stance });
    results[stance] = { progress: state.progress, trust: state.trust };
    resumable(state, `clean visit, ${stance}`);
    assert.equal(engine.outcome(state), 'strong');
  }
  assert.ok(results.plain.progress < results.round.progress, 'the true answer costs a little work');
  assert.ok(results.plain.trust >= results.promise.trust && results.promise.trust > results.round.trust, 'the bigger claim costs trust');
});

test('the new situation comes from the room that most needs the practice', () => {
  const state = start();
  finishRooms(state, numbers, { 4: { quality: 'mixed' }, 1: { correct: false } });
  assert.deepEqual(copy(engine.targetedReview(state.history)), [1, 4, 0]);
  assert.equal(engine.startBoard(state), true);
  assert.equal(state.board.transferId, 1);
  assert.equal(state.board.challenge, 4, 'the sponsor asks about the weakest result');
  const clean = finishRooms(start());
  assert.deepEqual(copy(engine.targetedReview(clean.history)), [0, 2, 5]);
});

test('invalid room indexes reject safely without creating an unsavable history', () => {
  const state = start();
  for (const index of [-1, 6, 1.5, '0', null, undefined, NaN]) {
    rejectedWithoutMutation(state, () => engine.inspect(state, index, 'work', cases), `inspect ${index}`);
    rejectedWithoutMutation(state, () => engine.interpret(state, index, cases), `interpret ${index}`);
    rejectedWithoutMutation(state, () => engine.diagnose(state, index, 'x', cases), `diagnose ${index}`);
    rejectedWithoutMutation(state, () => engine.commit(state, index, 'x', cases), `commit ${index}`);
    rejectedWithoutMutation(state, () => engine.force(state, index, cases), `force ${index}`);
    rejectedWithoutMutation(state, () => engine.linkOpen(state, index, link, cases), `link ${index}`);
  }
  resumable(state, 'after invalid indexes');
});

test('every natural step survives save and restore', () => {
  let state = start([1, 0, 1, 0, 1, 0]);
  const step = (label, fn) => { assert.equal(fn(), true, label); state = copy(state); resumable(state, label); };
  const v0 = variant(state, 0), c0 = choices(state, 0);
  step('first source', () => engine.inspect(state, 0, v0.evidence[0].id, cases));
  step('second source', () => engine.inspect(state, 0, v0.evidence[1].id, cases));
  step('interpret', () => engine.interpret(state, 0, cases));
  step('revisit', () => engine.revisit(state, 0, cases));
  step('pressed source', () => engine.inspect(state, 0, v0.evidence[2].id, cases, true));
  step('diagnose', () => engine.diagnose(state, 0, c0.diagnosis.id, cases));
  step('commit', () => engine.commit(state, 0, c0.action.id, cases));
  step('link', () => engine.linkOpen(state, 1, link, cases));
  step('order', () => engine.force(state, 1, cases));
  const c2 = prepare(state, 2, 'weak', false);
  step('third decision', () => engine.commit(state, 2, c2.action.id, cases));
  step('midpoint seen', () => engine.seeMid(state));
  step('reopen', () => engine.reopen(state, cases));
  const again = choices(state, state.mid.offer);
  step('second reading', () => engine.diagnose(state, state.mid.offer, again.diagnosis.id, cases));
  step('second decision', () => engine.commit(state, state.mid.offer, again.action.id, cases));
  for (const i of [3, 4, 5]) { playRoom(state, i); state = copy(state); resumable(state, `room ${i}`); }
  step('board', () => engine.startBoard(state));
  step('lead', () => engine.boardLead(state, 3));
  step('stance', () => engine.boardStance(state, 'blame'));
  step('answer', () => engine.boardAnswer(state, 0, cases));
  step('finish', () => engine.finish(state));
});

test('outcomes require both progress and trust at the documented boundary', () => {
  const at = (progress, trust) => engine.outcome({ progress, trust });
  assert.equal(at(65, 50), 'strong');
  assert.equal(at(64, 100), 'mixed');
  assert.equal(at(100, 49), 'mixed');
  assert.equal(at(40, 35), 'mixed');
  assert.equal(at(39, 100), 'weak');
  assert.equal(at(100, 34), 'weak');
});

test('score changes saturate at 0 and 100 instead of overflowing', () => {
  const high = finishRooms(start());
  assert.ok(high.progress <= 100 && high.trust <= 100);
  const low = start();
  finishRooms(low, numbers, Object.fromEntries(numbers.map(i => [i, { quality: i < 5 ? 'forced' : 'weak', correct: false, extra: 0 }])));
  assert.equal(low.trust, 0);
  assert.equal(low.progress, 100);
  resumable(high, 'saturated high'); resumable(low, 'saturated low');
});

test('save validation replays saturation in visit order rather than clamping a final sum', () => {
  const state = start();
  finishRooms(state, [0, 1, 2, 3], { 0: { quality: 'forced' }, 1: { quality: 'forced' }, 2: { quality: 'forced' }, 3: { quality: 'forced' } });
  assert.equal(state.trust, 10);
  playRoom(state, 4, 'forced');
  assert.equal(state.trust, 0, 'clamped here');
  playRoom(state, 5, 'strong');
  const gain = state.history[5].effects.trust - state.history[5].paid * RULES.peek;
  assert.equal(state.trust, Math.max(0, gain), 'later gains start from the clamp, not from a negative sum');
  resumable(state, 'order-sensitive clamp');
  const reordered = copy(state);
  reordered.history = [reordered.history[5], ...reordered.history.slice(0, 5)];
  assert.equal(engine.valid(reordered, cases), false, 'the same visits in another order give other scores');
});

test('corrupt save structures are rejected as false, never accepted or thrown', () => {
  const good = finishRooms(start(), [0, 1, 2]);
  resumable(good, 'baseline');
  const broken = [
    null, undefined, 7, 'state', [], {},
    { ...copy(good), version: 2 },
    { ...copy(good), seed: 1.5 },
    { ...copy(good), started: 'yes' },
    { ...copy(good), hooked: undefined },
    { ...copy(good), variants: [0, 1, 0] },
    { ...copy(good), variants: [0, 1, 2, 0, 1, 0] },
    { ...copy(good), encounters: null },
    { ...copy(good), history: {} },
    { ...copy(good), progress: NaN },
    { ...copy(good), trust: 101 },
    { ...copy(good), mid: 'soon' },
    { ...copy(good), mid: null },
    { ...copy(good), board: [] },
    { ...copy(good), finished: true },
    { ...copy(good), completedAt: new Date().toISOString() }
  ];
  for (const state of broken) assert.equal(engine.valid(state, cases), false);
  const edits = [
    s => { s.encounters[4].phase = 'done'; },
    s => { s.encounters[4].opened = ['work', 'work']; },
    s => { s.encounters[4].opened = ['work']; },                       // opened without a free count
    s => { s.encounters[4].free = 2; },                                // a free count without a source
    s => { s.encounters[4].free = 4; s.encounters[4].opened = ['work']; },
    s => { s.encounters[4].phase = 'diagnose'; },
    s => { s.encounters[4].phase = 'act'; s.encounters[4].diagnosisId = 'x'; },
    s => { s.encounters[4].diagnosisId = variant(s, 4).diagnoses[0].id; },
    s => { s.encounters[4].actionId = RULES.pressure.id; },
    s => { s.encounters[4].link = 'yes'; },
    s => { s.encounters[4].again = true; },
    s => { s.encounters[0].phase = 'investigate'; },
    s => { s.history[0].caseIndex = 1; },
    s => { s.history[0].paid = 1; },
    s => { s.history[0].reopened = true; },
    s => { s.history[0].opened = []; },
    s => { s.history[0].quality = 'forced'; },
    s => { s.history[0].diagnosisCorrect = !s.history[0].diagnosisCorrect; },
    s => { s.history[0].diagnosisId = null; },
    s => { s.history.push(copy(s.history[0])); },
    s => { s.history.length = 2; },
    s => { s.mid.offer = 5; s.mid.source = 'work'; s.mid.goodwill = false; s.mid.choice = 'reopen'; },
    s => { s.mid.choice = 'stand'; },
    s => { s.mid.target = 140; },
    s => { s.mid.seen = 'yes'; },
    s => { s.board = { stage: 'lead', lead: null, challenge: -1, stance: null, transferId: 0, transferAnswer: null }; }
  ];
  edits.forEach((edit, n) => { const s = copy(good); edit(s); assert.equal(engine.valid(s, cases), false, `edit ${n}`); });
  assert.doesNotThrow(() => engine.valid({ version: engine.VERSION, get seed() { throw new Error('hostile'); } }, cases));
  assert.equal(engine.valid(good, null), false);
  assert.equal(engine.valid(good, cases.slice(0, 5)), false);
});

test('saved scores and effect snapshots cannot contradict the committed actions', () => {
  const state = finishRooms(start(), numbers, { 2: { quality: 'forced' }, 4: { quality: 'mixed', extra: 1 } });
  resumable(state, 'baseline');
  for (const edit of [
    s => { s.progress += 1; },
    s => { s.trust -= 1; },
    s => { s.history[0].effects.progress += 5; },
    s => { s.history[2].effects.trust = 0; },
    s => { s.history[4].paid = 0; },
    s => { s.history[1].actionId = variant(s, 1).actions.find(a => a.quality === 'weak').id; },
    s => { s.history[3].variant = 1 - s.history[3].variant; }
  ]) { const s = copy(state); edit(s); assert.equal(engine.valid(s, cases), false); }
});

test('a saved board cannot skip a step, invent an answer, or dodge the question it was asked', () => {
  const state = finishRooms(start(), numbers, { 1: { quality: 'weak', correct: false } });
  assert.equal(engine.startBoard(state), true);
  assert.equal(engine.boardLead(state, 0), true);
  assert.equal(engine.boardStance(state, 'defend'), true);
  assert.equal(engine.boardAnswer(state, 0, cases), true);
  resumable(state, 'baseline');
  for (const edit of [
    s => { s.board.stage = 'lead'; },
    s => { s.board.lead = null; },
    s => { s.board.stance = null; },
    s => { s.board.stance = 'plain'; },
    s => { s.board.challenge = 0; },
    s => { s.board.transferId = 3; },
    s => { s.board.transferAnswer.correct = !s.board.transferAnswer.correct; },
    s => { s.board.transferAnswer.option = 7; },
    s => { s.finished = true; },
    s => { s.completedAt = 'yesterday'; },
    s => { s.board.stage = 'challenge'; }
  ]) { const s = copy(state); edit(s); assert.equal(engine.valid(s, cases), false); }
  const done = copy(state);
  assert.equal(engine.finish(done), true);
  for (const edit of [s => { delete s.completedAt; }, s => { s.board.transferAnswer = null; }, s => { s.finished = false; }, s => { s.progress = 100; }]) {
    const s = copy(done); edit(s); assert.equal(engine.valid(s, cases), false);
  }
});

test('sparse arrays and incomplete records cannot produce saves that fail after serialization', () => {
  const state = finishRooms(start(), [0, 1]);
  const sparse = copy(state); sparse.history.length = 4;
  assert.equal(engine.valid(sparse, cases), false);
  const holes = copy(state); delete holes.encounters[3];
  assert.equal(engine.valid(holes, cases), false);
  const short = copy(state); short.encounters.pop();
  assert.equal(engine.valid(short, cases), false);
  const noEffects = copy(state); delete noEffects.history[1].effects;
  assert.equal(engine.valid(noEffects, cases), false);
});

test('every visit gets one title, and the teasers name what it never showed', () => {
  const titles = new Set();
  const visit = (decisions, opts) => { const s = finishRooms(start(), numbers, decisions); board(s, opts); const sum = stakes.summary(s.history, s.board, { linkExists: true }); const a = stakes.archetype(sum); assert.ok(a.title && a.line && a.id); titles.add(a.id); return { s, sum, a }; };
  assert.equal(visit({}, { stance: 'plain' }).a.id, 'architect');
  assert.equal(visit({}, { stance: 'round' }).a.id, 'optimist');
  assert.equal(visit(Object.fromEntries(numbers.map(i => [i, { quality: 'forced' }])), { stance: 'level' }).a.id, 'enforcer');
  assert.equal(visit({ 0: { quality: 'weak', correct: false } }, { stance: 'blame' }).a.id, 'deflector');
  assert.equal(visit(Object.fromEntries(numbers.map(i => [i, { extra: 1 }])), { stance: 'plain' }).a.id, 'auditor');
  assert.equal(visit(Object.fromEntries(numbers.map(i => [i, { quality: 'mixed', correct: false }])), { stance: 'level' }).a.id, 'listener');
  assert.equal(visit(Object.fromEntries(numbers.map(i => [i, { quality: 'weak', correct: false }])), { stance: 'level' }).a.id, 'escalator');
  assert.equal(visit({ 0: { quality: 'forced' } }, { lead: 1, stance: 'level' }).a.id, 'straight');
  assert.ok(titles.size >= 8);
  const { sum } = visit({ 0: { quality: 'forced' } }, { lead: 1, stance: 'level' });
  const missed = stakes.missed(sum);
  assert.ok(missed.length >= 1 && missed.length <= 3);
  missed.forEach(line => assert.ok(line && !/\{\w+\}/.test(line)));
  assert.ok(missed.some(line => /connection/.test(line)), 'the unused link is teased');
});
