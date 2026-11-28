(function (root) {
  'use strict';
  const VERSION = 1;
  const clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, n));
  function shuffle(items, seed) {
    const a = [...items]; let n = seed >>> 0;
    for (let i = a.length - 1; i > 0; i--) {
      n = (1664525 * n + 1013904223) >>> 0;
      const j = n % (i + 1); [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fresh(seed = Date.now() % 2147483647) {
    return { version: VERSION, seed, screen: 'briefing', caseIndex: 0,
      variants: shuffle([0, 0, 0, 1, 1, 1], seed), phase: 'investigate',
      opened: [], activeEvidence: null, diagnosisId: null, actionId: null,
      progress: 0, trust: 70, history: [], transferAnswers: [], transferIds: [],
      transferIndex: 0, transferRevealed: false, completedAt: null };
  }
  function current(state, cases) {
    const c = cases[state.caseIndex]; return { c, v: c.variants[state.variants[state.caseIndex]] };
  }
  function inspect(state, id, cases) {
    if (state.phase !== 'investigate') return false;
    const { v } = current(state, cases);
    if (!v.evidence.some(e => e.id === id)) return false;
    if (!state.opened.includes(id)) {
      if (state.opened.length >= 2) return false;
      state.opened.push(id);
    }
    state.activeEvidence = id; return true;
  }
  function commit(state, cases) {
    if (state.phase !== 'act' || !state.diagnosisId || !state.actionId) return false;
    const { c, v } = current(state, cases);
    const diagnosis = v.diagnoses.find(x => x.id === state.diagnosisId);
    const action = v.actions.find(x => x.id === state.actionId);
    if (!diagnosis || !action) return false;
    const record = { caseId: c.id, caseIndex: state.caseIndex, variant: state.variants[state.caseIndex],
      diagnosisId: diagnosis.id, actionId: action.id, diagnosisCorrect: !!diagnosis.correct,
      quality: action.quality, opened: [...state.opened], effects: { ...action.effects } };
    state.history.push(record);
    state.progress = clamp(state.progress + action.effects.progress);
    state.trust = clamp(state.trust + action.effects.trust);
    state.phase = 'feedback'; return true;
  }
  function next(state, cases) {
    if (state.phase !== 'feedback') return false;
    if (state.caseIndex === cases.length - 1) {
      const need = state.history.filter(x => !x.diagnosisCorrect || x.quality !== 'strong').map(x => x.caseIndex);
      state.transferIds = [...new Set([...need, 0, 2, 5, 1, 3, 4])].slice(0, 3);
      state.screen = 'transfer'; state.transferIndex = 0; state.transferRevealed = false;
      return true;
    }
    state.caseIndex++; state.phase = 'investigate'; state.opened = []; state.activeEvidence = null;
    state.diagnosisId = null; state.actionId = null; return true;
  }
  function answerTransfer(state, option, cases) {
    if (state.screen !== 'transfer' || state.transferRevealed) return false;
    const c = cases[state.transferIds[state.transferIndex]];
    if (!c || !c.transferOptions[option]) return false;
    state.transferAnswers.push({ caseIndex: state.transferIds[state.transferIndex], option, correct: !!c.transferOptions[option].correct });
    state.transferRevealed = true; return true;
  }
  function nextTransfer(state) {
    if (!state.transferRevealed) return false;
    if (state.transferIndex >= 2) { state.screen = 'results'; state.completedAt = new Date().toISOString(); }
    else { state.transferIndex++; state.transferRevealed = false; }
    return true;
  }
  function outcome(state) {
    if (state.progress >= 65 && state.trust >= 50) return 'thriving';
    if (state.progress >= 40 && state.trust >= 35) return 'fragile';
    return 'stalled';
  }
  function valid(s, cases) {
    const basic = !!s && s.version === VERSION && Number.isFinite(s.seed) &&
      ['briefing','play','transfer','results'].includes(s.screen) &&
      ['investigate','diagnose','act','feedback'].includes(s.phase) &&
      Number.isInteger(s.caseIndex) && s.caseIndex >= 0 && s.caseIndex < cases.length &&
      Array.isArray(s.variants) && s.variants.length === cases.length && s.variants.every(x => x === 0 || x === 1) &&
      Array.isArray(s.history) && s.history.length <= cases.length && Array.isArray(s.opened) &&
      Array.isArray(s.transferAnswers) && Array.isArray(s.transferIds) &&
      Number.isFinite(s.progress) && Number.isFinite(s.trust);
    if (!basic) return false;
    const v=cases[s.caseIndex].variants[s.variants[s.caseIndex]];
    if(s.opened.length>2 || new Set(s.opened).size!==s.opened.length || s.opened.some(id=>!v.evidence.some(e=>e.id===id)))return false;
    if(['act','feedback'].includes(s.phase)&&!v.diagnoses.some(d=>d.id===s.diagnosisId))return false;
    if(s.phase==='feedback'&&!v.actions.some(a=>a.id===s.actionId))return false;
    if(s.history.some((r,i)=>r.caseIndex!==i||r.variant!==s.variants[i]||!cases[i].variants[r.variant].actions.some(a=>a.id===r.actionId)))return false;
    if(['transfer','results'].includes(s.screen) && (s.history.length!==cases.length||s.transferIds.length!==3||s.transferIds.some(i=>!Number.isInteger(i)||!cases[i])))return false;
    return s.progress>=0&&s.progress<=100&&s.trust>=0&&s.trust<=100;
  }
  const api = { VERSION, fresh, current, inspect, commit, next, answerTransfer, nextTransfer, outcome, valid, shuffle };
  root.GameEngine = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
