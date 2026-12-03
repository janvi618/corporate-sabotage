/*
 * The conversation edition: the same visit as the walkable office, taken one
 * room at a time. All of the rules live in office-session.js and stakes.js; this
 * file only adds the screen the player is on and the room in front of them.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const Session = root.OfficeSession || (node ? require('./office-session.js') : null);
  const VERSION = 2, SCREENS = ['briefing', 'play', 'midpoint', 'board', 'results'];
  const OUTCOMES = { strong: 'thriving', mixed: 'fragile', weak: 'stalled' };

  function fresh(seed) {
    const core = seed === undefined ? Session.fresh() : Session.fresh(seed);
    return Object.assign(core, { classic: VERSION, started: true, screen: 'briefing', caseIndex: 0, activeEvidence: null, pickDiagnosis: null, pickAction: null });
  }
  const room = state => state.encounters[state.caseIndex];
  function current(state, cases) {
    const c = cases[state.caseIndex];
    return { c, v: c.variants[state.variants[state.caseIndex]], e: room(state) };
  }
  const entry = state => state.history.find(h => h.caseIndex === state.caseIndex) || null;
  function clearPicks(state) { state.activeEvidence = null; state.pickDiagnosis = null; state.pickAction = null; }

  function inspect(state, id, cases, pay = false) {
    if (state.screen !== 'play' || !Session.inspect(state, state.caseIndex, id, cases, pay)) return false;
    state.activeEvidence = id; return true;
  }
  const linkAvailable = (state, link, cases) => state.screen === 'play' && Session.linkAvailable(state, state.caseIndex, link, cases);
  function linkOpen(state, link, cases) {
    if (state.screen !== 'play' || !Session.linkOpen(state, state.caseIndex, link, cases)) return false;
    state.activeEvidence = 'link'; return true;
  }
  const toDiagnosis = (state, cases) => state.screen === 'play' && Session.interpret(state, state.caseIndex, cases);
  const backToEvidence = (state, cases) => state.screen === 'play' && Session.revisit(state, state.caseIndex, cases);
  function chooseDiagnosis(state, cases) {
    if (state.screen !== 'play' || typeof state.pickDiagnosis !== 'string') return false;
    return Session.diagnose(state, state.caseIndex, state.pickDiagnosis, cases);
  }
  function backToDiagnosis(state, cases) {
    if (state.screen !== 'play' || !Session.reconsider(state, state.caseIndex, cases)) return false;
    state.pickAction = null; return true;
  }
  function commit(state, cases) {
    if (state.screen !== 'play' || typeof state.pickAction !== 'string') return false;
    return Session.commit(state, state.caseIndex, state.pickAction, cases);
  }
  const force = (state, cases) => state.screen === 'play' && Session.force(state, state.caseIndex, cases);

  // The next undecided room in floor order, or the board when all six are done.
  function advance(state) {
    clearPicks(state);
    for (let i = 0; i < state.encounters.length; i++) {
      if (!state.history.some(h => h.caseIndex === i)) { state.caseIndex = i; state.screen = 'play'; return true; }
    }
    if (!Session.startBoard(state)) return false;
    state.screen = 'board'; return true;
  }
  function next(state, cases) {
    if (state.screen !== 'play' || !entry(state)) return false;
    if (state.mid && !state.mid.seen) { Session.seeMid(state); clearPicks(state); state.screen = 'midpoint'; return true; }
    return advance(state);
  }
  // At the midpoint: go back on the offered decision, let it stand, or simply carry on.
  function midChoose(state, choice, cases) {
    if (state.screen !== 'midpoint' || !state.mid) return false;
    if (choice === 'reopen') {
      const offer = state.mid.offer;
      if (!Session.reopen(state, cases)) return false;
      clearPicks(state); state.caseIndex = offer; state.screen = 'play'; return true;
    }
    if (state.mid.offer !== null && state.mid.choice === null && !Session.stand(state)) return false;
    return advance(state);
  }
  const boardLead = (state, i) => state.screen === 'board' && Session.boardLead(state, i);
  const boardStance = (state, stance) => state.screen === 'board' && Session.boardStance(state, stance);
  const boardAnswer = (state, option, cases) => state.screen === 'board' && Session.boardAnswer(state, option, cases);
  function finish(state) {
    if (state.screen !== 'board' || !Session.finish(state)) return false;
    state.screen = 'results'; return true;
  }
  const outcome = state => OUTCOMES[Session.outcome(state)];

  function valid(s, cases) {
    try {
      if (!s || s.classic !== VERSION || !Session.valid(s, cases)) return false;
      if (!SCREENS.includes(s.screen) || !Number.isInteger(s.caseIndex) || s.caseIndex < 0 || s.caseIndex >= cases.length) return false;
      for (const key of ['activeEvidence', 'pickDiagnosis', 'pickAction']) if (s[key] !== null && typeof s[key] !== 'string') return false;
      if (s.screen === 'midpoint' && !(s.mid && s.mid.seen)) return false;
      if (s.screen === 'board' && (!s.board || s.finished)) return false;
      if (s.screen === 'results' && !s.finished) return false;
      if (s.finished && s.screen !== 'results') return false;
      if (s.board && !['board', 'results'].includes(s.screen)) return false;
      return true;
    } catch { return false; }
  }
  const api = { VERSION, fresh, current, entry, inspect, linkAvailable, linkOpen, toDiagnosis, backToEvidence, chooseDiagnosis, backToDiagnosis, commit, force, next, midChoose, boardLead, boardStance, boardAnswer, finish, outcome, valid, shuffle: Session.shuffle, score: Session.score, ready: Session.ready };
  root.GameEngine = api;
  if (node) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
