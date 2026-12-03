import * as THREE from './vendor/three.module.js';
import {buildOffice} from './office-world.js';
import {createPerson, animatePerson} from './office-characters.js';
import {findWalkPath} from './office-navigation.js';

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waitForData=()=>new Promise(resolve=>{const check=()=>window.GAME_CASES&&window.OfficeSession&&window.Stakes&&window.ResultCard?resolve():setTimeout(check,20);check();});
await waitForData();
const cases=window.GAME_CASES, missions=window.OFFICE_MISSIONS, Engine=window.OfficeSession, S=window.Stakes, T=S.TEXT;
const story=window.SCENARIO_TEXT||{}, link=story.link||null, hookText=story.hook||null;
const track=(name,props)=>{try{window.track?.(name,{scenario:story.id||'ai-rollout',edition:'3d',...props});}catch{}};
const KEY=window.SCENARIO?.storageKey('halden-office-3d-v2')||'halden-office-3d-v2', PREF='halden-office-settings';
{const lines=window.SCENARIO_TEXT?.introLines,intro=$('#intro');if(lines)$('.intro-description').innerHTML=lines.map(esc).join('<br>');if(window.SCENARIO&&intro){$('#scenario-choice').innerHTML=window.SCENARIO.pickerHTML();window.SCENARIO.bind(intro);}}
let state=Engine.fresh(), prefs={sound:false,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches}, saveAvailable=true;
try {const saved=JSON.parse(localStorage.getItem(KEY));if(Engine.valid(saved,cases))state=saved;const p=JSON.parse(localStorage.getItem(PREF));if(p)prefs={...prefs,...p};}catch{}

// Small helpers over the session.
const first=i=>S.first(cases[i].name);
const variantOf=i=>cases[i].variants[state.variants[i]];
const entry=i=>state.history.find(h=>h.caseIndex===i);
const actionOf=h=>h.actionId===S.RULES.pressure.id?S.pressureAction(cases[h.caseIndex]):cases[h.caseIndex].variants[h.variant].actions.find(a=>a.id===h.actionId);
const space=i=>missions[i].spaceName.replace(/^The /,'the ');
const signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
// Sources this room offers for free: two, one when the room is guarded, all three after a good word.
function sources(i){const e=state.encounters[i],free=e.free??(state.mid?.goodwill?3:S.freeSources(state.trust));return {e,free,guarded:free===1&&!e.again,open:free===3&&!e.again};}
// Score changes as applied, replaying visits in order with clamping at 0 and 100.
function appliedDelta(i){let p=0,t=S.RULES.startTrust;for(const h of state.history){const d=S.entryDelta(h),np=Math.min(100,p+d.progress),nt=S.clamp(t+d.trust);if(h.caseIndex===i)return {progress:np-p,trust:nt-t};p=np;t=nt;}return null;}
// What a desk shows. An order looks finished until the board has asked about it.
function deskQuality(h){if(h.quality!=='forced')return h.quality;if(!state.finished)return 'forced';const t=Engine.score(state);if(state.board?.stance==='level'&&state.board.challenge===h.caseIndex)return 'weak';return t.paper>0&&t.held/t.paper>=.5?'mixed':'weak';}
function summarise(){return S.summary(state.history,state.board,{linkExists:!!link,linkUsed:state.encounters.some(e=>e.link),guarded:state.encounters.filter(e=>e.free===1).length,reopenOffered:!!state.mid&&state.mid.offer!==null,reopened:state.mid?.choice==='reopen'});}

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));localStorage.setItem(PREF,JSON.stringify(prefs));}catch{if(saveAvailable)toast('Progress cannot be saved in this browser session.');saveAvailable=false;}};
let renderer,scene,camera,world,people=[],markers=[],lastFrame=performance.now();
let playing=false,dialogOpen=false,currentDialog=null,activeEvidence=null,activeTarget=null,route=null,lastFocus=null;
let yaw=0,pitch=0,position=new THREE.Vector3(0,1.7,19),keys=new Set(),drag=null,joy={x:0,y:0},lastFootstep=0,audioContext;
let pendingOutcome=null,focusShot=null,facing=null,dialogNeedsRender=false,lastView='',reveal=null,midTimer=null,hookTimers=[],hookOpen=false;
function revealOutcome(){if(pendingOutcome){world.setOutcome(pendingOutcome.id,pendingOutcome.quality);pendingOutcome=null;}}
function cancelShot(){revealOutcome();focusShot=null;facing=null;}
let toastTimer,nearestRoom=-1,lastAmbient=-100,elapsed=0,frameCount=0,performanceTime=0;
const canvas=$('#world'), dialogue=$('#dialog'), shell=$('.dialog-shell');
const touch=matchMedia('(pointer: coarse)').matches;
const announce=t=>$('#announcer').textContent=t;
function toast(t){$('#toast').textContent=t;$('#toast').classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.add('hidden'),4200);}
function dialogHeader(i,title){const c=cases[i];return `<div class="dialog-header"><img class="portrait" src="assets/${c.portrait}_portrait.webp" alt=""><div class="person-info"><small>${esc(missions[i].spaceName)}${sources(i).guarded&&!entry(i)?` · <span class="guarded-tag">${esc(T.guarded.tag)}</span>`:''}</small><h2 id="dialog-title">${esc(title||c.name)}</h2><p>${esc(c.role)}</p></div><button class="close-dialog" data-do="close" aria-label="Return to the office">×</button></div>`;}
function plainHeader(small,title,sub='',image=''){return `<div class="dialog-header">${image?`<img class="portrait" src="${image}" alt="">`:'<div class="portrait mono" aria-hidden="true">H</div>'}<div class="person-info"><small>${esc(small)}</small><h2 id="dialog-title">${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div><button class="close-dialog" data-do="close" aria-label="Return to the office">×</button></div>`;}
function openDialog(type,i=null){cancelShot();endHook();if(document.pointerLockElement)document.exitPointerLock();keys.clear();joy={x:0,y:0};route=null;$('#tour-label').classList.add('hidden');$('#toast').classList.add('hidden');lastFocus=document.activeElement;currentDialog={type,i};dialogOpen=true;dialogNeedsRender=true;lastView='';markers.forEach(m=>m.visible=false);document.body.classList.add('open-dialog');$('#hud').inert=true;canvas.tabIndex=-1;dialogue.classList.remove('hidden');$('#interact').classList.add('hidden');closeMap();renderDialog();requestAnimationFrame(()=>shell.focus());}
function closeDialog(){
 // Leaving the sponsor's message without choosing lets the earlier decision stand.
 if(currentDialog?.type==='midpoint'&&Engine.stand(state))save();
 if(pendingOutcome){const a=world.stations[pendingOutcome.i].artifact;focusShot={x:a.x,y:1.25,z:a.z,time:0};}
 dialogOpen=false;currentDialog=null;document.body.classList.remove('open-dialog');$('#hud').inert=false;canvas.tabIndex=0;dialogue.classList.add('hidden');activeEvidence=null;canvas.focus({preventScroll:true});updateHud();
 if(state.mid&&!state.mid.seen&&!state.finished)scheduleMid(focusShot?4300:900);
}
function scheduleMid(delay){clearTimeout(midTimer);midTimer=setTimeout(()=>{if(!playing||dialogOpen||!state.mid||state.mid.seen)return;stopRoute();toast(T.midpoint.toast);chime(false);openDialog('midpoint');},delay);}
function showEvidence(i,id){const e=state.encounters[i];if(e.phase!=='investigate'){openDialog('case',i);return;}const opened=Engine.inspect(state,i,id,cases);if(opened){activeEvidence=id;reveal='.evidence-content';save();}openDialog('case',i);if(!opened)toast(S.fill('You have read what {first} offered. You can press for more, or decide.',{first:first(i)}));}

