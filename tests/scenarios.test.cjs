'use strict';

// Checks every scenario pack in docs/scenarios/ against the default story.
// Run: node --test tests/scenarios.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const docs = path.resolve(__dirname, '..', 'docs');
const { PACKS, DEFAULT_TEXT, DEFAULT_ID } = require(path.join(docs, 'scenario.js'));
const engine = require(path.join(docs, 'engine.js'));
const session = require(path.join(docs, 'office-session.js'));
const copy = value => JSON.parse(JSON.stringify(value));

function load(files) {
  const sandbox = { window: {} };
  for (const file of files) vm.runInNewContext(fs.readFileSync(path.join(docs, file), 'utf8'), sandbox, { filename: file });
  return copy(sandbox.window);
}
const base = load(['cases.js', 'office-missions.js']);
base.SCENARIO_TEXT = DEFAULT_TEXT;

const nonEmpty = (value, where) => {
  assert.equal(typeof value, 'string', `${where} must be text`);
  assert.ok(value.trim(), `${where} must not be empty`);
};
// The pack must have exactly the keys and value types of the reference object.
function sameShape(actual, reference, where) {
  if (Array.isArray(reference)) {
    assert.ok(Array.isArray(actual), `${where} must be a list`);
    assert.equal(actual.length, reference.length, `${where} must have ${reference.length} items`);
    actual.forEach((item, i) => sameShape(item, reference[i], `${where}[${i}]`));
  } else if (reference && typeof reference === 'object') {
    assert.ok(actual && typeof actual === 'object' && !Array.isArray(actual), `${where} must be an object`);
    assert.deepEqual(Object.keys(actual).sort(), Object.keys(reference).sort(), `${where} keys`);
    for (const key of Object.keys(reference)) sameShape(actual[key], reference[key], `${where}.${key}`);
  } else if (typeof reference === 'string') nonEmpty(actual, where);
  else assert.equal(typeof actual, typeof reference, `${where} type`);
}

function checkCases(cases, where) {
  assert.equal(cases.length, 6);
  cases.forEach((c, i) => {
    const o = base.GAME_CASES[i];
    const at = `${where} ${c.id}`;
    // The cast, artwork and room props are fixed, so each person keeps their pattern.
    for (const key of ['id', 'name', 'portrait', 'pattern']) assert.equal(c[key], o[key], `${at}.${key} must stay "${o[key]}"`);
    for (const key of ['role', 'department', 'location', 'opening', 'mission', 'takeaway', 'transferQuestion']) nonEmpty(c[key], `${at}.${key}`);
    assert.deepEqual(Object.keys(c).sort(), Object.keys(o).sort(), `${at} keys`);
    assert.equal(c.transferOptions.length, 3);
    assert.equal(c.transferOptions.filter(x => x.correct === true).length, 1, `${at} needs one correct transfer option`);
    c.transferOptions.forEach((x, j) => { nonEmpty(x.label, `${at}.transferOptions[${j}].label`); nonEmpty(x.why, `${at}.transferOptions[${j}].why`); });
    assert.equal(c.variants.length, 2);
    assert.deepEqual(c.variants.map(v => v.kind), ['pattern', 'constraint']);
    c.variants.forEach((v, vi) => {
      const ov = o.variants[vi], vat = `${at}.variants[${vi}]`;
      nonEmpty(v.brief, `${vat}.brief`);
      assert.deepEqual(v.evidence.map(e => e.id), ['work', 'timeline', 'conversation'], `${vat} evidence ids`);
      v.evidence.forEach(e => {
        for (const key of ['label', 'icon', 'title', 'text']) nonEmpty(e[key], `${vat}.${e.id}.${key}`);
        assert.equal(e.icon, ov.evidence.find(x => x.id === e.id).icon, `${vat}.${e.id}.icon must match the default`);
        assert.ok(!base.GAME_CASES.some(bc => bc.variants.some(bv => bv.evidence.some(be => be.text === e.text))), `${vat}.${e.id} copies default text`);
      });
      assert.equal(v.diagnoses.length, 3);
      assert.equal(v.diagnoses.filter(d => d.correct === true).length, 1, `${vat} needs one correct diagnosis`);
      assert.equal(new Set(v.diagnoses.map(d => d.id)).size, 3);
      v.diagnoses.forEach(d => { nonEmpty(d.id, `${vat} diagnosis id`); nonEmpty(d.label, `${vat}.${d.id}.label`); nonEmpty(d.why, `${vat}.${d.id}.why`); assert.equal(typeof d.correct, 'boolean'); });
      assert.equal(v.actions.length, 4);
      assert.equal(new Set(v.actions.map(a => a.id)).size, 4);
      v.actions.forEach((a, ai) => {
        const oa = ov.actions[ai];
        for (const key of ['id', 'label', 'detail', 'title', 'outcome', 'lesson']) nonEmpty(a[key], `${vat}.actions[${ai}].${key}`);
        // Reusing the default's score effects keeps every ending equally reachable.
        assert.equal(a.quality, oa.quality, `${vat}.actions[${ai}].quality must stay "${oa.quality}"`);
        assert.deepEqual(a.effects, oa.effects, `${vat}.actions[${ai}].effects must stay ${JSON.stringify(oa.effects)}`);
        assert.deepEqual(Object.keys(a).sort(), Object.keys(oa).sort(), `${vat}.actions[${ai}] keys`);
      });
    });
  });
}


