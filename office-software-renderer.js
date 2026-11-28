/** Canvas 2D rasterisation of the actual Three.js scene. No WebGL or image impostors. */
export class SoftwareRenderer {
  constructor(THREE, canvas) {
    this.THREE=THREE;this.domElement=canvas;
    this.ctx=canvas.getContext('2d',{alpha:false,desynchronized:true});
    if(!this.ctx)throw new Error('A Canvas 2D context is unavailable.');
    this.shadowMap={enabled:false,type:0};this.outputColorSpace='';this.toneMapping=0;this.toneMappingExposure=1;
    this._ratio=1;this._width=1;this._height=1;
    this._geometries=new WeakMap();this._textures=new WeakMap();this._pool=[];this._used=0;
    this._view=new THREE.Matrix4();this._instance=new THREE.Matrix4();this._world=new THREE.Matrix4();this._inverse=new THREE.Matrix4();this._normal=new THREE.Matrix3();
    this._frustum=new THREE.Frustum();this._projectionView=new THREE.Matrix4();this._sphere=new THREE.Sphere();
    this._queue=[];this._overlays=[];this._lights=[];this._colors=new Map();this._shade={style:'',brightness:1,fog:0};
    this.info={render:{calls:0,triangles:0},memory:{geometries:0,textures:0}};
    this.isSoftwareRenderer=true;
  }
  setPixelRatio(n){this._ratio=Math.max(.5,Math.min(1,Number(n)||1));this.setSize(this._width,this._height);}
  getPixelRatio(){return this._ratio;}
  setSize(w,h,updateStyle=true){
    this._width=Math.max(1,w);this._height=Math.max(1,h);
    const resolution=Math.min(this._ratio,760/this._width,540/this._height);
    this.domElement.width=Math.round(this._width*resolution);this.domElement.height=Math.round(this._height*resolution);
    if(updateStyle){this.domElement.style.width=this._width+'px';this.domElement.style.height=this._height+'px';}
    this._w=this.domElement.width;this._h=this.domElement.height;this._hw=this._w/2;this._hh=this._h/2;
    this.ctx.imageSmoothingEnabled=true;
    this._image=this.ctx.createImageData(this._w,this._h);this._pixels=this._image.data;this._pixels32=new Uint32Array(this._pixels.buffer);this._depth=new Float32Array(this._w*this._h);
  }
  dispose(){this._pool.length=0;this._queue.length=0;this._overlays.length=0;this._geometries=new WeakMap();this._textures=new WeakMap();}

  _geometry(geo){
    const position=geo.attributes?.position;if(!position)return null;
    let result=this._geometries.get(geo);
    if(result&&result.version===position.version)return result;
    const p=position.array, stride=position.itemSize, uva=geo.attributes.uv?.array, uvStride=geo.attributes.uv?.itemSize||2;
    const indices=geo.index?.array, count=indices?indices.length:position.count;
    const faces=[],normals=[],materials=[];
    const vertex=i=>[p[i*stride],p[i*stride+1],p[i*stride+2],uva?uva[i*uvStride]:0,uva?uva[i*uvStride+1]:0];
    // Split long architectural faces. This makes painter ordering and floor UVs stable when walking close to a wall.
    function add(a,b,c,material,depth=0){
      const ab=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
      const bc=(b[0]-c[0])**2+(b[1]-c[1])**2+(b[2]-c[2])**2;
      const ca=(c[0]-a[0])**2+(c[1]-a[1])**2+(c[2]-a[2])**2;
      if(Math.max(ab,bc,ca)>12.25&&depth<10){
        let mid;
        if(ab>=bc&&ab>=ca){mid=a.map((v,i)=>(v+b[i])*.5);add(a,mid,c,material,depth+1);add(mid,b,c,material,depth+1);}
        else if(bc>=ca){mid=b.map((v,i)=>(v+c[i])*.5);add(a,b,mid,material,depth+1);add(a,mid,c,material,depth+1);}
        else{mid=c.map((v,i)=>(v+a[i])*.5);add(a,b,mid,material,depth+1);add(mid,b,c,material,depth+1);}
        return;
      }
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const length=Math.hypot(nx,ny,nz)||1;
      normals.push(nx/length,ny/length,nz/length);faces.push(...a,...b,...c);materials.push(material);
    }
    const groups=geo.groups||[];let groupIndex=0;
    const start=Math.max(0,geo.drawRange?.start||0),limit=Math.min(count,start+(Number.isFinite(geo.drawRange?.count)?geo.drawRange.count:count));
    for(let i=start;i+2<limit;i+=3){
      while(groupIndex<groups.length-1&&i>=groups[groupIndex].start+groups[groupIndex].count)groupIndex++;
      add(vertex(indices?indices[i]:i),vertex(indices?indices[i+1]:i+1),vertex(indices?indices[i+2]:i+2),groups[groupIndex]?.materialIndex||0);
    }
    result={version:position.version,faces:new Float32Array(faces),normals:new Float32Array(normals),materials:new Uint16Array(materials)};
    this._geometries.set(geo,result);this.info.memory.geometries++;return result;
  }

