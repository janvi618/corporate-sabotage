(() => {
  'use strict';
  const CASES = window.GAME_CASES, G = window.GameEngine, S = window.Stakes, X = S.TEXT;
  const app = document.getElementById('app'), modalRoot = document.getElementById('modal-root');
  const music = document.getElementById('ambience'); music.volume = 0.13;
  const KEY = window.SCENARIO ? window.SCENARIO.storageKey('halden-learning-v1') : 'halden-learning-v1', PREFS = 'halden-learning-preferences';
  const story = window.SCENARIO_TEXT, T = story.classic, link = story.link || null, hook = story.hook || null;
  const PRESSURE = S.RULES.pressure.id;
  const track = (name, props) => { try { if (window.track) window.track(name, Object.assign({ scenario: story.id || 'ai-rollout', edition: 'conversation' }, props)); } catch {} };
  // Each version of a case may carry its own greeting, takeaway and field-note title.
  const variantOf = (c, i) => c.variants[(state && state.variants ? state.variants[i] : 0)] || c.variants[0];
  const noteTitle = (c, v) => (v && v.noteTitle) || c.pattern;
  const takeaway = (c, v) => (v && v.takeaway) || c.takeaway;
  const first = i => S.first(CASES[i].name);
  const place = i => CASES[i].location.replace(/^The /, 'the ');
  const entryOf = i => state.history.find(h => h.caseIndex === i);
  const actionOf = h => h.actionId === PRESSURE ? S.pressureAction(CASES[h.caseIndex]) : CASES[h.caseIndex].variants[h.variant].actions.find(a => a.id === h.actionId);
  const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
  // Score changes as applied, after clamping at 0 and 100.
  function appliedDelta(caseIndex) {
    let progress = 0, trust = S.RULES.startTrust;
    for (const r of state.history) {
      const d = S.entryDelta(r), p = Math.min(100, progress + d.progress), t = S.clamp(trust + d.trust);
      if (r.caseIndex === caseIndex) return { progress: p - progress, trust: t - trust };
      progress = p; trust = t;
    }
    return null;
  }
  // Sources the room in front of the player offers for free.
  function sources() {
    const e = state.encounters[state.caseIndex], free = e.free ?? (state.mid && state.mid.goodwill ? 3 : S.freeSources(state.trust));
    return { e, free, guarded: free === 1 && !e.again, open: free === 3 && !e.again };
  }
  function summarise() {
    return S.summary(state.history, state.board, { linkExists: !!link, linkUsed: state.encounters.some(e => e.link), guarded: state.encounters.filter(e => e.free === 1).length, reopenOffered: !!state.mid && state.mid.offer !== null, reopened: !!state.mid && state.mid.choice === 'reopen' });
  }
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = null, screen = 'landing', toastTimer, focusReturn = null;
  let preferences = { sound: false, motion: !matchMedia('(prefers-reduced-motion: reduce)').matches };
  try { const p = JSON.parse(localStorage.getItem(PREFS)); if (p) preferences.motion = p.motion !== false; } catch {}
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (G.valid(s, CASES)) state = s; } catch {}
  const announce = text => { document.getElementById('announcer').textContent = text; };
  function toast(text) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.textContent = ''; }, 4200);
  }
  function save() { try { if (state) localStorage.setItem(KEY, JSON.stringify(state)); } catch { announce('Your browser cannot save progress. You can keep playing in this tab.'); } }
  function sound() {
    if (preferences.sound) music.play().catch(() => { preferences.sound = false; updateAudioButton(); });
    else music.pause();
    updateAudioButton();
  }
  function updateAudioButton() { document.querySelectorAll('[data-action="sound"]').forEach(b => { b.textContent = preferences.sound ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', String(preferences.sound)); }); }
  function topbar() {
    return `<header class="topbar"><button class="brand" data-action="home" aria-label="Halden Works home"><span class="brand-mark" aria-hidden="true">H</span><span class="brand-text">HALDEN WORKS<span>CORPORATE SABOTAGE</span></span></button><nav class="top-actions" aria-label="Game controls"><button class="icon-btn" data-action="sound" aria-pressed="${preferences.sound}">${preferences.sound?'Sound on':'Sound off'}</button><button class="icon-btn" data-action="motion" aria-pressed="${preferences.motion}">Motion ${preferences.motion?'on':'off'}</button><button class="icon-btn" data-action="notes">Field notes${state?.history.length?` <span class="notes-count">${state.history.length}</span>`:''}</button></nav></header>`;
  }
  function media(name, className = 'scene-art') {
    const path = `assets/${name}`;
    return preferences.motion ? `<video class="${className}" poster="${path}.webp" src="${path}.mp4" autoplay muted loop playsinline aria-hidden="true"></video>` : `<img class="${className}" src="${path}.webp" alt="" />`;
  }
  function landing() {
    return `<main class="landing"><div class="landing-art">${media('meeting')}</div><div class="landing-shade"></div><div class="landing-content"><div class="eyebrow">AN IMMERSIVE LEADERSHIP GAME</div><h1>Corporate<br>Sabotage</h1><div class="italic landing-question">So why is nothing moving?</div><p class="lede">${esc(T.lede)}</p>${window.SCENARIO?`<div class="scenario-choice">${window.SCENARIO.pickerHTML()}</div>`:''}<div class="button-row"><button class="primary-btn" data-action="${state?'resume':'start'}">${state?(state.screen==='results'?'View your debrief':esc(T.resume)):'Take the chair'}</button>${state?'<button class="secondary-btn" data-action="new">Start a new session</button>':''}</div><div class="landing-foot"><span>15–20 MINUTES</span><span>6 CONVERSATIONS</span><span>YOUR DECISIONS MATTER</span></div><p class="save-note">Investigate the evidence. Protect trust. Make the work move.</p></div><div class="landing-credit">A fictional case. A familiar workplace.</div></main>`;
  }
  // The first screen after "Take the chair": the sponsor's message and what was
  // overheard in the corridor come before any instructions.
  function briefing() {
    const memo = hook ? `<div class="memo"><div class="eyebrow">${esc(hook.from)}</div>${hook.lines.map(l => `<p>${esc(l)}</p>`).join('')}</div><div class="overheard"><span>${esc(X.hook.overheard)}</span>${hook.overheard.map(l => `<p>${esc(l)}</p>`).join('')}</div>` : `<p class="brief-voice">${esc(T.briefingVoice)}</p>`;
    return `<main class="briefing"><div class="briefing-letter fade-enter"><div class="stamp">FOR YOUR EYES ONLY</div>${memo}<h1>You have the chair.</h1><p>${esc(T.briefingRole)}</p><div class="objectives"><div class="objective"><b>Look beneath the update.</b><span>Each office offers two sources. You can press for the third, and it costs trust.</span></div><div class="objective"><b>Diagnose before acting.</b><span>Similar behavior can hide avoidance, capacity limits, or a genuine risk. Treat your first impression as a hypothesis.</span></div><div class="objective"><b>Or pull rank.</b><span>An order closes any office at once and puts a number on the board. Whether it holds depends on how far people still trust you.</span></div></div><div class="brief-note">Aim for 65 progress and 50 trust. No countdown. Your session saves automatically in this browser.</div><button class="primary-btn" data-action="begin">${esc(X.hook.go)}</button></div></main>`;
  }
  function meter(name, value, target, paper = 0) {
    const solid = Math.max(0, value - paper);
    return `<div class="meter"><label>${name}<span>${value}<small>/100</small></span></label><div class="meter-track" role="meter" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><i style="width:${solid}%"></i>${paper?`<i class="paper" style="width:${paper}%"></i>`:''}<b style="left:${target}%" title="Goal ${target}"></b></div>${paper?`<small class="meter-note">${paper} of it on paper</small>`:''}</div>`;
  }
  function hud() {
    const t = G.score(state), paper = Math.max(0, t.shown - Math.min(100, t.real)), guarded = state.trust < S.RULES.guardedBelow;
    return `<div class="hud"><div class="chapter-label"><span class="eyebrow">${esc(T.hudLabel)}</span><strong>Week ${Math.min(state.caseIndex+1,6)} of ${T.weeks}</strong></div><div class="hud-meters">${meter('Progress', state.progress,65,paper)}<div class="${guarded?'trust-low':''}">${meter('Trust',state.trust,50)}${guarded?'<small class="meter-note">People are guarded</small>':''}</div></div><div class="chapter-nav" aria-label="Case progress">${CASES.map((c,i)=>{const h=entryOf(i);return `<span class="chapter-dot ${i===state.caseIndex?'current':''} ${h?'done':''}" title="${esc(c.name)}${h?' — complete':''}">${h?(h.quality==='forced'?'▲':'✓'):i+1}</span>`;}).join('')}</div></div>`;
  }
  function phaseSteps(phase) {
    const names = ['Investigate','Diagnose','Act','Consequences'], phases=['investigate','diagnose','act','feedback'];
    const pos = phases.indexOf(phase);
    return `<div class="phase-steps" aria-label="Current step">${names.map((n,i)=>`<span class="phase-step ${i===pos?'active':i<pos?'done':''}"><i>${i<pos?'✓':i+1}</i>${n}</span>`).join('')}</div>`;
  }
  function evidence(c, v) {
    const src = sources(), e = src.e, name = first(state.caseIndex), linked = link && G.linkAvailable(state, link, CASES);
    const active = v.evidence.find(x => x.id === state.activeEvidence);
    const paid = e.again ? 0 : Math.max(0, e.opened.length - src.free), canPress = e.opened.length >= src.free && e.opened.length < 3;
    const left = Math.max(0, src.free - e.opened.length);
    const note = e.again ? X.sources.reopened : src.guarded ? S.fill(X.guarded.note, { first: name }) : src.open ? S.fill(X.sources.open, { first: name }) : '';
    const cards = v.evidence.map((x, i) => { const opened = e.opened.includes(x.id), pressed = opened && !e.again && e.opened.indexOf(x.id) >= src.free, pay = !opened && e.opened.length >= src.free;
      return `<button class="evidence-card ${opened?'opened':''} ${state.activeEvidence===x.id?'selected':''} ${pay?'paid':''}" data-action="evidence" data-id="${esc(x.id)}" ${pay?'data-pay="1"':''} aria-pressed="${state.activeEvidence===x.id}"><span class="evidence-icon" aria-hidden="true">${['▤','◷','“'][i]}</span><span class="evidence-title">${esc(x.label)}</span><span class="evidence-description">${opened?(pressed?`${X.sources.pressed} · read again`:'Read again'):pay?`${X.sources.press} · ${S.fill(X.sources.pressCost,{cost:S.RULES.peek})}`:'Investigate'}</span></button>`; }).join('');
    const linkCard = linked ? `<button class="evidence-card link-card ${e.link?'opened':''} ${state.activeEvidence==='link'?'selected':''}" data-action="link" aria-pressed="${state.activeEvidence==='link'}"><span class="evidence-icon" aria-hidden="true">✦</span><span class="evidence-title">${esc(link.ask)}</span><span class="evidence-description">${esc(S.fill(X.link.tag,{first:S.first(CASES.find(x=>x.id===link.from).name)}))}</span></button>` : '';
    const detail = state.activeEvidence === 'link' && linked ? `<article class="evidence-detail link-detail fade-enter"><div class="document-label">${esc(X.link.card)}</div><h3>${esc(link.title)}</h3><div class="evidence-text">${esc(link.answers[state.variants[state.caseIndex]])}</div><div class="document-meta">${esc(X.link.free)}</div></article>`
      : active ? `<article class="evidence-detail fade-enter"><div class="document-label">${esc(active.label)} · EVIDENCE ${v.evidence.indexOf(active)+1}</div><h3>${esc(active.title)}</h3><div class="evidence-text">${esc(active.text).replace(/\n/g,'<br>')}</div><div class="document-meta">Document added to your case notes.</div></article>`
      : `<div class="evidence-empty"><span class="document-seal" aria-hidden="true">H</span><p>An update is a claim.<br><em>Look for something that can test it.</em></p></div>`;
    return `<div class="stage-heading"><div><h2>What would you check?</h2><p>${esc(e.opened.length>=3?X.sources.all:X.sources.choose+' Reopening one is free.')}</p></div><span class="evidence-count">${left} free ${left===1?'source':'sources'} left</span></div>${note?`<p class="room-note ${src.guarded?'guarded':''}">${esc(note)}</p>`:''}<div class="evidence-grid ${linked?'four':''}">${cards}${linkCard}</div>${paid?`<p class="cost-line">${esc(S.fill(X.sources.paidLine,{n:paid,word:paid===1?'source':'sources',cost:paid*S.RULES.peek}))}</p>`:canPress?`<p class="hint">${esc(S.fill(X.sources.pressNote,{first:name}))}</p>`:''}${detail}<div class="decision-footer"><button class="text-btn rank-btn" data-action="rank">${esc(X.pressure.ask)}</button><button class="primary-btn" data-action="diagnose" ${G.ready(e)?'':'disabled'}>Make a diagnosis</button></div>`;
  }
  function choices(items, selection, type) {
    return `<div class="choice-list">${items.map((a,i)=>`<button class="choice-card ${selection===a.id?'selected':''} ${a.id===PRESSURE?'rank-choice':''}" data-action="${type}" data-id="${esc(a.id)}" aria-pressed="${selection===a.id}"><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${esc(a.label)}</strong>${a.detail?`<span>${esc(a.detail)}</span>`:''}${a.id===PRESSURE?`<em class="rank-chip">${esc(X.pressure.chip)}</em>`:''}</span><span class="choice-mark" aria-hidden="true">${selection===a.id?'✓':'○'}</span></button>`).join('')}</div>`;
  }
  function diagnosis(v) {
    const opts = G.shuffle(v.diagnoses, state.seed+state.caseIndex*19);
    return `<div class="stage-heading"><div><h2>What does the evidence support?</h2><p>Choose a working diagnosis. You’re identifying the problem, not judging the person.</p></div></div>${choices(opts,state.pickDiagnosis,'select-diagnosis')}<div class="decision-footer"><span><button class="text-btn" data-action="back-evidence">Review your evidence</button> <button class="text-btn rank-btn" data-action="rank">${esc(X.pressure.ask)}</button></span><button class="primary-btn" data-action="act" ${!state.pickDiagnosis?'disabled':''}>Choose your response</button></div>`;
  }
  function actions(c, v, e) {
    const opts=[...G.shuffle(v.actions,state.seed+state.caseIndex*37), S.pressureAction(c)];
    const d=v.diagnoses.find(x=>x.id===e.diagnosisId);
    return `<div class="stage-heading"><div><h2>What will you do next?</h2><p>Four of these you will have to judge. One shows its price.</p></div></div><div class="decision-context"><span>Your diagnosis</span>${esc(d?.label)}</div>${choices(opts,state.pickAction,'select-action')}<div class="decision-footer"><button class="text-btn" data-action="back-diagnosis">Reconsider diagnosis</button><button class="primary-btn" data-action="commit" ${!state.pickAction?'disabled':''}>${state.pickAction===PRESSURE?esc(X.pressure.confirm):'Make the call'}</button></div>`;
  }
  function feedback(c,v,e) {
    const h=entryOf(state.caseIndex),a=actionOf(h),d=h.diagnosisId?v.diagnoses.find(x=>x.id===h.diagnosisId):null,forced=h.quality==='forced';
    const best=v.actions.find(x=>x.quality==='strong'),correct=v.diagnoses.find(x=>x.correct),delta=appliedDelta(state.caseIndex)||S.entryDelta(h);
    const badge=forced?X.pressure.badge+'. Not yet tested.':a.quality==='strong'?'A productive intervention':a.quality==='mixed'?'Some movement. A trade-off.':'The problem remains.';
    const costs=[h.paid?S.fill(X.sources.paidLine,{n:h.paid,word:h.paid===1?'source':'sources',cost:h.paid*S.RULES.peek}):'',h.reopened?S.fill(X.sources.reopenLine,{cost:S.RULES.reopen}):''].filter(Boolean);
    const reading=forced?`<section class="feedback-section"><h3>What the evidence would have told you</h3><p>${esc(X.pressure.reading)} ${esc(correct.why)}</p><p class="correct-diagnosis">${esc(correct.label)}</p></section>`
      :`<section class="feedback-section"><h3>${d.correct?'Your diagnosis was supported.':'A better reading of the evidence'}</h3><p>${esc(d.correct?d.why:correct.why)}</p>${!d.correct?`<p class="correct-diagnosis">${esc(correct.label)}</p>`:''}</section>`;
    const tell=link&&c.id===link.from?`<div class="link-tell"><span class="kicker">${esc(X.link.kicker)}</span><p>${esc(link.tell)}</p></div>`:'';
    const last=state.history.length===CASES.length&&!(state.mid&&!state.mid.seen);
    return `<article class="feedback fade-enter"><div class="feedback-status"><span class="outcome-badge ${forced?'weak':a.quality}">${esc(badge)}</span><div class="metric-deltas"><span class="delta ${delta.progress>0?'positive':''}">${signed(delta.progress)} progress${forced?' on paper':''}</span><span class="delta ${delta.trust>0?'positive':delta.trust<0?'negative':''}">${signed(delta.trust)} trust</span></div></div><h2 class="feedback-title">${esc(a.title)}</h2>${costs.map(x=>`<p class="cost-line">${esc(x)}</p>`).join('')}<p class="feedback-copy">${esc(a.outcome)}</p><div class="lesson-box"><span class="kicker">WHAT TO CARRY FORWARD</span><p>${esc(a.lesson)}</p></div>${reading}${a.quality!=='strong'?`<section class="feedback-section"><h3>A stronger next move</h3><p><strong>${esc(best.label)}</strong> ${esc(best.detail)}</p></section>`:''}${tell}<details class="all-evidence"><summary>Open the full case file, including what you did not read</summary>${v.evidence.map(x=>`<div><h4>${esc(x.title)} ${e.opened.includes(x.id)?'<small>Investigated</small>':'<small>Not investigated</small>'}</h4><p>${esc(x.text)}</p></div>`).join('')}</details><div class="pattern-reveal"><span class="kicker">FIELD NOTE UNLOCKED</span><h3>${esc(noteTitle(c,v))}</h3><p>${esc(takeaway(c,v))}</p><span class="constraint-tag">${v.kind==='constraint'?'This encounter contained a real constraint.':'This encounter showed the pattern in the work.'} Neither establishes intent.</span></div><div class="decision-footer"><button class="text-btn" data-action="notes">Read field notes</button><button class="primary-btn" data-action="next">${last?esc(T.reviewButton):'Next conversation'}</button></div></article>`;
  }
  function game() {
    const {c,v,e}=G.current(state,CASES),guarded=sources().guarded&&!entryOf(state.caseIndex);
    const quote=guarded?(X.guarded.lines[c.id]||X.guarded.fallback):(variantOf(c,state.caseIndex).opening||c.opening);
    return `<main class="game-shell">${hud()}<div class="game-grid"><aside class="scene-panel">${media(`${c.portrait||c.id}_portrait`)}<div class="scene-shade"></div><div class="scene-topline"><span>${esc(c.location||c.department)}</span><span>${guarded?esc(X.guarded.tag.toUpperCase()):`CASE ${String(state.caseIndex+1).padStart(2,'0')}`}</span></div><div class="scene-caption"><div class="eyebrow">${esc(c.department||c.role)}</div><h2>${esc(c.name)}</h2><div class="role">${esc(c.role)}</div><blockquote class="quote">${esc(quote)}</blockquote><div class="scene-tag">Private conversation · ${state.history.length<3?'Monday':'Thursday'}</div></div></aside><section class="desk-panel"><div class="case-heading"><div class="eyebrow">YOUR CASE FILE</div><h1>${esc(c.mission)}</h1><p class="mission">${esc(v.brief)}</p></div>${phaseSteps(e.phase)}<div class="stage" id="stage">${e.phase==='investigate'?evidence(c,v):e.phase==='diagnose'?diagnosis(v):e.phase==='act'?actions(c,v,e):feedback(c,v,e)}</div></section></div></main>`;
  }
  // Three offices in: the sponsor reads the number, and something skipped comes back.
  function midpoint() {
    const m=state.mid,t=G.score(state),ordered=state.history.find(h=>h.quality==='forced'),M=X.midpoint;
    const text=M[ordered?'pleased':t.shown>=40?'ahead':'short'],vals={shown:t.shown,target:m.target,name:ordered?first(ordered.caseIndex):''};
    let rumor,buttons=`<button class="primary-btn" data-action="mid-carry">Next conversation</button>`;
    if(m.offer!==null){
      const i=m.offer,h=entryOf(i),ev=variantOf(CASES[i],i).evidence.find(x=>x.id===m.source),v={space:place(i),first:first(i),cost:S.RULES.reopen};
      rumor=`<div class="eyebrow">${esc(M.rumorKicker)}</div><p class="transfer-intro">${esc(S.fill(h&&h.quality==='forced'?M.rumorForced:M.rumor,v))}</p><article class="evidence-detail"><div class="document-label">${esc(ev.label)}</div><h3>${esc(ev.title)}</h3><div class="evidence-text">${esc(ev.text)}</div></article>`;
      if(m.choice===null)buttons=`<div class="choice-list"><button class="choice-card" data-action="mid-back"><span class="choice-key">A</span><span class="choice-copy"><strong>${esc(S.fill(M.back,v))}</strong><span>${esc(S.fill(M.backDetail,v))}</span></span></button><button class="choice-card" data-action="mid-carry"><span class="choice-key">B</span><span class="choice-copy"><strong>${esc(M.stand)}</strong><span>${esc(M.standDetail)}</span></span></button></div>`;
    }else rumor=`<div class="eyebrow">${esc(M.rumorKicker)}</div><p class="transfer-intro">${esc(M.goodwill)}</p>`;
    return `<main class="transfer-screen midpoint"><div class="transfer-art"><img src="assets/workroom.webp" alt="Colleagues at their desks in the Halden Works workroom"></div><div class="transfer-card fade-enter"><div class="eyebrow">${esc(M.kicker)}</div><h1>${esc(text.title)}</h1><p class="transfer-intro">${esc(S.fill(text.body,vals))}</p>${rumor}${buttons}</div></main>`;
  }
  // The board: what you lead with, what you say about your weakest office, one new situation.
  function board() {
    const b=state.board,B=X.board,art=`<div class="transfer-art"><img src="assets/empty_boardroom.webp" alt="An empty Art Deco boardroom prepared for a review"></div>`;
    const before=S.tally(state.history,null),afterLead=S.tally(state.history,{lead:b.lead,challenge:b.challenge,stance:null}),afterAll=S.tally(state.history,b);
    const chips=(trust,progress,paper)=>`<div class="metric-deltas">${progress?`<span class="delta ${progress>0?'positive':'negative'}">${signed(progress)} progress${paper?' on paper':''}</span>`:''}${trust?`<span class="delta ${trust>0?'positive':'negative'}">${signed(trust)} trust</span>`:''}</div>`;
    const key=i=>String.fromCharCode(65+i);
    if(b.stage==='lead')return `<main class="transfer-screen">${art}<div class="transfer-card fade-enter"><div class="eyebrow">${esc(T.reviewEyebrow)}</div><h1>${esc(B.leadTitle)}</h1><p class="transfer-intro">${esc(B.leadBody)}</p><div class="transfer-question">${esc(B.leadHint)}</div><div class="choice-list">${CASES.map((c,i)=>`<button class="choice-card" data-action="board-lead" data-index="${i}"><span class="choice-key">${key(i)}</span><span class="choice-copy"><strong>${esc(c.location)} · ${esc(first(i))}</strong><span>${esc(actionOf(entryOf(i)).label)}</span></span></button>`).join('')}</div><p class="hint">What you put first is what the six teams will hear about.</p></div></main>`;
    const led=entryOf(b.lead),leadVals={first:first(b.lead),space:place(b.lead)};
    if(b.stage==='challenge'){
      let title,ask,options;
      if(b.challenge>=0){const i=b.challenge,v={first:first(i),space:place(i),mission:CASES[i].mission};title=S.fill(B.askTitle,v);ask=`<p class="transfer-intro">${esc(S.fill(B.askBody,v))}</p><div class="decision-context"><span>${esc(B.askYours)}</span>${esc(actionOf(entryOf(i)).label)}</div>`;options=S.ROOM_STANCES.map(id=>[id,S.fill(B.stances[id].label,v),S.fill(B.stances[id].detail,v)]);}
      else{title=B.cleanTitle;ask=`<p class="transfer-intro">${esc(B.cleanBody)}</p>`;options=S.CLEAN_STANCES.map(id=>[id,B.stances[id].label,B.stances[id].detail]);}
      return `<main class="transfer-screen">${art}<div class="transfer-card fade-enter"><div class="board-reply"><p>${esc(S.fill(B.leadReply[led.quality],leadVals))}</p>${chips(afterLead.trust-before.trust,0)}</div><div class="eyebrow">${esc(B.askKicker)}</div><h1>${esc(title)}</h1>${ask}<div class="choice-list">${G.shuffle(options,state.seed+97).map(([id,label,detail],i)=>`<button class="choice-card" data-action="board-stance" data-id="${id}"><span class="choice-key">${key(i)}</span><span class="choice-copy"><strong>${esc(label)}</strong><span>${esc(detail)}</span></span></button>`).join('')}</div><p class="hint">The sponsor will repeat whatever you say.</p></div></main>`;
    }
    const asked=b.challenge>=0?entryOf(b.challenge):null,ordered=b.stance==='level'&&asked&&asked.quality==='forced';
    const v=b.challenge>=0?{first:first(b.challenge),space:place(b.challenge)}:{},c=CASES[b.transferId],ans=b.transferAnswer;
    return `<main class="transfer-screen">${art}<div class="transfer-card fade-enter"><div class="board-reply"><p>${esc(S.fill(B.replies[ordered?'levelForced':b.stance],v))}</p>${chips(afterAll.trust-afterLead.trust,afterAll.shown-afterLead.shown,ordered)}</div><div class="eyebrow">${esc(B.transferKicker)}</div><h1>${esc(B.transferTitle)}</h1><div class="transfer-question">${esc(c.transferQuestion)}</div><div class="choice-list">${c.transferOptions.map((o,i)=>`<button class="choice-card ${ans?.option===i?'selected':''} ${ans&&o.correct?'answer-correct':''}" data-action="board-answer" data-index="${i}" ${ans?'disabled':''}><span class="choice-key">${key(i)}</span><span class="choice-copy"><strong>${esc(o.label)}</strong></span><span class="choice-mark">${ans&&o.correct?'✓':''}</span></button>`).join('')}</div>${ans?`<div class="transfer-feedback lesson-box"><span class="kicker">${ans.correct?'THAT JUDGMENT TRANSFERS':'HERE’S THE DISTINCTION'}</span><p>${esc(c.transferOptions[ans.option].why)}</p>${!ans.correct?`<p>${esc(c.transferOptions.find(x=>x.correct).why)}</p>`:''}</div><button class="primary-btn" data-action="board-finish">See your debrief</button>`:`<p class="hint">${esc(B.transferHint)}</p>`}</div></main>`;
  }
  const gameUrl = () => location.origin + location.pathname.replace(/classic\.html$/, '') + (window.SCENARIO && story.id && story.id !== window.SCENARIO.defaultId ? `?scenario=${encodeURIComponent(story.id)}` : '');
  function cardCanvas() { const sum=summarise(),a=S.archetype(sum); return window.ResultCard.draw({ title:a.title, line:a.line, progress:sum.progress, trust:sum.trust, rooms:CASES.map((c,i)=>entryOf(i)?.quality), scenario:story.title||'AI rollout', url:gameUrl(), serif:'Palatino' }); }
  function shareText() { const sum=summarise(),a=S.archetype(sum); return S.fill(X.result.shareText,{title:a.title,progress:sum.progress,trust:sum.trust,line:a.line})+' '+gameUrl(); }
  function results() {
    const outcome=G.outcome(state),sum=summarise(),a=S.archetype(sum),R=X.result,B=X.board,ans=state.board.transferAnswer;
    const title=esc(T.outcomes[outcome].title),summary=esc(T.outcomes[outcome].summary);
    const count=sum.paper>0?`${esc(S.fill(B.countLine,{shown:sum.shown,paper:sum.paper,trust:sum.trust,held:sum.held}))} <strong>${esc(S.fill(B.countAfter,{final:sum.progress}))}</strong>`:esc(B.countNone);
    const rooms=CASES.map((c,i)=>{const h=entryOf(i);return `<span class="room-result ${h.quality}" title="${esc(c.location)}"><i>${R.glyphs[h.quality]}</i>${String(i+1).padStart(2,'0')}</span>`;}).join('');
    return `<main class="results"><div class="results-hero"><div class="eyebrow">${esc(T.debriefEyebrow)} · ${esc(R.kicker.toUpperCase())}</div><h1>${esc(a.title)}</h1><p class="archetype-line">${esc(a.line)}</p><div class="score-grid"><div class="score-stat"><span>Progress that held</span><strong>${sum.progress}<small>/100</small></strong><em>${sum.shown!==sum.progress?esc(S.fill(R.shownWas,{shown:sum.shown})):'Goal: 65'}</em></div><div class="score-stat"><span>Trust</span><strong>${sum.trust}<small>/100</small></strong><em>Goal: 50</em></div><div class="score-stat"><span>Supported diagnoses</span><strong>${sum.correct}<small>/6</small></strong><em>Evidence before labels</em></div><div class="score-stat"><span>New situation</span><strong>${ans.correct?'✓':'–'}</strong><em>Judgment somewhere else</em></div></div><div class="room-results" aria-label="Result in each office">${rooms}<small>${esc(R.legend)}</small></div></div><div class="results-body"><section class="result-share"><div class="eyebrow">${esc(B.countKicker.toUpperCase())}</div><h2>${title}</h2><p>${count}</p>${state.mid?`<p class="hint">${esc(S.fill(B.promised,{target:state.mid.target}))}</p>`:''}<p>${summary}</p><div class="button-row"><button class="primary-btn" data-action="card-save">${esc(R.save)}</button><button class="secondary-btn" data-action="card-copy">${esc(R.copy)}</button>${typeof navigator.share==='function'?`<button class="secondary-btn" data-action="card-share">${esc(R.share)}</button>`:''}</div><img class="result-card-image" alt="Result card: ${esc(a.title)}. ${sum.progress}% useful work, ${sum.trust}% team trust."><div class="missed"><div class="eyebrow">${esc(R.missedKicker.toUpperCase())}</div><ul>${S.missed(sum).map(x=>`<li><span aria-hidden="true">🔒</span>${esc(x)}</li>`).join('')}</ul><button class="primary-btn" data-action="new">${esc(T.restart)}</button></div></section><section><div class="eyebrow">YOUR DECISIONS</div><h2>${sum.strong} of 6 interventions moved the work well.</h2><div class="review-list">${state.history.map(r=>{const c=CASES[r.caseIndex],v=c.variants[r.variant],act=actionOf(r);return `<details class="review-row"><summary><img src="assets/${c.portrait||c.id}_portrait.webp" alt=""><span><strong>${esc(c.name)}</strong><small>${esc(noteTitle(c,v))}</small></span><span class="outcome-badge ${r.quality==='forced'?'weak':r.quality}">${r.quality==='strong'?'Productive':r.quality==='mixed'?'Mixed':r.quality==='forced'?'Ordered':'Revisit'}</span></summary><div><p><strong>Your move:</strong> ${esc(act.label)}</p><p>${esc(act.outcome)}</p><div class="lesson-box"><p>${esc(act.lesson)}</p></div><p><strong>Case reality:</strong> ${v.kind==='constraint'?'A legitimate constraint needed to be addressed.':'The evidence showed the obstructive pattern, without establishing intent.'}</p><button class="secondary-btn" data-action="rehearse" data-index="${r.caseIndex}">Practice this judgment again</button></div></details>`}).join('')}</div></section><section class="field-guide"><div class="eyebrow">TAKE IT INTO YOUR NEXT MEETING</div><h2>Three questions worth keeping.</h2><div class="guide-card"><span>Look at the work.</span><p>“Can you show me one task, from input to output?”</p></div><div class="guide-card"><span>Make the next step concrete.</span><p>“What is the smallest useful result, who owns it, and when?”</p></div><div class="guide-card"><span>Understand the cost of change.</span><p>“What would make this worth doing—and safe enough to try?”</p></div><div class="button-row"><button class="primary-btn" data-action="download">Save your field guide</button></div><p class="reference-note">The scores describe this simulation, not your leadership ability. Replay changes which situations contain real constraints.</p></section></div></main>`;
  }
  function paintCard() { window.ResultCard.ready('Palatino').then(() => { const img=app.querySelector('.result-card-image'); if(img) try { img.src=cardCanvas().toDataURL('image/png'); } catch { img.remove(); } }); }
  // Redraws the screen. Unless the player has moved to a new step, the reading
  // position and the focused control are kept, so a click never jumps the page.
  function render(focus=false) {
    const active=document.activeElement;
    const previous=active?.dataset?.action?{action:active.dataset.action,id:active.dataset.id,index:active.dataset.index}:null;
    const keep=focus?null:{y:window.scrollY,desk:document.querySelector('.desk-panel')?.scrollTop||0};
    const view=screen==='landing'?landing():state.screen==='briefing'?briefing():state.screen==='play'?game():state.screen==='midpoint'?midpoint():state.screen==='board'?board():results();
    app.innerHTML=topbar()+view;
    document.documentElement.classList.toggle('reduce-motion',!preferences.motion);
    if (preferences.motion) app.querySelectorAll('video').forEach(v=>v.play().catch(()=>{}));
    if (screen!=='landing'&&state.screen==='results') paintCard();
    if (focus) { const h=app.querySelector('.stage h2,main h1'); if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});} }
    else {
      if(previous) [...app.querySelectorAll('[data-action]')].find(b=>b.dataset.action===previous.action&&b.dataset.id===previous.id&&b.dataset.index===previous.index)?.focus({preventScroll:true});
      const desk=document.querySelector('.desk-panel'); if(desk&&keep.desk) desk.scrollTop=keep.desk;
      window.scrollTo({top:keep.y,behavior:'instant'});
    }
  }
  function navigate(focus=true) { save(); render(focus); window.scrollTo({top:0,behavior:'instant'}); document.querySelector('.desk-panel')?.scrollTo(0,0); }
  function showModal(html) {
    focusReturn=document.activeElement;
    modalRoot.innerHTML=`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="close-btn" data-action="close" aria-label="Close dialog">×</button>${html}</section></div>`;
    document.body.classList.add('modal-open');modalRoot.querySelector('button')?.focus();
  }
  function closeModal() { modalRoot.innerHTML='';document.body.classList.remove('modal-open');if(focusReturn?.isConnected)focusReturn.focus(); }
  function notes() {
    showModal(`<div class="eyebrow">YOUR POCKET FIELD GUIDE</div><h2 id="modal-title">Look for evidence.<br>Leave room for context.</h2><p>Notes unlock after each conversation. A pattern is a reason to investigate, not proof of sabotage.</p><div class="notes-list">${CASES.map((c,i)=>{const done=state?.history.find(x=>x.caseIndex===i);return `<div class="note-item ${done?'':'locked'}"><span class="note-number">${i+1}</span><div><h3>${done?esc(noteTitle(c,variantOf(c,i))):'Unopened case'}</h3><p>${done?esc(takeaway(c,variantOf(c,i))):'Complete this conversation to add its lesson.'}</p></div></div>`}).join('')}</div><div class="reference-note">A fictional learning experience inspired by the <a href="https://www.cia.gov/stories/story/the-art-of-simple-sabotage/" target="_blank" rel="noopener noreferrer">OSS Simple Sabotage Field Manual (1944)</a>. These six modern patterns and their scenarios are an interpretation, not quotations from the manual.</div>`);
  }
  function resetRequest() {
    showModal(`<div class="eyebrow">A DIFFERENT SET OF FACTS</div><h2 id="modal-title">${esc(T.restartTitle)}</h2><p>Your current local session will be replaced. The next session changes which leaders face real constraints.</p><div class="button-row"><button class="primary-btn" data-action="reset-confirm">Start a new session</button><button class="secondary-btn" data-action="close">Keep this session</button></div>`);
  }
  // Pull rank from the evidence or diagnosis step: one clear confirmation first.
  function rankRequest() {
    const a=S.pressureAction(CASES[state.caseIndex]);
    showModal(`<div class="eyebrow">THE QUICK WAY</div><h2 id="modal-title">${esc(a.label)}</h2><p>${esc(a.detail)}</p><p class="rank-chip">${esc(X.pressure.chip)}</p><p>${esc(X.pressure.warning)}</p><div class="button-row"><button class="primary-btn danger" data-action="rank-confirm">${esc(X.pressure.confirm)}</button><button class="secondary-btn" data-action="close">${esc(X.pressure.cancel)}</button></div>`);
  }
  function rehearse(index) {
    const c=CASES[index];
    showModal(`<div class="eyebrow">ONE MORE REP</div><h2 id="modal-title">${esc(noteTitle(c,variantOf(c,CASES.indexOf(c))))}</h2><p class="transfer-question">${esc(c.transferQuestion)}</p><div class="choice-list">${c.transferOptions.map((o,i)=>`<button class="choice-card" data-action="rehearse-answer" data-case="${index}" data-index="${i}"><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${esc(o.label)}</strong></span></button>`).join('')}</div><div id="rehearse-feedback" aria-live="polite"></div>`);
  }
  function downloadGuide() {
    const sum=summarise(),lines=['# Corporate Sabotage — Your Field Guide','',`Completed: ${new Date().toLocaleDateString()}`,`Result: ${S.archetype(sum).title}`,`Simulation progress that held: ${state.progress}/100 · Trust: ${state.trust}/100`,'','These are practice outcomes, not a validated assessment.',''];
    state.history.forEach(r=>{const c=CASES[r.caseIndex],v=c.variants[r.variant],a=actionOf(r);lines.push(`## ${noteTitle(c,v)}`,`Conversation: ${c.name}`,`Your response: ${a.label}`,`Consequence: ${a.outcome}`,`Lesson: ${a.lesson}`,`Carry forward: ${takeaway(c,v)}`,'');});
    lines.push('## In your next meeting','1. Can you show me one task from input to output?','2. What is the smallest useful result, who owns it, and when?','3. What would make this worth doing—and safe enough to try?','','A fictional case inspired by the OSS Simple Sabotage Field Manual (1944).','https://www.cia.gov/stories/story/the-art-of-simple-sabotage/');
    const blob=new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Corporate-Sabotage-Your-Field-Guide.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);announce('Your field guide has been prepared for download.');
  }
  function saveCard() { try { cardCanvas().toBlob(blob=>{ if(!blob)return; const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='Corporate-Sabotage-result.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),800);toast(X.result.saved); },'image/png'); } catch { toast('The card could not be saved here. Copy the result instead.'); } }
  async function copyResult() {
    const text=shareText();
    try { await navigator.clipboard.writeText(text); toast(X.result.copied); }
    catch { const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.cssText='position:fixed;opacity:0';document.body.append(area);area.select();let ok=false;try{ok=document.execCommand('copy');}catch{}area.remove();toast(ok?X.result.copied:text); }
  }
  async function shareResult() {
    const text=shareText();
    try { const blob=await new Promise(r=>cardCanvas().toBlob(r,'image/png')),file=blob&&new File([blob],'Corporate-Sabotage-result.png',{type:'image/png'});
      if(file&&navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({text,files:[file]});else await navigator.share({text,url:gameUrl()}); }
    catch(error) { if(!error||error.name!=='AbortError')copyResult(); }
  }
  function decided(quality) { const h=entryOf(state.caseIndex); if(!h.reopened)track('room_completed',{room:state.history.length,office:state.caseIndex+1,result:quality}); navigate(); announce('Decision made. Your consequences and feedback are ready.'); }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');if(!b||b.disabled)return;
    const action=b.dataset.action;
    if(action==='sound'){preferences.sound=!preferences.sound;sound();return;}
    if(action==='motion'){preferences.motion=!preferences.motion;try{localStorage.setItem(PREFS,JSON.stringify({motion:preferences.motion}));}catch{}render();return;}
    if(action==='close'){closeModal();return;}
    if(action==='notes'){notes();return;}
    if(action==='new'){if(state&&state.screen==='results')track('replay_or_share_clicked',{action:'replay'});resetRequest();return;}
    if(action==='home'){screen='landing';navigate();return;}
    if(action==='start'||action==='reset-confirm'){closeModal();state=G.fresh();screen='game';track('scenario_started');navigate();return;}
    if(action==='resume'){screen='game';navigate();return;}
    if(action==='begin'){state.screen='play';screen='game';navigate();return;}
    if(action==='evidence'){if(G.inspect(state,b.dataset.id,CASES,b.dataset.pay==='1')){save();render();const e=state.encounters[state.caseIndex],left=Math.max(0,(e.free||2)-e.opened.length);announce('Evidence opened. '+left+' free '+(left===1?'source remains.':'sources remain.'));document.querySelector('.evidence-detail')?.scrollIntoView({block:'nearest',behavior:preferences.motion?'smooth':'instant'});}return;}
    if(action==='link'){if(G.linkOpen(state,link,CASES)){save();render();document.querySelector('.evidence-detail')?.scrollIntoView({block:'nearest',behavior:preferences.motion?'smooth':'instant'});}return;}
    if(action==='diagnose'){if(G.toDiagnosis(state,CASES))navigate();return;}
    if(action==='select-diagnosis'){state.pickDiagnosis=b.dataset.id;save();render();return;}
    if(action==='act'){if(G.chooseDiagnosis(state,CASES))navigate();return;}
    if(action==='back-evidence'){if(G.backToEvidence(state,CASES)){state.pickDiagnosis=null;navigate();}return;}
    if(action==='back-diagnosis'){if(G.backToDiagnosis(state,CASES))navigate();return;}
    if(action==='select-action'){state.pickAction=b.dataset.id;save();render();return;}
    if(action==='commit'){if(state.pickAction===PRESSURE){if(G.force(state,CASES))decided('forced');}else if(G.commit(state,CASES))decided(entryOf(state.caseIndex).quality);return;}
    if(action==='rank'){rankRequest();return;}
    if(action==='rank-confirm'){closeModal();if(G.force(state,CASES))decided('forced');return;}
    if(action==='next'){if(G.next(state,CASES))navigate();return;}
    if(action==='mid-back'){if(G.midChoose(state,'reopen',CASES))navigate();return;}
    if(action==='mid-carry'){if(G.midChoose(state,'stand',CASES))navigate();return;}
    if(action==='board-lead'){if(G.boardLead(state,Number(b.dataset.index)))navigate();return;}
    if(action==='board-stance'){if(G.boardStance(state,b.dataset.id))navigate();return;}
    if(action==='board-answer'){if(G.boardAnswer(state,Number(b.dataset.index),CASES)){save();render();announce('Your answer has been checked. Read the feedback.');}return;}
    if(action==='board-finish'){if(G.finish(state)){track('boardroom_completed',{outcome:G.outcome(state),title:S.archetype(summarise()).id});navigate();}return;}
    if(action==='card-save'){track('replay_or_share_clicked',{action:'save_card'});saveCard();return;}
    if(action==='card-copy'){track('replay_or_share_clicked',{action:'copy'});copyResult();return;}
    if(action==='card-share'){track('replay_or_share_clicked',{action:'share'});shareResult();return;}
    if(action==='download'){track('replay_or_share_clicked',{action:'notes'});downloadGuide();return;}
    if(action==='rehearse'){rehearse(Number(b.dataset.index));return;}
    if(action==='rehearse-answer'){const c=CASES[Number(b.dataset.case)],o=c.transferOptions[Number(b.dataset.index)];modalRoot.querySelectorAll('[data-action="rehearse-answer"]').forEach(x=>x.disabled=true);document.getElementById('rehearse-feedback').innerHTML=`<div class="lesson-box"><span class="kicker">${o.correct?'GOOD JUDGMENT':'HERE’S THE DISTINCTION'}</span><p>${esc(o.why)}</p>${!o.correct?`<p>${esc(c.transferOptions.find(x=>x.correct).why)}</p>`:''}</div>`;return;}
  });
  document.addEventListener('keydown',e=>{
    if(!modalRoot.firstElementChild)return;
    if(e.key==='Escape'){closeModal();return;}
    if(e.key==='Tab'){
      const nodes=[...modalRoot.querySelectorAll('button:not([disabled]),a[href],input,select,textarea')];
      if(!nodes.length)return;
      if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus();}
    }
  });
  modalRoot.addEventListener('click',e=>{if(e.target.classList.contains('modal-backdrop'))closeModal();});
  render();
})();
