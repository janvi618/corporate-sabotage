/** Sculptural, fully three-dimensional Halden Works cast. Front is +Z; feet are at Y=0. */
const CAST = {
  yuki:   { skin:0xe3bd9c, hair:0x242523, outfit:0x6f9ba6, trousers:0x374d52, shoes:0x343c39, female:true, style:'knit', hairStyle:'bob', gesture:'cup', mood:0.2 },
  dee:    { skin:0x704b37, hair:0x25231e, outfit:0x3d4540, trousers:0x343b34, shoes:0x272c28, female:true, style:'polo', hairStyle:'crop', gesture:'crossed', mood:-0.12 },
  martin: { skin:0xe0bd9b, hair:0xb2ada0, outfit:0x777b75, trousers:0x4d534f, shoes:0x343530, female:false, style:'jacket', hairStyle:'bald', glasses:true, gesture:'folded', mood:0.04 },
  tomasz: { skin:0xe4c5a4, hair:0xa6a69a, outfit:0xded3b8, trousers:0x626052, shoes:0x554637, female:false, style:'shirt', hairStyle:'part', glasses:true, gesture:'book', mood:0.08 },
  carla:  { skin:0xd2a07e, hair:0x674635, outfit:0x40847c, trousers:0x384c46, shoes:0x3d3b31, female:true, style:'blouse', hairStyle:'curly', gesture:'open', mood:0.4 },
  priya:  { skin:0xb47e5c, hair:0x292620, outfit:0xbc7e79, trousers:0x584543, shoes:0x453b35, female:true, style:'jacket', hairStyle:'long', gesture:'present', mood:0.34 },
};