  _texture(texture){
    if(!texture)return null;
    const image=texture.image||texture.source?.data;
    if(!image||(image.complete===false)||!(image.width||image.videoWidth))return null;
    let cached=this._textures.get(texture);
    if(!cached||cached.version!==texture.version){
      let pattern=null;try{pattern=this.ctx.createPattern(image,'repeat');}catch{}
      cached={image,pattern,width:image.videoWidth||image.width,height:image.videoHeight||image.height,version:texture.version,pixels:null};
      try{const source=document.createElement('canvas');source.width=cached.width;source.height=cached.height;const context=source.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);cached.pixels=context.getImageData(0,0,cached.width,cached.height).data;}catch{}
      this._textures.set(texture,cached);this.info.memory.textures++;
    }
    if(texture.matrixAutoUpdate&&texture.updateMatrix)texture.updateMatrix();
    cached.matrix=texture.matrix?.elements;cached.repeat=texture.wrapS===this.THREE.RepeatWrapping||texture.wrapT===this.THREE.RepeatWrapping;
    cached.flipY=texture.flipY!==false;return cached;
  }

  _color(material,nx,ny,nz,depth){
    const c=material.color;const packed=c?c.getHex():0xffffff;
    let brightness=material.isMeshBasicMaterial||material.isLineBasicMaterial?1:.56+.13*Math.max(0,ny);
    if(!material.isMeshBasicMaterial)for(const l of this._lights)brightness+=Math.max(0,nx*l.x+ny*l.y+nz*l.z)*l.amount;
    brightness=Math.min(1.22,brightness);
    let r=((packed>>>16)&255)*brightness,g=((packed>>>8)&255)*brightness,b=(packed&255)*brightness;
    if(material.emissive&&material.emissiveIntensity){const e=material.emissive.getHex(),v=material.emissiveIntensity*.52;r+=((e>>>16)&255)*v;g+=((e>>>8)&255)*v;b+=(e&255)*v;}
    let f=0;if(this._fog){f=this._fog.exp?1-Math.exp(-this._fog.density*this._fog.density*depth*depth):(depth-this._fog.near)/(this._fog.far-this._fog.near);f=Math.max(0,Math.min(1,f));r=r*(1-f)+this._fog.r*f;g=g*(1-f)+this._fog.g*f;b=b*(1-f)+this._fog.b*f;}
    // Quantisation lets neighbouring coplanar faces share CSS colour strings.
    r=Math.max(0,Math.min(255,Math.round(r/2)*2));g=Math.max(0,Math.min(255,Math.round(g/2)*2));b=Math.max(0,Math.min(255,Math.round(b/2)*2));
    const key=(r<<16)|(g<<8)|b;let style=this._colors.get(key);if(!style){style=`rgb(${r},${g},${b})`;this._colors.set(key,style);}this._shade.style=style;this._shade.brightness=brightness;this._shade.fog=f;this._shade.packed=(255<<24)|(b<<16)|(g<<8)|r;return this._shade;
  }

  _triangle(a,b,c,material,normal,texture,renderOrder=0){
    // View vertices contain x, y, z and UV. Clip crossing triangles at the near plane.
    if(a[2]>-this._near||b[2]>-this._near||c[2]>-this._near){
      const input=[a,b,c],clipped=[];
      for(let i=0;i<3;i++){
        const p=input[i],q=input[(i+1)%3],pi=p[2]<=-this._near,qi=q[2]<=-this._near;
        if(pi)clipped.push(p);
        if(pi!==qi){const f=(-this._near-p[2])/(q[2]-p[2]);clipped.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,-this._near,p[3]+(q[3]-p[3])*f,p[4]+(q[4]-p[4])*f]);}
      }
      if(clipped.length<3)return;
      for(let i=1;i<clipped.length-1;i++)this._emit(clipped[0],clipped[i],clipped[i+1],material,normal,texture,renderOrder);
    }else this._emit(a,b,c,material,normal,texture,renderOrder);
  }
  _emit(a,b,c,material,normal,texture,renderOrder){
    const ax=this._hw+a[0]*this._fx/-a[2],ay=this._hh-a[1]*this._fy/-a[2];
    const bx=this._hw+b[0]*this._fx/-b[2],by=this._hh-b[1]*this._fy/-b[2];
    const cx=this._hw+c[0]*this._fx/-c[2],cy=this._hh-c[1]*this._fy/-c[2];
    if((ax<0&&bx<0&&cx<0)||(ax>this._w&&bx>this._w&&cx>this._w)||(ay<0&&by<0&&cy<0)||(ay>this._h&&by>this._h&&cy>this._h))return;
    const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
    if(Math.abs(area)<.035)return;
    const side=material.side||0;if(side!==this.THREE.DoubleSide&&((side===this.THREE.BackSide)?area<0:area>0))return;
    const depth=-(a[2]+b[2]+c[2])/3;if(depth>this._far)return;
    const sign=area>0?-1:1,shading=this._color(material,normal[0]*sign,normal[1]*sign,normal[2]*sign,depth);
    const command=this._pool[this._used]||(this._pool[this._used]={});this._used++;
    command.kind=0;command.depth=depth;command.order=renderOrder;command.x0=ax;command.y0=ay;command.x1=bx;command.y1=by;command.x2=cx;command.y2=cy;
    command.color=shading.style;command.packed=shading.packed;command.opacity=material.opacity===undefined?1:material.opacity;command.texture=texture;command.shade=shading.brightness;command.fog=shading.fog;
    command.z0=-a[2];command.z1=-b[2];command.z2=-c[2];command.depthWrite=material.depthWrite!==false;
    if(texture){command.u0=a[3];command.v0=a[4];command.u1=b[3];command.v1=b[4];command.u2=c[3];command.v2=c[4];}
    this._queue.push(command);
  }

  _mesh(object,worldMatrix){
    const geometry=this._geometry(object.geometry);if(!geometry)return;
    this._view.multiplyMatrices(this._camera.matrixWorldInverse,worldMatrix);const m=this._view.elements;
    this._inverse.copy(worldMatrix).invert();const inv=this._inverse.elements,cm=this._camera.matrixWorld.elements;
    const cxLocal=inv[0]*cm[12]+inv[4]*cm[13]+inv[8]*cm[14]+inv[12],cyLocal=inv[1]*cm[12]+inv[5]*cm[13]+inv[9]*cm[14]+inv[13],czLocal=inv[2]*cm[12]+inv[6]*cm[13]+inv[10]*cm[14]+inv[14];
    this._normal.getNormalMatrix(worldMatrix);const nm=this._normal.elements;
    const faces=geometry.faces,ns=geometry.normals,materials=object.material;
    const isArray=Array.isArray(materials);let previous=null,texture=null;
    const a=[0,0,0,0,0],b=[0,0,0,0,0],c=[0,0,0,0,0],normal=[0,0,0];
    for(let i=0,ni=0,fi=0;i<faces.length;i+=15,ni+=3,fi++){
      const mat=isArray?materials[geometry.materials[fi]]:materials;
      if(!mat||mat.visible===false||mat.opacity<=0)continue;
      if(mat!==previous){previous=mat;texture=this._texture(mat.map);}
      const x0=faces[i],y0=faces[i+1],z0=faces[i+2],x1=faces[i+5],y1=faces[i+6],z1=faces[i+7],x2=faces[i+10],y2=faces[i+11],z2=faces[i+12];
      const facing=ns[ni]*(cxLocal-x0)+ns[ni+1]*(cyLocal-y0)+ns[ni+2]*(czLocal-z0);
      if(mat.side!==this.THREE.DoubleSide&&((mat.side===this.THREE.BackSide)?facing>=0:facing<=0))continue;
      const az=m[2]*x0+m[6]*y0+m[10]*z0+m[14],bz=m[2]*x1+m[6]*y1+m[10]*z1+m[14],cz=m[2]*x2+m[6]*y2+m[10]*z2+m[14];
      if((az>-this._near&&bz>-this._near&&cz>-this._near)||(az<-this._far&&bz<-this._far&&cz<-this._far))continue;
      a[0]=m[0]*x0+m[4]*y0+m[8]*z0+m[12];a[1]=m[1]*x0+m[5]*y0+m[9]*z0+m[13];a[2]=az;a[3]=faces[i+3];a[4]=faces[i+4];
      b[0]=m[0]*x1+m[4]*y1+m[8]*z1+m[12];b[1]=m[1]*x1+m[5]*y1+m[9]*z1+m[13];b[2]=bz;b[3]=faces[i+8];b[4]=faces[i+9];
      c[0]=m[0]*x2+m[4]*y2+m[8]*z2+m[12];c[1]=m[1]*x2+m[5]*y2+m[9]*z2+m[13];c[2]=cz;c[3]=faces[i+13];c[4]=faces[i+14];
      const nx=nm[0]*ns[ni]+nm[3]*ns[ni+1]+nm[6]*ns[ni+2],ny=nm[1]*ns[ni]+nm[4]*ns[ni+1]+nm[7]*ns[ni+2],nz=nm[2]*ns[ni]+nm[5]*ns[ni+1]+nm[8]*ns[ni+2];
      const len=Math.hypot(nx,ny,nz)||1;
      normal[0]=nx/len;normal[1]=ny/len;normal[2]=nz/len;
      this._triangle(a,b,c,mat,normal,texture,object.renderOrder||0);
    }
  }

  _sprite(object){
    const mat=object.material;if(!mat||mat.visible===false||mat.opacity<=0)return;
    const texture=this._texture(mat.map);if(!texture)return;
    const mw=object.matrixWorld.elements,view=this._camera.matrixWorldInverse.elements;
    const x=mw[12],y=mw[13],z=mw[14];
    const vx=view[0]*x+view[4]*y+view[8]*z+view[12],vy=view[1]*x+view[5]*y+view[9]*z+view[13],vz=view[2]*x+view[6]*y+view[10]*z+view[14];
    if(vz>-this._near||vz<-this._far)return;
    const sx=Math.hypot(mw[0],mw[1],mw[2]),sy=Math.hypot(mw[4],mw[5],mw[6]);
    const w=sx*this._fx/-vz,h=sy*this._fy/-vz;
    const left=this._hw+vx*this._fx/-vz-w*(object.center?.x??.5),top=this._hh-vy*this._fy/-vz-h*(object.center?.y??.5);
    if(left>this._w||top>this._h||left+w<0||top+h<0)return;
    const item={kind:1,depth:-vz,order:object.renderOrder||0,x:left,y:top,w,h,texture,opacity:mat.opacity??1};
    (mat.depthTest===false?this._overlays:this._queue).push(item);
  }

  _line(object){
    const pos=object.geometry?.attributes?.position;if(!pos)return;
    const mat=object.material;if(!mat||mat.opacity<=0)return;
    this._view.multiplyMatrices(this._camera.matrixWorldInverse,object.matrixWorld);const m=this._view.elements,a=pos.array;
    const step=object.isLineSegments?2:1;
    for(let i=0;i<pos.count-1;i+=step){
      const v=[];for(let j=i;j<=i+1;j++){const k=j*pos.itemSize,x=a[k],y=a[k+1],z=a[k+2];v.push([m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]]);}
      if(v[0][2]>-this._near||v[1][2]>-this._near)continue;
      this._queue.push({kind:2,depth:-(v[0][2]+v[1][2])*.5,order:object.renderOrder||0,x0:this._hw+v[0][0]*this._fx/-v[0][2],y0:this._hh-v[0][1]*this._fy/-v[0][2],x1:this._hw+v[1][0]*this._fx/-v[1][2],y1:this._hh-v[1][1]*this._fy/-v[1][2],color:mat.color.getStyle(),opacity:mat.opacity??1,width:mat.linewidth||1});
    }
  }

  _paint(item){
    const c=this.ctx;c.globalAlpha=item.opacity;
    if(item.kind===1){c.drawImage(item.texture.image,item.x,item.y,item.w,item.h);return;}
    if(item.kind===2){c.strokeStyle=item.color;c.lineWidth=item.width;c.beginPath();c.moveTo(item.x0,item.y0);c.lineTo(item.x1,item.y1);c.stroke();return;}
    c.beginPath();c.moveTo(item.x0,item.y0);c.lineTo(item.x1,item.y1);c.lineTo(item.x2,item.y2);c.closePath();
    if(!item.texture){c.fillStyle=item.color;c.fill();return;}
    const tex=item.texture,tm=tex.matrix;
    let u0=item.u0,v0=item.v0,u1=item.u1,v1=item.v1,u2=item.u2,v2=item.v2;
    if(tm){const a=u0,b=v0;u0=tm[0]*a+tm[3]*b+tm[6];v0=tm[1]*a+tm[4]*b+tm[7];const d=u1,e=v1;u1=tm[0]*d+tm[3]*e+tm[6];v1=tm[1]*d+tm[4]*e+tm[7];const f=u2,g=v2;u2=tm[0]*f+tm[3]*g+tm[6];v2=tm[1]*f+tm[4]*g+tm[7];}
    u0*=tex.width;u1*=tex.width;u2*=tex.width;v0=(tex.flipY?1-v0:v0)*tex.height;v1=(tex.flipY?1-v1:v1)*tex.height;v2=(tex.flipY?1-v2:v2)*tex.height;
    const du1=u1-u0,dv1=v1-v0,du2=u2-u0,dv2=v2-v0,den=du1*dv2-du2*dv1;
    if(Math.abs(den)<1e-7){c.fillStyle=item.color;c.fill();return;}
    const dx1=item.x1-item.x0,dy1=item.y1-item.y0,dx2=item.x2-item.x0,dy2=item.y2-item.y0;
    const aa=(dx1*dv2-dx2*dv1)/den,bb=(dy1*dv2-dy2*dv1)/den,cc=(dx2*du1-dx1*du2)/den,dd=(dy2*du1-dy1*du2)/den;
    c.save();c.clip();c.transform(aa,bb,cc,dd,item.x0-aa*u0-cc*v0,item.y0-bb*u0-dd*v0);
    if(tex.repeat&&tex.pattern){c.fillStyle=tex.pattern;const minX=Math.min(u0,u1,u2)-2,minY=Math.min(v0,v1,v2)-2;c.fillRect(minX,minY,Math.max(u0,u1,u2)-minX+3,Math.max(v0,v1,v2)-minY+3);}
    else c.drawImage(tex.image,0,0);
    c.restore();
    // Keep lettering legible while still giving mapped surfaces the room's flat illumination.
    if(item.shade<.96){c.globalAlpha=item.opacity*(1-item.shade)*.48;c.fillStyle='#141c17';c.fill();}
    if(item.fog>.01){c.globalAlpha=item.opacity*item.fog;c.fillStyle=this._fog.style;c.fill();}
  }

  _raster(item,transparent=false){
    const ax=item.x0,ay=item.y0,bx=item.x1,by=item.y1,cx=item.x2,cy=item.y2;
    const minX=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxX=Math.min(this._w-1,Math.ceil(Math.max(ax,bx,cx)));
    const minY=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxY=Math.min(this._h-1,Math.ceil(Math.max(ay,by,cy)));
    if(minX>maxX||minY>maxY)return;
    const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax),ia=1/area;
    const a0=(by-cy)*ia,b0=(cx-bx)*ia,c0=(bx*cy-by*cx)*ia;
    const a1=(cy-ay)*ia,b1=(ax-cx)*ia,c1=(cx*ay-cy*ax)*ia;
    const iz0=1/item.z0,iz1=1/item.z1,iz2=1/item.z2;
    const tex=item.texture?.pixels?item.texture:null;
    let u0=0,v0=0,u1=0,v1=0,u2=0,v2=0;
    if(tex){
      u0=item.u0;v0=item.v0;u1=item.u1;v1=item.v1;u2=item.u2;v2=item.v2;
      const m=tex.matrix;
      if(m){let a=u0,b=v0;u0=m[0]*a+m[3]*b+m[6];v0=m[1]*a+m[4]*b+m[7];a=u1;b=v1;u1=m[0]*a+m[3]*b+m[6];v1=m[1]*a+m[4]*b+m[7];a=u2;b=v2;u2=m[0]*a+m[3]*b+m[6];v2=m[1]*a+m[4]*b+m[7];}
      u0*=tex.width*iz0;u1*=tex.width*iz1;u2*=tex.width*iz2;
      v0=(tex.flipY?1-v0:v0)*tex.height*iz0;v1=(tex.flipY?1-v1:v1)*tex.height*iz1;v2=(tex.flipY?1-v2:v2)*tex.height*iz2;
    }
    const depth=this._depth,px=this._pixels,px32=this._pixels32,width=this._w;
    const opaque=!transparent&&item.opacity>=.999,packed=item.packed;
    const baseR=packed&255,baseG=(packed>>>8)&255,baseB=(packed>>>16)&255;
    const fog=item.fog||0,shade=Math.min(1.15,item.shade||1),fogR=this._fog?.r||0,fogG=this._fog?.g||0,fogB=this._fog?.b||0;
    for(let y=minY;y<=maxY;y++){
      let w0=a0*(minX+.5)+b0*(y+.5)+c0,w1=a1*(minX+.5)+b1*(y+.5)+c1;
      let index=y*width+minX;
      for(let x=minX;x<=maxX;x++,index++,w0+=a0,w1+=a1){
        const w2=1-w0-w1;if(w0<-.000001||w1<-.000001||w2<-.000001)continue;
        const q=w0*iz0+w1*iz1+w2*iz2;if(q<depth[index]-1e-7)continue;
        if(!tex&&opaque){px32[index]=packed;if(item.depthWrite)depth[index]=q;continue;}
        let r=baseR,g=baseG,b=baseB,alpha=item.opacity;
        if(tex){
          let tx=Math.floor((w0*u0+w1*u1+w2*u2)/q),ty=Math.floor((w0*v0+w1*v1+w2*v2)/q);
          if(tex.repeat){tx=((tx%tex.width)+tex.width)%tex.width;ty=((ty%tex.height)+tex.height)%tex.height;}
          else{tx=Math.max(0,Math.min(tex.width-1,tx));ty=Math.max(0,Math.min(tex.height-1,ty));}
          const ti=(ty*tex.width+tx)*4,td=tex.pixels;
          alpha*=td[ti+3]/255;if(alpha<.005)continue;
          r=Math.min(255,td[ti]*shade)*(1-fog)+fogR*fog;g=Math.min(255,td[ti+1]*shade)*(1-fog)+fogG*fog;b=Math.min(255,td[ti+2]*shade)*(1-fog)+fogB*fog;
        }
        const p=index*4;
        if(alpha>=.999){px[p]=r;px[p+1]=g;px[p+2]=b;if(item.depthWrite)depth[index]=q;}
        else{const inv=1-alpha;px[p]=r*alpha+px[p]*inv;px[p+1]=g*alpha+px[p+1]*inv;px[p+2]=b*alpha+px[p+2]*inv;}
      }
    }
  }

  _rasterLine(item){
    const steps=Math.ceil(Math.max(Math.abs(item.x1-item.x0),Math.abs(item.y1-item.y0)));if(!steps||steps>4000)return;
    const match=item.color.match(/[\d.]+/g);const rgb=match&&match.length>=3?match.map(Number):[196,166,108];
    const q=1/item.depth;
    for(let i=0;i<=steps;i++){const x=Math.round(item.x0+(item.x1-item.x0)*i/steps),y=Math.round(item.y0+(item.y1-item.y0)*i/steps);if(x<0||x>=this._w||y<0||y>=this._h)continue;const n=y*this._w+x;if(q<this._depth[n]-1e-5)continue;const p=n*4;this._pixels[p]=rgb[0];this._pixels[p+1]=rgb[1];this._pixels[p+2]=rgb[2];}
  }

  render(scene,camera){
    const t0=typeof performance!=='undefined'?performance.now():0;
    scene.updateMatrixWorld();camera.updateMatrixWorld();camera.matrixWorldInverse.copy(camera.matrixWorld).invert();this._camera=camera;
    const projection=camera.projectionMatrix.elements;this._fx=this._hw*projection[0];this._fy=this._hh*projection[5];this._near=Math.max(.025,camera.near||.08);this._far=camera.far||100;
    this._projectionView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);this._frustum.setFromProjectionMatrix(this._projectionView);
    this._queue.length=0;this._overlays.length=0;this._lights.length=0;this._used=0;
    const f=scene.fog;if(f){const h=f.color.getHex();this._fog={near:f.near||0,far:f.far||100,exp:!!f.isFogExp2,density:f.density||0,r:(h>>>16)&255,g:(h>>>8)&255,b:h&255,style:f.color.getStyle()};}else this._fog=null;
    scene.traverseVisible(o=>{
      if(o.isDirectionalLight&&this._lights.length<3){const a=o.matrixWorld.elements,b=o.target?.matrixWorld.elements;let x=a[12]-(b?b[12]:0),y=a[13]-(b?b[13]:0),z=a[14]-(b?b[14]:0);const l=Math.hypot(x,y,z)||1;this._lights.push({x:x/l,y:y/l,z:z/l,amount:Math.min(.32,o.intensity*.13)});}
    });
    if(!this._lights.length)this._lights.push({x:-.4,y:.8,z:.45,amount:.36});
    const c=this.ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
    const background=scene.background?.isColor?scene.background.getHex():0xbdcbc5;
    this._pixels32.fill((255<<24)|((background&255)<<16)|(background&0xff00)|((background>>>16)&255));this._depth.fill(0);
    scene.traverseVisible(o=>{
      if(o.isSprite){this._sprite(o);return;}
      if(o.isLine){this._line(o);return;}
      if(!o.isMesh)return;
      if(o.layers&&camera.layers&&!o.layers.test(camera.layers))return;
      if(o.isInstancedMesh){
        for(let i=0;i<o.count;i++){o.getMatrixAt(i,this._instance);this._world.multiplyMatrices(o.matrixWorld,this._instance);this._mesh(o,this._world);}return;
      }
      if(o.frustumCulled!==false){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere){this._sphere.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(!this._frustum.intersectsSphere(this._sphere))return;}}
      this._mesh(o,o.matrixWorld);
    });
    const transparent=[],lines=[],sprites=[];
    // Opaque surfaces use an actual per-pixel depth buffer, including intersecting floor/rug faces.
    for(const item of this._queue){if(item.kind===1){sprites.push(item);continue;}if(item.kind===2){lines.push(item);continue;}if(item.opacity<.999||!item.depthWrite)transparent.push(item);else this._raster(item);}
    transparent.sort((a,b)=>b.depth-a.depth);for(const item of transparent)this._raster(item,true);
    for(const item of lines)this._rasterLine(item);
    c.putImageData(this._image,0,0);
    sprites.sort((a,b)=>b.depth-a.depth);for(const item of sprites)this._paint(item);
    this._overlays.sort((a,b)=>b.depth-a.depth);for(const item of this._overlays)this._paint(item);
    c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);
    this.info.render.calls=this._queue.length+this._overlays.length;this.info.render.triangles=this._used;
    this.info.render.frameMs=(typeof performance!=='undefined'?performance.now():t0)-t0;
  }
}
