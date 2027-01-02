import * as T from './three.mjs';

export function landscape(host, pins, label) {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  const canvas=renderer.domElement;
  host.prepend(canvas);
  const world=new T.Scene(), camera=new T.PerspectiveCamera(39,1,.1,140);
  world.fog=new T.FogExp2(0xb9e4ff,.018);
  world.add(new T.HemisphereLight(0xe9f6ff,0xe1ce97,1.75));
  const sun=new T.DirectionalLight(0xfff4dc,2.15);
  sun.position.set(-8,9,4);
  world.add(sun);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-12,right:12,bottom:-10,top:10,near:.1,far:38});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.026;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  let seed=42;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const box=new T.BoxGeometry(), ball=new T.SphereGeometry(1,20,14);
  const materials=new Map();
  function mesh(parent,geo,col,x,y,z,a=1,b=1,c=1){
    if(!materials.has(col)) materials.set(col,new T.MeshStandardMaterial({color:col,roughness:1}));
    const m=new T.Mesh(geo,materials.get(col));
    m.scale.set(a,b,c);m.position.set(x,y,z);parent.add(m);return m;
  }
  function group(x,y,z){
    const g=new T.Group();world.add(g);g.position.set(x,y,z);return g;
  }
  // Model the banks and the meadow on the same surface.
  const river=z=>6.8+.95*Math.sin(.6*z)-.17*z;
  const bank=(x,z)=>Math.abs(x-river(z));
  function height(x,z){
    const hill=Math.max(0,Math.min(1,(-z-3)/8));
    const y=hill*(2.3+1.24*Math.cos(.4*x+1)+.65*Math.sin(z*.83))+.55*Math.max(0,Math.min(1,Math.abs(x-1)/9-.45));
    return y*T.MathUtils.smoothstep(bank(x,z),1.05,5.6)-.23*Math.max(0,Math.min(1,(1.04-bank(x,z))*3));
  }
  const field=new T.PlaneGeometry(54,36,240,180);field.rotateX(-Math.PI/2);field.translate(0,0,-6);
  const pos=field.attributes.position,colors=[];
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    pos.setY(i,height(x,z));
    const color=new T.Color(bank(x,z)<1.15?0xccb276:0x77b437);
    color.offsetHSL(.016*Math.sin(z+x*.65),0,.045*Math.sin(x*.7-z*.5)+rand()*.018);
    colors.push(...color.toArray());
  }
  field.setAttribute('color',new T.Float32BufferAttribute(colors,3));field.computeVertexNormals();
  const land=new T.Mesh(field,new T.MeshStandardMaterial({vertexColors:true}));land.receiveShadow=true;world.add(land);
  const water=mesh(world,box,0x29bce6,0,-.118,-6,54,.05,36);
  water.material.roughness=.28;
  const shine=[];
  for(let i=0;i<76;i++){
    const z=rand()*19-12;
    shine.push(mesh(world,box,0x97edff,river(z)+rand()*1.3-.65,-.089,z,.12+rand()*.33,.006,.021));
    const x=river(z)+(i%2?1:-1)*(1.09+rand()*.25),r=.05+rand()*.13;
    mesh(world,ball,i%3?0xada691:0x787981,x,height(x,z),z,r,r*.8,r*.8);
  }
  for(let i=0;i<44;i++){
    const x=rand()*32-15,z=-5.2-rand()*10;
    if(bank(x,z)<1.6)continue;
    const tree=group(x,height(x,z)-.08,z),size=.54+rand()*.68;
    tree.scale.setScalar(size);
    mesh(tree,box,0x703b1c,0,.5,0,.15,1,.15);
    for(let j=0;j<4;j++)mesh(tree,new T.ConeGeometry(.69-j*.113,1.29,9),[0x166c49,0x208349,0x319949,0x55aa42][j],0,.99+j*.419,0);
  }
  const blade=new T.ConeGeometry(1,1,3),dummy=new T.Object3D();
  const grass=new T.InstancedMesh(blade,new T.MeshLambertMaterial(),29000);
  for(let i=0;i<grass.count;i++){
    const x=rand()*38-19,z=rand()*23-16,h=.04+rand()*.13;
    dummy.position.set(x,bank(x,z)<1.1?-1:height(x,z)+h*.32,z);dummy.rotation.z=rand()-.6;dummy.scale.set(.012,h*.62,.012);
    dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);
    grass.setColorAt(i,new T.Color().setHSL(.195+rand()*.07,.48,.24+rand()*.3));
  }
  world.add(grass);
  function shade(x,z,r){
    for(let j=1;j<=3;j++){
      const s=new T.Mesh(new T.CircleGeometry(r*(1+j*.12),40),new T.MeshBasicMaterial({color:0x263318,transparent:true,opacity:.23,depthWrite:false}));
      s.position.set(x+r*.36,j*.004,z-r*.15);s.rotation.x=-Math.PI/2;world.add(s);
    }
  }
  function ger(x,z,size){
    const g=group(x,0,z);g.scale.setScalar(size);g.rotation.y=-.08;
    const wood=0xce4612,blue=0x045ab0,gold=0xffb72c;
    function ring(top,bottom,h,y,col){
      return mesh(g,new T.CylinderGeometry(top,bottom,h,72),col,0,y,0);
    }
    shade(x,z,size*2.15);
    ring(2.26,2.28,.18,.09,0x754629);
    ring(2.21,2.2,1.57,.94,0xfff6df);
    ring(.62,2.26,.78,2.1,0xfff9eb);
    for(const y of [.26,.82,1.51,1.7]) ring(2.227,2.227,.046,y,blue);
    ring(.66,.74,.09,2.48,wood);ring(.56,.6,.06,2.55,blue);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      const rope=mesh(g,box,0xb59a71,1.44*Math.sin(a),2.11,1.44*Math.cos(a),.023,.022,1.82);
      rope.rotation.order='YXZ';rope.rotation.set(.446,a,0);
    }
    mesh(g,new T.CylinderGeometry(.081,.096,1.23),0x53423b,.36,2.86,.29);
    mesh(g,box,wood,0,.91,2.19,1.12,1.74,.15);
    mesh(g,box,blue,0,1.81,2.19,1.32,.13,.27);
    mesh(g,box,0xab6131,0,.1,2.46,1.25,.18,.48);
    for(const x of [-.23,.23])for(const y of [.48,1.24]){
      mesh(g,box,gold,x,y,2.28,.41,.68,.03);
      mesh(g,box,blue,x,y,2.31,.35,.62,.03);
      for(const [w,c,z] of [[.22,gold,2.34],[.14,wood,2.36],[.07,gold,2.38]])
        mesh(g,box,c,x,y,z,w,w,.02).rotation.z=.785;
    }
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6;
      const trim=mesh(g,box,0xffad25,.728*Math.sin(a),2.469,.728*Math.cos(a),.069,.021,.147);
      trim.rotation.order='YXZ';trim.rotation.set(.446,a,0);
    }
    return g;
  }
  const home=ger(1.3,0,1);
  function horse(x,z,turn,coat){
    const h=group(x,height(x,z),z);h.rotation.y=turn;shade(x,z,.76);
    const dark=0x321b14;
    mesh(h,ball,coat,0,1.04,0,.77,.37,.31);
    mesh(h,ball,coat,-.48,1.06,0,.38,.37,.315);
    mesh(h,ball,coat,.55,1.44,0,.236,.588,.212).rotation.z=-.43;
    mesh(h,ball,dark,.42,1.55,0,.17,.56,.185).rotation.z=-.39;
    mesh(h,ball,coat,.86,1.86,0,.41,.194,.166).rotation.z=-.55;
    mesh(h,ball,0x4b291e,1.14,1.68,0,.158,.141,.152);
    for(const side of [-1,1]){
      mesh(h,ball,dark,.86,1.92,.151*side,.034,.039,.026);
      mesh(h,new T.ConeGeometry(.068,.235,8),coat,.68,2.114,.088*side);
      for(const end of [-1,1]){
        const xx=end*.51+.055*side;
        mesh(h,ball,coat,xx,.71,.165*side,.126,.399,.107);
        mesh(h,box,dark,xx,.296,.165*side,.107,.55,.095);
        mesh(h,box,0x281913,xx+.018,.071,.165*side,.143,.134,.124);
      }
    }
    mesh(h,ball,dark,-.902,.75,0,.114,.59,.082).rotation.z=-.27;
    mesh(h,box,0xb0231b,0,1.27,0,.58,.14,.65);
    mesh(h,ball,0x542718,0,1.385,0,.31,.109,.245);
  }
  horse(5.01,-1.83,2.73,0x974221);
  horse(-4.18,1.23,.31,0xb5602c);
  const cart=group(4.62,1e-2,1.49);cart.rotation.y=.48;
  for(const s of [-1,1]){
    const wheel=group(0,0,0);cart.add(wheel);wheel.position.set(s*.58,.46,0);
    mesh(wheel,new T.TorusGeometry(.43,.052,8,30),0x733411,0,0,0).rotation.y=Math.PI/2;
    for(let j=0;j<6;j++)mesh(wheel,box,0xa35120,0,0,0,.049,.85,.043).rotation.x=j*Math.PI/6;
    mesh(cart,box,0x9c4914,s*.35,.4,.86,.074,.081,2.47).rotation.x=.23;
  }
  for(let j=0;j<6;j++)mesh(cart,box,0xe1943e,0,.55,j*.21-.58,1,.09,.197);
  mesh(cart,new T.CylinderGeometry(.32,.31,.6,28),0x1385cf,0,.9,0);
  mesh(cart,new T.CylinderGeometry(.34,.34,.049,28),0x1a4f86,0,1.2,0);

  const flock=[];
  for(let i=0;i<10;i++){
    const x=-1.25-(i%4)*1.06+rand()*.29,z=2.69-Math.floor(i/4)*2-rand()*.93;
    const g=group(x,height(x,z),z);g.rotation.y=rand()*5;
    shade(x,z,.41);flock.push(g);
    mesh(g,ball,0xfff3db,0,.43,0,.46,.29,.27);
    for(let j=0;j<6;j++)mesh(g,ball,0xfff3db,(j%3-1)*.216,.558,j<3?.105:-.105,.196,.174,.173);
    const head=mesh(g,ball,0x412e20,.41,.45,0,.16,.2,.14);
    for(const side of [-1,1]){
      mesh(g,ball,0x271e15,.36,.57,.15*side,.07,.046,.1);
      for(const l of [-1,1])mesh(g,box,0x372819,.24*l,.16,.125*side,.063,.32,.061);
    }
    g.userData.head=head;
  }
  // A curved track worn into the meadow.
  for(let i=0;i<38;i++){
    const z=2.5+i*.15;
    mesh(world,ball,0xe2b46a,1.07+.055*(z-2.5)**2,.012,z,.53+.07*rand(),.055,.27);
  }
  world.traverse(m=>{
    if(m.isMesh&&!m.isInstancedMesh&&m!==land&&m!==water&&m.material.isMeshStandardMaterial){
      m.castShadow=true;m.receiveShadow=true;
    }
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=0,goal=0,last,startX,active=false,frame,zoom=false;
  const control=document.createElement('button');
  control.className='orbit';control.textContent='⟳ '+label;host.append(control);
  control.onclick=()=>{zoom=!zoom;goal=zoom?-.62:0;draw(performance.now())};
  canvas.onpointerdown=e=>{startX=last=e.clientX;canvas.setPointerCapture(e.pointerId)};
  const ray=new T.Raycaster();
  canvas.onpointerup=e=>{
    if(Math.abs(e.clientX-startX)>6)return;
    const rect=canvas.getBoundingClientRect();
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera);
    if(ray.intersectObjects(flock,true).length)pins[1].click();
    else if(ray.intersectObject(home,true).length)pins[0].click();
  };
  canvas.onlostpointercapture=()=>last=undefined;
  canvas.onpointermove=e=>{
    if(last===undefined)return;
    goal=T.MathUtils.clamp(goal+(last-e.clientX)*.005,-1.15,1.15);last=e.clientX;
    if(reduced.matches)draw(0);
  };
  const targets=[new T.Vector3(1.3,3.92,0),new T.Vector3(-1.62,1.54,1.2)];
  function draw(ms){
    cancelAnimationFrame(frame);
    if(document.body.classList.contains("playing")){frame=requestAnimationFrame(draw);return}
    if(!reduced.matches && ms>0 && ms-(draw.last||0)<33 && active){frame=requestAnimationFrame(draw);return}
    draw.last=ms;
    const t=reduced.matches?0:ms*.001;
    yaw+=(goal-yaw)*(reduced.matches?1:.085);
    const mobile=innerWidth<=800,r=mobile?17.4:11.7;
    camera.position.set(1.3+Math.sin(yaw)*r,4.42,Math.cos(yaw)*r);
    camera.lookAt(1.3,1.55,0);
    camera.setViewOffset(canvas.clientWidth,canvas.clientHeight,0,-canvas.clientHeight*(mobile?.058:.14),canvas.clientWidth,canvas.clientHeight);
    flock.forEach((g,i)=>g.userData.head.position.y=.44+.13*Math.sin(t*1.4+i));

    shine.forEach((m,i)=>m.scale.x=.19+.12*Math.sin(t*1.7+i));
    renderer.render(world,camera);
    targets.forEach((v,i)=>{
      const p=v.clone().project(camera);
      pins[i].style.left=(T.MathUtils.clamp(p.x,mobile?-.66:-.82,mobile?.66:.82)+1)*50+'%';pins[i].style.top=(1-p.y)*50+'%';
      pins[i].hidden=Math.abs(p.x)>(mobile?1.18:.9)||Math.abs(p.y)>.85;
    });
    if(active&&!reduced.matches)frame=requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>{
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();draw(0);
  }).observe(host);
  new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)draw(performance.now())}).observe(host);
  reduced.onchange=()=>draw(0);
}