export function createPerson(THREE, options = {}) {
  const { id = 'yuki', scale = 1, pose = 'standing' } = options;
  const cfg = CAST[id] || CAST.yuki;
  const group = new THREE.Group();
  group.name = `person-${id}`;
  group.scale.setScalar(scale * 1.055);
  const seated = pose === 'seated';
  const mat = (color, extra={}) => new THREE.MeshStandardMaterial({color, roughness:.88, metalness:0, ...extra});
  const skin = mat(cfg.skin), hair = mat(cfg.hair), cloth = mat(cfg.outfit), trousers = mat(cfg.trousers);
  const shoes = mat(cfg.shoes, {roughness:.64});
  const shirt = mat(id === 'priya' ? 0xf0dfc4 : 0xe9dec7);
  const shadow = mat(new THREE.Color(cfg.skin).multiplyScalar(.72));
  const eyeWhite = mat(0xf1eadb), iris = mat(0x333831), lips = mat(new THREE.Color(cfg.skin).multiplyScalar(.48));
  const button = mat(0xd2bc8d, {metalness:.45, roughness:.45});
  const trim = mat(new THREE.Color(cfg.outfit).multiplyScalar(.79));
  const mesh = (geometry, material, parent, position, rotation, size) => {
    const m = new THREE.Mesh(geometry, material);
    if (position) m.position.set(...position);
    if (rotation) m.rotation.set(...rotation);
    if (size) m.scale.set(...size);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m); return m;
  };
  const sphere = (parent, material, pos, size, segments=14) => mesh(new THREE.SphereGeometry(1,segments,10),material,parent,pos,null,size);
  const box = (parent, material, pos, size, rotation) => mesh(new THREE.BoxGeometry(...size),material,parent,pos,rotation);
  const vector = a => new THREE.Vector3(...a);

  // Elliptical rings give jackets, heads and hair sculpted silhouettes rather than primitive stacks.
  function rings(profiles, segments=20, start=0, span=Math.PI*2, frontFlatten=0) {
    const p=[], uv=[], ix=[];
    profiles.forEach(([y,rx,rz],j) => {
      for (let i=0;i<=segments;i++) {
        const a=start+span*i/segments, c=Math.cos(a);
        let z=rz*c;
        if (c>0 && frontFlatten) z=rz*(c*(1-frontFlatten)+Math.min(c/.62,1)*frontFlatten);
        p.push(rx*Math.sin(a),y,z); uv.push(i/segments,j/(profiles.length-1));
      }
    });
    for (let j=0;j<profiles.length-1;j++) for (let i=0;i<segments;i++) {
      const a=j*(segments+1)+i,b=a+segments+1;
      ix.push(a,a+1,b,a+1,b+1,b);
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
  }
  function line(parent, material, points, radius=.004, segments=12) {
    const curve=new THREE.CatmullRomCurve3(points.map(vector));
    return mesh(new THREE.TubeGeometry(curve,segments,radius,6,false),material,parent);
  }
  function segment(parent, material, a, b, top, bottom=top*.82) {
    const av=vector(a),bv=vector(b),delta=bv.clone().sub(av),middle=av.clone().add(bv).multiplyScalar(.5);
    const m=mesh(new THREE.CylinderGeometry(top,bottom,delta.length(),10,1),material,parent,[middle.x,middle.y,middle.z]);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),av.clone().sub(bv).normalize());
    return m;
  }
  function patch(parent, material, coordinates) {
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coordinates.flat(),3));
    g.setIndex(coordinates.length===4?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals();
    const m=mesh(g,material,parent);m.material.side=THREE.DoubleSide;return m;
  }

  // Standing legs are subtly asymmetrical; seated thighs project forward, with shoes on the floor.
  const hipY = seated ? .59 : .96;
  const legX = cfg.female ? .095 : .11;
  for (const side of [-1,1]) {
    const x=side*legX;
    if (seated) {
      segment(group,trousers,[x,.60,-.02],[x,.55,.37],.096,.087);
      sphere(group,trousers,[x,.55,.37],[.087,.087,.087]);
      segment(group,trousers,[x,.55,.37],[x,.11,.40],.082,.062);
      sphere(group,shoes,[x,.075,.445],[.085,.073,.15]);
    } else {
      const ankleX=x+side*.012;
      segment(group,trousers,[x,.94,0],[ankleX,.15,side*.018],.092,.063);
      // Pressed front seams catch light without dark outlined cartoon limbs.
      line(group,trim,[[x,.86,.079],[x+side*.006,.48,.073],[ankleX,.17,.069]],.0018,5);
      sphere(group,shoes,[ankleX,.078,.068+side*.018],[.083,.075,.151]);
      box(group,mat(cfg.shoes,{roughness:1}),[ankleX,.027,.061+side*.018],[.155,.025,.258]);
    }
  }
  const upper = new THREE.Group(); upper.position.y=hipY;group.add(upper);
  const waist=cfg.female?.145:.178, shoulder=cfg.female?.214:.245;
  mesh(rings([[-.075,.12,.082],[0,.18,.108],[.055,.18,.108]],16),trousers,upper);
  mesh(rings([[0,.177,.11],[.09,waist,.10],[.28,shoulder*.92,.126],[.43,shoulder,.125],[.49,.16,.10],[.50,.105,.077]],22),cloth,upper);
  // Neck and collar bridge the body and head with adult proportions.
  segment(upper,skin,[0,.48,0],[0,.62,0],.062,.068);
  const headPivot=new THREE.Group();headPivot.position.set(0,.72,.004);upper.add(headPivot);
  mesh(rings([[-.173,.05,.062],[-.145,.086,.087],[-.105,.116,.105],[-.035,.139,.122],[.050,.142,.128],[.125,.118,.109],[.172,.068,.068],[.184,.006,.006]],24,0,Math.PI*2,.22),skin,headPivot);
  sphere(headPivot,skin,[-.141,-.015,-.006],[.025,.044,.029]);
  sphere(headPivot,skin,[ .141,-.015,-.006],[.025,.044,.029]);
  for (const s of [-1,1]) {
    sphere(headPivot,shadow,[s*.149,-.015,.012],[.009,.023,.008]);
    sphere(headPivot,eyeWhite,[s*.055,.033,.126],[.025,.012,.009]);
    sphere(headPivot,iris,[s*.055,.033,.135],[.010,.010,.004]);
    const brow=mesh(new THREE.BoxGeometry(.047,.009,.008),hair,headPivot,[s*.055,.065,.13],[0,0,s*(-.06-cfg.mood*.10)]);
    // A tiny highlight lets the sculpted eyes remain readable in warm low light.
    sphere(headPivot,eyeWhite,[s*.055-.003,.036,.139],[.0024,.0024,.0015],8);
  }
  // Projecting nose wedge, with warm underside and a slight smiling mouth curve.
  const ng=new THREE.BufferGeometry();
  ng.setAttribute('position',new THREE.Float32BufferAttribute([-.014,.047,.129, .014,.047,.129, -.025,-.025,.136, .025,-.025,.136, 0,-.018,.175, 0,-.041,.139],3));
  ng.setIndex([0,4,1,0,2,4,1,4,3,2,5,4,4,5,3,2,3,5]);ng.computeVertexNormals();mesh(ng,skin,headPivot);
  sphere(headPivot,shadow,[-.013,-.032,.147],[.005,.003,.004],8);
  sphere(headPivot,shadow,[.013,-.032,.147],[.005,.003,.004],8);
  line(headPivot,lips,[[-.038,-.072+cfg.mood*.015,.118],[0,-.081,.129],[.038,-.072+cfg.mood*.015,.118]],.003,12);
  line(headPivot,skin,[[-.022,-.090,.121],[0,-.093,.125],[.022,-.090,.121]],.0033,8);

  function cap(material=hair, pos=[0,.014,-.012], scale=[.151,.184,.135], theta=1.38) {
    return mesh(new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,theta),material,headPivot,pos,null,scale);
  }
  function curtain(profiles, span=1.53*Math.PI) {
    return mesh(rings(profiles,20,(Math.PI*2-span)/2,span),hair,headPivot);
  }
  if (cfg.hairStyle==='bob') {
    cap(hair,[0,.022,-.01],[.158,.186,.143],1.50);
    curtain([[.095,.151,.14],[.00,.168,.145],[-.15,.163,.14],[-.19,.128,.11]],1.58*Math.PI);
    // Asymmetric swept fringe; three broad sculpted locks, rather than individual strands.
    sphere(headPivot,hair,[-.070,.113,.112],[.087,.043,.038]);
    sphere(headPivot,hair,[.035,.107,.123],[.073,.047,.033]);
    sphere(headPivot,hair,[.105,.065,.085],[.034,.091,.045]);
  } else if (cfg.hairStyle==='long') {
    cap(hair,[0,.018,-.01],[.157,.185,.146],1.45);
    curtain([[.105,.15,.145],[.00,.167,.15],[-.20,.172,.15],[-.39,.208,.12],[-.45,.19,.10]],1.62*Math.PI);
    sphere(headPivot,hair,[-.115,-.12,.065],[.055,.255,.054]);
    sphere(headPivot,hair,[.125,-.12,.059],[.043,.235,.055]);
    line(headPivot,mat(0x42362b),[[.008,.188,.035],[-.004,.158,.107],[-.035,.123,.145]],.003,10);
  } else if (cfg.hairStyle==='crop') {
    cap(hair,[0,.018,-.007],[.147,.174,.135],1.42);
    // Small irregular crown facets suggest close natural texture while keeping draw count low.
    for(let i=0;i<7;i++) {
      const a=i*2.399; sphere(headPivot,hair,[Math.sin(a)*.088,.149+(i%2)*.009,Math.cos(a)*.079-.015],[.045,.038,.041],8);
    }
  } else if (cfg.hairStyle==='part') {
    cap(hair,[0,.02,-.014],[.15,.178,.139],1.39);
    const highlight=mat(0xc0bfb0);
    for(let i=0;i<3;i++) line(headPivot,i===1?highlight:hair,[[.07-i*.025,.178,.055],[-.005-i*.02,.184,.093],[-.105,.111,.095]],.014,12);
    sphere(headPivot,hair,[-.137,.03,-.015],[.014,.069,.064]);
    sphere(headPivot,hair,[.137,.03,-.015],[.014,.069,.064]);
  } else if (cfg.hairStyle==='curly') {
    cap(hair,[0,.02,-.016],[.159,.183,.14],1.5);
    curtain([[.08,.166,.15],[-.12,.181,.15],[-.32,.18,.118]],1.58*Math.PI);
    const warm=mat(0x79503a);
    for(let i=0;i<16;i++) {
      const side=i<8?-1:1,k=i%8;
      const y=.154-k*.064;
      const x=side*(.105+Math.sin(k*.55)*.067);
      const z=k<2?.073:((k%2)*.036+.022);
      sphere(headPivot,i%3===0?warm:hair,[x,y,z],[.051+(k%2)*.007,.055,.057],10);
    }
  } else if (cfg.hairStyle==='bald') {
    // A fully bald crown with discreet side hair keeps Martin's silhouette distinct.
    sphere(headPivot,hair,[-.135,-.005,-.042],[.018,.060,.042]);
    sphere(headPivot,hair,[.135,-.005,-.042],[.018,.060,.042]);
  }

  if(cfg.glasses) {
    const frame=mat(id==='tomasz'?0x736d55:0x817a63,{metalness:.6,roughness:.35});
    for(const s of [-1,1]) {
      mesh(new THREE.TorusGeometry(.043,.004,6,24),frame,headPivot,[s*.056,.030,.153],null,[1.08,id==='martin'?.84:1,1]);
      line(headPivot,frame,[[s*.102,.036,.153],[s*.135,.036,.115],[s*.145,.01,.005]],.003,7);
    }
    line(headPivot,frame,[[-.012,.037,.157],[0,.047,.162],[.012,.037,.157]],.0035,7);
  }

  // Clothing details are shaped panels sitting on the actual torso.
  if(cfg.style==='jacket') {
    patch(upper,shirt,[[-.073,.49,.092],[.073,.49,.092],[.058,.10,.115],[-.058,.10,.115]]);
    patch(upper,trim,[[-.082,.49,.102],[-.172,.39,.113],[-.083,.20,.132],[-.023,.37,.136]]);
    patch(upper,trim,[[.082,.49,.102],[.172,.39,.113],[.083,.20,.132],[.023,.37,.136]]);
    for(let i=0;i<2;i++) sphere(upper,button,[.018,.205-i*.075,.128],[.008,.008,.004],8);
    box(upper,trim,[-.112,.145,.106],[.083,.012,.011],[0,0,-.04]);
    box(upper,trim,[.112,.145,.106],[.083,.012,.011],[0,0,.04]);
    if(id==='martin') patch(upper,shirt,[[.10,.37,.119],[.151,.37,.107],[.132,.396,.108]]);
  } else if(cfg.style==='shirt') {
    patch(upper,shirt,[[-.073,.50,.083],[-.11,.44,.119],[-.025,.405,.141],[0,.49,.099]]);
    patch(upper,shirt,[[.073,.50,.083],[.11,.44,.119],[.025,.405,.141],[0,.49,.099]]);
    const tie=mat(0x273a48);
    patch(upper,tie,[[0,.45,.148],[-.022,.407,.151],[0,.37,.151],[.022,.407,.151]]);
    patch(upper,tie,[[-.014,.38,.147],[-.027,.12,.126],[0,.083,.125],[.027,.12,.126]]);
    for(let i=0;i<3;i++) sphere(upper,button,[.003,.30-i*.082,.129],[.004,.004,.003],8);
  } else if(cfg.style==='polo') {
    patch(upper,trim,[[-.072,.49,.09],[-.115,.435,.12],[-.027,.398,.143],[0,.48,.10]]);
    patch(upper,trim,[[.072,.49,.09],[.115,.435,.12],[.027,.398,.143],[0,.48,.10]]);
    box(upper,trim,[0,.365,.134],[.027,.11,.009]);
    sphere(upper,button,[0,.399,.141],[.004,.004,.003],8);
  } else if(cfg.style==='blouse') {
    patch(upper,shirt,[[-.04,.49,.092],[.04,.49,.092],[0,.355,.143]]);
    patch(upper,trim,[[-.07,.49,.09],[-.11,.43,.123],[-.012,.35,.143]]);
    patch(upper,trim,[[.07,.49,.09],[.11,.43,.123],[.012,.35,.143]]);
    for(let i=0;i<3;i++) sphere(upper,button,[0,.29-i*.075,.128],[.005,.005,.003],8);
  } else {
    const collar=mesh(new THREE.TorusGeometry(.071,.014,6,24),trim,upper,[0,.498,0],[Math.PI/2,0,0],[1.3,1,1]);
    line(upper,trim,[[-.16,.055,.04],[0,.052,.115],[.16,.055,.04]],.004,16);
  }

  // Arm geometry is built between articulated pivots, with clothed upper arms and shaped hands.
  let arms;
  if(cfg.gesture==='crossed') arms=[
    {a:[-.21,.42,0],b:[-.265,.13,.06],c:[.12,.24,.20]},
    {a:[.21,.42,0],b:[.27,.13,.09],c:[-.115,.29,.21]}
  ];
  else if(cfg.gesture==='open') arms=[
    {a:[-.21,.42,0],b:[-.33,.22,.035],c:[-.49,.25,.14]},
    {a:[.21,.42,0],b:[.29,.13,.01],c:[.32,-.015,.11]}
  ];
  else if(cfg.gesture==='present') arms=[
    {a:[-.21,.42,0],b:[-.28,.13,.04],c:[-.19,-.015,.16]},
    {a:[.21,.42,0],b:[.31,.23,.08],c:[.30,.38,.23]}
  ];
  else if(cfg.gesture==='cup') arms=[
    {a:[-.21,.42,0],b:[-.24,.10,.035],c:[-.055,.10,.23]},
    {a:[.21,.42,0],b:[.25,.10,.035],c:[.07,.105,.25]}
  ];
  else if(cfg.gesture==='book') arms=[
    {a:[-.24,.42,0],b:[-.265,.13,.04],c:[-.10,.19,.22]},
    {a:[.24,.42,0],b:[.25,.13,.035],c:[.09,.07,.21]}
  ];
  else arms=[
    {a:[-.24,.42,0],b:[-.26,.12,.035],c:[-.015,-.025,.17]},
    {a:[.24,.42,0],b:[.26,.12,.035],c:[.045,-.025,.20]}
  ];
  const armGroups=[];
  arms.forEach((arm,i)=>{
    const ag=new THREE.Group();upper.add(ag);armGroups.push(ag);
    sphere(ag,cloth,arm.a,[.077,.079,.080]);
    segment(ag,cloth,arm.a,arm.b,.073,.060);
    sphere(ag,cfg.style==='polo'?skin:cloth,arm.b,[.06,.059,.06]);
    const bare=cfg.style==='polo'||cfg.style==='blouse';
    segment(ag,bare?skin:cloth,arm.b,arm.c,bare?.049:.058,bare?.034:.043);
    const hand=sphere(ag,skin,arm.c,[.041,.062,.029]);
    const dir=vector(arm.c).sub(vector(arm.b)).normalize();
    hand.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
    sphere(ag,skin,[arm.c[0]+(i===0?.029:-.029),arm.c[1]+.014,arm.c[2]+.012],[.017,.029,.018],10);
    if(!bare) {
      const cuffPos=vector(arm.c).lerp(vector(arm.b),.10);
      segment(ag,cfg.style==='jacket'?shirt:trim,cuffPos.toArray(),arm.c,.045,.043);
    }
  });
  if(cfg.gesture==='cup') {
    const ceramic=mat(0xd7c9a8,{roughness:.52});
    mesh(new THREE.CylinderGeometry(.055,.049,.112,16,1),ceramic,upper,[.008,.105,.248]);
    mesh(new THREE.TorusGeometry(.037,.009,6,16),ceramic,upper,[.068,.105,.248],[0,Math.PI/2,0]);
    mesh(new THREE.CircleGeometry(.048,16),mat(0x4e3826),upper,[.008,.162,.248],[-Math.PI/2,0,0]);
  }
  if(cfg.gesture==='book') {
    const book=new THREE.Group();book.position.set(-.005,.24,.175);book.rotation.set(.04,0,-.11);upper.add(book);
    box(book,mat(0x705a41),[0,0,0],[.205,.275,.047]);
    box(book,mat(0xe0d1af),[.006,0,.027],[.185,.254,.009]);
    box(book,mat(0x705a41),[0,0,.035],[.205,.275,.009]);
    box(book,button,[0,.06,.041],[.107,.006,.002]);
  }
  // Thin warm earrings: small enough not to distract, readable in three-quarter views.
  if(cfg.female && id!=='yuki') for(const s of [-1,1]) sphere(headPivot,button,[s*.146,-.056,.012],[.007,.011,.006],8);

  group.userData.person = { id, pose, upper, head:headPivot, arms:armGroups, baseY:hipY,
    phase:({yuki:.7,dee:2.1,martin:3.4,tomasz:4.9,carla:1.3,priya:5.7}[id]||0),
    gesture:cfg.gesture, headBaseZ:cfg.gesture==='crossed'?-.025:.01 };
  headPivot.rotation.z=group.userData.person.headBaseZ;
  return group;
}

export function animatePerson(group, time) {
  const p=group?.userData?.person;
  if(!p || !Number.isFinite(time)) return;
  const t=time+p.phase;
  p.upper.position.y=p.baseY+Math.sin(t*1.38)*.0035;
  p.upper.scale.y=1+Math.sin(t*1.38)*.0024;
  p.head.rotation.y=Math.sin(t*.37)*.055+Math.sin(t*.17)*.025;
  p.head.rotation.x=Math.sin(t*.53)*.017;
  p.head.rotation.z=p.headBaseZ+Math.sin(t*.31)*.012;
  // Restrained weight shifts and conversational gesture; no synchronized bobbing.
  if(p.gesture==='open') p.arms[0].rotation.z=Math.sin(t*.72)*.028;
  if(p.gesture==='present') p.arms[1].rotation.x=Math.sin(t*.83)*.025;
  if(p.gesture==='cup') p.arms[0].rotation.x=Math.sin(t*.41)*.008;
}