// Each version of a case carries its own greeting, takeaway and field-note title,
// so a genuine-constraint case never opens with the pattern version's lines.
function checkVariantText(cases, where) {
  cases.forEach(c => c.variants.forEach((v, vi) => {
    const at = `${where} ${c.id}.variants[${vi}]`;
    for (const key of ['opening', 'firstLine', 'takeaway', 'noteTitle', 'unlockLine', 'mixedLine', 'weakLine']) nonEmpty(v[key], `${at}.${key}`);
    if (v.kind === 'pattern') assert.equal(v.noteTitle, c.pattern, `${at}.noteTitle must be the pattern name`);
    else assert.ok(!v.noteTitle.toLowerCase().includes(c.pattern.toLowerCase()), `${at}.noteTitle must not use the pattern name on a genuine constraint`);
    assert.notEqual(v.opening, c.variants[1 - vi].opening, `${at}.opening must differ between versions`);
    assert.notEqual(v.firstLine, c.variants[1 - vi].firstLine, `${at}.firstLine must differ between versions`);
  }));
}
// Plain prose: consultant phrases the play-testers flagged.
// The six patterns were renamed to describe the work, not the person.
const OLD_LABELS = /slow[ -]walk|process as a weapon|expertise game|enthusiastic expansion|ceremonial adoption/i;
const JARGON = /\bbounded\b|acceptance check|closure authority|generali[sz]ability|operationali[sz]|\bleverag(e|ing)\b/i;
// Only player-facing text is checked: ids are stored in saves and must not change.
function checkPlain(value, where) {
  const text = JSON.stringify(value, (k, v) => (k === 'id' ? undefined : v));
  assert.doesNotMatch(text, JARGON, `${where} uses consultant jargon`);
  assert.doesNotMatch(text, OLD_LABELS, `${where} still uses an old pattern name`);
}

// The lobby message and the room-to-room link are written once per story.
function checkStakesText(text, cases, where) {
  const { hook, link } = text;
  nonEmpty(hook.from, `${where}.hook.from`);
  assert.equal(hook.lines.length, 3, `${where}.hook.lines must have three lines`);
  assert.equal(hook.overheard.length, 3, `${where}.hook.overheard must have three lines`);
  [...hook.lines, ...hook.overheard].forEach((line, i) => { nonEmpty(line, `${where}.hook line ${i}`); assert.ok(line.length <= 110, `${where}.hook line ${i} must fit the lobby screen`); });
  const ids = cases.map(c => c.id), from = ids.indexOf(link.from), to = ids.indexOf(link.to);
  assert.ok(from >= 0 && to >= 0, `${where}.link must name two people in the cast`);
  // The conversation edition visits rooms in floor order, so the detail must be heard first.
  assert.ok(from < to, `${where}.link.from must come before link.to on the floor`);
  for (const key of ['tell', 'ask', 'title']) nonEmpty(link[key], `${where}.link.${key}`);
  assert.equal(link.answers.length, 2, `${where}.link.answers needs one reply for each version of the room`);
  link.answers.forEach((answer, i) => nonEmpty(answer, `${where}.link.answers[${i}]`));
  assert.notEqual(link.answers[0], link.answers[1], `${where}.link.answers must differ between versions`);
  assert.ok(link.tell.includes(cases[to].name.split(' ')[0]), `${where}.link.tell should name who to ask`);
  // Missions are quoted as an order ("<mission> By Friday."), so each must be one sentence.
  cases.forEach(c => assert.match(c.mission, /^[A-Z][^.!?]*\.$/, `${where} ${c.id}.mission must be one plain sentence`));
}

