(function(root){
'use strict';
const VERSION=2, ROOM_COUNT=6;
const clamp=n=>Math.max(0,Math.min(100,n));
const roomIndex=i=>Number.isInteger(i)&&i>=0&&i<ROOM_COUNT;
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const shuffle=(a,seed)=>{a=[...a];let n=seed>>>0;for(let i=a.length-1;i>0;i--){n=(1664525*n+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

function fresh(seed=Date.now()%2147483647){
 return {version:VERSION,seed,started:false,variants:shuffle([0,0,0,1,1,1],seed),encounters:Array.from({length:ROOM_COUNT},()=>({phase:'investigate',opened:[],diagnosisId:null,actionId:null})),history:[],progress:0,trust:70,reviewIds:[],reviewAnswers:[],reviewIndex:0,reviewRevealed:false,finished:false};
}
function encounter(s,i,cases){
 if(!roomIndex(i)||!object(s)||s.finished||!Array.isArray(s.encounters)||!Array.isArray(s.variants)||!Array.isArray(cases))return null;
 const e=s.encounters[i],v=cases[i]?.variants?.[s.variants[i]];
 if(!object(e)||!Array.isArray(e.opened)||!object(v)||!Array.isArray(v.evidence)||!Array.isArray(v.diagnoses)||!Array.isArray(v.actions))return null;
 return {e,v};
}
function evidenceValid(e,v){
 return e.opened.length<=2&&new Set(e.opened).size===e.opened.length&&Array.from(e.opened).every(id=>typeof id==='string'&&v.evidence.some(x=>x?.id===id));
}
function inspect(s,i,id,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase!=='investigate'||!evidenceValid(e,v)||typeof id!=='string'||!v.evidence.some(x=>x?.id===id))return false;
 if(!e.opened.includes(id)){if(e.opened.length>=2)return false;e.opened.push(id);}
 return true;
}
function diagnose(s,i,id,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 // The UI may open the diagnosis screen, or revisit its two original sources.
 if(!['investigate','diagnose'].includes(e.phase)||e.opened.length!==2||!evidenceValid(e,v)||typeof id!=='string'||!v.diagnoses.some(x=>x?.id===id))return false;
 e.diagnosisId=id;e.phase='act';return true;
}
function commit(s,i,id,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase!=='act'||e.opened.length!==2||!evidenceValid(e,v)||typeof id!=='string'||!Array.isArray(s.history)||s.history.length>=ROOM_COUNT||s.history.some(h=>!object(h)||h.caseIndex===i)||!Number.isFinite(s.progress)||!Number.isFinite(s.trust))return false;
 const a=v.actions.find(x=>x?.id===id),d=v.diagnoses.find(x=>x?.id===e.diagnosisId);
 if(!a||!d||!Number.isFinite(a.effects?.progress)||!Number.isFinite(a.effects?.trust))return false;
 e.actionId=id;e.phase='feedback';
 s.progress=clamp(s.progress+a.effects.progress);s.trust=clamp(s.trust+a.effects.trust);
 s.history.push({caseIndex:i,caseId:cases[i].id,variant:s.variants[i],diagnosisId:d.id,diagnosisCorrect:!!d.correct,actionId:a.id,quality:a.quality,effects:{...a.effects}});
 return true;
}
function completeHistory(s){
 return object(s)&&Array.isArray(s.history)&&s.history.length===ROOM_COUNT&&Array.from(s.history).every(h=>object(h)&&roomIndex(h.caseIndex)&&typeof h.diagnosisCorrect==='boolean'&&['strong','mixed','weak'].includes(h.quality))&&new Set(s.history.map(h=>h.caseIndex)).size===ROOM_COUNT;
}
function targetedReview(history){
 const need=history.filter(h=>!h.diagnosisCorrect||h.quality!=='strong').map(h=>h.caseIndex);
 return [...new Set([...need,0,2,5,1,3,4])].slice(0,3);
}
function reviewReady(s){
 if(!completeHistory(s)||!Array.isArray(s.reviewIds)||s.reviewIds.length!==3||!Array.isArray(s.reviewAnswers)||!Number.isInteger(s.reviewIndex)||s.reviewIndex<0||s.reviewIndex>2||typeof s.reviewRevealed!=='boolean'||typeof s.finished!=='boolean')return false;
 const expected=targetedReview(s.history);
 return expected.every((id,i)=>s.reviewIds[i]===id)&&s.reviewAnswers.length===s.reviewIndex+(s.reviewRevealed?1:0);
}
function startReview(s){
 if(!completeHistory(s)||!Array.isArray(s.reviewIds)||!Array.isArray(s.reviewAnswers))return false;
 if(s.reviewIds.length)return reviewReady(s);
 if(s.reviewIndex!==0||s.reviewAnswers.length!==0||s.reviewRevealed!==false||s.finished!==false)return false;
 s.reviewIds=targetedReview(s.history);return true;
}
function answerReview(s,index,cases){
 if(!Number.isInteger(index)||index<0||!reviewReady(s)||s.reviewRevealed||s.finished)return false;
 const c=cases?.[s.reviewIds[s.reviewIndex]],options=c?.transferOptions;
 if(!Array.isArray(options)||index>=options.length||!object(options[index])||typeof options[index].correct!=='boolean')return false;
 s.reviewAnswers.push({caseIndex:s.reviewIds[s.reviewIndex],option:index,correct:options[index].correct});
 s.reviewRevealed=true;return true;
}
function nextReview(s){
 if(!reviewReady(s)||!s.reviewRevealed||s.finished)return false;
 if(s.reviewIndex===2){s.finished=true;s.completedAt=new Date().toISOString();}
 else{s.reviewIndex++;s.reviewRevealed=false;}
 return true;
}
function outcome(s){return s.progress>=65&&s.trust>=50?'strong':s.progress>=40&&s.trust>=35?'mixed':'weak';}

function validState(s,cases){
 if(!object(s)||s.version!==VERSION||!Number.isInteger(s.seed)||typeof s.started!=='boolean'||!Array.isArray(cases)||cases.length!==ROOM_COUNT||!Array.isArray(s.variants)||s.variants.length!==ROOM_COUNT||!Array.isArray(s.encounters)||s.encounters.length!==ROOM_COUNT||!Array.isArray(s.history)||s.history.length>ROOM_COUNT||!Number.isFinite(s.progress)||!Number.isFinite(s.trust)||s.progress<0||s.progress>100||s.trust<0||s.trust>100)return false;
 for(let i=0;i<ROOM_COUNT;i++){
  if(s.variants[i]!==0&&s.variants[i]!==1)return false;
  const c=cases[i],e=s.encounters[i],v=c?.variants?.[s.variants[i]];
  if(!object(c)||!object(v)||!Array.isArray(v.evidence)||!Array.isArray(v.diagnoses)||!Array.isArray(v.actions)||!object(e)||!['investigate','diagnose','act','feedback'].includes(e.phase)||!Array.isArray(e.opened)||!evidenceValid(e,v))return false;
  if(e.phase==='diagnose'&&e.opened.length!==2)return false;
  if(['act','feedback'].includes(e.phase)){
   if(e.opened.length!==2||typeof e.diagnosisId!=='string'||!v.diagnoses.some(d=>d?.id===e.diagnosisId))return false;
  }else if(e.diagnosisId!==null)return false;
  if(e.phase==='feedback'){
   if(typeof e.actionId!=='string'||!v.actions.some(a=>a?.id===e.actionId))return false;
  }else if(e.actionId!==null)return false;
 }
 // Replay scores in visit order: clamping after each action is order-sensitive.
 let progress=0,trust=70;const visited=new Set();
 for(const h of s.history){
  if(!object(h)||!roomIndex(h.caseIndex)||visited.has(h.caseIndex)||h.variant!==s.variants[h.caseIndex])return false;
  visited.add(h.caseIndex);
  const c=cases[h.caseIndex],e=s.encounters[h.caseIndex],v=c.variants[h.variant];
  const a=v.actions.find(a=>a?.id===h.actionId),d=v.diagnoses.find(d=>d?.id===h.diagnosisId);
  if(!a||!d||h.caseId!==c.id||e.phase!=='feedback'||e.actionId!==a.id||e.diagnosisId!==d.id||h.quality!==a.quality||h.diagnosisCorrect!==!!d.correct||!object(h.effects)||!Number.isFinite(a.effects?.progress)||!Number.isFinite(a.effects?.trust)||h.effects.progress!==a.effects.progress||h.effects.trust!==a.effects.trust)return false;
  progress=clamp(progress+a.effects.progress);trust=clamp(trust+a.effects.trust);
 }
 if(s.encounters.filter(e=>e.phase==='feedback').length!==s.history.length||s.progress!==progress||s.trust!==trust)return false;
 if(!Array.isArray(s.reviewIds)||![0,3].includes(s.reviewIds.length)||!Array.isArray(s.reviewAnswers)||s.reviewAnswers.length>3||!Number.isInteger(s.reviewIndex)||s.reviewIndex<0||s.reviewIndex>2||typeof s.reviewRevealed!=='boolean'||typeof s.finished!=='boolean')return false;
 if(!s.reviewIds.length)return s.reviewIndex===0&&s.reviewAnswers.length===0&&!s.reviewRevealed&&!s.finished&&s.completedAt===undefined;
 if(!reviewReady(s))return false;
 for(let i=0;i<s.reviewAnswers.length;i++){
  const answer=s.reviewAnswers[i];
  if(!object(answer)||answer.caseIndex!==s.reviewIds[i]||!Number.isInteger(answer.option)||answer.option<0||typeof answer.correct!=='boolean')return false;
  const options=cases[answer.caseIndex]?.transferOptions;
  if(!Array.isArray(options)||answer.option>=options.length||options[answer.option]?.correct!==answer.correct)return false;
 }
 if(s.finished)return s.reviewIndex===2&&s.reviewRevealed&&s.reviewAnswers.length===3&&typeof s.completedAt==='string'&&Number.isFinite(Date.parse(s.completedAt));
 return s.completedAt===undefined;
}
function valid(s,cases){
 // Invalid local saves should reset the session, never break the loading screen.
 try{return validState(s,cases);}catch{return false;}
}
const api={VERSION,fresh,shuffle,inspect,diagnose,commit,startReview,answerReview,nextReview,outcome,valid};root.OfficeSession=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