// Redraws the open dialog. The reading position is kept while the view is the
// same, so opening a source no longer jumps back to the top.
function renderDialog(){
 const d=currentDialog,e=d.i!=null?state.encounters[d.i]:null;
 const key=[d.type,d.i,e?.phase,d.rank?'rank':'',state.board?.stage,state.board?.transferAnswer?'answered':''].join('|');
 const old=shell.querySelector('.dialog-body'),keep=old&&key===lastView?old.scrollTop:0;
 const focused=shell.contains(document.activeElement)?{...document.activeElement.dataset}:null;
 draw();lastView=key;
 const body=shell.querySelector('.dialog-body');
 if(body){body.scrollTop=keep;if(reveal){const el=body.querySelector(reveal);if(el)el.scrollIntoView({block:'nearest',behavior:'auto'});}}
 reveal=null;
 if(focused?.do){const again=[...shell.querySelectorAll('[data-do]')].find(b=>b.dataset.do===focused.do&&b.dataset.id===focused.id&&b.dataset.index===focused.index&&!b.disabled);again?.focus({preventScroll:true});}
}
function draw(){
 const {type,i}=currentDialog;
 if(type==='controls'){shell.innerHTML=`<div class="dialog-header"><div class="person-info"><small>Make yourself at home</small><h2 id="dialog-title">Your way through the office</h2></div><button class="close-dialog" data-do="close" aria-label="Close controls">×</button></div><div class="dialog-body"><div class="control-guide"><p><b>Walk and turn</b> W or ↑ walks forward, S or ↓ steps back. A, D or ← → turn you to face a new direction. On touch, push the thumbstick up to walk and sideways to turn.</p><p><b>Look</b> Drag anywhere on the scene. On desktop, you can also capture the mouse below; Esc releases it.</p><p><b>Interact</b> Get close to a person or a glowing document, then press E or tap the prompt.</p><p><b>Choose a route</b> Open the Floor plan or press M. Pick a room and you are walked to the desk. Press E on the way to start talking as soon as you arrive.</p><p><b>Your goal</b> In each office, read the sources you are offered, decide what they mean, then choose what to do. Or pull rank and see what an order buys. Return to the boardroom after all six.</p></div><div class="settings-row"><button data-do="motion">Camera motion: ${prefs.motion?'on':'off'}</button><button data-do="capture">Capture mouse</button><button data-do="restart-confirm">Start a new visit</button></div><p class="small-note">Fictional workplace simulation. Outcomes illustrate consequences; they are not predictions about real colleagues. Progress saves on this browser.</p><a class="classic-link" href="classic.html" data-scenario-link="classic.html">Open the conversation edition</a><p class="small-note">${document.body.classList.contains('software-graphics')?'Graphics: compatibility mode. The office remains fully walkable; lighting is simplified.':'Graphics: accelerated 3D lighting.'}</p></div>`;window.SCENARIO?.bind(shell);return;}
 if(type==='restart'){shell.innerHTML=`<div class="dialog-header"><h2 id="dialog-title">A fresh set of evidence?</h2></div><div class="dialog-body"><p>A new visit changes the facts behind the same conversations. This replaces your current visit on this browser.</p></div><div class="dialog-footer"><button data-do="close">Keep exploring</button><button class="primary" data-do="restart">Start new visit</button></div>`;return;}
 if(type==='memo'){shell.innerHTML=plainHeader(T.hook.kicker,hookText.from)+`<div class="dialog-body"><div class="memo-sheet">${hookText.lines.map(l=>`<p>${esc(l)}</p>`).join('')}</div><p class="eyebrow">${esc(T.hook.overheard)}</p>${hookText.overheard.map(l=>`<p class="spoken">${esc(l)}</p>`).join('')}</div><div class="dialog-footer"><button class="primary" data-do="close">${esc(T.hook.go)}</button></div>`;return;}
 if(type==='midpoint'){renderMid();return;}
 if(type==='boardroom'){renderBoard();return;}
 if(type==='results'){renderResults();return;}
 renderCase(i);
}
function renderCase(i){
 const c=cases[i],m=missions[i],v=variantOf(i),e=state.encounters[i],name=first(i),h=entry(i);
 let body='',footer='';
 if(currentDialog.rank&&!h){
  const a=S.pressureAction(c);
  body=`<p class="eyebrow">The quick way</p><h3>${esc(a.label)}</h3><p>${esc(a.detail)}</p><div class="rank-chip">${esc(T.pressure.chip)}</div><p class="small-note">${esc(T.pressure.warning)}</p>`;
  footer=`<button data-do="rank-cancel">${esc(T.pressure.cancel)}</button><button class="primary danger" data-do="rank-confirm">${esc(T.pressure.confirm)}</button>`;
 }else if(e.phase==='investigate'){
  const src=sources(i),active=v.evidence.find(x=>x.id===activeEvidence),linked=link&&Engine.linkAvailable(state,i,link,cases);
  const spoken=src.guarded?(T.guarded.lines[c.id]||T.guarded.fallback):(v.firstLine||m.firstLine);
  const note=e.again?T.sources.reopened:src.guarded?S.fill(T.guarded.note,{first:name}):src.open?S.fill(T.sources.open,{first:name}):'';
  const readFree=Math.min(e.opened.length,src.free),paid=e.again?0:Math.max(0,e.opened.length-src.free),canPress=e.opened.length>=src.free&&e.opened.length<3;
  const count=src.guarded?S.fill(T.sources.countGuarded,{n:readFree}):S.fill(T.sources.count,{n:readFree,free:src.free});
  const cards=v.evidence.map((x,k)=>{const opened=e.opened.includes(x.id),pressed=opened&&!e.again&&e.opened.indexOf(x.id)>=src.free,pay=!opened&&e.opened.length>=src.free;
   const small=opened?(pressed?`${T.sources.pressed} · read again`:'Read again'):pay?`${T.sources.press} · ${S.fill(T.sources.pressCost,{cost:S.RULES.peek})}`:'Open';
   return `<button class="evidence-card ${opened?'read':''} ${activeEvidence===x.id?'selected':''} ${pay?'paid':''}" data-do="evidence" data-id="${x.id}" ${pay?'data-pay="1"':''}><span class="evidence-icon">${['▤','◷','◌'][k]}</span><b>${esc(x.label)}</b><small>${esc(small)}</small></button>`;}).join('');
  const linkCard=linked?`<button class="evidence-card link-card ${e.link?'read':''} ${activeEvidence==='link'?'selected':''}" data-do="link"><span class="evidence-icon">✦</span><b>${esc(link.ask)}</b><small>${esc(S.fill(T.link.tag,{first:S.first(cases.find(x=>x.id===link.from).name)}))}</small></button>`:'';
  const content=activeEvidence==='link'&&linked?`<div class="evidence-content link-content"><p class="eyebrow">${esc(T.link.card)}</p><h3>${esc(link.title)}</h3><p>${esc(link.answers[state.variants[i]])}</p><small>${esc(T.link.free)}</small></div>`:active?`<div class="evidence-content"><p class="eyebrow">${active.id==='conversation'?'A private conversation':'From the desk'}</p><h3>${esc(active.title)}</h3><p>${esc(active.text)}</p></div>`:'';
  body=`<p class="eyebrow">Listen. Look. Then decide.</p><h3>${esc(m.objective)}</h3><p class="spoken">${esc(spoken)}</p>${note?`<p class="room-note ${src.guarded?'guarded':''}">${esc(note)}</p>`:''}<p>${esc(v.brief)}</p><div class="clue-count">${esc(count)} <span>${esc(e.opened.length>=3?T.sources.all:T.sources.choose)}</span></div><div class="evidence-grid ${linked?'four':''}">${cards}${linkCard}</div>${paid?`<p class="cost-line">${esc(S.fill(T.sources.paidLine,{n:paid,word:paid===1?'source':'sources',cost:paid*S.RULES.peek}))}</p>`:canPress?`<p class="small-note">${esc(S.fill(T.sources.pressNote,{first:name}))}</p>`:''}${content}`;
  footer=`<button data-do="close">Look around the room</button><button class="rank" data-do="rank">Pull rank</button><button class="primary" data-do="interpret" ${Engine.ready(e)?'':'disabled'}>Interpret the evidence</button>`;
 }else if(e.phase==='diagnose'){
  body=`<p class="eyebrow">What is actually holding the work back?</p><h3>Choose the explanation the evidence supports.</h3><p>Confidence is useful. Certainty about someone’s private intent is not evidence.</p><div class="choices">${Engine.shuffle(v.diagnoses,state.seed+i*17).map(d=>`<button class="choice" data-do="diagnose" data-id="${d.id}"><b>${esc(d.label)}</b></button>`).join('')}</div>`;
  footer=`<button data-do="revisit">Revisit your sources</button><button class="rank" data-do="rank">Pull rank</button>`;
 }else if(e.phase==='act'){
  const d=v.diagnoses.find(x=>x.id===e.diagnosisId),order=S.pressureAction(c);
  body=`<p class="eyebrow">Your intervention</p><h3>What will you do in this room?</h3><p class="your-reading"><b>Your reading:</b> ${esc(d.label)}</p><div class="choices">${Engine.shuffle(v.actions,state.seed+i*31).map(a=>`<button class="choice" data-do="commit" data-id="${a.id}"><b>${esc(a.label)}</b><span>${esc(a.detail)}</span></button>`).join('')}<button class="choice rank-choice" data-do="rank"><b>${esc(order.label)}</b><span>${esc(order.detail)}</span><em class="rank-chip">${esc(T.pressure.chip)}</em></button></div>`;
  footer=`<span class="small-note">Four of these you will have to judge. One shows its price.</span>`;
 }else{
  const a=actionOf(h),d=h.diagnosisId?v.diagnoses.find(x=>x.id===h.diagnosisId):null,delta=appliedDelta(i)||S.entryDelta(h),forced=h.quality==='forced';
  const spoken=forced?a.spoken:a.quality==='strong'?(v.unlockLine||m.unlockLine):a.quality==='mixed'?(v.mixedLine||m.mixedLine):(v.weakLine||m.weakLine);
  const costs=[h.paid?S.fill(T.sources.paidLine,{n:h.paid,word:h.paid===1?'source':'sources',cost:h.paid*S.RULES.peek}):'',h.reopened?S.fill(T.sources.reopenLine,{cost:S.RULES.reopen}):''].filter(Boolean);
  const reading=forced?`<b>${esc(T.pressure.badge)}</b><p>${esc(T.pressure.reading)}</p>`:`<b>${d.correct?'Your reading fits the evidence.':'Reconsider your first reading.'}</b><p>${esc(d.why)}</p>`;
  const change=forced?T.pressure.world:a.quality==='strong'?'Look back at the desk: the work has moved.':a.quality==='mixed'?'The room shows partial progress. A useful result still needs follow-through.':'The unresolved work remains in the room.';
  const tell=link&&c.id===link.from?`<div class="link-tell"><p class="eyebrow">${esc(T.link.kicker)}</p><p>${esc(link.tell)}</p></div>`:'';
  body=`<div class="feedback ${a.quality}"><p class="eyebrow">Later that week · simulated consequence</p><h3>${esc(a.title)}</h3><div class="delta"><span>Useful work ${signed(delta.progress)}${forced?' on paper':''}</span><span>Trust ${signed(delta.trust)}</span></div>${costs.map(x=>`<p class="cost-line">${esc(x)}</p>`).join('')}<p>${esc(a.outcome)}</p><p class="spoken">${esc(spoken)}</p><div class="lesson">${reading}<strong>${esc(a.lesson)}</strong></div>${tell}<p class="world-change">${esc(change)}</p></div>`;
  footer=`<button data-do="notes">My field notes</button><button class="primary" data-do="see-change">See what changed</button>`;
 }
 shell.innerHTML=dialogHeader(i)+`<div class="dialog-body">${body}</div><div class="dialog-footer">${footer}</div>`;
}
// After three offices: the sponsor reads the number, and something you skipped comes back.
function renderMid(){
 const m=state.mid,t=Engine.score(state),ordered=state.history.find(h=>h.quality==='forced');
 const text=T.midpoint[ordered?'pleased':t.shown>=40?'ahead':'short'],vals={shown:t.shown,target:m.target,name:ordered?first(ordered.caseIndex):''};
 if(Engine.seeMid(state)){save();world.setMood('afternoon');}
 let rumor='',footer=`<button class="primary" data-do="close">${esc(T.midpoint.carry)}</button>`;
 if(m.offer!==null){
  const i=m.offer,h=entry(i),ev=variantOf(i).evidence.find(x=>x.id===m.source),v={space:space(i),first:first(i),cost:S.RULES.reopen};
  rumor=`<p class="eyebrow">${esc(T.midpoint.rumorKicker)}</p><p>${esc(S.fill(h?.quality==='forced'?T.midpoint.rumorForced:T.midpoint.rumor,v))}</p><div class="evidence-content"><p class="eyebrow">${esc(ev.label)}</p><h3>${esc(ev.title)}</h3><p>${esc(ev.text)}</p></div>`;
  if(m.choice===null){rumor+=`<div class="choices"><button class="choice" data-do="mid-back"><b>${esc(S.fill(T.midpoint.back,v))}</b><span>${esc(S.fill(T.midpoint.backDetail,v))}</span></button><button class="choice" data-do="mid-stand"><b>${esc(T.midpoint.stand)}</b><span>${esc(T.midpoint.standDetail)}</span></button></div>`;footer='<span class="small-note">Decide before you go back to the floor.</span>';}
 }else rumor=`<p class="eyebrow">${esc(T.midpoint.rumorKicker)}</p><p>${esc(T.midpoint.goodwill)}</p>`;
 shell.innerHTML=plainHeader(T.midpoint.kicker,text.title)+`<div class="dialog-body"><p>${esc(S.fill(text.body,vals))}</p>${rumor}</div><div class="dialog-footer">${footer}</div>`;
}
// One conversation with the sponsor: what you lead with, what you say about your
// weakest room, and one new situation. The count happens on the result screen.
function renderBoard(){
 const image='assets/empty_boardroom.webp';
 if(state.history.length<6){shell.innerHTML=plainHeader('The boardroom','Bring the work, not just the updates.','',image)+`<div class="dialog-body"><h3>${state.history.length} of 6 conversations complete.</h3><p>There are still teams to hear from. Visit the remaining offices, look at their evidence, and choose a next step before the sponsor asks what changed.</p></div><div class="dialog-footer"><button class="primary" data-do="floor-plan">Find the next office</button></div>`;return;}
 if(state.finished){currentDialog.type='results';renderResults();return;}
 if(Engine.startBoard(state))save();
 const b=state.board,B=T.board,led=b.lead!==null?entry(b.lead):null;
 // Changes as they landed, after clamping, so a chip never claims trust that was already full.
 const before=S.tally(state.history,null),afterLead=S.tally(state.history,{lead:b.lead,challenge:b.challenge,stance:null}),afterAll=S.tally(state.history,b);
 const chips=(trust,progress,paper)=>`<div class="delta">${progress?`<span>Useful work ${signed(progress)}${paper?' on paper':''}</span>`:''}${trust?`<span>Trust ${signed(trust)}</span>`:''}</div>`;
 if(b.stage==='lead'){
  shell.innerHTML=plainHeader(B.leadKicker,B.leadTitle,'',image)+`<div class="dialog-body"><p>${esc(B.leadBody)}</p><p class="eyebrow">${esc(B.leadHint)}</p><div class="choices lead-choices">${cases.map((c,i)=>{const h=entry(i);return `<button class="choice" data-do="board-lead" data-index="${i}"><b>${esc(missions[i].spaceName)} · ${esc(first(i))}</b><span>${esc(actionOf(h).label)}</span></button>`;}).join('')}</div></div><div class="dialog-footer"><span class="small-note">What you put first is what the six teams will hear about.</span></div>`;return;
 }
 const leadVals={first:first(b.lead),space:space(b.lead)},leadTrust=afterLead.trust-before.trust;
 if(b.stage==='challenge'){
  const reply=`<div class="lesson reply"><p>${esc(S.fill(B.leadReply[led.quality],leadVals))}</p>${chips(leadTrust,0)}</div>`;
  let ask,options,title;
  if(b.challenge>=0){const i=b.challenge,v={first:first(i),space:space(i),mission:cases[i].mission};
   title=S.fill(B.askTitle,v);ask=`<p>${esc(S.fill(B.askBody,v))}</p><p class="your-reading"><b>${esc(B.askYours)}:</b> ${esc(actionOf(entry(i)).label)}</p>`;
   options=S.ROOM_STANCES.map(id=>[id,S.fill(B.stances[id].label,v),S.fill(B.stances[id].detail,v)]);
  }else{title=B.cleanTitle;ask=`<p>${esc(B.cleanBody)}</p>`;options=S.CLEAN_STANCES.map(id=>[id,B.stances[id].label,B.stances[id].detail]);}
  shell.innerHTML=plainHeader(B.askKicker,title,'',image)+`<div class="dialog-body">${reply}${ask}<div class="choices">${Engine.shuffle(options,state.seed+97).map(([id,label,detail])=>`<button class="choice" data-do="board-stance" data-id="${id}"><b>${esc(label)}</b><span>${esc(detail)}</span></button>`).join('')}</div></div><div class="dialog-footer"><span class="small-note">The sponsor will repeat whatever you say.</span></div>`;return;
 }
 // Transfer: the reply to the stance, then one new situation.
 const asked=b.challenge>=0?entry(b.challenge):null,ordered=b.stance==='level'&&asked?.quality==='forced';
 const replyKey=ordered?'levelForced':b.stance,v=b.challenge>=0?{first:first(b.challenge),space:space(b.challenge)}:{};
 const reply=`<div class="lesson reply"><p>${esc(S.fill(B.replies[replyKey],v))}</p>${chips(afterAll.trust-afterLead.trust,afterAll.shown-afterLead.shown,ordered)}</div>`;
 const c=cases[b.transferId],answer=b.transferAnswer;
 shell.innerHTML=plainHeader(B.transferKicker,B.transferTitle,'',image)+`<div class="dialog-body">${reply}<h3>${esc(c.transferQuestion)}</h3><div class="choices">${c.transferOptions.map((o,k)=>`<button class="choice ${answer&&o.correct?'correct':''} ${answer?.option===k?'selected':''}" data-do="board-answer" data-index="${k}" ${answer?'disabled':''}><b>${esc(o.label)}</b></button>`).join('')}</div>${answer?`<div class="lesson"><b>${answer.correct?'You carried the principle across.':'Here is the distinction to take with you.'}</b><p>${esc(c.transferOptions[answer.option].why)}</p>${!answer.correct?`<p><b>Stronger next step:</b> ${esc(c.transferOptions.find(o=>o.correct).label)}</p>`:''}</div>`:''}</div><div class="dialog-footer">${answer?`<button class="primary" data-do="board-finish">${esc(B.toCount)}</button>`:`<span class="small-note">${esc(B.transferHint)}</span>`}</div>`;
}
const gameUrl=()=>location.origin+location.pathname.replace(/index\.html$/,'')+(window.SCENARIO&&story.id&&story.id!==window.SCENARIO.defaultId?`?scenario=${encodeURIComponent(story.id)}`:'');
function shareText(){const sum=summarise(),a=S.archetype(sum);return S.fill(T.result.shareText,{title:a.title,progress:sum.progress,trust:sum.trust,line:a.line})+' '+gameUrl();}
// The picture people save or post. The drawing itself is shared with the conversation edition.
function drawCard(){const sum=summarise(),a=S.archetype(sum);return {canvas:window.ResultCard.draw({title:a.title,line:a.line,progress:sum.progress,trust:sum.trust,rooms:cases.map((c,i)=>entry(i)?.quality),scenario:story.title||'AI rollout',url:gameUrl()}),sum,a};}
function renderResults(){
 const out=Engine.outcome(state),f=window.OFFICE_FINALE.outcomes[out],sum=summarise(),a=S.archetype(sum),R=T.result,B=T.board,answer=state.board.transferAnswer;
 const count=sum.paper>0?`<p>${esc(S.fill(B.countLine,{shown:sum.shown,paper:sum.paper,trust:sum.trust,held:sum.held}))} <b>${esc(S.fill(B.countAfter,{final:sum.progress}))}</b></p>`:`<p>${esc(B.countNone)}</p>`;
 const rooms=cases.map((c,i)=>{const h=entry(i);return `<span class="room-result ${h.quality}" title="${esc(missions[i].spaceName)}"><i>${R.glyphs[h.quality]}</i>${String(i+1).padStart(2,'0')}</span>`;}).join('');
 const canShare=typeof navigator.share==='function';
 shell.innerHTML=`<div id="finish-panel"><div class="dialog-header"><div class="person-info"><small>Your visit to Halden Works</small><h2 id="dialog-title">${esc(f.title)}</h2></div><button class="close-dialog" data-do="close" aria-label="Return to the office">×</button></div><div class="dialog-body">
<div class="result-title"><p class="eyebrow">${esc(R.kicker)}</p><h3>${esc(a.title)}</h3><p class="spoken">${esc(a.line)}</p></div>
<div class="result-stats"><div class="result-card"><strong>${sum.progress}%</strong><span>${esc(R.work)}</span>${sum.shown!==sum.progress?`<small>${esc(S.fill(R.shownWas,{shown:sum.shown}))}</small>`:''}</div><div class="result-card"><strong>${sum.trust}%</strong><span>${esc(R.trust)}</span></div><div class="result-card"><strong>${answer.correct?'✓':'–'}</strong><span>${esc(R.transfer)}</span></div></div>
<div class="room-results" aria-label="Result in each office">${rooms}<small>${esc(R.legend)}</small></div>
<p class="eyebrow">${esc(B.countKicker)}</p>${count}${state.mid?`<p class="small-note">${esc(S.fill(B.promised,{target:state.mid.target}))}</p>`:''}<p>${esc(f.line)}</p>
<div class="share-row"><button class="primary" data-do="card-save">${esc(R.save)}</button><button data-do="card-copy">${esc(R.copy)}</button>${canShare?`<button data-do="card-share">${esc(R.share)}</button>`:''}</div>
<img class="result-card-image" alt="Result card: ${esc(a.title)}. ${sum.progress}% useful work, ${sum.trust}% team trust.">
<div class="missed"><p class="eyebrow">${esc(R.missedKicker)}</p><ul>${S.missed(sum).map(x=>`<li><span aria-hidden="true">🔒</span>${esc(x)}</li>`).join('')}</ul><button class="primary" data-do="restart-confirm">${esc(R.again)}</button></div>
<details class="lessons"><summary>${esc(R.lessons)}</summary><div class="takeaways">${state.history.map(h=>`<div><b>${esc(missions[h.caseIndex].lessonVerb)}</b><p>${esc(actionOf(h).lesson)}</p></div>`).join('')}</div></details>
<div class="lesson"><h3>Next week, ask to see…</h3><p>One work product another person has used. A named owner. The checking effort and remaining limits.</p></div><p class="closing-line">Agreement is easy to display. Progress leaves evidence.</p></div><div class="dialog-footer"><button data-do="notes">Save my field notes</button><button data-do="close">Explore the changed office</button></div></div>`;
 // Fonts may still be loading the first time; draw once they are ready.
 const paint=()=>{const img=shell.querySelector('.result-card-image');if(img)try{img.src=drawCard().canvas.toDataURL('image/png');}catch{img.remove();}};
 window.ResultCard.ready('P052').then(paint);
}
function saveCard(){try{drawCard().canvas.toBlob(blob=>{if(!blob)return;const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='Corporate-Sabotage-result.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),800);toast(T.result.saved);},'image/png');}catch{toast('The card could not be saved here. Copy the result instead.');}}
async function copyResult(){const text=shareText();try{await navigator.clipboard.writeText(text);toast(T.result.copied);}catch{const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.cssText='position:fixed;opacity:0';document.body.append(area);area.select();let ok=false;try{ok=document.execCommand('copy');}catch{}area.remove();toast(ok?T.result.copied:text);}}
async function shareResult(){const text=shareText();try{const {canvas:c}=drawCard();const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=blob&&new File([blob],'Corporate-Sabotage-result.png',{type:'image/png'});if(file&&navigator.canShare?.({files:[file]}))await navigator.share({text,files:[file]});else await navigator.share({text,url:gameUrl()});}catch(error){if(error?.name!=='AbortError')copyResult();}}
function downloadNotes(){const sum=summarise(),title=state.finished?S.archetype(sum).title:'';const text=['HALDEN WORKS — FIELD NOTES','Corporate Sabotage · A walkable workplace simulation',`Scenario: ${window.SCENARIO_TEXT?.title||'AI rollout'}`,'',`Useful work: ${state.progress}/100${!state.finished&&sum.paper?` (${sum.paper} of it on paper)`:''} · Team trust: ${state.trust}/100`,`${state.history.length}/6 offices complete${state.finished?` · Result: ${title}`:''}`,'',...state.history.flatMap(h=>{const c=cases[h.caseIndex],v=c.variants[h.variant],a=actionOf(h),d=h.diagnosisId?v.diagnoses.find(d=>d.id===h.diagnosisId):null;return [c.name+' — '+missions[h.caseIndex].spaceName,...(d?['My reading: '+d.label,'Evidence check: '+d.why]:['My reading: none. '+T.pressure.reading]),'My decision: '+a.label,'Consequence: '+a.outcome,'Takeaway: '+a.lesson,''];}),'NEXT WEEK','Ask to see one real work product another person has used.','Name the owner and the next realistic commitment.','Include checking effort, remaining risks, and limits.','','Fictional simulation. Scenario scores are illustrative; they do not predict real workplace outcomes.'].join('\n');const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.href=url;a.download='Corporate-Sabotage-field-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);toast('Your field notes are ready.');}
function updateHud(){
 const t=Engine.score(state),real=state.finished?state.progress:Math.min(100,t.real),paper=state.finished?0:Math.max(0,t.shown-real),guardedNow=state.trust<S.RULES.guardedBelow&&!state.finished;
 $('#progress-value').innerHTML=`${state.progress}<span>%</span>`;$('#trust-value').innerHTML=`${state.trust}<span>%</span>`;$('#rooms-value').innerHTML=`${state.history.length}<span>/ 6</span>`;$('#progress-meter').style.width=real+'%';$('#paper-meter').style.width=paper+'%';$('#trust-meter').style.width=state.trust+'%';
 $('#paper-note').textContent=paper?`${paper} of it on paper`:'';$('#paper-note').classList.toggle('hidden',!paper);$('#trust-note').textContent=guardedNow?'People are guarded':'';$('#trust-note').classList.toggle('hidden',!guardedNow);$('#trust-stat').classList.toggle('low',guardedNow);
 $('#map-grid').innerHTML=cases.map((c,i)=>{const h=entry(i),again=state.encounters[i].again&&!h;return `<button class="map-location ${h?'done':''} ${i===nearestRoom?'active':''}" data-route="${i}"><span class="room-number">${String(i+1).padStart(2,'0')}</span><div><b>${esc(missions[i].spaceName.replace('The ',''))}</b><small>${esc(c.name)} · ${h?(h.quality==='forced'?'Ordered':'Visited'):again?'Reopened':'Explore'}</small></div><span class="room-state">${h?(h.quality==='forced'?'▲':'✓'):'◇'}</span></button>`;}).join('');
 $('#boardroom-note').textContent=state.finished?'Your result and field notes are ready.':state.history.length===6?'All six conversations complete. The sponsor is waiting.':'The sponsor will see you after all six conversations.';
 const set=(kicker,title,detail)=>{$('#objective-kicker').textContent=kicker;$('#objective-title').textContent=title;$('#objective-detail').textContent=detail;};
 if(state.history.length===6)set('The boardroom',state.finished?'Progress leaves evidence.':'The sponsor is waiting.',state.finished?'Explore the changed rooms, or open your result in the boardroom.':'Walk to the far end of the corridor. You will be asked what changed.');
 else if(nearestRoom>=0){const h=entry(nearestRoom),src=sources(nearestRoom);set(missions[nearestRoom].spaceName,missions[nearestRoom].objective,h?'Look at the result of your decision. Then try another office.':src.guarded?`${first(nearestRoom)} is guarded. One source is on offer here.`:`Press E to talk with ${first(nearestRoom)}. Read two sources before deciding.`);}
 else if(state.mid?.seen)set(T.midpoint.objectiveKicker,S.fill(T.midpoint.objectiveTitle,{target:state.mid.target}),T.midpoint.objectiveDetail);
 else if(hookText)set(T.hook.objectiveKicker,T.hook.objectiveTitle,T.hook.objectiveDetail);
 else set('Your assignment','Find the work behind the update.','Explore any office. Get close to a person or a glowing document.');
}
function openMap(){if(!playing||dialogOpen)return;endHook();if(document.pointerLockElement)document.exitPointerLock();keys.clear();endJoy();stopRoute();cancelShot();$('#map-panel').classList.remove('hidden');$('#map-toggle').setAttribute('aria-expanded','true');document.body.classList.add('map-open');updateHud();$('#close-map').focus();}
function closeMap(){$('#map-panel').classList.add('hidden');$('#map-toggle').setAttribute('aria-expanded','false');document.body.classList.remove('map-open');if(playing&&!dialogOpen)canvas.focus({preventScroll:true});}
const plan=(from,to)=>findWalkPath(from,to,world.colliders,{radius:.31})||findWalkPath(from,to,world.colliders,{radius:.29});
function walkTo(i){cancelShot();closeMap();if(dialogOpen)closeDialog();const station=i===6?{x:world.boardroom.x,z:world.boardroom.z,personX:0,personZ:-23}:world.stations[i];const path=plan({x:position.x,z:position.z},station);if(!path){toast('Step away from the furniture, then choose your route again.');return;}route={i,points:path,target:station,talk:false,replans:0,stuck:0};$('#tour-label').classList.remove('hidden');toast(i===6?'Walking to the boardroom.':`Walking to ${missions[i].spaceName.toLowerCase()}.`);canvas.focus();}
function stopRoute(){route=null;$('#tour-label').classList.add('hidden');}
// The walk ends facing the person, with the prompt already showing.
function arrive(){const {i,target,talk}=route;stopRoute();facing={x:target.personX,z:target.personZ,time:0,then:talk?(i===6?{kind:'boardroom'}:{kind:'person',i}):null};if(!talk)toast(i===6?(touch?T.walk.arrivedBoardTouch:T.walk.arrivedBoard):S.fill(touch?T.walk.arrivedTouch:T.walk.arrived,{first:first(i)}));}
function jumpTo(target){const fade=$('#fade');fade.classList.add('visible');setTimeout(()=>{position.set(target.x,1.7,target.z);fade.classList.remove('visible');},prefs.motion?340:0);}
// E always finds someone to talk to inside a room, even when the view is turned away.
function fallbackTarget(){if(nearestRoom>=0)return {kind:'person',i:nearestRoom};if(Math.hypot(position.x,position.z+18)<4.9)return {kind:'boardroom'};return null;}
function pressE(){if(dialogOpen||!playing)return;if(route){if(!route.talk){route.talk=true;toast('You will start talking as soon as you arrive.');}return;}interact();}
function interact(target=activeTarget){if(dialogOpen||!playing)return;target=target||fallbackTarget();if(!target)return;stopRoute();if(target.kind==='boardroom'){openDialog('boardroom');return;}if(target.kind==='memo'){openDialog('memo');return;}const i=target.i;if(target.kind==='evidence'){showEvidence(i,target.id);return;}activeEvidence=null;openDialog('case',i);}
function chime(good=true){if(!prefs.sound)return;try{audioContext??=new (window.AudioContext||window.webkitAudioContext)();audioContext.resume();[0,.15,.3].forEach((delay,i)=>{const osc=audioContext.createOscillator(),g=audioContext.createGain();osc.type='sine';osc.frequency.value=good?[392,494,587][i]:[220,247,294][i];g.gain.setValueAtTime(0,audioContext.currentTime+delay);g.gain.linearRampToValueAtTime(.045,audioContext.currentTime+delay+.025);g.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+delay+.6);osc.connect(g).connect(audioContext.destination);osc.start(audioContext.currentTime+delay);osc.stop(audioContext.currentTime+delay+.65);});}catch{}}
function stepSound(){if(!prefs.sound)return;try{audioContext??=new (window.AudioContext||window.webkitAudioContext)();const o=audioContext.createOscillator(),g=audioContext.createGain();o.type='triangle';o.frequency.setValueAtTime(95,audioContext.currentTime);o.frequency.exponentialRampToValueAtTime(40,audioContext.currentTime+.07);g.gain.setValueAtTime(.018,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.09);o.connect(g).connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+.1);}catch{}}
async function applySound(){const audio=$('#ambience');audio.volume=.23;if(prefs.sound&&playing){try{await audio.play();}catch{prefs.sound=false;toast('Tap Sound on to enable office ambience.');}}else audio.pause();$('#sound-toggle').textContent=prefs.sound?'Sound on':'Sound off';$('#sound-toggle').setAttribute('aria-pressed',String(prefs.sound));save();}

// The first minute: the sponsor's message on the lobby screen, then three lines
// from down the corridor. The player can already move; nothing has to be clicked.
function startHook(){
 if(!hookText)return;hookOpen=true;const box=$('#hook'),lines=$('#hook-lines'),heard=$('#hook-heard');
 $('#hook-from').textContent=hookText.from;lines.innerHTML=hookText.lines.map(l=>`<p>${esc(l)}</p>`).join('');heard.innerHTML=`<small>${esc(T.hook.overheard)}</small>`+hookText.overheard.map(l=>`<p>${esc(l)}</p>`).join('');
 $('#hook-go').textContent=T.hook.go;box.classList.remove('hidden');document.body.classList.add('hooking');
 const all=[...lines.children,...heard.querySelectorAll('p')],step=prefs.motion?1:0;
 all.forEach((p,k)=>{if(!step){p.classList.add('on');return;}const overheard=k>=hookText.lines.length;hookTimers.push(setTimeout(()=>{p.classList.add('on');if(overheard)heard.classList.add('on');},500+k*1000+(overheard?900:0)));});
 if(!step)heard.classList.add('on');
 announce([hookText.from,...hookText.lines,T.hook.overheard,...hookText.overheard].join(' '));
 hookTimers.push(setTimeout(()=>endHook(true),step?19000:30000));
}
function endHook(hint=false){if(!hookOpen)return;hookOpen=false;hookTimers.forEach(clearTimeout);hookTimers=[];$('#hook').classList.add('hidden');document.body.classList.remove('hooking');if(hint&&playing&&!dialogOpen)toast(touch?'Push the thumbstick to walk. The Floor plan can take you to any office.':'W A S D to walk, E to talk. Press M and the Floor plan will take you to any office.');}
async function enter(){if(!world)return;const firstVisit=!state.started;playing=true;state.started=true;document.body.classList.remove('intro');document.body.classList.add('playing');$('#intro').classList.add('hidden');$('#objective').classList.remove('hidden');$('#reticle').classList.remove('hidden');$('#controls').classList.remove('hidden');if(touch){$('#joystick').classList.remove('hidden');$('#look-pad').classList.remove('hidden');$('.touch-help').classList.remove('hidden');}
 if(firstVisit)track('scenario_started');
 const hook=hookText&&!state.hooked&&state.history.length===0;if(hook)state.hooked=true;save();updateHud();canvas.focus();await applySound();
 if(hook)startHook();else if(state.mid&&!state.mid.seen&&!state.finished)scheduleMid(1200);else toast('Welcome back to Halden Works. The Floor plan can take you to any office.');
}
$('#enter').onclick=enter;$('#hook-go').onclick=()=>{endHook(true);canvas.focus();};$('#map-toggle').onclick=()=>$('#map-panel').classList.contains('hidden')?openMap():closeMap();$('#close-map').onclick=closeMap;$('#settings-toggle').onclick=()=>openDialog('controls');$('#sound-toggle').onclick=()=>{prefs.sound=!prefs.sound;applySound();};$('#boardroom-route').onclick=()=>walkTo(6);$('#stop-walk').onclick=stopRoute;$('#interact').onclick=()=>interact();$('#map-grid').onclick=e=>{const b=e.target.closest('[data-route]');if(b)walkTo(Number(b.dataset.route));};
function decidedRoom(i,quality){const h=entry(i);pendingOutcome={i,id:cases[i].id,quality:deskQuality(h)};chime(quality==='strong');if(!h.reopened)track('room_completed',{room:state.history.length,office:i+1,result:quality});save();updateHud();currentDialog.rank=false;renderDialog();}
shell.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b||b.disabled)return;const action=b.dataset.do,i=currentDialog?.i;
 if(action==='close'){closeDialog();return;}if(action==='floor-plan'){closeDialog();openMap();return;}
 if(action==='evidence'){if(Engine.inspect(state,i,b.dataset.id,cases,b.dataset.pay==='1')){activeEvidence=b.dataset.id;reveal='.evidence-content';save();renderDialog();}return;}
 if(action==='link'){if(Engine.linkOpen(state,i,link,cases)){activeEvidence='link';reveal='.evidence-content';save();renderDialog();}return;}
 if(action==='interpret'){if(Engine.interpret(state,i,cases)){save();renderDialog();}return;}if(action==='revisit'){if(Engine.revisit(state,i,cases)){save();renderDialog();}return;}
 if(action==='diagnose'){if(Engine.diagnose(state,i,b.dataset.id,cases)){save();renderDialog();}return;}
 if(action==='commit'){if(Engine.commit(state,i,b.dataset.id,cases))decidedRoom(i,entry(i).quality);return;}
 if(action==='rank'){currentDialog.rank=true;renderDialog();return;}if(action==='rank-cancel'){currentDialog.rank=false;renderDialog();return;}
 if(action==='rank-confirm'){if(Engine.force(state,i,cases))decidedRoom(i,'forced');return;}
 if(action==='see-change'){closeDialog();toast(state.history.length===6?'All six offices visited. The sponsor is waiting in the boardroom.':'Look at the work on the desk. Your decision has left a trace.');return;}
 if(action==='mid-back'){const room=state.mid.offer;if(Engine.reopen(state,cases)){save();world.setOutcome(cases[room].id,'pending');closeDialog();walkTo(room);}return;}
 if(action==='mid-stand'){if(Engine.stand(state)){save();renderDialog();}return;}
 if(action==='board-lead'){if(Engine.boardLead(state,Number(b.dataset.index))){save();updateHud();renderDialog();}return;}
 if(action==='board-stance'){if(Engine.boardStance(state,b.dataset.id)){save();updateHud();renderDialog();}return;}
 if(action==='board-answer'){if(Engine.boardAnswer(state,Number(b.dataset.index),cases)){save();renderDialog();}return;}
 if(action==='board-finish'){if(Engine.finish(state)){save();const sum=summarise();track('boardroom_completed',{outcome:Engine.outcome(state),title:S.archetype(sum).id});state.history.forEach(h=>world.setOutcome(cases[h.caseIndex].id,deskQuality(h)));currentDialog.type='results';lastView='';renderDialog();updateHud();chime();}return;}
 if(action==='card-save'){track('replay_or_share_clicked',{action:'save_card'});saveCard();return;}if(action==='card-copy'){track('replay_or_share_clicked',{action:'copy'});copyResult();return;}if(action==='card-share'){track('replay_or_share_clicked',{action:'share'});shareResult();return;}
 if(action==='notes'){if(state.finished)track('replay_or_share_clicked',{action:'notes'});downloadNotes();return;}if(action==='motion'){prefs.motion=!prefs.motion;save();renderDialog();return;}
 if(action==='capture'){closeDialog();try{const p=canvas.requestPointerLock?.();p?.catch(()=>toast('Mouse capture is unavailable here. Drag the scene to look.'));}catch{toast('Drag the scene to look.');}return;}
 if(action==='restart-confirm'){if(state.finished)track('replay_or_share_clicked',{action:'replay'});openDialog('restart');return;}if(action==='restart'){state=Engine.fresh();save();location.reload();}
});
new MutationObserver(()=>{if(dialogOpen&&!shell.contains(document.activeElement))shell.focus({preventScroll:true});}).observe(shell,{childList:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(dialogOpen)closeDialog();else{endHook();closeMap();stopRoute();}return;}
 if(dialogOpen){if(e.key==='Tab'){const focusable=[...shell.querySelectorAll('button:not([disabled]),a[href],summary,[tabindex="0"]')];const first=focusable[0],last=focusable.at(-1);if(!shell.contains(document.activeElement)){e.preventDefault();(e.shiftKey?last:first)?.focus();return;}if(e.shiftKey&&(document.activeElement===first||document.activeElement===shell)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}return;}
 if(!playing)return;const k=e.key.toLowerCase();if(document.body.classList.contains('map-open')){if(k==='m'){e.preventDefault();closeMap();}return;}if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();keys.add(k);stopRoute();cancelShot();}if(k==='e'||(k==='enter'&&document.activeElement===canvas)){e.preventDefault();pressE();}if(k==='m'){e.preventDefault();$('#map-panel').classList.contains('hidden')?openMap():closeMap();}});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();joy={x:0,y:0};drag=null;});