function playAll(cases, text, where) {
  const link = text.link, plans = ['strong', 'mixed', 'weak', 'forced'];
  for (let mask = 0; mask < 64; mask++) {
    const variants = Array.from({ length: 6 }, (_, i) => (mask >> i) & 1);
    // Conversation edition: floor order, with the midpoint and the board.
    const s = engine.fresh(mask + 1); s.screen = 'play'; s.variants = [...variants];
    let guard = 0;
    while (s.screen === 'play' || s.screen === 'midpoint') {
      assert.ok(guard++ < 20, `${where} classic visit must end`);
      if (s.screen === 'midpoint') { assert.ok(engine.midChoose(s, mask % 2 ? 'reopen' : 'stand', cases) || engine.midChoose(s, 'stand', cases), `${where} midpoint`); continue; }
      const i = s.caseIndex, v = cases[i].variants[variants[i]], plan = plans[(mask + i) % 4];
      if (engine.linkAvailable(s, link, cases)) assert.ok(engine.linkOpen(s, link, cases), `${where} link`);
      if (plan === 'forced') assert.ok(engine.force(s, cases), `${where} classic order ${i}`);
      else {
        for (const e of v.evidence) engine.inspect(s, e.id, cases);
        assert.ok(engine.toDiagnosis(s, cases), `${where} classic room ${i} could not be diagnosed`);
        s.pickDiagnosis = v.diagnoses[mask % 3].id; assert.ok(engine.chooseDiagnosis(s, cases));
        s.pickAction = v.actions.find(a => a.quality === plan).id; assert.ok(engine.commit(s, cases), `${where} classic room ${i}`);
      }
      assert.ok(engine.next(s, cases), `${where} classic next ${i}`);
    }
    assert.equal(s.screen, 'board', where);
    assert.ok(engine.boardLead(s, mask % 6) && engine.boardStance(s, (s.board.challenge >= 0 ? ['level', 'defend', 'blame'] : ['plain', 'round', 'promise'])[mask % 3]), `${where} board`);
    assert.ok(engine.boardAnswer(s, mask % 3, cases) && engine.finish(s), `${where} board finish`);
    assert.equal(s.screen, 'results'); assert.ok(engine.valid(copy(s), cases), `${where} classic save`);
    // Walkable office, rooms visited in reverse order.
    const o = session.fresh(mask + 7); o.started = true; o.variants = [...variants];
    for (const i of [5, 4, 3, 2, 1, 0]) {
      const v = cases[i].variants[variants[i]];
      if ((mask + i) % 5 === 0) { assert.ok(session.force(o, i, cases), `${where} office order ${i}`); continue; }
      assert.ok(session.inspect(o, i, v.evidence[2].id, cases));
      session.inspect(o, i, v.evidence[0].id, cases);
      assert.ok(session.diagnose(o, i, v.diagnoses[(mask + i) % 3].id, cases));
      assert.ok(session.commit(o, i, v.actions[(mask + i) % 4].id, cases), `${where} office room ${i}`);
    }
    assert.ok(session.startBoard(o));
    assert.ok(session.boardLead(o, 5 - (mask % 6)) && session.boardStance(o, o.board.challenge >= 0 ? 'level' : 'plain'));
    assert.ok(session.boardAnswer(o, mask % 3, cases) && session.finish(o));
    assert.ok(o.finished && session.valid(copy(o), cases), `${where} office save`);
  }
}

test('the shared stakes wording fits every story and leaves no blank to fill', () => {
  const stakes = require(path.join(docs, 'stakes.js'));
  checkPlain(stakes.TEXT, 'stakes.js');
  const text = JSON.stringify(stakes.TEXT);
  // These lines appear in every pack, so they must not belong to one story.
  assert.doesNotMatch(text, /\bAI\b|the assistant\b|\brollout\b|\bmigration\b|\bmerger\b|\bpilot\b/i, 'stakes.js names a particular story');
  const known = new Set(['first', 'mission', 'space', 'name', 'shown', 'target', 'cost', 'n', 'free', 'word', 'paper', 'trust', 'held', 'final', 'title', 'progress', 'line']);
  for (const [, key] of text.matchAll(/\{(\w+)\}/g)) assert.ok(known.has(key), `stakes.js uses an unknown blank {${key}}`);
  for (const c of base.GAME_CASES) {
    const a = stakes.pressureAction(c);
    for (const key of ['label', 'detail', 'title', 'outcome', 'lesson', 'spoken']) { nonEmpty(a[key], `pressure ${key}`); assert.doesNotMatch(a[key], /\{\w+\}/); }
    assert.ok(a.outcome.includes(c.mission), 'the order quotes the room’s own mission');
    nonEmpty(stakes.TEXT.guarded.lines[c.id], `guarded line for ${c.id}`);
  }
  assert.deepEqual(Object.keys(stakes.TEXT.board.stances).sort(), [...stakes.ROOM_STANCES, ...stakes.CLEAN_STANCES].sort());
  for (const id of [...stakes.ROOM_STANCES, ...stakes.CLEAN_STANCES]) { assert.ok(stakes.RULES.stance[id], `rule for ${id}`); nonEmpty(stakes.TEXT.board.replies[id], `reply for ${id}`); }
});

