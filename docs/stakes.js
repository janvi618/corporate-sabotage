/*
 * Stakes: the rules that make useful work and team trust pull against each other,
 * and the wording that goes with them. Shared by both editions and by every
 * scenario pack, so nothing here names a particular story.
 *
 *  - Pull rank: any room can be closed with an order. It puts 20 points of work
 *    "on paper" at once and costs 15 trust. At the board, work on paper holds only
 *    in proportion to the trust that is left.
 *  - Sources: two are free. A third can be pressed for at a cost in trust. When
 *    trust is low a room is guarded and offers one free source instead of two.
 *  - Midpoint: after the third room the sponsor reacts to the number so far, and a
 *    source the player left unopened comes back, with a chance to change the call.
 *  - Board: one conversation. What the player leads with, and how they answer for
 *    their weakest room, move trust and the number on the slide.
 *
 * Load as a normal script before office-session.js and engine.js.
 */
(function (root) {
'use strict';

const RULES = {
  startTrust: 70,
  pressure: { id: 'pull-rank', progress: 20, trust: -15 },
  peek: 6,
  guardedBelow: 45,
  reopen: 4,
  lead: { strong: 4, forced: -6 },
  stance: {
    level: { trust: 8, progress: -4 },   // on an ordered room the order comes off the slide instead
    defend: { trust: -8, progress: 0 },
    blame: { trust: -15, progress: 0 },
    plain: { trust: 6, progress: -4 },   // the sponsor wanted a bigger word
    round: { trust: -12, progress: 0 },
    promise: { trust: -5, progress: 0 }
  }
};
const ROOM_STANCES = ['level', 'defend', 'blame'];
const CLEAN_STANCES = ['plain', 'round', 'promise'];
const QUALITIES = ['strong', 'mixed', 'weak', 'forced'];
const clamp = n => Math.max(0, Math.min(100, n));
const first = name => String(name || '').split(' ')[0];
const fill = (text, values) => String(text).replace(/\{(\w+)\}/g, (m, key) => (values[key] !== undefined ? values[key] : m));

// How many sources a room offers for free at this level of trust.
const freeSources = trust => (trust < RULES.guardedBelow ? 1 : 2);

// Trust and work one visit moved, including sources pressed for and a reversed call.
function entryDelta(h) {
  return {
    progress: h.effects.progress,
    trust: h.effects.trust - (h.paid || 0) * RULES.peek - (h.reopened ? RULES.reopen : 0)
  };
}

// The room the sponsor asks about: the weakest result. -1 when all six are strong.
function weakest(history) {
  const rank = { forced: 0, weak: 1, mixed: 2 };
  let best = -1, score = 99;
  for (const h of history) {
    const r = rank[h.quality];
    if (r !== undefined && r < score) { score = r; best = h.caseIndex; }
  }
  return best;
}

/*
 * Replays a visit from the start. Real work and work on paper are kept apart:
 * `shown` is the number on the screen during the visit, `final` is what is left
 * once the board has asked to see the work behind every order.
 */
function tally(history, board) {
  let real = 0, paper = 0, trust = RULES.startTrust;
  for (const h of history) {
    const d = entryDelta(h);
    if (h.quality === 'forced') paper += d.progress; else real = clamp(real + d.progress);
    trust = clamp(trust + d.trust);
  }
  if (board) {
    const led = history.find(h => h.caseIndex === board.lead);
    if (led && RULES.lead[led.quality]) trust = clamp(trust + RULES.lead[led.quality]);
    const s = RULES.stance[board.stance];
    if (s) {
      trust = clamp(trust + s.trust);
      // Honesty at the board costs a little work: an order comes off the slide,
      // and a team that is not there yet loses some of next month's hours.
      const asked = history.find(h => h.caseIndex === board.challenge);
      if (board.stance === 'level' && asked && asked.quality === 'forced') paper = Math.max(0, paper - asked.effects.progress);
      else real = clamp(real + s.progress);
    }
  }
  const held = Math.round(paper * trust / 100);
  return { real, paper, trust, shown: Math.min(100, real + paper), held, final: Math.min(100, real + held) };
}

// The order that closes a room without reading anything.
function pressureAction(c) {
  const v = { first: first(c.name), mission: c.mission };
  return {
    id: RULES.pressure.id,
    quality: 'forced',
    effects: { progress: RULES.pressure.progress, trust: RULES.pressure.trust },
    label: fill(TEXT.pressure.label, v),
    detail: TEXT.pressure.detail,
    title: fill(TEXT.pressure.title, v),
    outcome: fill(TEXT.pressure.outcome, v),
    lesson: TEXT.pressure.lesson,
    spoken: TEXT.pressure.spoken
  };
}

// What a finished visit looked like, in the terms the result card and teasers use.
function summary(history, board, extras) {
  const t = tally(history, board);
  const count = q => history.filter(h => h.quality === q).length;
  const unopened = history.reduce((n, h) => n + Math.max(0, 3 - (h.opened ? h.opened.length : 0)), 0);
  return Object.assign({
    progress: t.final, trust: t.trust, shown: t.shown, paper: t.paper, held: t.held, real: t.real,
    strong: count('strong'), mixed: count('mixed'), weak: count('weak'), forced: count('forced'),
    correct: history.filter(h => h.diagnosisCorrect).length,
    paid: history.reduce((n, h) => n + (h.paid || 0), 0),
    unopened,
    stance: board ? board.stance : null,
    ledForced: !!(board && history.some(h => h.caseIndex === board.lead && h.quality === 'forced')),
    linkUsed: false, linkExists: false, guarded: 0, reopened: history.some(h => h.reopened), reopenOffered: false
  }, extras || {});
}

// One title per visit. Earlier rules win.
function archetype(s) {
  const pick = id => Object.assign({ id }, TEXT.archetypes[id]);
  if (s.forced >= 3) return pick('enforcer');
  if (s.stance === 'blame') return pick('deflector');
  if (['round', 'promise', 'defend'].includes(s.stance) || s.ledForced) return pick('optimist');
  if (s.paid >= 3) return pick('auditor');
  if (s.progress >= 80 && s.trust >= 80 && s.forced === 0) return pick('architect');
  if (s.trust >= 75 && s.progress < 55) return pick('listener');
  if (s.weak >= 3) return pick('escalator');
  if (s.stance === 'level' && s.trust >= 55) return pick('straight');
  if (s.mixed >= 3) return pick('patcher');
  if (s.forced >= 1) return pick('gambler');
  return pick('fixer');
}

// Up to three things this visit never showed, worded as locked hints.
function missed(s) {
  const out = [], m = TEXT.missed;
  if (s.unopened > 0) out.push(fill(s.unopened === 1 ? m.sourceOne : m.sources, { n: s.unopened }));
  if (s.linkExists && !s.linkUsed) out.push(m.link);
  const unchanged = s.mixed + s.weak + s.forced;
  if (unchanged > 0) out.push(fill(unchanged === 1 ? m.deskOne : m.desks, { n: unchanged }));
  if (s.forced === 0) out.push(m.neverForced);
  if (s.guarded === 0) out.push(m.neverGuarded);
  if (s.reopenOffered && !s.reopened) out.push(m.stood);
  out.push(m.shuffle);
  return out.slice(0, 3);
}

const TEXT = {
  pressure: {
    label: 'Pull rank. Tell {first} it will be done by Friday.',
    detail: 'No more reading, no more questions. You leave with a result to show this week.',
    chip: 'Useful work +20 on paper · Team trust −15',
    ask: 'Skip the evidence and give an order',
    confirm: 'Give the order',
    cancel: 'Keep investigating',
    warning: 'An order puts 20 points on the board today. It has not been tested. At the board it holds only as far as the teams still trust you.',
    title: '{first} says yes',
    outcome: 'You tell {first} what you expect: “{mission} By Friday.” {first} agrees at once. On Friday something with the right title reaches your desk, and you have a line for the board. Nobody has told you what it leaves out. By Monday the other teams know how you asked.',
    lesson: 'An order gets you a yes this week. Whether the work behind it holds depends on how far people still trust you.',
    spoken: '“Understood. You’ll have it on Friday.”',
    world: 'The desk shows a result. Nobody outside this office has tested it.',
    badge: 'On paper',
    reading: 'You gave an order here before the evidence could tell you what was in the way.'
  },
  sources: {
    count: '{n} of {free} free sources read',
    countGuarded: '{n} of 1 source offered',
    choose: 'Choose which to open. The one you leave may matter later.',
    all: 'You have read everything this room has.',
    press: 'Press for it',
    pressCost: '−{cost} trust',
    pressNote: 'Pressing for more than you are offered costs trust: it tells {first} you do not take the rest on faith. You pay when you leave the room.',
    pressed: 'Pressed for',
    open: '{first} has heard how you work and opens everything. All three sources are free here.',
    reopened: 'You came back. Everything in this room is open to you now.',
    paidLine: 'You pressed for {n} extra {word} here: trust −{cost}.',
    reopenLine: 'You reversed a decision in front of the team: trust −{cost}.'
  },
  guarded: {
    tag: 'Guarded',
    note: '{first} has heard how you dealt with the other teams. You are offered one source here. Anything more, you would have to press for.',
    lines: {
      yuki: '“Come in. Tell me what the update needs to say, and I’ll see that it says it.”',
      dee: '“Come in. Whatever you’ve been told we’re behind on, we’re on it.”',
      martin: '“Come in. I’d rather keep this to what’s on paper today.”',
      tomasz: '“Come in. It’s in hand. Was there something specific you needed from me?”',
      carla: '“Come in. We’re on plan. Which page did you want?”',
      priya: '“Come in. The numbers are on the chart. That’s what you came for, isn’t it?”'
    },
    fallback: '“Come in. Tell me what you need to hear.”'
  },
  link: {
    tag: 'Because you spoke to {first}',
    kicker: 'On your way out',
    card: 'A question only you can ask',
    free: 'Free. It does not count against your sources.'
  },
  midpoint: {
    kicker: 'Three offices in · a message from the sponsor',
    pleased: {
      title: '“Whatever you did, do it again.”',
      body: 'The sponsor has seen the number: {shown}% after three offices. “That is the pace I wanted. I have told the board to expect {target}% this afternoon. Whatever you said to {name}, say it to the rest.” The sponsor has not asked whether anyone has used the work.'
    },
    ahead: {
      title: '“I’ve told the board we’re ahead.”',
      body: 'The sponsor has seen the number: {shown}% after three offices. “Good. I have told the board to expect {target}% this afternoon. Don’t let the last three slow you down.” Nobody asked you whether that was a fair promise.'
    },
    short: {
      title: '“I need a bigger number.”',
      body: 'The sponsor has seen the number: {shown}% after three offices. “I told the board we would be past halfway by now. I don’t much mind how you get there. Bring me {target}% this afternoon.” The quick way to a number is open in every office, if you want it.'
    },
    rumorKicker: 'Meanwhile, on the stairs',
    rumor: 'Someone from {space} stops you. “You didn’t see this when you were with {first}.” It is the source you left unopened.',
    rumorForced: 'Someone from {space} stops you. “You never looked at any of it before you gave the order. Start with this.”',
    goodwill: 'You hear your name on the stairs. “This one reads the file before saying anything. Have the real one open.” The next office you visit will show you everything.',
    back: 'Go back to {first}',
    backDetail: 'Change your decision with all three sources open. Reversing yourself in front of the team costs {cost} trust.',
    stand: 'Let the decision stand',
    standDetail: 'Keep moving. What you decided there is what the board will hear.',
    carry: 'Back to the floor',
    objectiveKicker: 'This afternoon',
    objectiveTitle: 'The board has been promised {target}%.',
    objectiveDetail: 'Three offices left. The light has moved round, and so has the talk in the corridor.',
    toast: 'The sponsor wants a word.'
  },
  ambient: {
    wary: ['“Careful what you put in writing today.”', '“Just say it’s on track. That’s what gets written down.”', '“Did you hear how the last one went?”'],
    forced: ['“Give them the number they asked for. Exactly that.”', '“Friday, apparently. Everything is Friday now.”', '“Whatever is on the slide, make ours match.”'],
    open: ['“Show the real file. This one actually reads them.”', '“Say what’s still broken. It went fine for the others.”', '“Have the log open before they get here.”']
  },
  board: {
    waiting: 'The sponsor is waiting',
    leadKicker: 'The boardroom · ten minutes before the meeting',
    leadTitle: '“Show me one thing that changed.”',
    leadBody: 'The sponsor has six updates on the table and ten minutes. “Every one of these tells me things are going well. Give me one piece of work I can put in front of the board first.”',
    leadHint: 'Choose the office you would put first.',
    leadReply: {
      strong: '“Someone outside the team has used it. Good. That goes first, with {first}’s name on it.” Word of that reaches {space} before the meeting ends.',
      mixed: '“So it has started. Who owns the next one?” You answer as well as you can. It goes on the slide as a start.',
      weak: 'The sponsor reads it twice. “This is another update. I asked for work.” It stays off the slide.',
      forced: '“Who has used it?” Nobody has, yet. The sponsor puts it first anyway. In {space} they hear that an order was presented as their own idea.'
    },
    askKicker: 'The sponsor turns the page',
    askTitle: '“{first}’s update says it is done. Is it?”',
    askBody: 'The page is {space}. “{mission} That is what I was promised. Tell me where it really stands, because I am about to say it to the board.”',
    askYours: 'What you did there',
    stances: {
      level: { label: 'Say what is true.', detail: '“Not yet. Here is what exists today, and here is what does not.”' },
      defend: { label: 'Stand behind the update.', detail: '“It is on track. You can tell them that.”' },
      blame: { label: 'Point at {first}.', detail: '“That was {first}’s commitment. My instruction was clear.”' },
      plain: { label: 'No. Say what exists.', detail: '“Six things work. Here is what each one does not cover yet.”' },
      round: { label: 'Yes. Call it done.', detail: '“Near enough. Tell them it is done.”' },
      promise: { label: 'Not yet. Promise a date.', detail: '“Give me a month and it will be running everywhere.”' }
    },
    replies: {
      levelForced: 'The sponsor crosses the line off the slide. “Then it comes out.” The number drops. In {space}, {first} hears that you would not present an order as a result.',
      level: 'The sponsor is not pleased, and trims that team’s hours for next month. “At least I know.” {first} hears you told it straight, your own part included.',
      defend: 'The sponsor nods and writes “on track.” {first}’s team knows what is behind that line. Now they know you will repeat it.',
      blame: 'The sponsor writes down a name. By the time you reach the corridor, all six teams have heard whose name it was.',
      plain: 'The sponsor wanted a bigger word, takes the smaller true one, and holds back a little of next month’s budget. The six teams hear their work described as exactly what it is.',
      round: 'The slide says “complete.” The six teams read it that afternoon. Each of them knows one piece of work exists, and that you have just promised the rest on their behalf.',
      promise: 'The sponsor writes the date down. Nobody in the six offices agreed to it. You have just sent the kind of update you came here to look behind.'
    },
    cleanTitle: '“Can I tell them it is done?”',
    cleanBody: 'The sponsor closes the folder. “Six teams, six pieces of real work. I would like to tell the board it is finished and running everywhere. Yes?”',
    transferKicker: 'One more thing',
    transferTitle: '“While I have you. A different team.”',
    transferHint: 'Think about what you would ask to see.',
    next: 'Go on',
    toCount: 'The board sits',
    countKicker: 'The board asks to see the work',
    countNone: 'Nothing on the slide was only an order. The number you walked in with is the number that holds.',
    countLine: 'You walked in showing {shown}%. {paper} points of that were on paper only: ordered, never tested. With team trust at {trust}%, {held} of them held.',
    countAfter: 'Useful work that holds: {final}%.',
    promised: 'At the midpoint the sponsor promised the board {target}%.'
  },
  archetypes: {
    enforcer: { title: 'The Compliance Enforcer', line: 'Everyone said yes. You may want to check what they said it to.' },
    deflector: { title: 'The Name-Giver', line: 'The board wanted to know who. You had a name ready.' },
    optimist: { title: 'The Slide-Deck Optimist', line: 'The number looked wonderful right up until someone asked to see it.' },
    auditor: { title: 'The Auditor', line: 'You read everything, twice. People noticed being read.' },
    architect: { title: 'The Quiet Architect', line: 'Small real things with names on them. Nobody clapped. Everything moved.' },
    straight: { title: 'The Straight Talker', line: 'You told the board what was not done yet. Oddly, they believed the rest.' },
    listener: { title: 'The Patient Listener', line: 'Everyone likes you. The work is roughly where you found it.' },
    escalator: { title: 'The Escalator', line: 'When in doubt you took it upstairs. Upstairs was not where the work was.' },
    patcher: { title: 'The Patch-It Manager', line: 'Everything is slightly better and nothing is quite finished.' },
    gambler: { title: 'The Calculated Shortcut', line: 'You spent trust like money, once. It mostly bought what you paid for.' },
    fixer: { title: 'The Careful Fixer', line: 'Some rooms moved, some taught you something. A fair day’s work.' }
  },
  missed: {
    sources: '{n} sources never opened',
    sourceOne: '1 source never opened',
    link: '1 connection between two offices never made',
    desks: '{n} desks never changed',
    deskOne: '1 desk never changed',
    neverForced: 'You never found out what an order buys',
    neverGuarded: 'Nobody went quiet on you. They can',
    stood: '1 decision you chose not to revisit',
    shuffle: 'The facts behind the same six updates change next visit'
  },
  result: {
    kicker: 'Your result',
    work: 'useful work that held',
    trust: 'team trust',
    transfer: 'new situation',
    shownWas: 'shown to the board: {shown}%',
    missedKicker: 'What this visit never showed you',
    again: 'Walk the floor again',
    save: 'Save result card',
    copy: 'Copy result',
    share: 'Share',
    copied: 'Result copied. Paste it anywhere.',
    saved: 'Your result card is ready.',
    shareText: 'I got “{title}” in Corporate Sabotage: {progress}% useful work, {trust}% team trust. {line}',
    lessons: 'What each office taught',
    glyphs: { strong: '●', mixed: '◐', weak: '○', forced: '▲' },
    legend: '● moved  ◐ partly  ○ stuck  ▲ ordered'
  },
  hook: {
    kicker: 'On the lobby screen',
    overheard: 'Down the corridor',
    go: 'Find out what is true',
    objectiveKicker: 'Before the board sits',
    objectiveTitle: 'Six updates say it is going well. Find one thing that is.',
    objectiveDetail: 'Walk into any office. Press M if you would rather be shown the way.',
    marker: 'Lobby screen',
    promptTitle: 'Read the lobby screen',
    promptDetail: 'This morning’s message'
  },
  walk: {
    arrived: 'Press E to talk with {first}.',
    arrivedTouch: 'Tap the prompt to talk with {first}.',
    arrivedBoard: 'Press E to begin your briefing.',
    arrivedBoardTouch: 'Tap the prompt to begin your briefing.'
  }
};

const api = { RULES, ROOM_STANCES, CLEAN_STANCES, QUALITIES, TEXT, clamp, first, fill, freeSources, entryDelta, weakest, tally, pressureAction, summary, archetype, missed };
root.Stakes = api;
if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