canvas.addEventListener('pointerdown',e=>{if(!playing||dialogOpen||document.body.classList.contains('map-open'))return;cancelShot();canvas.focus();drag={x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:0};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!playing||dialogOpen||document.body.classList.contains('map-open'))return;if(document.pointerLockElement===canvas){yaw-=e.movementX*.0023;pitch=Math.max(-1.12,Math.min(1.12,pitch-e.movementY*.0023));return;}if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.004;pitch=Math.max(-1.12,Math.min(1.12,pitch-dy*.003));drag.x=e.clientX;drag.y=e.clientY;});
canvas.addEventListener('pointerup',e=>{if(drag&&drag.moved<7){const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),camera);const hits=ray.intersectObjects([...people,...markers],true);for(const hit of hits){let obj=hit.object;while(obj&&!obj.userData.interaction)obj=obj.parent;if(obj?.userData.interaction){const t=obj.userData.interaction;if(distanceToTarget(t)<5.4)interact(t);else toast('Move closer to investigate. The Floor plan can guide you there.');break;}}}drag=null;});canvas.addEventListener('pointercancel',()=>drag=null);
let joyPointer=null;const joystick=$('#joystick'),stick=$('.stick');joystick.addEventListener('pointerdown',e=>{joyPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);moveJoy(e);stopRoute();cancelShot();});joystick.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)moveJoy(e);});function moveJoy(e){const r=joystick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,len=Math.max(1,Math.hypot(dx,dy)/34);joy.x=dx/len/34;joy.y=dy/len/34;stick.style.transform=`translate(${dx/len}px,${dy/len}px)`;}function endJoy(){joyPointer=null;joy={x:0,y:0};stick.style.transform='translate(0,0)';}joystick.addEventListener('pointerup',endJoy);joystick.addEventListener('pointercancel',endJoy);
function markerTexture(symbol,label){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(21,30,27,.93)';x.beginPath();x.roundRect(2,10,508,104,18);x.fill();x.strokeStyle='#c6ac73';x.lineWidth=3;x.stroke();x.fillStyle='#ead7b2';x.textAlign='center';x.textBaseline='middle';x.font='44px sans-serif';x.fillText(symbol+'  '+label,256,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function addMarker(x,y,z,label,target){const material=new THREE.SpriteMaterial({map:markerTexture(target.kind==='evidence'||target.kind==='memo'?'▤':'◇',label),depthTest:false,transparent:true});const sprite=new THREE.Sprite(material);sprite.position.set(x,y,z);sprite.scale.set(2.4,.6,1);sprite.visible=false;sprite.userData.interaction=target;sprite.userData.baseY=y;scene.add(sprite);markers.push(sprite);return sprite;}
function targetPosition(t){if(t.kind==='boardroom')return {x:0,z:-18};if(t.kind==='memo')return {x:world.lobbyScreen.x,z:world.lobbyScreen.z};const s=world.stations[t.i];if(t.kind==='person')return {x:s.personX,z:s.personZ};if(t.id==='timeline')return {x:s.x+(s.x<0?-1:1)*.7,z:s.z+1.8};return s.artifact||{x:s.x,z:s.z};}
function distanceToTarget(t){const p=targetPosition(t);return Math.hypot(position.x-p.x,position.z-p.z);}
const roomTarget=t=>t.kind==='person'||t.kind==='evidence';
function updateInteraction(){let best=null,bestScore=100;const candidates=markers.map(m=>m.userData.interaction).filter(t=>t.kind!=='evidence'||!entry(t.i));for(const t of candidates){const p=targetPosition(t),dist=distanceToTarget(t);if(dist>4.9)continue;const angle=Math.atan2(-(p.x-position.x),-(p.z-position.z));const difference=Math.abs(Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw)));if(difference>1.25)continue;const score=dist+difference*2;if(score<bestScore){best=t;bestScore=score;}}activeTarget=best;
 // Inside a room there is always someone to talk to, whichever way you face.
 const shown=best||(!route&&!focusShot?fallbackTarget():null);
 $('#interact').classList.toggle('hidden',!shown||dialogOpen||!playing||!!route||!!focusShot);if(shown&&!dialogOpen){let title,detail;if(shown.kind==='boardroom'){title=state.finished?'Your result':state.history.length===6?'Meet the sponsor':'The boardroom';detail=state.history.length===6?'Say what changed, and what did not':'Visit all six teams first';}else if(shown.kind==='memo'){title=T.hook.promptTitle;detail=T.hook.promptDetail;}else{const i=shown.i;title=shown.kind==='person'?(entry(i)?'Revisit '+cases[i].name:'Talk with '+cases[i].name):variantOf(i).evidence.find(x=>x.id===shown.id)?.label;detail=missions[i].spaceName;}$('.prompt-title').textContent=title;$('.prompt-detail').textContent=detail;}
 markers.forEach(m=>{const t=m.userData.interaction,d=distanceToTarget(t);m.visible=playing&&!dialogOpen&&!focusShot&&d<9&&d>1.1&&(t.kind!=='evidence'||activeTarget===t);const depth=(m.position.x-position.x)*-Math.sin(yaw)+(m.position.z-position.z)*-Math.cos(yaw);const labelWidth=(touch?140:165)*2*Math.max(.2,depth)*Math.tan(camera.fov*Math.PI/360)/innerHeight;m.scale.set(Math.max(.22,Math.min(2.1,labelWidth)),Math.max(.22,Math.min(2.1,labelWidth))/4,1);const done=roomTarget(t)&&!!entry(t.i);m.material.opacity=done?.6:1;m.position.y=m.userData.baseY+(prefs.motion?Math.sin(elapsed*1.6+(t.i??0))*.035:0);});
 let room=-1,dist=5.5;world.stations.forEach((s,i)=>{const d=Math.hypot(position.x-s.x,position.z-s.z);if(d<dist){dist=d;room=i;}});if(room!==nearestRoom){nearestRoom=room;updateHud();if(room>=0&&elapsed-lastAmbient>13&&!entry(room)&&!hookOpen){lastAmbient=elapsed;toast(cases[room].name.split(' ')[0]+': '+ambientLines(room)[Math.floor(elapsed)%3]);}}
}
// After the midpoint the corridor talk follows your reputation.
function ambientLines(room){if(!state.mid?.seen)return missions[room].ambientLines;if(state.trust<S.RULES.guardedBelow)return T.ambient.wary;if(state.history.some(h=>h.quality==='forced'))return T.ambient.forced;if(state.trust>=80)return T.ambient.open;return missions[room].ambientLines;}
function canMove(x,z){const r=.29;return !world.colliders.some(b=>x>b.minX-r&&x<b.maxX+r&&z>b.minZ-r&&z<b.maxZ+r);}
function move(dx,dz){const count=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.12));for(let i=0;i<count;i++){if(canMove(position.x+dx/count,position.z))position.x+=dx/count;if(canMove(position.x,position.z+dz/count))position.z+=dz/count;}}
const shortAngle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function frame(){requestAnimationFrame(frame);if(!renderer)return;if(dialogOpen&&!dialogNeedsRender){lastFrame=performance.now();return;}dialogNeedsRender=false;const now=performance.now(),dt=Math.min((now-lastFrame)/1000,.25);lastFrame=now;elapsed+=dt;let moving=false;
 if(playing&&!dialogOpen&&!document.body.classList.contains('map-open')){if(focusShot){const dx=focusShot.x-position.x,dz=focusShot.z-position.z,desired=Math.atan2(-dx,-dz),lookPitch=Math.atan2(focusShot.y-1.7,Math.hypot(dx,dz));yaw+=shortAngle(yaw,desired)*(prefs.motion?Math.min(1,dt*6):1);pitch+=(lookPitch-pitch)*(prefs.motion?Math.min(1,dt*6):1);focusShot.time+=dt;if(focusShot.time>.7)revealOutcome();if(focusShot.time>3.8)focusShot=null;}else if(route){const dest=route.points[0];if(dest){const dx=dest.x-position.x,dz=dest.z-position.z,d=Math.hypot(dx,dz);if(d<.035)route.points.shift();else{const desired=Math.atan2(-dx,-dz);yaw+=shortAngle(yaw,desired)*Math.min(1,dt*4);pitch*=1-dt*4;const before=position.clone();move(dx/d*Math.min(d,dt*3.8),dz/d*Math.min(d,dt*3.8));moving=true;
   // A blocked walk plans again from where it stands, and as a last resort
   // carries the player to the desk, so a chosen room is always reached.
   if(before.distanceTo(position)<.001){route.stuck+=dt;if(route.stuck>.8){const again=route.replans<2?plan({x:position.x,z:position.z},route.target):null;route.stuck=0;if(again&&again.length){route.points=again;route.replans++;}else{jumpTo(route.target);route.points=[];}}}else route.stuck=0;}}else arrive();}
 else{// Forward/back walks; left/right turns to face a new direction (like most walking games).
const f=Math.max(-1,Math.min(1,(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)-joy.y));const turn=Math.max(-1,Math.min(1,(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+joy.x));
  if(facing){if(Math.abs(f)>.05||Math.abs(turn)>.05||drag)facing=null;else{const desired=Math.atan2(-(facing.x-position.x),-(facing.z-position.z)),ease=prefs.motion?Math.min(1,dt*6):1;yaw+=shortAngle(yaw,desired)*ease;pitch*=1-ease;facing.time+=dt;if(Math.abs(shortAngle(yaw,desired))<.03||facing.time>1.4){const then=facing.then;facing=null;if(then)interact(then);}}}
  yaw-=turn*dt*2.1;moving=Math.abs(f)>.05;move(-Math.sin(yaw)*f*dt*3.4,-Math.cos(yaw)*f*dt*3.4);}
 if(moving&&elapsed-lastFootstep>.48){lastFootstep=elapsed;stepSound();}if(!dialogOpen)updateInteraction();}
 camera.position.copy(position);camera.position.y=1.7+(playing&&moving&&prefs.motion?Math.sin(elapsed*11)*.025:0);camera.rotation.set(pitch,yaw,0,'YXZ');
 world.update(prefs.motion?elapsed:0,dt);if(prefs.motion)people.forEach(p=>animatePerson(p,elapsed));renderer.render(scene,camera);
 frameCount++;performanceTime+=dt;if(frameCount===240){if(performanceTime>9&&renderer.getPixelRatio()>1)renderer.setPixelRatio(1);frameCount=0;performanceTime=0;}
}
try{
 try{const context=canvas.getContext('webgl2',{antialias:!touch,alpha:false,powerPreference:'high-performance'});if(!context)throw new Error('Graphics acceleration unavailable');renderer=new THREE.WebGLRenderer({canvas,context,antialias:!touch,powerPreference:'high-performance'});}catch{const {SoftwareRenderer}=await import('./office-software-renderer.js');renderer=new SoftwareRenderer(THREE,canvas);document.body.classList.add('software-graphics');}renderer.setPixelRatio(Math.min(devicePixelRatio,touch?1.4:1.65));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color('#c5d2ce');scene.fog=new THREE.Fog('#b9c0b4',27,63);camera=new THREE.PerspectiveCamera(66,innerWidth/innerHeight,.08,100);
 world=buildOffice(THREE,scene);position.set(world.spawn.x,1.7,world.spawn.z);yaw=world.spawn.yaw||0;
 let hasLights=false;scene.traverse(c=>{if(c.isLight)hasLights=true;});if(!hasLights){scene.add(new THREE.HemisphereLight('#fff0d4','#514630',2));const sun=new THREE.DirectionalLight('#ffe0a5',3);sun.position.set(-12,15,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-25,right:25,top:30,bottom:-30,near:.1,far:65});sun.shadow.normalBias=.025;scene.add(sun);}
 world.stations.forEach((s,i)=>{const p=createPerson(THREE,{id:s.id,scale:1,pose:'standing'});p.position.set(s.personX,0,s.personZ);p.rotation.y=s.personRotation||0;p.userData.interaction={kind:'person',i};scene.add(p);people.push(p);addMarker(s.personX,2.45,s.personZ,cases[i].name.split(' ')[0],{kind:'person',i});const a=s.artifact||s;addMarker(a.x,1.5,a.z,'Work folder',{kind:'evidence',i,id:'work'});addMarker(s.x+(s.x<0?-1:1)*.7,1.55,s.z+1.8,'Activity log',{kind:'evidence',i,id:'timeline'});});
 addMarker(0,2.3,-19,'The boardroom',{kind:'boardroom'});
 if(hookText&&world.lobbyScreen)addMarker(world.lobbyScreen.x,world.lobbyScreen.y-1.15,world.lobbyScreen.z,T.hook.marker,{kind:'memo'});
 state.history.forEach(h=>world.setOutcome(cases[h.caseIndex].id,deskQuality(h)));
 if(state.mid?.seen)world.setMood('afternoon',true);
 window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('The 3D view paused. Reload to restore it; your progress is saved.');});
 $('#loading').classList.add('hidden');if(state.started)$('#enter').textContent=state.finished?'Return to the office':'Continue your visit';updateHud();frame();
}catch(error){console.error('Office initialization failed',error);$('#loading').innerHTML='<div class="loading-mark">H</div><h2>The 3D office could not open.</h2><p>Your browser may need WebGL enabled.</p><a class="primary" href="classic.html">Play the conversation edition</a>';$('#intro').classList.add('hidden');}
