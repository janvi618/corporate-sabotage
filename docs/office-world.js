/** Halden Works: a walkable, warmly lit Art Deco office. Three.js is injected. */
export function buildOffice(THREE, scene) {
  const root = new THREE.Group(); root.name = 'Halden office'; scene.add(root);
  const colliders = [], stations = [], outcomes = new Map(), moving = [];
  const C = { forest:0x173f36, forestLight:0x2b584b, walnut:0x573625, brass:0xc9a568, ivory:0xeee5cf, cream:0xd7c9ac, charcoal:0x26332c, muted:0x708071, amber:0xd69b4b, green:0x7fc58d };
  const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.72,...o});
  const M={forest:mat(C.forest),forestLight:mat(C.forestLight),wood:mat(C.walnut),brass:mat(C.brass,{metalness:.72,roughness:.29}),ivory:mat(C.ivory),cream:mat(C.cream),dark:mat(C.charcoal),paper:mat(0xf6edda),leather:mat(0x795340),leaf:mat(0x38664c),leaf2:mat(0x63805a),black:mat(0x182b27),glass:mat(0xa9d0cd,{transparent:true,opacity:.14,roughness:.15,metalness:.1}),lit:mat(0xffe8ad,{emissive:0xffd48a,emissiveIntensity:.8}),blue:mat(0xaec7bd)};
  function box(w,h,d,x,y,z,material=M.ivory,parent=root,collision=false){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=material!==M.glass;m.receiveShadow=true;parent.add(m);if(collision)colliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});return m;}
  function cyl(r,rt,h,x,y,z,material=M.brass,parent=root,n=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,rt,h,n),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
  function sphere(r,x,y,z,material=M.lit,parent=root){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
  function torus(r,t,x,y,z,material=M.brass,parent=root){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,40),material);m.position.set(x,y,z);parent.add(m);return m;}
  function collider(x,z,w,d){colliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});}
  function line(points,color=C.brass,parent=root){const g=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p)));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color}));parent.add(l);return l;}
  function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
  function sign(lines,w=512,h=160,background='#173f36',foreground='#eddfbb') {return canvasTex(w,h,(g,W,H)=>{g.fillStyle=background;g.fillRect(0,0,W,H);g.strokeStyle='#ba985c';g.lineWidth=3;g.strokeRect(10,10,W-20,H-20);g.textAlign='center';g.textBaseline='middle';lines.forEach((s,i)=>{g.font=`${i===0?'600':'400'} ${lines.length===1?44:(i===0?35:22)}px Georgia`;g.fillStyle=foreground;g.fillText(s,W/2,H*(i+1)/(lines.length+1),W-44);});});}
  function plaque(tex,w,h,x,y,z,rot=0,parent=root){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.8}));m.position.set(x,y,z);m.rotation.y=rot;parent.add(m);return m;}
  // Hand-laid walnut boards: alternating length, bevels and restrained grain.
  const floorTex=canvasTex(1024,1024,(g,W,H)=>{g.fillStyle='#5c3c2b';g.fillRect(0,0,W,H);let seed=31;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);const bw=64,bh=256;for(let row=0;row<16;row++){for(let col=-1;col<5;col++){const x=col*bh+(row%2)*128,y=row*bw;const v=Math.floor(4+rand()*18);g.fillStyle=`rgb(${94+v},${57+v*.7},${35+v*.5})`;g.fillRect(x+2,y+2,bh-4,bw-4);g.strokeStyle='rgba(234,177,113,.13)';g.strokeRect(x+3,y+3,bh-6,bw-6);for(let j=0;j<10;j++){g.strokeStyle=`rgba(29,15,8,${.07+rand()*.07})`;g.beginPath();g.moveTo(x+8,y+7+j*5);g.bezierCurveTo(x+70,y+rand()*bw,x+170,y+rand()*bw,x+bh-10,y+7+j*5);g.stroke();}}}});
  floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(4,7);
  const floorMat=mat(0xffffff,{map:floorTex,roughness:.53});box(28,.16,47,0,-.08,-.5,floorMat);
  // Corridor inlay makes navigation legible without floating arrows.
  box(7.6,.018,42,0,.015,-1,M.forest);box(7.32,.02,41.8,0,.026,-1,mat(0x23483d,{roughness:.95}));
  [-3.58,3.58].forEach(x=>box(.045,.024,41.7,x,.039,-1,M.brass));
  for(let z=-20;z<20;z+=3){const q=box(.38,.025,.38,0,.041,z,M.brass);q.rotation.y=Math.PI/4;}
  // Perimeter and plinths. Window walls sit above the panelled base.
  for(const side of [-1,1]){
    box(.3,1.15,47,side*14,.575,-.5,M.forest,root,true);
    box(.42,.08,47,side*13.96,1.18,-.5,M.brass);
    box(.3,.24,47,side*14,5.68,-.5,M.ivory);
    for(let z=-22;z<22;z+=3.8){box(.39,4.4,.16,side*13.98,3.36,z,M.ivory);box(.43,4.3,.035,side*13.94,3.35,z-.1,M.brass);}
    box(.1,.07,47,side*13.94,3.55,-.5,M.brass);
    box(.08,4.35,46.7,side*14.03,3.38,-.5,M.glass);
    // A pale city silhouette gives the windows distance and daylight.
    box(.1,14,90,side*23,2,-10,mat(0xc8d8ce,{roughness:1}));
    for(let j=0;j<9;j++){const hh=2.6+(j%4)*1.1;box(1.7,hh,2.1,side*(20+(j%2)),hh/2-1.3,-22+j*5.3,mat(j%2?0x94aaa2:0xa4b8ad));}
  }
  box(28,5.9,.32,0,2.95,23,M.ivory,root,true);
  box(28,5.9,.32,0,2.95,-24,M.ivory,root,true);
  box(28,1.1,.34,0,.55,22.78,M.forest);box(28,1.1,.34,0,.55,-23.78,M.forest);
  // Continuous boundary guards also cover glass panes.
  collider(-14.2,-.5,.5,48);collider(14.2,-.5,.5,48);collider(0,23.2,29,.5);collider(0,-24.2,29,.5);
  // Cream ceiling with beams and a long inset cove.
  box(28,.18,47,0,5.9,-.5,M.ivory).castShadow=false;
  for(let z=-23;z<24;z+=9){box(28,.25,.25,0,5.66,z,M.forest);box(28,.025,.3,0,5.51,z,M.brass);}
  [-3.8,3.8].forEach(x=>{box(.2,.34,46,x,5.58,-.5,M.forest);box(.055,.02,45,x,5.39,-.5,M.lit);});
  function pendant(x,z){cyl(.026,.026,.65,x,5.28,z);const ring=torus(.54,.035,x,4.97,z);ring.rotation.x=Math.PI/2;cyl(.45,.57,.17,x,4.89,z,M.brass);sphere(.29,x,4.7,z,M.lit);}
  for(const z of [17,8,-1,-10,-20])pendant(0,z);
  // Lighting stays warm and readable even when viewed down the whole floor.
  const hemi=new THREE.HemisphereLight(0xf8f0dc,0x574a32,1.3);root.add(hemi);
  const sun=new THREE.DirectionalLight(0xffe8bc,2.7);sun.position.set(-9,14,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=30;sun.shadow.camera.bottom=-30;sun.shadow.camera.near=.5;sun.shadow.camera.far=60;sun.shadow.bias=-.0003;sun.target.position.set(3,0,-7);root.add(sun,sun.target);
  const fill=new THREE.DirectionalLight(0xc7dfda,.8);fill.position.set(15,8,-15);root.add(fill);
  const lamps=[];for(const z of [12,-3,-18]){const l=new THREE.PointLight(0xffd79b,16,16,2);l.position.set(0,4.4,z);root.add(l);lamps.push(l);}
  // Long oblique patches suggest mullioned sunlight without expensive volumetrics.
  const sunPatch= new THREE.MeshBasicMaterial({color:0xffe2a7,transparent:true,opacity:.075,depthWrite:false});
  for(let z=-18;z<20;z+=6){const patch=new THREE.Mesh(new THREE.PlaneGeometry(9,1.0),sunPatch);patch.rotation.set(-Math.PI/2,0,-.38);patch.position.set(-6,.055,z);root.add(patch);}
  function plant(x,z,scale=1,parent=root){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);parent.add(g);cyl(.35,.28,.56,0,.28,0,M.cream,g);cyl(.29,.29,.035,0,.57,0,M.wood,g);for(let i=0;i<5;i++){const a=i*2.399;const xx=Math.cos(a)*.24,zz=Math.sin(a)*.24;const stem=cyl(.018,.025,1.08,xx,.97,zz,M.forestLight,g,6);stem.rotation.z=Math.cos(a)*.17;const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,10,7),i%2?M.leaf:M.leaf2);leaf.scale.set(.22,.57,.1);leaf.position.set(xx*1.8,1.4+(i%2)*.2,zz*1.8);leaf.rotation.set(.3,a,.4*Math.sin(a));g.add(leaf);}return g;}
  function chair(x,z,rot=0,parent=root){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;parent.add(g);cyl(.10,.12,.45,0,.3,0,M.brass,g);box(.78,.15,.8,0,.59,0,M.leather,g);box(.8,.76,.14,0,1.02,.33,M.leather,g);box(.65,.04,.05,0,1.37,.23,M.brass,g);for(const a of [0,Math.PI/2]){const b=box(.9,.06,.08,0,.09,0,M.black,g);b.rotation.y=a;}return g;}
  function paper(x,y,z,angle=0,parent=root){const p=box(.38,.015,.5,x,y,z,M.paper,parent);p.rotation.y=angle;return p;}
  function deskLamp(x,z,side,parent=root){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);cyl(.18,.2,.06,0,.9,0,M.brass,g);cyl(.025,.025,.5,0,1.15,0,M.brass,g);const hood=new THREE.Mesh(new THREE.CylinderGeometry(.24,.29,.26,20,1,true,0,Math.PI),M.forest);hood.rotation.z=Math.PI/2;hood.position.set(0,1.47,0);g.add(hood);const bulb=sphere(.10,0,1.42,0,M.lit,g);return bulb;}
  function shelf(x,z,side,parent=root){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);box(.5,2.1,2.65,0,1.05,0,M.wood,g);for(let y=.32;y<2.2;y+=.55){box(.57,.055,2.72,-side*.035,y,0,M.brass,g);for(let j=0;j<7;j++){const book=box(.34,.29+(j%3)*.07,.18,side*-.13,y+.19,-1.12+j*.34,[M.forest,M.cream,M.leather][j%3],g);book.rotation.x=(j%4===0?.08:0);}}return g;}
  const specs=[['yuki','YUKI TANABE','BUSINESS SYSTEMS',-1,10],['dee','DEE OKAFOR','PLANT OPERATIONS',1,10],['martin','MARTIN HALLORAN','FINANCE',-1,1],['tomasz','TOMASZ WIECZOREK','SUPPLY PLANNING',1,1],['carla','CARLA BENITEZ','LOGISTICS',-1,-8],['priya','PRIYA RAMAN','SALES',1,-8]];
  // Door signs follow the active scenario pack (docs/scenario.js); the list above is the fallback.
  const story=globalThis.window?.GAME_CASES;
  if(Array.isArray(story))specs.forEach(spec=>{const c=story.find(x=>x.id===spec[0]);if(c){spec[1]=c.name.toUpperCase();spec[2]=c.department.toUpperCase();}});
  // Bay partitions make real rooms while preserving the uninterrupted central path.
  for(const side of [-1,1])for(const z of [14.5,5.5,-3.5,-12.5]){
    box(9.7,1.18,.18,side*8.85,.59,z,M.forest,root,true);box(9.75,.06,.24,side*8.85,1.2,z,M.brass);
    box(9.7,.52,.13,side*8.85,2.4,z,M.ivory);
    for(const xx of [4.05,8.5,13.65]){box(.13,2.65,.24,side*xx,1.325,z,M.forest);box(.025,2.65,.27,side*(xx-.09),1.325,z,M.brass);}
    // Clear upper clerestory panels keep lines of sight airy.
    box(9.55,.9,.03,side*8.85,1.68,z,M.glass);
  }
  // Brass arch-like entrance piers and fan motifs at each working bay.
  specs.forEach(([id,name,role,side,z],index)=>{
    const s=side,stationX=s*6.05,deskX=s*8.65;
    for(const zz of [z-3.2,z+3.2]){box(.18,3.15,.18,s*4.0,1.575,zz,M.forest);box(.045,3.17,.22,s*3.88,1.59,zz,M.brass);}
    box(.23,.23,6.6,s*4.0,3.15,z,M.forest);box(.25,.045,6.6,s*3.99,3.3,z,M.brass);
    plaque(sign([name,role]),2.55,.78,s*3.85,2.72,z,s===-1?Math.PI/2:-Math.PI/2);
    // Desk oriented toward the corridor; open space on either end invites approach.
    box(1.6,.14,3.6,deskX,.84,z,M.wood,root,true);box(1.64,.045,3.66,deskX,.93,z,M.brass);
    box(1.57,.035,3.56,deskX,.961,z,M.wood);
    for(const zz of [z-1.36,z+1.36]){box(1.25,.72,.47,deskX,.39,zz,M.forest);for(let y=.32;y<.8;y+=.23)box(.025,.025,.25,deskX-s*.65,y,zz,M.brass);}
    box(.7,.02,1.22,deskX,.99,z,M.forest);
    paper(deskX-s*.12,1.015,z+.12,.12);paper(deskX+s*.18,1.03,z-.14,-.07);
    // Writing tools, solid folders and a porcelain cup.
    cyl(.095,.085,.17,deskX,.108+1,z-.66,M.paper);cyl(.081,.081,.007,deskX,1.203,z-.66,M.wood);
    const pencil=box(.018,.018,.32,deskX-s*.3,1.025,z+.38,M.brass);pencil.rotation.y=.45;
    deskLamp(deskX,z-1.2,s);
    chair(s*11.05,z,s===-1?-Math.PI/2:Math.PI/2);
    shelf(s*13.25,z-1.1,s);plant(s*12.3,z+2.7,.9);
    // A visitor chair is offset so the main interaction path is never obstructed.
    chair(s*6.8,z-2.5,s===-1?Math.PI/2:-Math.PI/2);collider(s*6.8,z-2.5,.9,.9);
    // Art Deco wall artwork made as a single canvas texture.
    const art=canvasTex(384,384,(g,W,H)=>{g.fillStyle=index%2?'#284d42':'#d5c3a0';g.fillRect(0,0,W,H);g.strokeStyle=index%2?'#c5a46b':'#526450';g.lineWidth=4;for(let j=0;j<15;j++){g.beginPath();g.moveTo(W/2,H*.85);const a=Math.PI+j*Math.PI/14;g.lineTo(W/2+Math.cos(a)*W*.7,H*.85+Math.sin(a)*H*.78);g.stroke();}g.fillStyle='#b28b54';g.beginPath();g.arc(W/2,H*.62,W*.14,Math.PI,0);g.fill();g.lineWidth=10;g.strokeRect(8,8,W-16,H-16);});
    plaque(art,1.65,1.65,s*9.7,2.2,z-4.39,0);
    // Working tabletop demonstrators, oriented toward the visitor approach.
    const ax=s*5.65,az=z+2.2;
    box(1.32,.88,.9,ax,.44,az,M.forest,root,true);box(1.39,.045,.97,ax,.91,az,M.brass);
    const caseGroup=new THREE.Group();caseGroup.position.set(ax,.95,az);root.add(caseGroup);
    const statusMat=mat(0x8a8e75,{emissive:0x6f7659,emissiveIntensity:.12});
    sphere(.065,ax-s*.56,1.02,az-.33,statusMat);
    const outputMat=mat(C.ivory,{emissive:C.green,emissiveIntensity:0});
    const bits=[], extra={};
    const dynamic=o=>{o.userData.keepDynamic=true;return o;};
    const title=['IN  /  OUT','THE HANDOFF','REVIEW GATE','SHARED ROUTINE','DISPATCH','USAGE  /  WORK'][index];
    plaque(sign([title],512,128),1.14,.28,ax,.64,az-.456,Math.PI);
    function label(text,x,y,zz,w=.45){return plaque(sign([text],384,128),w,.16,x,y,zz,Math.PI,caseGroup);}
    function documentSheet(title,x,y,zz,w=.38,d=.46,blue=false){
      const g=dynamic(new THREE.Group());g.position.set(x,y,zz);caseGroup.add(g);
      box(w,.018,d,0,0,0,outputMat,g);
      const texture=canvasTex(384,480,(ctx,W,H)=>{
        ctx.fillStyle=blue?'#315b68':'#f4ead5';ctx.fillRect(0,0,W,H);
        ctx.strokeStyle=blue?'#b9d5cd':'#c7b99c';ctx.lineWidth=2;
        if(blue){for(let q=25;q<W;q+=40){ctx.beginPath();ctx.moveTo(q,0);ctx.lineTo(q,H);ctx.stroke();}for(let q=30;q<H;q+=40){ctx.beginPath();ctx.moveTo(0,q);ctx.lineTo(W,q);ctx.stroke();}}
        ctx.fillStyle=blue?'#f0e7c7':'#264d3d';ctx.textAlign='center';ctx.font='bold 45px Georgia';ctx.fillText(title,W/2,78,W-32);
        ctx.strokeStyle=blue?'#f0e7c7':'#718375';ctx.lineWidth=7;
        for(let q=0;q<5;q++){ctx.beginPath();ctx.moveTo(42,145+q*42);ctx.lineTo(W-42-(q%2)*65,145+q*42);ctx.stroke();}
        ctx.strokeStyle='#b98a45';ctx.lineWidth=8;ctx.beginPath();ctx.arc(W-71,H-66,30,0,Math.PI*2);ctx.stroke();
      });
      const top=plaque(texture,w*.95,d*.96,0,.011,0,0,g);top.rotation.set(-Math.PI/2,0,Math.PI);
      return g;
    }
    function tray(x,text){
      box(.5,.035,.58,x,.035,0,M.forest,caseGroup);
      for(const xx of [x-.245,x+.245])box(.025,.12,.58,xx,.09,0,M.brass,caseGroup);
      box(.5,.12,.025,x,.09,.28,M.brass,caseGroup);
      label(text,x,.13,-.305,.43);
    }
    let output;
    if(index===0){
      tray(-.34,'IN');tray(.34,'OUT');
      output=documentSheet('WEEKLY TASK',-.34,.075,0,.39,.46);
      extra.outputX=.34;
    } else if(index===1){
      // A brass pneumatic route connects two recognisable receiver cups.
      for(const x of [-.43,.43]){cyl(.15,.18,.10,x,.08,0,M.forest,caseGroup);const ring=torus(.13,.025,x,.17,0,M.brass,caseGroup);ring.rotation.x=Math.PI/2;}
      box(.86,.055,.11,0,.1,0,M.brass,caseGroup);
      label('SEND',-.41,.31,.14,.43);label('RECEIVE',.41,.31,.14,.49);
      output=dynamic(new THREE.Group());output.position.set(-.43,.22,0);caseGroup.add(output);
      const capsule=cyl(.072,.072,.24,0,0,0,outputMat,output,16);capsule.rotation.z=Math.PI/2;
      for(const x of [-.11,.11]){const cap=sphere(.072,x,0,0,M.brass,output);cap.scale.x=.42;}
      extra.arrivalMat=mat(0x57695a,{emissive:C.green,emissiveIntensity:0});sphere(.046,.43,.13,-.20,extra.arrivalMat,caseGroup);
    } else if(index===2){
      // The packet cannot cross until the review arm lifts.
      box(1.13,.025,.47,0,.025,0,M.forest,caseGroup);
      for(const zz of [-.24,.24])cyl(.026,.035,.37,0,.22,zz,M.brass,caseGroup,10);
      const gate=dynamic(new THREE.Group());gate.position.set(0,.39,-.24);caseGroup.add(gate);
      box(.055,.07,.49,0,0,.245,M.brass,gate);
      const gateSign=plaque(sign(['REVIEW'],256,96),.34,.11,0,0,.245,0,gate);gateSign.rotation.y=-Math.PI/2;
      output=documentSheet('SIGNED',-.4,.065,0,.3,.36);extra.gate=gate;
      label('WAIT',-.4,.24,.20,.38);label('RELEASE',.4,.24,.20,.47);
    } else if(index===3){
      // A second pool of light makes the transfer of know-how visible.
      const lampMat=mat(0x687365,{emissive:0xffd280,emissiveIntensity:0});extra.lampMat=lampMat;
      for(const [j,x] of [-.47,.47].entries()){
        cyl(.11,.13,.035,x,.03,.2,M.brass,caseGroup);cyl(.015,.02,.31,x,.2,.2,M.brass,caseGroup,8);
        cyl(.12,.18,.12,x,.4,.2,j?M.forest:M.brass,caseGroup);sphere(.065,x,.34,.2,j?lampMat:M.lit,caseGroup);
      }
      label('EXPERT',-.43,.54,.2,.47);label('COLLEAGUE',.43,.54,.2,.54);
      box(.5,.035,.46,0,.045,-.06,M.leather,caseGroup);
      const cover=dynamic(new THREE.Group());cover.position.set(-.25,.068,-.06);caseGroup.add(cover);box(.5,.025,.46,.25,0,0,M.leather,cover);extra.cover=cover;
      output=documentSheet('ROUTINE',0,.067,-.06,.44,.40);
      extra.lightPatch=box(.25,.008,.20,.43,.026,-.08,lampMat,caseGroup);
    } else if(index===4){
      // Excess plans retract; one concrete dispatch remains in the foreground.
      extra.plans=dynamic(new THREE.Group());caseGroup.add(extra.plans);
      for(let j=0;j<3;j++){
        const plan=documentSheet('PLAN',-.23+j*.2,.09+j*.028,.05,.42,.42,true);
        caseGroup.remove(plan);extra.plans.add(plan);plan.rotation.y=(j-1)*.22;
      }
      label('SCOPE',0,.36,.28,.62);
      output=documentSheet('DISPATCH',0,.13,-.01,.42,.48);output.scale.setScalar(.02);
      tray(.02,'READY');
    } else {
      // Reported activity is fixed; only an opened work brief demonstrates use.
      box(.40,.46,.045,-.36,.26,.17,M.forest,caseGroup);
      for(let j=0;j<4;j++){const h=.10+j*.06;box(.055,h,.015,-.48+j*.08,.08+h/2,.138,j===3?M.brass:M.cream,caseGroup);}
      label('ACTIVITY',-.36,.57,.17,.54);
      box(.5,.035,.46,.30,.055,-.04,M.leather,caseGroup);
      const cover=dynamic(new THREE.Group());cover.position.set(.05,.078,-.04);caseGroup.add(cover);box(.5,.025,.46,.25,0,0,M.forest,cover);extra.cover=cover;
      output=documentSheet('REAL BRIEF',.3,.075,-.04,.44,.40);
      label('WORK',.3,.38,.23,.5);
    }
    // Shown only while a result has been ordered and nobody has tested it.
    extra.paperTag=label('ON PAPER',0,.74,-.31,.62);extra.paperTag.visible=false;
    const progressMat=mat(C.brass,{emissive:C.brass,emissiveIntensity:.08});box(.055,.027,5.6,s*3.55,.055,z,progressMat);
    outcomes.set(id,{quality:'pending',amount:0,target:0,statusMat,output,outputMat,bits,extra,index,caseGroup,progressMat,phase:index*.6});
    stations.push({id,x:stationX,z,facing:s===-1?-Math.PI/2:Math.PI/2,personX:s*10.0,personZ:z,personRotation:s===-1?Math.PI/2:-Math.PI/2,artifact:{x:ax,z:az},label:{x:s*4.05,y:3.65,z}});
  });
  // Boardroom: the walk ends at a tangible shared review table and projection board.
  box(21.6,.04,8.8,0,.035,-19.2,M.forest);
  for(const x of [-10.6,10.6])box(.05,.045,8.7,x,.07,-19.2,M.brass);
  for(const z of [-14.9,-23.5])box(21.25,.045,.05,0,.07,z,M.brass);
  const table=box(7.2,.18,3.3,0,.87,-19.7,M.wood,root,true);box(7.28,.045,3.38,0,.98,-19.7,M.brass);box(7.17,.03,3.27,0,1.015,-19.7,M.wood);
  for(const x of [-2.5,2.5])box(.68,.8,2.3,x,.43,-19.7,M.forest);
  for(const x of [-2.5,0,2.5]){chair(x,-17.65,0);chair(x,-21.75,Math.PI);collider(x,-17.65,.85,.85);collider(x,-21.75,.85,.85);paper(x,1.05,-18.8,.08);paper(x,1.05,-20.6,-.08);}
  const boardTex=canvasTex(1400,640,(g,W,H)=>{g.fillStyle='#e9dec3';g.fillRect(0,0,W,H);g.strokeStyle='#b29056';g.lineWidth=4;g.strokeRect(25,25,W-50,H-50);g.textAlign='center';g.fillStyle='#20483c';g.font='600 68px Georgia';g.fillText('HALDEN WORKS',W/2,155);g.font='35px Georgia';g.fillText('The work tells the story.',W/2,230);g.strokeStyle='#b29056';g.beginPath();g.moveTo(240,280);g.lineTo(W-240,280);g.stroke();g.font='26px Georgia';g.fillText(globalThis.window?.SCENARIO_TEXT?.boardLine||'Six teams. One real task. Eight weeks.',W/2,350,W-120);g.font='23px Georgia';g.fillStyle='#697161';g.fillText('A FIELD EXERCISE IN ORGANISATIONAL JUDGEMENT',W/2,500);});
  box(10.4,4.45,.16,0,2.7,-23.55,M.forest);box(9.5,3.95,.19,0,2.7,-23.4,M.brass);plaque(boardTex,9.2,3.68,0,2.7,-23.28);
  for(const x of [-8.9,8.9]){plant(x,-22,1.45);cyl(.38,.42,.08,x,4.8,-22,M.brass);sphere(.27,x,4.6,-22,M.lit);}
  // Entrance vestibule: welcome plinth, clock and generous breathing room.
  plaque(sign(['HALDEN WORKS','EST. 1924'],768,240),4.8,1.5,0,3.4,22.80,Math.PI);
  const clockFace=canvasTex(256,256,(g,W,H)=>{g.fillStyle='#f1e3c6';g.fillRect(0,0,W,H);g.strokeStyle='#a78149';g.lineWidth=8;g.beginPath();g.arc(128,128,112,0,Math.PI*2);g.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=5;g.beginPath();g.moveTo(128+Math.sin(a)*92,128-Math.cos(a)*92);g.lineTo(128+Math.sin(a)*104,128-Math.cos(a)*104);g.stroke();}g.strokeStyle='#254538';g.lineWidth=7;g.beginPath();g.moveTo(128,62);g.lineTo(128,128);g.lineTo(176,151);g.stroke();});
  plaque(clockFace,.8,.8,0,4.95,22.77,Math.PI);
  for(const x of [-6.3,6.3]){plant(x,20.6,1.3);box(2.7,.45,.85,x,.38,18.8,M.forest,root,true);box(2.8,.14,.93,x,.67,18.8,M.leather);}
  // Lobby screen: this morning's message from the sponsor hangs over the corridor,
  // the first thing a visitor reads. It follows the active scenario pack.
  const hook=globalThis.window?.SCENARIO_TEXT?.hook,lobbyScreen={x:0,y:3.55,z:13.7};
  if(hook){
    const wrap=(g,text,max)=>{const out=[];let line='';for(const word of String(text).split(' ')){if(line&&g.measureText(line+' '+word).width>max){out.push(line);line=word;}else line=line?line+' '+word:word;}if(line)out.push(line);return out;};
    const screenTex=canvasTex(1280,400,(g,W,H)=>{
      g.fillStyle='#0d1a14';g.fillRect(0,0,W,H);g.strokeStyle='#c9aa74';g.lineWidth=5;g.strokeRect(14,14,W-28,H-28);
      g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#c9aa74';g.font='600 30px Arial';g.fillText(String(hook.from).toUpperCase(),58,78);
      g.fillStyle='#f3e8d3';g.font='52px Georgia';
      const rows=hook.lines.flatMap(l=>wrap(g,l,W-116));const gap=Math.min(70,(H-150)/Math.max(1,rows.length));
      rows.forEach((row,i)=>g.fillText(row,58,150+i*gap));
    });
    const face=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.34),new THREE.MeshBasicMaterial({map:screenTex}));face.position.set(lobbyScreen.x,lobbyScreen.y,lobbyScreen.z+.045);root.add(face);
    const back=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.34),new THREE.MeshBasicMaterial({map:sign(['HALDEN WORKS',String(globalThis.window?.SCENARIO_TEXT?.boardLine||'')],1280,400)}));back.position.set(lobbyScreen.x,lobbyScreen.y,lobbyScreen.z-.045);back.rotation.y=Math.PI;root.add(back);
    box(4.46,1.5,.07,lobbyScreen.x,lobbyScreen.y,lobbyScreen.z,M.brass);
    for(const x of [-1.9,1.9])cyl(.022,.022,5.8-(lobbyScreen.y+.75),x,(5.8+lobbyScreen.y+.75)/2,lobbyScreen.z,M.brass,root,8);
  }
  // Fine dust motes, a quiet cinematic detail with a single draw call.
  const particles=new Float32Array(150*3);for(let i=0;i<150;i++){particles[i*3]=Math.sin(i*13.13)*12;particles[i*3+1]=.7+((i*37)%100)/24;particles[i*3+2]=-21+((i*19)%100)*.43;}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(particles,3));const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffecc0,size:.025,transparent:true,opacity:.24,depthWrite:false}));root.add(dust);
  // Batch immutable geometry by material. The rich furniture is ~50 render calls,
  // while responsive case objects retain their own transforms and materials.
  root.updateMatrixWorld(true);
  const inverseRoot=new THREE.Matrix4().copy(root.matrixWorld).invert();
  const batches=new Map();
  root.traverse(obj=>{
    if(!obj.isMesh || Array.isArray(obj.material))return;
    let parent=obj, dynamic=false;
    while(parent && parent!==root){if(parent.userData.keepDynamic){dynamic=true;break;}parent=parent.parent;}
    if(dynamic)return;
    const key=obj.material.uuid+'|'+obj.castShadow+'|'+obj.receiveShadow;
    if(!batches.has(key))batches.set(key,[]);
    batches.get(key).push(obj);
  });
  for(const meshes of batches.values()){
    if(meshes.length<2)continue;
    const geoms=meshes.map(m=>{
      const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverseRoot,m.matrixWorld));
      return g;
    });
    const total=geoms.reduce((sum,g)=>sum+g.attributes.position.count,0);
    const merged=new THREE.BufferGeometry();
    for(const [name,size] of [['position',3],['normal',3],['uv',2]]){
      const values=new Float32Array(total*size);let offset=0;
      for(const g of geoms){const a=g.getAttribute(name);if(a)values.set(a.array,offset);offset+=g.attributes.position.count*size;}
      merged.setAttribute(name,new THREE.BufferAttribute(values,size));
    }
    merged.computeBoundingSphere();
    const mesh=new THREE.Mesh(merged,meshes[0].material);mesh.castShadow=meshes[0].castShadow;mesh.receiveShadow=meshes[0].receiveShadow;mesh.name='batched-office-architecture';root.add(mesh);
    meshes.forEach(m=>m.parent.remove(m));geoms.forEach(g=>g.dispose());
  }
  // 'forced' is an ordered result: the desk looks finished, under an amber light
  // and an ON PAPER tag, until the board has asked about it. 'pending' resets a desk.
  function setOutcome(id,quality){const o=outcomes.get(id);if(!o)return;const q=typeof quality==='number'?(quality>=.75?'strong':quality>=.4?'mixed':'weak'):String(quality).toLowerCase();o.quality=q;
    if(q==='pending'){o.target=0;o.statusMat.color.setHex(0x8a8e75);o.statusMat.emissive.setHex(0x6f7659);o.statusMat.emissiveIntensity=.12;o.outputMat.emissive.setHex(C.green);o.progressMat.emissive.setHex(C.brass);o.extra.paperTag.visible=false;return;}
    o.target=q==='strong'||q==='forced'?1:q==='mixed'?.55:.16;const color=q==='strong'?C.green:q==='mixed'?C.amber:q==='forced'?0xe07a45:0x7f8477;o.statusMat.color.setHex(color);o.statusMat.emissive.setHex(color);o.statusMat.emissiveIntensity=q==='strong'||q==='forced'?.9:.3;o.outputMat.emissive.setHex(color);o.progressMat.emissive.setHex(color);o.extra.paperTag.visible=q==='forced';}
  // The light moves round after the midpoint: lower, warmer sun and longer shadows.
  const MOODS={afternoon:{background:0xe6c79b,fog:0xd2b083,sun:0xffb468,sunPower:3.2,sunAt:[-16,7,4],hemi:1.0,fill:.4,patch:.17,lamp:24}};
  let mood=null,moodAmount=1;
  const from={background:scene.background?scene.background.clone():null,fog:scene.fog?scene.fog.color.clone():null,sun:sun.color.clone(),sunPower:sun.intensity,sunAt:sun.position.clone(),hemi:hemi.intensity,fill:fill.intensity,patch:sunPatch.opacity,lamp:lamps[0].intensity};
  function applyMood(k){const m=mood,mix=(a,b)=>a+(b-a)*k,tone=new THREE.Color();
    if(from.background&&scene.background)scene.background.copy(from.background).lerp(tone.setHex(m.background),k);
    if(from.fog&&scene.fog)scene.fog.color.copy(from.fog).lerp(tone.setHex(m.fog),k);
    sun.color.copy(from.sun).lerp(tone.setHex(m.sun),k);sun.intensity=mix(from.sunPower,m.sunPower);sun.position.copy(from.sunAt).lerp(new THREE.Vector3(...m.sunAt),k);
    hemi.intensity=mix(from.hemi,m.hemi);fill.intensity=mix(from.fill,m.fill);sunPatch.opacity=mix(from.patch,m.patch);lamps.forEach(l=>l.intensity=mix(from.lamp,m.lamp));}
  function setMood(name,instant=false){if(!MOODS[name]||mood===MOODS[name])return;mood=MOODS[name];moodAmount=instant?1:0;applyMood(moodAmount);}
  function update(t,dt=.016){
    const k=1-Math.exp(-Math.min(dt,.1)*1.8);
    if(mood&&moodAmount<1){moodAmount=t?Math.min(1,moodAmount+dt/6):1;applyMood(moodAmount);}
    for(const o of outcomes.values()){
      o.amount+=(o.target-o.amount)*k;
      const a=Math.min(1,o.amount*1.08),e=o.extra;
      o.outputMat.emissiveIntensity=a*.08;o.progressMat.emissiveIntensity=.08+a*.75;
      if(o.quality==='forced')o.statusMat.emissiveIntensity=t?.55+.4*Math.sin(t*4+o.phase):.9;
      if(o.index===0){o.output.position.x=-.34+.68*a;o.output.position.y=.075+Math.sin(a*Math.PI)*.24;o.output.rotation.z=Math.sin(a*Math.PI)*-.12;}
      if(o.index===1){o.output.position.x=-.43+.86*a;o.output.position.y=.22+Math.sin(a*Math.PI)*.10;o.output.rotation.z=Math.sin(a*Math.PI)*.12;e.arrivalMat.emissiveIntensity=a>.94?1:0;e.arrivalMat.color.setHex(a>.94?C.green:0x57695a);}
      if(o.index===2){const open=Math.min(1,a*1.8);e.gate.rotation.x=-open*Math.PI*.48;const travel=Math.max(0,(a-.38)/.62);o.output.position.x=-.4+.80*travel;}
      if(o.index===3){e.cover.rotation.z=a*1.25;o.output.position.z=-.06-a*.11;e.lampMat.emissiveIntensity=a>.55?(a-.55)*2:0;e.lampMat.color.setHex(a>.7?0xffe3a2:0x687365);}
      if(o.index===4){e.plans.position.z=a*.35;e.plans.position.y=-a*.16;e.plans.scale.setScalar(1-a*.45);const reveal=Math.max(.02,(a-.27)/.73);o.output.scale.setScalar(reveal);o.output.position.y=.078+Math.sin(reveal*Math.PI)*.22;o.output.position.z=-.01-a*.045;}
      if(o.index===5){e.cover.rotation.z=a*1.4;o.output.position.z=-.04-a*.09;}
    }
    dust.rotation.y=Math.sin(t*.025)*.006;
  }
  return {colliders,stations,spawn:{x:0,z:19,yaw:0},setOutcome,setMood,update,boardroom:{x:0,z:-16.8},lobbyScreen:hook?lobbyScreen:null};
}