test('the pack list is well formed and the default story still passes the pack checks', () => {
  assert.equal(PACKS[0].id, DEFAULT_ID);
  assert.equal(new Set(PACKS.map(p => p.id)).size, PACKS.length);
  PACKS.forEach(p => { assert.match(p.id, /^[a-z0-9-]+$/); nonEmpty(p.title, `${p.id}.title`); nonEmpty(p.tagline, `${p.id}.tagline`); });
  checkVariantText(base.GAME_CASES, DEFAULT_ID);
  checkPlain([base.GAME_CASES, base.OFFICE_MISSIONS, base.OFFICE_PROLOGUE, base.OFFICE_FINALE, base.SCENARIO_TEXT], DEFAULT_ID);
  checkStakesText(base.SCENARIO_TEXT, base.GAME_CASES, DEFAULT_ID);
  playAll(base.GAME_CASES, base.SCENARIO_TEXT, DEFAULT_ID);
});

for (const pack of PACKS.filter(p => p.id !== DEFAULT_ID)) {
  test(`scenario pack "${pack.id}" is complete, balanced like the default, and playable in both editions`, () => {
    const file = `scenarios/${pack.id}.js`;
    assert.ok(fs.existsSync(path.join(docs, file)), `${file} is missing`);
    const w = load([file]);
    for (const key of ['GAME_CASES', 'OFFICE_PROLOGUE', 'OFFICE_MISSIONS', 'OFFICE_FINALE', 'SCENARIO_TEXT']) assert.ok(w[key], `${file} must set window.${key}`);
    checkCases(w.GAME_CASES, pack.id);
    checkVariantText(w.GAME_CASES, pack.id);
    checkPlain([w.GAME_CASES, w.OFFICE_MISSIONS, w.OFFICE_PROLOGUE, w.OFFICE_FINALE, w.SCENARIO_TEXT], pack.id);
    sameShape(w.OFFICE_PROLOGUE, base.OFFICE_PROLOGUE, `${pack.id} OFFICE_PROLOGUE`);
    sameShape(w.OFFICE_MISSIONS, base.OFFICE_MISSIONS, `${pack.id} OFFICE_MISSIONS`);
    assert.deepEqual(w.OFFICE_MISSIONS.map(m => m.id), base.OFFICE_MISSIONS.map(m => m.id));
    sameShape(w.OFFICE_FINALE, base.OFFICE_FINALE, `${pack.id} OFFICE_FINALE`);
    sameShape(w.SCENARIO_TEXT, base.SCENARIO_TEXT, `${pack.id} SCENARIO_TEXT`);
    assert.equal(w.SCENARIO_TEXT.id, pack.id);
    assert.ok(Number.isInteger(w.SCENARIO_TEXT.classic.weeks) && w.SCENARIO_TEXT.classic.weeks >= 6 && w.SCENARIO_TEXT.classic.weeks <= 52, 'weeks must be 6–52');
    // Leftover wording from the AI story is the most likely copy-and-edit slip.
    const text = JSON.stringify([w.GAME_CASES, w.OFFICE_PROLOGUE, w.OFFICE_MISSIONS, w.OFFICE_FINALE, w.SCENARIO_TEXT]);
    assert.doesNotMatch(text, /\bAI\b|\bA\.I\.|artificial intelligence|the assistant\b/i, 'pack mentions the AI story');
    checkStakesText(w.SCENARIO_TEXT, w.GAME_CASES, pack.id);
    playAll(w.GAME_CASES, w.SCENARIO_TEXT, pack.id);
  });
}
