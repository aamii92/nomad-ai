import * as T from './three.mjs';

export function landscape(host, pins, label) {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  const canvas=renderer.domElement;
  host.prepend(canvas);
  const world=new T.Scene(), camera=new T.PerspectiveCamera(39,1,.1,140);
  world.fog=new T.FogExp2(0xfee1b4,.023);
  world.add(new T.HemisphereLight(0xfff8ee,0xaca582,1.65));
  const sun=new T.DirectionalLight(0xffdfae,2.25);
  sun.position.set(-8,9,4);
  world.add(sun);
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
  // Layered ridgelines and foothills.
  for(let i=0;i<5;i++){
    const g=new T.PlaneGeometry(180,1,330,1),v=g.attributes.position;
    for(let j=0;j<v.count;j++){
      const x=v.getX(j);
      v.setY(j,v.getY(j)<0?-5: (1-i*.19)*(7+2*Math.sin(x*.14+i*5)+1.3*Math.sin(x*.35+i)+rand()*.47));
      v.setZ(j,Math.cos(x*.3)*2);
    }
    g.computeVertexNormals();
    mesh(world,g,[0x536880,0x526577,0x465f65,0x627954,0x85984f][i],0,0,-54+i*10);
  }
  mesh(world,box,0x8b963e,0,-.06,0,150,.1,140);
  const blade=new T.ConeGeometry(1,1,3),dummy=new T.Object3D();
  const grass=new T.InstancedMesh(blade,new T.MeshLambertMaterial(),29000);
  for(let i=0;i<grass.count;i++){
    const x=rand()*38-19,z=rand()*23-16,h=.04+rand()*.2;
    dummy.position.set(x,h*.36,z);dummy.rotation.z=rand()-.6;dummy.scale.set(.025,h,.025);
    dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);
    grass.setColorAt(i,new T.Color().setHSL(.16+rand()*.09,.48,.24+rand()*.3));
  }
  world.add(grass);
  function shade(x,z,r){
    for(let j=1;j<=3;j++){
      const s=new T.Mesh(new T.CircleGeometry(r*(1+j*.12),40),new T.MeshBasicMaterial({color:0x263318,transparent:true,opacity:.23,depthWrite:false}));
      s.position.set(x+r*.36,j*.004,z-r*.15);s.rotation.x=-Math.PI/2;world.add(s);
    }
  }
  function ger(x,z,size){
    const g=group(x,0,z);g.scale.setScalar(size);g.rotation.y=-.32;
    const wood=0x9c371c,blue=0x125062,gold=0xf8aa3e;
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
    return g;
  }
  const home=ger(1.3,0,1);ger(-5,-6,.67);ger(7,-8,.58);
  const flock=[];
  for(let i=0;i<13;i++){
    const x=i<5?-1.3-i*.78:4.6+rand()*3,z=i<5?3.25-rand()*2:rand()*6-3;
    const g=group(x,0,z);g.rotation.y=rand()*5;
    shade(x,z,.41);flock.push(g);
    mesh(g,ball,0xfff3db,0,.43,0,.46,.29,.27);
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
    mesh(world,ball,0xb39658,.49+.055*(z-2.5)**2,.012,z,.53+.07*rand(),.055,.27);
  }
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
  const targets=[new T.Vector3(1.3,2.7,0),new T.Vector3(-.68,1,3)];
  function draw(ms){
    cancelAnimationFrame(frame);
    if(document.body.classList.contains("playing")){frame=requestAnimationFrame(draw);return}
    if(!reduced.matches && ms>0 && ms-(draw.last||0)<33 && active){frame=requestAnimationFrame(draw);return}
    draw.last=ms;
    const t=reduced.matches?0:ms*.001;
    yaw+=(goal-yaw)*(reduced.matches?1:.085);
    const mobile=innerWidth<=800,r=mobile?13:10;
    camera.position.set(1.3+Math.sin(yaw)*r,3.25,Math.cos(yaw)*r);
    camera.lookAt(1.3,1.55,0);
    camera.setViewOffset(canvas.clientWidth,canvas.clientHeight,mobile?0:-canvas.clientWidth*.18,mobile?-canvas.clientHeight*.08:0,canvas.clientWidth,canvas.clientHeight);
    flock.forEach((g,i)=>g.userData.head.position.y=.44+.13*Math.sin(t*1.4+i));

    renderer.render(world,camera);
    targets.forEach((v,i)=>{
      const p=v.clone().project(camera);
      pins[i].style.left=(p.x+1)*50+'%';pins[i].style.top=(1-p.y)*50+'%';
      pins[i].hidden=Math.abs(p.x)>(mobile?.69:.82)||Math.abs(p.y)>.85||(!mobile&&p.x<-.23);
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
