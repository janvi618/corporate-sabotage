/*
 * Session state for one visit: six rooms in any order, the midpoint, and the
 * board. The rules for trust, pressure and the final count live in stakes.js.
 * Every function returns true when it changed the state and false when the move
 * is not allowed, and a refused move never changes anything.
 */
(function(root){
'use strict';
const Stakes=root.Stakes||(typeof module!=='undefined'&&module.exports?require('./stakes.js'):null);
const VERSION=3, ROOM_COUNT=6, SOURCE_COUNT=3;
const PHASES=['investigate','diagnose','act','feedback'], STAGES=['lead','challenge','transfer'];
const PRESSURE=Stakes.RULES.pressure;
const roomIndex=i=>Number.isInteger(i)&&i>=0&&i<ROOM_COUNT;
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const shuffle=(a,seed)=>{a=[...a];let n=seed>>>0;for(let i=a.length-1;i>0;i--){n=(1664525*n+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

function fresh(seed=Date.now()%2147483647){
 return {version:VERSION,seed,started:false,hooked:false,variants:shuffle([0,0,0,1,1,1],seed),
  encounters:Array.from({length:ROOM_COUNT},()=>({phase:'investigate',opened:[],free:null,diagnosisId:null,actionId:null,link:false,again:false})),
  history:[],progress:0,trust:Stakes.RULES.startTrust,mid:null,board:null,finished:false};
}
function encounter(s,i,cases){
 if(!roomIndex(i)||!object(s)||s.finished||!Array.isArray(s.encounters)||!Array.isArray(s.variants)||!Array.isArray(cases))return null;
 const e=s.encounters[i],v=cases[i]?.variants?.[s.variants[i]];
 if(!object(e)||!Array.isArray(e.opened)||!object(v)||!Array.isArray(v.evidence)||!Array.isArray(v.diagnoses)||!Array.isArray(v.actions))return null;
 return {e,v};
}
function evidenceValid(e,v){
 return e.opened.length<=SOURCE_COUNT&&new Set(e.opened).size===e.opened.length&&Array.from(e.opened).every(id=>typeof id==='string'&&v.evidence.some(x=>x?.id===id));
}
// Sources opened beyond the ones the room offered for free.
const paidCount=e=>Math.max(0,e.opened.length-(e.free??2));
// Enough has been read to interpret: two sources, or the single one a guarded room offers.
const ready=e=>e.free!==null&&e.opened.length>=Math.min(e.free,2);
const decided=(s,i)=>Array.isArray(s.history)&&s.history.some(h=>object(h)&&h.caseIndex===i);
function rescore(s){
 const t=Stakes.tally(s.history,s.board);
 s.trust=t.trust;s.progress=s.finished?t.final:t.shown;
}

// Opens a source. A source beyond the free ones is only opened when pay is true.
function inspect(s,i,id,cases,pay=false){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase!=='investigate'||!evidenceValid(e,v)||typeof id!=='string'||!v.evidence.some(x=>x?.id===id))return false;
 if(e.opened.includes(id))return true;
 if(e.opened.length>=SOURCE_COUNT)return false;
 const goodwill=object(s.mid)&&s.mid.goodwill===true;
 const free=e.free??(goodwill?SOURCE_COUNT:Stakes.freeSources(s.trust));
 if(e.opened.length>=free&&pay!==true)return false;
 if(e.free===null){e.free=free;if(goodwill)s.mid.goodwill=false;}
 e.opened.push(id);
 return true;
}
// The extra question a detail from another room unlocks. It costs nothing.
function linkAvailable(s,i,link,cases){
 const found=encounter(s,i,cases);if(!found||!object(link))return false;
 return cases[i]?.id===link.to&&s.history.some(h=>object(h)&&h.caseId===link.from)&&['investigate','diagnose'].includes(found.e.phase);
}
function linkOpen(s,i,link,cases){
 if(!linkAvailable(s,i,link,cases))return false;
 s.encounters[i].link=true;return true;
}
function interpret(s,i,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase!=='investigate'||!evidenceValid(e,v)||!ready(e))return false;
 e.phase='diagnose';return true;
}
function revisit(s,i,cases){
 const found=encounter(s,i,cases);if(!found||found.e.phase!=='diagnose')return false;
 found.e.phase='investigate';return true;
}
// Step back from choosing a response to reconsider the reading.
function reconsider(s,i,cases){
 const found=encounter(s,i,cases);if(!found||found.e.phase!=='act'||decided(s,i))return false;
 found.e.phase='diagnose';found.e.diagnosisId=null;return true;
}
function diagnose(s,i,id,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 // The UI may open the diagnosis screen, or revisit its sources first.
 if(!['investigate','diagnose'].includes(e.phase)||!ready(e)||!evidenceValid(e,v)||typeof id!=='string'||!v.diagnoses.some(x=>x?.id===id))return false;
 e.diagnosisId=id;e.phase='act';return true;
}
function record(s,i,cases,e,d,a){
 s.history.push({caseIndex:i,caseId:cases[i].id,variant:s.variants[i],diagnosisId:d?d.id:null,diagnosisCorrect:!!(d&&d.correct),actionId:a.id,quality:a.quality,effects:{progress:a.effects.progress,trust:a.effects.trust},paid:e.again?0:paidCount(e),reopened:e.again===true,opened:[...e.opened]});
 e.actionId=a.id;e.phase='feedback';
 if(s.history.length===3&&s.mid===null)s.mid=midpoint(s,cases);
 rescore(s);
}
function canDecide(s,i,found){
 const {e,v}=found;
 return evidenceValid(e,v)&&Array.isArray(s.history)&&s.history.length<ROOM_COUNT&&!decided(s,i)&&!s.board&&Number.isFinite(s.progress)&&Number.isFinite(s.trust);
}
function commit(s,i,id,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase!=='act'||!ready(e)||typeof id!=='string'||!canDecide(s,i,found))return false;
 const a=v.actions.find(x=>x?.id===id),d=v.diagnoses.find(x=>x?.id===e.diagnosisId);
 if(!a||!d||!Number.isFinite(a.effects?.progress)||!Number.isFinite(a.effects?.trust))return false;
 record(s,i,cases,e,d,a);return true;
}
// Pull rank: close the room with an order, at any point before a decision.
function force(s,i,cases){
 const found=encounter(s,i,cases);if(!found)return false;
 const {e,v}=found;
 if(e.phase==='feedback'||!canDecide(s,i,found))return false;
 const d=(e.phase==='act'&&v.diagnoses.find(x=>x?.id===e.diagnosisId))||null;
 e.diagnosisId=d?d.id:null;
 record(s,i,cases,e,d,{id:PRESSURE.id,quality:'forced',effects:{progress:PRESSURE.progress,trust:PRESSURE.trust}});
 return true;
}

// After the third decision: what the sponsor has been promised, and which
// unopened source comes back. Weak calls first, then orders, then partial ones.
function midpoint(s,cases){
 const rank={weak:0,forced:1,mixed:2};let offer=null,source=null,best=9;
 for(const h of s.history){
  const r=rank[h.quality];if(r===undefined||r>=best)continue;
  const v=cases[h.caseIndex].variants[h.variant];
  const unopened=['conversation','timeline','work'].find(id=>v.evidence.some(x=>x?.id===id)&&!h.opened.includes(id))||v.evidence.map(x=>x.id).find(id=>!h.opened.includes(id));
  if(!unopened)continue;
  best=r;offer=h.caseIndex;source=unopened;
 }
 const shown=Stakes.tally(s.history,null).shown;
 return {seen:false,offer,source,choice:null,goodwill:offer===null,target:Math.min(100,Math.max(60,Math.ceil(shown*2/10)*10))};
}
function seeMid(s){
 if(!object(s)||!object(s.mid)||s.mid.seen)return false;
 s.mid.seen=true;return true;
}
function stand(s){
 if(!object(s)||!object(s.mid)||s.mid.offer===null||s.mid.choice!==null||s.finished)return false;
 s.mid.choice='stand';return true;
}
// Go back on the offered decision. Everything in that room is open the second time.
function reopen(s,cases){
 if(!object(s)||!object(s.mid)||s.mid.choice!==null||!roomIndex(s.mid.offer)||s.board||s.finished)return false;
 const i=s.mid.offer,at=s.history.findIndex(h=>object(h)&&h.caseIndex===i),v=cases?.[i]?.variants?.[s.variants[i]];
 if(at<0||!object(v))return false;
 const e=s.encounters[i];
 s.history.splice(at,1);
 e.opened=[...e.opened,...v.evidence.map(x=>x.id).filter(id=>!e.opened.includes(id))];
 e.free=SOURCE_COUNT;e.phase='investigate';e.diagnosisId=null;e.actionId=null;e.again=true;
 s.mid.choice='reopen';rescore(s);return true;
}

function completeHistory(s){
 return object(s)&&Array.isArray(s.history)&&s.history.length===ROOM_COUNT&&Array.from(s.history).every(h=>object(h)&&roomIndex(h.caseIndex)&&typeof h.diagnosisCorrect==='boolean'&&Stakes.QUALITIES.includes(h.quality))&&new Set(s.history.map(h=>h.caseIndex)).size===ROOM_COUNT;
}
// The new situation comes from the room where the player most needs the practice.
function targetedReview(history){
 const need=history.filter(h=>!h.diagnosisCorrect||h.quality!=='strong').map(h=>h.caseIndex);
 return [...new Set([...need,0,2,5,1,3,4])].slice(0,3);
}
function startBoard(s){
 if(!completeHistory(s)||s.finished)return false;
 if(s.board)return true;
 s.board={stage:'lead',lead:null,challenge:Stakes.weakest(s.history),stance:null,transferId:targetedReview(s.history)[0],transferAnswer:null};
 return true;
}
function boardLead(s,i){
 if(!object(s)||!object(s.board)||s.board.stage!=='lead'||!roomIndex(i)||s.finished)return false;
 s.board.lead=i;s.board.stage='challenge';rescore(s);return true;
}
const stancesFor=board=>board.challenge>=0?Stakes.ROOM_STANCES:Stakes.CLEAN_STANCES;
function boardStance(s,stance){
 if(!object(s)||!object(s.board)||s.board.stage!=='challenge'||s.finished||!stancesFor(s.board).includes(stance))return false;
 s.board.stance=stance;s.board.stage='transfer';rescore(s);return true;
}
function boardAnswer(s,index,cases){
 if(!object(s)||!object(s.board)||s.board.stage!=='transfer'||s.board.transferAnswer!==null||s.finished||!Number.isInteger(index)||index<0)return false;
 const options=cases?.[s.board.transferId]?.transferOptions;
 if(!Array.isArray(options)||index>=options.length||!object(options[index])||typeof options[index].correct!=='boolean')return false;
 s.board.transferAnswer={option:index,correct:options[index].correct};return true;
}
function finish(s){
 if(!object(s)||!object(s.board)||s.board.stage!=='transfer'||!object(s.board.transferAnswer)||s.finished)return false;
 s.finished=true;s.completedAt=new Date().toISOString();rescore(s);return true;
}
function outcome(s){return s.progress>=65&&s.trust>=50?'strong':s.progress>=40&&s.trust>=35?'mixed':'weak';}
const score=s=>Stakes.tally(s.history,s.board);

function validState(s,cases){
 if(!object(s)||s.version!==VERSION||!Number.isInteger(s.seed)||typeof s.started!=='boolean'||typeof s.hooked!=='boolean'||typeof s.finished!=='boolean'||!Array.isArray(cases)||cases.length!==ROOM_COUNT||!Array.isArray(s.variants)||s.variants.length!==ROOM_COUNT||!Array.isArray(s.encounters)||s.encounters.length!==ROOM_COUNT||!Array.isArray(s.history)||s.history.length>ROOM_COUNT||!Number.isFinite(s.progress)||!Number.isFinite(s.trust)||s.progress<0||s.progress>100||s.trust<0||s.trust>100)return false;
 if(s.mid!==null&&!object(s.mid))return false;
 if(s.board!==null&&!object(s.board))return false;
 for(let i=0;i<ROOM_COUNT;i++){
  if(s.variants[i]!==0&&s.variants[i]!==1)return false;
  const c=cases[i],e=s.encounters[i],v=c?.variants?.[s.variants[i]];
  if(!object(c)||!object(v)||!Array.isArray(v.evidence)||!Array.isArray(v.diagnoses)||!Array.isArray(v.actions)||!object(e)||!PHASES.includes(e.phase)||!Array.isArray(e.opened)||!evidenceValid(e,v)||typeof e.link!=='boolean'||typeof e.again!=='boolean')return false;
  if(e.free!==null&&![1,2,3].includes(e.free))return false;
  if((e.free===null)!==(e.opened.length===0))return false;
  if(e.again&&(e.free!==SOURCE_COUNT||e.opened.length!==SOURCE_COUNT||!object(s.mid)||s.mid.choice!=='reopen'||s.mid.offer!==i))return false;
  if(['diagnose','act'].includes(e.phase)&&!ready(e))return false;
  const forced=e.actionId===PRESSURE.id;
  if(e.phase==='act'||(e.phase==='feedback'&&!forced)){
   if(!ready(e)||typeof e.diagnosisId!=='string'||!v.diagnoses.some(d=>d?.id===e.diagnosisId))return false;
  }else if(e.phase==='feedback'){
   if(e.diagnosisId!==null&&!v.diagnoses.some(d=>d?.id===e.diagnosisId))return false;
  }else if(e.diagnosisId!==null)return false;
  if(e.phase==='feedback'){
   if(!forced&&(typeof e.actionId!=='string'||!v.actions.some(a=>a?.id===e.actionId)))return false;
  }else if(e.actionId!==null)return false;
 }
 const visited=new Set();
 for(const h of s.history){
  if(!object(h)||!roomIndex(h.caseIndex)||visited.has(h.caseIndex)||h.variant!==s.variants[h.caseIndex])return false;
  visited.add(h.caseIndex);
  const c=cases[h.caseIndex],e=s.encounters[h.caseIndex],v=c.variants[h.variant];
  if(h.caseId!==c.id||e.phase!=='feedback'||e.actionId!==h.actionId||e.diagnosisId!==h.diagnosisId||!object(h.effects)||typeof h.diagnosisCorrect!=='boolean'||typeof h.reopened!=='boolean'||h.reopened!==e.again||!Number.isInteger(h.paid)||h.paid!==(e.again?0:paidCount(e))||!Array.isArray(h.opened)||h.opened.length!==e.opened.length||!Array.from(h.opened).every((id,k)=>id===e.opened[k]))return false;
  const d=h.diagnosisId===null?null:v.diagnoses.find(d=>d?.id===h.diagnosisId);
  if(h.diagnosisId!==null&&!d)return false;
  if(h.diagnosisCorrect!==!!(d&&d.correct))return false;
  if(h.actionId===PRESSURE.id){
   if(h.quality!=='forced'||h.effects.progress!==PRESSURE.progress||h.effects.trust!==PRESSURE.trust)return false;
  }else{
   const a=v.actions.find(a=>a?.id===h.actionId);
   if(!a||!d||h.quality!==a.quality||!Number.isFinite(a.effects?.progress)||!Number.isFinite(a.effects?.trust)||h.effects.progress!==a.effects.progress||h.effects.trust!==a.effects.trust)return false;
  }
 }
 if(s.encounters.filter(e=>e.phase==='feedback').length!==s.history.length)return false;
 // The midpoint exists once three rooms have been decided, and never before.
 if(s.mid===null){if(s.history.length>=3)return false;}
 else{
  const m=s.mid;
  if(typeof m.seen!=='boolean'||typeof m.goodwill!=='boolean'||!Number.isFinite(m.target)||m.target<0||m.target>100||![null,'reopen','stand'].includes(m.choice))return false;
  if(m.offer===null){if(m.source!==null||m.choice!==null)return false;}
  else if(!roomIndex(m.offer)||typeof m.source!=='string'||m.goodwill)return false;
  if(s.history.length<(m.choice==='reopen'?2:3))return false;
  if(m.choice==='reopen'&&!s.encounters[m.offer].again)return false;
 }
 if(s.board===null){if(s.finished||s.completedAt!==undefined)return false;}
 else{
  const b=s.board;
  if(!completeHistory(s)||!STAGES.includes(b.stage)||b.challenge!==Stakes.weakest(s.history)||b.transferId!==targetedReview(s.history)[0])return false;
  if(b.lead!==null&&!roomIndex(b.lead))return false;
  if(b.stance!==null&&!stancesFor(b).includes(b.stance))return false;
  if((b.stage==='lead')!==(b.lead===null)||(b.stage==='transfer')!==(b.stance!==null))return false;
  if(b.transferAnswer!==null){
   const options=cases[b.transferId]?.transferOptions,a=b.transferAnswer;
   if(b.stage!=='transfer'||!object(a)||!Number.isInteger(a.option)||a.option<0||!Array.isArray(options)||a.option>=options.length||options[a.option]?.correct!==a.correct)return false;
  }
  if(s.finished){if(b.transferAnswer===null||typeof s.completedAt!=='string'||!Number.isFinite(Date.parse(s.completedAt)))return false;}
  else if(s.completedAt!==undefined)return false;
 }
 // Scores are never trusted from the save: they must match a replay of the visit.
 const t=Stakes.tally(s.history,s.board);
 return s.trust===t.trust&&s.progress===(s.finished?t.final:t.shown);
}
function valid(s,cases){
 // Invalid local saves should reset the session, never break the loading screen.
 try{return validState(s,cases);}catch{return false;}
}
const api={VERSION,fresh,shuffle,inspect,linkAvailable,linkOpen,interpret,revisit,reconsider,diagnose,commit,force,seeMid,stand,reopen,startBoard,boardLead,boardStance,boardAnswer,finish,outcome,score,ready,paidCount,targetedReview,valid};
root.OfficeSession=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
