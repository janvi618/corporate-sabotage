(() => {
  'use strict';
  const CASES = window.GAME_CASES, G = window.GameEngine;
  const app = document.getElementById('app'), modalRoot = document.getElementById('modal-root');
  const music = document.getElementById('ambience'); music.volume = 0.13;
  const KEY = window.SCENARIO ? window.SCENARIO.storageKey('halden-learning-v1') : 'halden-learning-v1', PREFS = 'halden-learning-preferences';
  const T = window.SCENARIO_TEXT.classic;
  // Each version of a case may carry its own greeting, takeaway and field-note title.
  const variantOf = (c, i) => c.variants[(state && state.variants ? state.variants[i] : 0)] || c.variants[0];
  const noteTitle = (c, v) => (v && v.noteTitle) || c.pattern;
  const takeaway = (c, v) => (v && v.takeaway) || c.takeaway;
  // Score changes as applied, after clamping at 0 and 100.
  function appliedDelta(caseIndex) {
    let progress = 0, trust = 70;
    for (const r of state.history) {
      const p = Math.max(0, Math.min(100, progress + r.effects.progress)), t = Math.max(0, Math.min(100, trust + r.effects.trust));
      if (r.caseIndex === caseIndex) return { progress: p - progress, trust: t - trust };
      progress = p; trust = t;
    }
    return null;
  }
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = null, screen = 'landing', toastTimer, focusReturn = null;
  let preferences = { sound: false, motion: !matchMedia('(prefers-reduced-motion: reduce)').matches };
  try { const p = JSON.parse(localStorage.getItem(PREFS)); if (p) preferences.motion = p.motion !== false; } catch {}
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (G.valid(s, CASES)) state = s; } catch {}
  const announce = text => { document.getElementById('announcer').textContent = text; };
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
  function briefing() {
    return `<main class="briefing"><div class="briefing-letter fade-enter"><div class="stamp">FOR YOUR EYES ONLY</div><div class="eyebrow">MONDAY, 08:30 · THE SPONSOR’S OFFICE</div><h1>You have the chair.</h1><p class="brief-voice">${esc(T.briefingVoice)}</p><p>${esc(T.briefingRole)}</p><div class="objectives"><div class="objective"><b>Look beneath the update.</b><span>You have two investigation actions per encounter. Choose which documents or conversations will tell you most.</span></div><div class="objective"><b>Diagnose before acting.</b><span>Similar behavior can hide avoidance, capacity limits, or a genuine risk. Treat your first impression as a hypothesis.</span></div><div class="objective"><b>Move work without breaking trust.</b><span>Aim for at least 65 progress and 50 trust. These are game measures, not a workplace assessment.</span></div></div><div class="brief-note">No countdown. Take your time. Your session saves automatically in this browser.</div><button class="primary-btn" data-action="begin">Open the first case</button></div></main>`;
  }
  function meter(name, value, target) {
    return `<div class="meter"><label>${name}<span>${value}<small>/100</small></span></label><div class="meter-track" role="meter" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><i style="width:${value}%"></i><b style="left:${target}%" title="Goal ${target}"></b></div></div>`;
  }
  function hud() {
    return `<div class="hud"><div class="chapter-label"><span class="eyebrow">${esc(T.hudLabel)}</span><strong>Week ${Math.min(state.caseIndex+1,6)} of ${T.weeks}</strong></div><div class="hud-meters">${meter('Progress', state.progress,65)}${meter('Trust',state.trust,50)}</div><div class="chapter-nav" aria-label="Case progress">${CASES.map((c,i)=>`<span class="chapter-dot ${i===state.caseIndex?'current':''} ${i<state.history.length?'done':''}" title="${esc(c.name)}${i<state.history.length?' — complete':''}">${i<state.history.length?'✓':i+1}</span>`).join('')}</div></div>`;
  }
  function phaseSteps() {
    const names = ['Investigate','Diagnose','Act','Consequences'], phases=['investigate','diagnose','act','feedback'];
    const pos = phases.indexOf(state.phase);
    return `<div class="phase-steps" aria-label="Current step">${names.map((n,i)=>`<span class="phase-step ${i===pos?'active':i<pos?'done':''}"><i>${i<pos?'✓':i+1}</i>${n}</span>`).join('')}</div>`;
  }
  function evidence(v) {
    const active = v.evidence.find(e => e.id === state.activeEvidence);
    return `<div class="stage-heading"><div><h2>What would you check?</h2><p>You can investigate two leads. Reopening one is free.</p></div><span class="evidence-count">${2-state.opened.length} ${state.opened.length===1?'action':'actions'} left</span></div><div class="evidence-grid">${v.evidence.map((e,i)=>{const opened=state.opened.includes(e.id),locked=!opened&&state.opened.length>=2;return `<button class="evidence-card ${opened?'opened':''} ${state.activeEvidence===e.id?'selected':''}" data-action="evidence" data-id="${esc(e.id)}" ${locked?'disabled':''} aria-pressed="${state.activeEvidence===e.id}"><span class="evidence-icon" aria-hidden="true">${['▤','◷','“'][i]}</span><span class="evidence-title">${esc(e.label)}</span><span class="evidence-description">${opened?'Read again':locked?'No actions left':'Investigate'}</span></button>`}).join('')}</div>${active?`<article class="evidence-detail fade-enter"><div class="document-label">${esc(active.label)} · EVIDENCE ${v.evidence.indexOf(active)+1}</div><h3>${esc(active.title)}</h3><div class="evidence-text">${esc(active.text).replace(/\n/g,'<br>')}</div><div class="document-meta">Document added to your case notes.</div></article>`:`<div class="evidence-empty"><span class="document-seal" aria-hidden="true">H</span><p>An update is a claim.<br><em>Look for something that can test it.</em></p></div>`}<div class="decision-footer"><p class="hint">${state.opened.length===0?'Choose your first lead to begin.':state.opened.length===1?'One lead remains. What could change your mind?':'You have two pieces of evidence. What do they support?'}</p><button class="primary-btn" data-action="diagnose" ${state.opened.length===0?'disabled':''}>Make a diagnosis</button></div>`;
  }
  function choices(items, selection, type) {
    return `<div class="choice-list">${items.map((a,i)=>`<button class="choice-card ${selection===a.id?'selected':''}" data-action="${type}" data-id="${esc(a.id)}" aria-pressed="${selection===a.id}"><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${esc(a.label)}</strong>${a.detail?`<span>${esc(a.detail)}</span>`:''}</span><span class="choice-mark" aria-hidden="true">${selection===a.id?'✓':'○'}</span></button>`).join('')}</div>`;
  }
  function diagnosis(v) {
    const opts = G.shuffle(v.diagnoses, state.seed+state.caseIndex*19);
    return `<div class="stage-heading"><div><h2>What does the evidence support?</h2><p>Choose a working diagnosis. You’re identifying the problem, not judging the person.</p></div></div>${choices(opts,state.diagnosisId,'select-diagnosis')}<div class="decision-footer"><button class="text-btn" data-action="back-evidence">Review your evidence</button><button class="primary-btn" data-action="act" ${!state.diagnosisId?'disabled':''}>Choose your response</button></div>`;
  }
  function actions(v) {
    const opts=G.shuffle(v.actions,state.seed+state.caseIndex*37);
    const d=v.diagnoses.find(x=>x.id===state.diagnosisId);
    return `<div class="stage-heading"><div><h2>What will you do next?</h2><p>Your response changes both the work and the relationship.</p></div></div><div class="decision-context"><span>Your diagnosis</span>${esc(d?.label)}</div>${choices(opts,state.actionId,'select-action')}<div class="decision-footer"><button class="text-btn" data-action="back-diagnosis">Reconsider diagnosis</button><button class="primary-btn" data-action="commit" ${!state.actionId?'disabled':''}>Make the call</button></div>`;
  }
  function feedback(c,v) {
    const a=v.actions.find(x=>x.id===state.actionId),d=v.diagnoses.find(x=>x.id===state.diagnosisId);
    const best=v.actions.find(x=>x.quality==='strong'),correct=v.diagnoses.find(x=>x.correct);
    return `<article class="feedback fade-enter"><div class="feedback-status"><span class="outcome-badge ${a.quality}">${a.quality==='strong'?'A productive intervention':a.quality==='mixed'?'Some movement. A trade-off.':'The problem remains.'}</span><div class="metric-deltas">${Object.entries(appliedDelta(state.caseIndex)||a.effects).map(([k,n])=>`<span class="delta ${n>0?'positive':n<0?'negative':''}">${n>0?'+':''}${n} ${k}</span>`).join('')}</div></div><h2 class="feedback-title">${esc(a.title)}</h2><p class="feedback-copy">${esc(a.outcome)}</p><div class="lesson-box"><span class="kicker">WHAT TO CARRY FORWARD</span><p>${esc(a.lesson)}</p></div><section class="feedback-section"><h3>${d.correct?'Your diagnosis was supported.':'A better reading of the evidence'}</h3><p>${esc(d.correct?d.why:correct.why)}</p>${!d.correct?`<p class="correct-diagnosis">${esc(correct.label)}</p>`:''}</section>${a.quality!=='strong'?`<section class="feedback-section"><h3>A stronger next move</h3><p><strong>${esc(best.label)}</strong> ${esc(best.detail)}</p></section>`:''}<details class="all-evidence"><summary>Open the full case file, including the lead you missed</summary>${v.evidence.map(e=>`<div><h4>${esc(e.title)} ${state.opened.includes(e.id)?'<small>Investigated</small>':'<small>Not investigated</small>'}</h4><p>${esc(e.text)}</p></div>`).join('')}</details><div class="pattern-reveal"><span class="kicker">FIELD NOTE UNLOCKED</span><h3>${esc(noteTitle(c,v))}</h3><p>${esc(takeaway(c,v))}</p><span class="constraint-tag">${v.kind==='constraint'?'This encounter contained a real constraint.':'This encounter showed the pattern in the work.'} Neither establishes intent.</span></div><div class="decision-footer"><button class="text-btn" data-action="notes">Read field notes</button><button class="primary-btn" data-action="next">${state.caseIndex===5?esc(T.reviewButton):'Next conversation'}</button></div></article>`;
  }
  function game() {
    const {c,v}=G.current(state,CASES);
    return `<main class="game-shell">${hud()}<div class="game-grid"><aside class="scene-panel">${media(`${c.portrait||c.id}_portrait`)}<div class="scene-shade"></div><div class="scene-topline"><span>${esc(c.location||c.department)}</span><span>CASE ${String(state.caseIndex+1).padStart(2,'0')}</span></div><div class="scene-caption"><div class="eyebrow">${esc(c.department||c.role)}</div><h2>${esc(c.name)}</h2><div class="role">${esc(c.role)}</div><blockquote class="quote">${esc(variantOf(c,state.caseIndex).opening||c.opening)}</blockquote><div class="scene-tag">Private conversation · ${state.caseIndex<3?'Monday':'Thursday'}</div></div></aside><section class="desk-panel"><div class="case-heading"><div class="eyebrow">YOUR CASE FILE</div><h1>${esc(c.mission)}</h1><p class="mission">${esc(v.brief)}</p></div>${phaseSteps()}<div class="stage" id="stage">${state.phase==='investigate'?evidence(v):state.phase==='diagnose'?diagnosis(v):state.phase==='act'?actions(v):feedback(c,v)}</div></section></div></main>`;
  }
  function transfer() {
    const c=CASES[state.transferIds[state.transferIndex]],ans=state.transferAnswers[state.transferIndex];
    return `<main class="transfer-screen"><div class="transfer-art"><img src="assets/empty_boardroom.webp" alt="An empty Art Deco boardroom prepared for a review"></div><div class="transfer-card fade-enter"><div class="eyebrow">${esc(T.reviewEyebrow)}</div><div class="transfer-progress">TRANSFER CHECK ${state.transferIndex+1} / 3</div><h1>A new room.<br>The same judgment.</h1><p class="transfer-intro">No familiar faces or pattern labels. Apply what you learned to a fresh situation.</p><div class="transfer-question">${esc(c.transferQuestion)}</div><div class="choice-list">${c.transferOptions.map((o,i)=>`<button class="choice-card ${ans?.option===i?'selected':''} ${state.transferRevealed&&o.correct?'answer-correct':''}" data-action="transfer-answer" data-index="${i}" ${state.transferRevealed?'disabled':''}><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${esc(o.label)}</strong></span><span class="choice-mark">${state.transferRevealed&&o.correct?'✓':''}</span></button>`).join('')}</div>${state.transferRevealed?`<div class="transfer-feedback lesson-box"><span class="kicker">${ans.correct?'THAT JUDGMENT TRANSFERS':'HERE’S THE DISTINCTION'}</span><p>${esc(c.transferOptions[ans.option].why)}</p>${!ans.correct?`<p>${esc(c.transferOptions.find(x=>x.correct).why)}</p>`:''}</div><button class="primary-btn" data-action="next-transfer">${state.transferIndex===2?'See your debrief':'Next situation'}</button>`:'<p class="hint">Choose the next move you would actually make.</p>'}</div></main>`;
  }
  function results() {
    const outcome=G.outcome(state),correct=state.history.filter(x=>x.diagnosisCorrect).length,strong=state.history.filter(x=>x.quality==='strong').length,transferCorrect=state.transferAnswers.filter(x=>x.correct).length;
    const title=esc(T.outcomes[outcome].title);
    const summary=esc(T.outcomes[outcome].summary);
    return `<main class="results"><div class="results-hero"><div class="eyebrow">${esc(T.debriefEyebrow)}</div><h1>${title}</h1><p>${summary}</p><div class="score-grid"><div class="score-stat"><span>Progress</span><strong>${state.progress}<small>/100</small></strong><em>Goal: 65</em></div><div class="score-stat"><span>Trust</span><strong>${state.trust}<small>/100</small></strong><em>Goal: 50</em></div><div class="score-stat"><span>Supported diagnoses</span><strong>${correct}<small>/6</small></strong><em>Evidence before labels</em></div><div class="score-stat"><span>Transfer check</span><strong>${transferCorrect}<small>/3</small></strong><em>Judgment in a new situation</em></div></div></div><div class="results-body"><section><div class="eyebrow">YOUR DECISIONS</div><h2>${strong} of 6 interventions moved the work well.</h2><div class="review-list">${state.history.map(r=>{const c=CASES[r.caseIndex],v=c.variants[r.variant],a=v.actions.find(x=>x.id===r.actionId);return `<details class="review-row"><summary><img src="assets/${c.portrait||c.id}_portrait.webp" alt=""><span><strong>${esc(c.name)}</strong><small>${esc(noteTitle(c,v))}</small></span><span class="outcome-badge ${r.quality}">${r.quality==='strong'?'Productive':r.quality==='mixed'?'Mixed':'Revisit'}</span></summary><div><p><strong>Your move:</strong> ${esc(a.label)}</p><p>${esc(a.outcome)}</p><div class="lesson-box"><p>${esc(a.lesson)}</p></div><p><strong>Case reality:</strong> ${v.kind==='constraint'?'A legitimate constraint needed to be addressed.':'The evidence showed the obstructive pattern, without establishing intent.'}</p><button class="secondary-btn" data-action="rehearse" data-index="${r.caseIndex}">Practice this judgment again</button></div></details>`}).join('')}</div></section><section class="field-guide"><div class="eyebrow">TAKE IT INTO YOUR NEXT MEETING</div><h2>Three questions worth keeping.</h2><div class="guide-card"><span>Look at the work.</span><p>“Can you show me one task, from input to output?”</p></div><div class="guide-card"><span>Make the next step concrete.</span><p>“What is the smallest useful result, who owns it, and when?”</p></div><div class="guide-card"><span>Understand the cost of change.</span><p>“What would make this worth doing—and safe enough to try?”</p></div><div class="button-row"><button class="primary-btn" data-action="download">Save your field guide</button><button class="secondary-btn" data-action="new">${esc(T.restart)}</button></div><p class="reference-note">The scores describe this simulation, not your leadership ability. Replay changes which situations contain real constraints.</p></section></div></main>`;
  }
  function render(focus=false) {
    const active=document.activeElement;
    const previous=active?.dataset?.action?{action:active.dataset.action,id:active.dataset.id,index:active.dataset.index}:null;
    const view=screen==='landing'?landing():state.screen==='briefing'?briefing():state.screen==='play'?game():state.screen==='transfer'?transfer():results();
    app.innerHTML=topbar()+view;
    document.documentElement.classList.toggle('reduce-motion',!preferences.motion);
    if (preferences.motion) app.querySelectorAll('video').forEach(v=>v.play().catch(()=>{}));
    if (focus) { const h=app.querySelector('.stage h2,main h1'); if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});} }
    else if(previous) { [...app.querySelectorAll('[data-action]')].find(b=>b.dataset.action===previous.action&&b.dataset.id===previous.id&&b.dataset.index===previous.index)?.focus({preventScroll:true}); }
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
  function rehearse(index) {
    const c=CASES[index];
    showModal(`<div class="eyebrow">ONE MORE REP</div><h2 id="modal-title">${esc(noteTitle(c,variantOf(c,CASES.indexOf(c))))}</h2><p class="transfer-question">${esc(c.transferQuestion)}</p><div class="choice-list">${c.transferOptions.map((o,i)=>`<button class="choice-card" data-action="rehearse-answer" data-case="${index}" data-index="${i}"><span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${esc(o.label)}</strong></span></button>`).join('')}</div><div id="rehearse-feedback" aria-live="polite"></div>`);
  }
  function downloadGuide() {
    const lines=['# Corporate Sabotage — Your Field Guide','',`Completed: ${new Date().toLocaleDateString()}`,`Simulation progress: ${state.progress}/100 · Trust: ${state.trust}/100`,'','These are practice outcomes, not a validated assessment.',''];
    state.history.forEach(r=>{const c=CASES[r.caseIndex],v=c.variants[r.variant],a=v.actions.find(x=>x.id===r.actionId);lines.push(`## ${noteTitle(c,v)}`,`Conversation: ${c.name}`,`Your response: ${a.label}`,`Consequence: ${a.outcome}`,`Lesson: ${a.lesson}`,`Carry forward: ${takeaway(c,v)}`,'');});
    lines.push('## In your next meeting','1. Can you show me one task from input to output?','2. What is the smallest useful result, who owns it, and when?','3. What would make this worth doing—and safe enough to try?','','A fictional case inspired by the OSS Simple Sabotage Field Manual (1944).','https://www.cia.gov/stories/story/the-art-of-simple-sabotage/');
    const blob=new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Corporate-Sabotage-Your-Field-Guide.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);announce('Your field guide has been prepared for download.');
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');if(!b||b.disabled)return;
    const action=b.dataset.action;
    if(action==='sound'){preferences.sound=!preferences.sound;sound();return;}
    if(action==='motion'){preferences.motion=!preferences.motion;try{localStorage.setItem(PREFS,JSON.stringify({motion:preferences.motion}));}catch{}render();return;}
    if(action==='close'){closeModal();return;}
    if(action==='notes'){notes();return;}
    if(action==='new'){resetRequest();return;}
    if(action==='home'){screen='landing';navigate();return;}
    if(action==='start'||action==='reset-confirm'){closeModal();state=G.fresh();screen='game';navigate();return;}
    if(action==='resume'){screen='game';navigate();return;}
    if(action==='begin'){state.screen='play';screen='game';navigate();return;}
    if(action==='evidence'){if(G.inspect(state,b.dataset.id,CASES)){save();render();announce('Evidence opened. '+(2-state.opened.length)+' investigation '+(state.opened.length===1?'action remains.':'actions remain.'));document.querySelector('.evidence-detail')?.scrollIntoView({block:'nearest',behavior:preferences.motion?'smooth':'instant'});}return;}
    if(action==='diagnose'){state.phase='diagnose';navigate();return;}
    if(action==='select-diagnosis'){state.diagnosisId=b.dataset.id;save();render();return;}
    if(action==='act'){if(state.diagnosisId){state.phase='act';navigate();}return;}
    if(action==='back-evidence'){state.phase='investigate';navigate();return;}
    if(action==='back-diagnosis'){state.phase='diagnose';navigate();return;}
    if(action==='select-action'){state.actionId=b.dataset.id;save();render();return;}
    if(action==='commit'){if(G.commit(state,CASES)){navigate();announce('Decision made. Your consequences and feedback are ready.');}return;}
    if(action==='next'){if(G.next(state,CASES))navigate();return;}
    if(action==='transfer-answer'){if(G.answerTransfer(state,Number(b.dataset.index),CASES)){save();render();announce('Your answer has been checked. Read the feedback.');}return;}
    if(action==='next-transfer'){if(G.nextTransfer(state))navigate();return;}
    if(action==='download'){downloadGuide();return;}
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
