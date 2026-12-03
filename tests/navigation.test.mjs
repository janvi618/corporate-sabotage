import test from 'node:test';
import assert from 'node:assert/strict';
import {findWalkPath} from '../docs/office-navigation.js';

const point=(x,z)=>({x,z});
const rect=(minX,maxX,minZ,maxZ)=>({minX,maxX,minZ,maxZ});

// Independent dense sampling checks the player footprint along every segment,
// including between waypoints and close to obstacle corners.
function assertSafe(start,goal,path,colliders,radius=.31){
 assert.ok(Array.isArray(path),'a reachable target needs a route');
 if(start.x===goal.x&&start.z===goal.z){assert.deepEqual(path,[]);return;}
 assert.ok(path.length>0);
 assert.deepEqual(path.at(-1),goal,'the route ends at the actual off-grid goal');
 assert.notDeepEqual(path[0],start,'the starting point is not a waypoint');
 let from=start;
 for(const next of path){
  assert.ok(Number.isFinite(next.x)&&Number.isFinite(next.z));
  const length=Math.hypot(next.x-from.x,next.z-from.z),samples=Math.max(1,Math.ceil(length/.01));
  for(let j=0;j<=samples;j++){
   const x=from.x+(next.x-from.x)*j/samples,z=from.z+(next.z-from.z)*j/samples;
   assert.ok(x>=-13.5-1e-8&&x<=13.5+1e-8&&z>=-23.4-1e-8&&z<=22.5+1e-8,'route stays inside office bounds');
   for(const b of colliders){
    assert.ok(!(x>b.minX-radius&&x<b.maxX+radius&&z>b.minZ-radius&&z<b.maxZ+radius),`route clips inflated obstacle at ${x},${z}`);
   }
  }
  from=next;
 }
}

test('an unobstructed route returns only the exact goal and never mutates its inputs',()=>{
 const start=Object.freeze(point(-1.31,2.27)),goal=Object.freeze(point(5.73,-4.19));
 const colliders=Object.freeze([Object.freeze(rect(-12,-11,12,13))]);
 const route=findWalkPath(start,goal,colliders);
 assert.deepEqual(route,[goal]);
 assert.notEqual(route[0],goal,'result does not alias the supplied target');
 assertSafe(start,goal,route,colliders);
 assert.deepEqual(findWalkPath(start,start,colliders),[]);
});

test('a player behind a desk walks around it instead of snapping through it',()=>{
 const colliders=[rect(-9.45,-7.85,8.2,11.8)];
 const start=point(-11.05,10.13),goal=point(-6.05,10);
 const route=findWalkPath(start,goal,colliders);
 assertSafe(start,goal,route,colliders);
 assert.ok(route.length>=2,'a desk blocks the direct route');
 assert.ok(route.slice(0,-1).some(p=>p.z<7.89||p.z>12.11),'the route goes around a desk end');
 assert.ok(route.length<=5,'line-of-sight simplification removes the grid staircase');
});

test('a route exits the current bay before entering a different bay',()=>{
 const colliders=[rect(4,13.7,5.41,5.59),rect(7.85,9.45,8.2,11.8),rect(7.85,9.45,-.8,2.8)];
 const start=point(11.27,10.14),goal=point(6.05,1);
 const route=findWalkPath(start,goal,colliders);
 assertSafe(start,goal,route,colliders);
 assert.ok(route.some(p=>p.x<3.69),'the partition forces a return to the central corridor');
});

test('diagonal movement and simplification do not squeeze through touching obstacle corners',()=>{
 const colliders=[rect(-13.5,0,-.3,.3),rect(0,13.5,.3,.9)];
 const start=point(-2,2),goal=point(2,-2);
 assert.equal(findWalkPath(start,goal,colliders),null,'touching barriers span the room even though endpoints are free');
});

test('a thin wall between grid samples is still detected along the route',()=>{
 const colliders=[rect(-.013,.017,-4.2,4.4)];
 const start=point(-3.17,.13),goal=point(3.29,.27);
 const route=findWalkPath(start,goal,colliders,{radius:0,step:1});
 assertSafe(start,goal,route,colliders,0);
 assert.ok(route.some(p=>p.z<-4.2||p.z>4.4),'the route goes around the wall rather than through unsampled thickness');
});

test('body radius distinguishes a usable doorway from a gap the player cannot fit through',()=>{
 const doorway=gap=>[rect(-13.5,-gap/2,-.2,.2),rect(gap/2,13.5,-.2,.2)];
 const start=point(0,3),goal=point(0,-3);
 assert.equal(findWalkPath(start,goal,doorway(.6)),null);
 const wide=doorway(.8),route=findWalkPath(start,goal,wide);
 assertSafe(start,goal,route,wide);
 assert.deepEqual(route,[goal]);
 assertSafe(start,goal,findWalkPath(start,goal,doorway(.6),{radius:.2}),doorway(.6),.2);
});

