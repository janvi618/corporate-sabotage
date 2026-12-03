/*
 * Scenario packs. The default story (the AI rollout) lives in cases.js and
 * office-missions.js. A pack in scenarios/<id>.js replaces the same globals:
 * GAME_CASES, OFFICE_MISSIONS, OFFICE_PROLOGUE, OFFICE_FINALE and SCENARIO_TEXT.
 * Choose a pack with ?scenario=<id>. Unknown ids fall back to the default.
 * Load this file as a normal (not deferred) script after cases.js and
 * office-missions.js, so the chosen pack runs before the game reads the data.
 * The rules every story shares (pressure, trust, the board) are in stakes.js.
 */
(function(root){
'use strict';
const DEFAULT_ID='ai-rollout';
const PACKS=[
 {id:'ai-rollout',title:'AI rollout',tagline:'Eight weeks into an AI rollout, six teams report reassuring progress.'},
 {id:'erp-migration',title:'ERP migration',tagline:'Six weeks before go-live on a new company-wide system, every team says it is on track.'},
 {id:'return-to-office',title:'Return to office',tagline:'A new three-days-in-the-office policy. Badge numbers are up. Is anything else?'},
 {id:'reorganization',title:'Reorganization',tagline:'The new org chart took effect last quarter. The work still flows the old way.'},
 {id:'merger-integration',title:'Merger integration',tagline:'Halden has acquired a rival. Two of everything, and one integration plan.'}
];
const DEFAULT_TEXT={
 id:'ai-rollout',
 title:'AI rollout',
 introLines:['Eight weeks into the AI rollout.','Six teams. Reassuring updates.','So why is nothing moving?'],
 boardLine:'Six teams. One real task. Eight weeks.',
 // The first thing a visitor sees: the sponsor's message on the lobby screen,
 // and three lines overheard from the corridor.
 hook:{
  from:'From the sponsor · sent 07:42',
  lines:['Board at four.','All six teams tell me the rollout is on track.','Bring me one piece of work I can hold up. Not another chart.'],
  overheard:['“If anyone asks, we’re on track.”','“Are we?”','“We will be by the time anyone looks.”']
 },
 // One detail carried between two rooms. Whoever hears `tell` in the first room
 // can ask about it in the second; `answers` holds one reply for each version
 // of the second room (pattern, then genuine constraint).
 link:{
  from:'yuki',to:'dee',
  tell:'As you leave, Yuki adds: “If you’re seeing Dee next: the handover link went out and the access ticket is closed on our side. If something is still stuck over there, it isn’t access. Ask her what exactly fails.”',
  ask:'Tell Dee what Yuki said about the ticket',
  title:'Dee, hearing it from you',
  answers:[
   'Dee frowns. “Closed? Then the line in my update is last week’s line. I’ve been copying it forward.” She looks at the workspace on her screen. “If access works, the thing we’re waiting for is us. Nobody on my side has been asked to try it.”',
   'Dee nods. “Access was never our problem. Tell Yuki to look one line down. There’s a second ticket, about the log format, with the file that fails attached. Nobody in Systems has picked it up since the day we raised it.” She turns the screen so you can read the ticket.'
  ]
 },
 classic:{
  lede:'Six leaders. One AI rollout. Eight weeks to turn polite agreement into real changes in the work.',
  resume:'Continue your rollout',
  briefingVoice:'“Every leader has committed to using AI for one real task each week. The updates are excellent. The results are harder to find.”',
  briefingRole:'You’re the rollout lead. Before the week-eight review, investigate six departments and choose an intervention for each.',
  hudLabel:'THE ROLLOUT',
  weeks:8,
  reviewButton:'Enter the week-eight review',
  reviewEyebrow:'WEEK EIGHT · THE BOARDROOM',
  debriefEyebrow:'THE WEEK-EIGHT DEBRIEF',
  outcomes:{
   thriving:{title:'The rollout becomes real.',summary:'You made useful work visible and kept enough trust for the next experiment. The pilot has a believable way forward.'},
   fragile:{title:'Movement. With unfinished business.',summary:'Some work moved, but some blockers remain and some relationships took a hit. Your case notes show where a different move would help.'},
   stalled:{title:'Agreement won. Progress didn’t.',summary:'The updates stayed ahead of the work. Use the case notes to see which assumptions and choices kept the pilot stuck.'}
  },
  restart:'Try a different rollout',
  restartTitle:'Start another rollout?'
 }
};
let requested=DEFAULT_ID;
try{requested=new URLSearchParams(root.location?.search||'').get('scenario')||DEFAULT_ID;}catch{}
const pack=PACKS.find(p=>p.id===requested)||PACKS[0];
root.SCENARIO_TEXT=DEFAULT_TEXT;
root.SCENARIO={
 id:pack.id, title:pack.title, packs:PACKS, defaultId:DEFAULT_ID,
 // Each pack keeps its own save so stories never overwrite one another.
 // The default keeps the original key, so existing saves still load.
 storageKey:base=>pack.id===DEFAULT_ID?base:`${base}:${pack.id}`,
 // Adds ?scenario=<id> to a link for anything but the default.
 link:(href,id=pack.id)=>id===DEFAULT_ID?href:`${href}?scenario=${encodeURIComponent(id)}`
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// A labelled dropdown; choosing a story reloads this page with that pack.
root.SCENARIO.pickerHTML=()=>`<label class="scenario-picker"><span>Choose a scenario</span><select data-scenario-select aria-describedby="scenario-tagline">${PACKS.map(p=>`<option value="${p.id}"${p.id===pack.id?' selected':''}>${esc(p.title)}</option>`).join('')}</select></label><p class="scenario-tagline" id="scenario-tagline">${esc(pack.tagline)}</p>`;
// Points links marked data-scenario-link="page.html" at the same scenario.
root.SCENARIO.bind=container=>{
 container?.querySelectorAll('[data-scenario-link]').forEach(a=>{a.href=root.SCENARIO.link(a.getAttribute('data-scenario-link'));});
};
// Listening on the document keeps the picker working when a screen is redrawn.
root.document?.addEventListener('change',e=>{
 if(e.target?.matches?.('[data-scenario-select]'))root.location.href=root.SCENARIO.link(root.location.pathname.split('/').pop()||'./',e.target.value);
});
if(pack.id!==DEFAULT_ID&&root.document)root.document.write(`<script src="scenarios/${pack.id}.js"><\/script>`);
if(typeof module!=='undefined'&&module.exports)module.exports={PACKS,DEFAULT_TEXT,DEFAULT_ID};
})(typeof window!=='undefined'?window:globalThis);
