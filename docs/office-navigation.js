/** Collision-aware walking routes. No rendering or Three.js dependency. */
const BOUNDS={minX:-13.5,maxX:13.5,minZ:-23.4,maxZ:22.5};
const EPS=1e-9;
const finitePoint=p=>p!==null&&typeof p==='object'&&Number.isFinite(p.x)&&Number.isFinite(p.z);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const point=p=>({x:p.x,z:p.z});

class MinHeap {
 constructor(){this.items=[];}
 push(entry){
  const a=this.items;let i=a.length;a.push(entry);
  while(i>0){const parent=(i-1)>>1;if(a[parent].f<=entry.f)break;a[i]=a[parent];i=parent;}
  a[i]=entry;
 }
 pop(){
  const a=this.items,first=a[0],last=a.pop();
  if(a.length){let i=0;while(true){let child=i*2+1;if(child>=a.length)break;if(child+1<a.length&&a[child+1].f<a[child].f)child++;if(a[child].f>=last.f)break;a[i]=a[child];i=child;}a[i]=last;}
  return first;
 }
 get size(){return this.items.length;}
}

// Inclusive slab intersection also catches thin walls between adjacent grid nodes.
function intersects(a,b,rect){
 if(Math.max(a.x,b.x)<rect.minX||Math.min(a.x,b.x)>rect.maxX||Math.max(a.z,b.z)<rect.minZ||Math.min(a.z,b.z)>rect.maxZ)return false;
 let enter=0,leave=1;
 for(const [axis,min,max] of [['x',rect.minX,rect.maxX],['z',rect.minZ,rect.maxZ]]){
  const delta=b[axis]-a[axis];
  if(Math.abs(delta)<EPS){if(a[axis]<min||a[axis]>max)return false;continue;}
  let near=(min-a[axis])/delta,far=(max-a[axis])/delta;
  if(near>far)[near,far]=[far,near];
  enter=Math.max(enter,near);leave=Math.min(leave,far);
  if(enter>leave+EPS)return false;
 }
 return true;
}

/**
 * Return waypoints excluding start and including the exact goal, or null when
 * blocked/unreachable on the sampled grid. An already-reached goal returns [].
 * Rectangles have minX/maxX/minZ/maxZ. Inflating every side by radius provides
 * conservative circular-player clearance, including at furniture corners.
 * Fixed bounds constrain walking centers; supplied walls add body clearance.
 */
export function findWalkPath(start,goal,colliders,{radius=.31,step=.5}={}){
 if(!finitePoint(start)||!finitePoint(goal)||!Array.isArray(colliders)||!Number.isFinite(radius)||radius<0||!Number.isFinite(step)||step<=0)return null;
 const boxes=[];
 for(const box of colliders){
  if(!box||!['minX','maxX','minZ','maxZ'].every(k=>Number.isFinite(box[k]))||box.minX>box.maxX||box.minZ>box.maxZ)return null;
  boxes.push({minX:box.minX-radius,maxX:box.maxX+radius,minZ:box.minZ-radius,maxZ:box.maxZ+radius});
 }
 const inBounds=p=>p.x>=BOUNDS.minX&&p.x<=BOUNDS.maxX&&p.z>=BOUNDS.minZ&&p.z<=BOUNDS.maxZ;
 const free=p=>inBounds(p)&&!boxes.some(b=>p.x>=b.minX&&p.x<=b.maxX&&p.z>=b.minZ&&p.z<=b.maxZ);
 const visible=(a,b)=>!boxes.some(box=>intersects(a,b,box));
 if(!free(start)||!free(goal))return null;
 if(distance(start,goal)<EPS)return [];
 if(visible(start,goal))return [point(goal)];

 // Include both bounds, with cell spacing no larger than the requested step.
 const columns=Math.ceil((BOUNDS.maxX-BOUNDS.minX)/step)+1;
 const rows=Math.ceil((BOUNDS.maxZ-BOUNDS.minZ)/step)+1;
 const count=columns*rows;
 if(!Number.isSafeInteger(count)||count>200000)return null;
 const dx=(BOUNDS.maxX-BOUNDS.minX)/(columns-1),dz=(BOUNDS.maxZ-BOUNDS.minZ)/(rows-1);
 const nodes=Array.from({length:count},(_,id)=>({x:BOUNDS.minX+(id%columns)*dx,z:BOUNDS.minZ+Math.floor(id/columns)*dz}));
 const walkable=new Uint8Array(count),closed=new Uint8Array(count),scores=new Float64Array(count),parents=new Int32Array(count);
 scores.fill(Infinity);parents.fill(-1);
 const open=new MinHeap();
 for(let id=0;id<count;id++){
  if(!free(nodes[id]))continue;
  walkable[id]=1;
  // Exact visibility connections avoid snapping a freely positioned player
  // through a desk, wall, or into the wrong disconnected grid component.
  if(visible(start,nodes[id])){
   const g=distance(start,nodes[id]);scores[id]=g;
   open.push({id,g,f:g+distance(nodes[id],goal)});
  }
 }
 const directions=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
 let end=-1;
 while(open.size){
  const current=open.pop(),id=current.id;
  if(closed[id]||current.g!==scores[id])continue;
  closed[id]=1;
  // Connecting the actual goal here avoids rounding it into blocked furniture.
  if(visible(nodes[id],goal)){end=id;break;}
  const x=id%columns,z=Math.floor(id/columns);
  for(const [ox,oz] of directions){
   const nx=x+ox,nz=z+oz;
   if(nx<0||nx>=columns||nz<0||nz>=rows)continue;
   const next=nz*columns+nx;
   if(!walkable[next]||closed[next])continue;
   if(ox&&oz&&(!walkable[z*columns+nx]||!walkable[nz*columns+x]))continue;
   if(!visible(nodes[id],nodes[next]))continue;
   const g=current.g+distance(nodes[id],nodes[next]);
   if(g+EPS>=scores[next])continue;
   scores[next]=g;parents[next]=id;
   open.push({id:next,g,f:g+distance(nodes[next],goal)});
  }
 }
 if(end<0)return null;
 const chain=[];
 for(let id=end;id!==-1;id=parents[id])chain.push(nodes[id]);
 chain.reverse();
 const raw=[point(start),...chain,point(goal)],result=[];
 // Every simplified segment is collision-tested, not just its endpoints.
 for(let from=0;from<raw.length-1;){
  let to=raw.length-1;
  while(to>from+1&&!visible(raw[from],raw[to]))to--;
  if(distance(raw[from],raw[to])>=EPS)result.push(point(raw[to]));
  from=to;
 }
 // Preserve the caller's exact coordinates even when a grid node coincides.
 if(result.length)result[result.length-1]=point(goal);
 return result;
}