test('an unreachable enclosure returns null without relocating the goal',()=>{
 const walls=[rect(-2,2,-2,-1.8),rect(-2,2,1.8,2),rect(-2,-1.8,-2,2),rect(1.8,2,-2,2)];
 assert.equal(findWalkPath(point(4,0),point(.17,.13),walls),null);
 assert.equal(findWalkPath(point(.17,.13),point(4,0),walls),null);
});

test('blocked, out-of-bounds, or malformed endpoints and colliders fail safely',()=>{
 const start=point(0,0),goal=point(1,1),obstacle=[rect(-.1,.1,-.1,.1)];
 assert.equal(findWalkPath(start,goal,obstacle),null);
 assert.equal(findWalkPath(goal,start,obstacle),null);
 for(const bad of [null,{},point(NaN,0),point(0,Infinity),point(13.51,0),point(0,-23.41),point(0,22.51)]){
  assert.equal(findWalkPath(bad,goal,[]),null);
  assert.equal(findWalkPath(start,bad,[]),null);
 }
 for(const bad of [null,[null],[{}],[rect(1,-1,0,1)],[rect(0,1,NaN,1)]])assert.equal(findWalkPath(start,goal,bad),null);
 for(const options of [{radius:-1},{radius:Infinity},{step:0},{step:-1},{step:NaN}])assert.equal(findWalkPath(start,goal,[],options),null);
});

test('non-grid start and goal connect safely through an alternating obstacle course',()=>{
 const colliders=[rect(-13.5,2.23,8.11,8.29),rect(-2.17,13.5,1.27,1.43),rect(-13.5,3.13,-6.24,-6.06)];
 const start=point(-8.071,13.193),goal=point(9.613,-12.177);
 for(const step of [.5,.8]){
  const route=findWalkPath(start,goal,colliders,{step});
  assertSafe(start,goal,route,colliders);
  assert.ok(route.length>=4,'route must navigate all three alternating openings');
 }
});

test('real office routes connect every station, desk back, bay corner and boardroom',async()=>{
 const THREE=await import('../docs/vendor/three.module.js');
 const {buildOffice}=await import('../docs/office-world.js');
 const previous=globalThis.document;
 const context=new Proxy({}, {get(target,key){return key in target?target[key]:(()=>({width:10}));},set(target,key,value){target[key]=value;return true;}});
 globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>context})};
 // A scenario with a lobby message, so the lobby screen is built as it is in the browser.
 const previousWindow=globalThis.window;
 globalThis.window={SCENARIO_TEXT:{boardLine:'Six teams.',hook:{from:'From the sponsor',lines:['Board at four.','All six teams say it is on track.','Bring me one piece of work.'],overheard:['a','b','c']}}};
 let world;
 try{world=buildOffice(THREE,new THREE.Scene());}finally{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;if(previousWindow===undefined)delete globalThis.window;else globalThis.window=previousWindow;}
 // A guided walk ends at the station, which must be within reach of the E prompt (4.9).
 for(const s of world.stations)assert.ok(Math.hypot(s.x-s.personX,s.z-s.personZ)<4.9,`${s.id}: the walk must end within reach of the person`);
 assert.ok(Math.hypot(world.boardroom.x,world.boardroom.z+18)<4.9,'the boardroom walk must end within reach of the briefing');
 // The lobby screen hangs clear of the walkway and is readable from the door.
 assert.ok(world.lobbyScreen&&world.lobbyScreen.y-.75>2.2,'the lobby screen must hang above head height');
 assert.ok(Math.hypot(world.spawn.x-world.lobbyScreen.x,world.spawn.z-world.lobbyScreen.z)>4.9,'the lobby screen prompt must not cover the first step');
 // Desk states and the afternoon light can be set in any order without error.
 for(const s of world.stations)for(const state of ['forced','pending','strong','mixed','weak','forced'])world.setOutcome(s.id,state);
 world.setMood('afternoon');world.update(1,.016);world.setMood('afternoon',true);world.update(0,.016);
 const targets=[...world.stations.map(s=>point(s.x,s.z)),point(0,-16.6)];
 const starts=[point(world.spawn.x,world.spawn.z),...targets];
 for(const s of world.stations){
  const side=Math.sign(s.x);
  starts.push(point(side*11.1,s.z),point(side*12.7,s.z+3.5),point(side*12.7,s.z-3.5));
 }
 starts.push(point(-9,-22),point(9,-22),point(0,-22.9));
 let checked=0;
 for(const start of starts)for(const goal of targets){
  const route=findWalkPath(start,goal,world.colliders);
  assertSafe(start,goal,route,world.colliders);
  checked++;
 }
 assert.equal(checked,203);
});
