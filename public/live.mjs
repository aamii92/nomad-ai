import * as T from './three.mjs';
import {createFlock,moveFlock} from './flock.mjs';
const clamp=T.MathUtils.clamp,PI=Math.PI;
export function live(root,herd,t,finish){
 const renderer=new T.WebGLRenderer({antialias:true});
 const canvas=renderer.domElement;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.035,130);
 scene.background=new T.Color(0x9ed1e2);
 scene.fog=new T.Fog(0xffe8bf,18,62);
 const sky=new T.HemisphereLight(0xfff5de,0xc2a785,1.7);
 const sun=new T.DirectionalLight(0xffe6b5,2.1);
 sun.position.set(-6,9,5);scene.add(sky,sun);
 const box=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,16,12),cyl=new T.CylinderGeometry(1,1,1,40);
 const mats=new Map();
 function shape(p,g,c,x,y,z,a=1,b=1,d=1){
   if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,side:T.DoubleSide}));
   const m=new T.Mesh(g,mats.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m);return m;
 }
 function group(p,x=0,y=0,z=0){
   const g=new T.Group();p.add(g);g.position.set(x,y,z);return g;
 }
 const wood=0x823817,red=0xb64120,gold=0xf3ab38,teal=0x116260,dark=0x332724,cream=0xffebbc;
 function rod(p,c,a,b,r){
   const from=new T.Vector3(...a),to=new T.Vector3(...b),delta=to.clone().sub(from);
   const m=shape(p,cyl,c,0,0,0,r,delta.length(),r);
   m.position.lerpVectors(from,to,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return m;
 }
 function diamond(p,x,y,z,r){
   for(const [i,c] of [gold,teal,cream,red].entries())
     shape(p,box,c,x,y,z+i*.009,r*(1-i*.23),r*(1-i*.23),.02).rotation.z=PI/4;
 }
 function shadow(p,r){
   const s=shape(p,sphere,0x55492b,0,.019,0,r,.015,r*.59);
   s.material.transparent=true;s.material.opacity=.34;s.material.depthWrite=false;
 }
 function ui(cls,txt){
   const e=document.createElement('div');e.className=cls;e.textContent=txt;root.append(e);return e;
 }
 root.prepend(canvas);
 const help=ui('hint',''),count=ui('score',''),keys=new Set();
 help.setAttribute('role','status');
 const action=document.createElement('button');action.className='act';root.append(action);
 let dirty=true,frame,last=0,over=false,mobile=false,update,disposed=false;
 const events=new AbortController(),on=(el,k,f)=>el.addEventListener(k,f,{signal:events.signal});
 function win(msg){
   over=true;help.hidden=false;help.textContent=t(msg);action.hidden=false;action.textContent=t('Дуусгах ✓|Finish ✓');action.onclick=finish;
 }
 function outside(){
   shape(scene,box,0x8fa14a,0,-.08,0,140,.16,140);
   let seed=11;
   const rand=()=> (seed=seed*16807%2147483647)/2147483647;
   for(let i=0;i<36;i++){
     const h=3+rand()*9;
     shape(scene,new T.ConeGeometry(8+rand()*8,h,9),i%2?0x658373:0x74908b,rand()*96-48,h*.5,-17-rand()*30);
   }
   const grass=new T.InstancedMesh(new T.ConeGeometry(.024,.18,3),new T.MeshLambertMaterial(),5200);
   const tmp=new T.Object3D();
   for(let i=0;i<grass.count;i++){
     tmp.position.set(rand()*32-16,.048,rand()*30-20);tmp.rotation.z=rand()-.5;
     tmp.scale.y=.5+rand();tmp.updateMatrix();grass.setMatrixAt(i,tmp.matrix);
     grass.setColorAt(i,new T.Color().setHSL(.18+rand()*.06,.46,.22+rand()*.26));
   }
   scene.add(grass);
 }
 outside();
 function pasture(){
   action.hidden=true;
   const flock=createFlock(),player={x:0,z:5.7};
   const fence=(x,z,X,Z)=>{
     const n=Math.ceil(Math.hypot(x-X,z-Z)/1.3);
     for(let i=0;i<=n;i++)shape(scene,cyl,wood,x+(X-x)*i/n,.58,z+(Z-z)*i/n,.073,1.16,.073);
     for(const y of [.4,.9])rod(scene,0xb5793b,[x,y,z],[X,y,Z],.075);
   };
   fence(-4,-10,4,-10);for(const s of [-1,1]){
     fence(s*4,-10,s*4,-6);fence(s*4,-6,s*2.5,-6);
     shape(scene,cyl,wood,s*2.5,1.05,-6,.075,2.1,.075);
     shape(scene,box,0xf2952a,s*2.5+.38,1.87,-6,.76,.46,.055);
   }
   for(let i=0;i<3;i++){
     const x=6+i*3,z=-13-i*2;
     shape(scene,cyl,cream,x,.76,z,2,1.5,2);
     shape(scene,new T.CylinderGeometry(.44,2.08,.83,40),0xfff6e2,x,1.91,z);
     shape(scene,box,red,x,.78,z+2,.76,1.56,.08);
     shape(scene,cyl,teal,x,1.39,z,2.03,.06,2.03);
   }
   help.textContent=t('Араас нь ойртож, хоёр тугийн завсраар туугаарай.|Approach from behind and guide them between the flags.');
   const hint=ui('steer',t('WASD · ↑ ↓ ← → · Эсвэл чирж явна|WASD · Arrow keys · Or drag to walk'));
   const stick=ui('stick','');stick.innerHTML='<i></i>';
   const avatar=group(scene);shadow(avatar,.49);
   shape(avatar,new T.CylinderGeometry(.235,.39,.97,16),0x145681,0,.84,0);
   shape(avatar,cyl,gold,0,.95,0,.301,.13,.301);
   shape(avatar,sphere,0xbe7845,0,1.48,0,.215,.25,.205);
   shape(avatar,cyl,dark,0,1.66,0,.335,.077,.335);
   shape(avatar,sphere,red,0,1.73,0,.219,.146,.219);
   shape(avatar,sphere,gold,0,1.9,0,.052,.063,.052);
   const boots=[];
   for(const s of [-1,1]){
     boots.push(shape(avatar,box,dark,s*.15,.2,0,.18,.4,.28));
     rod(avatar,0x145681,[s*.22,1.21,0],[s*.44,.81,0],.108);
   }
   rod(avatar,wood,[.45,.05,-.26],[.45,1.73,.12],.026);
   const models=flock.map((a,i)=>{
     const g=group(scene);shadow(g,.59);
     const wool=i===2?0xc6a17c:0xf6eee0;
     shape(g,sphere,wool,0,.49,0,.35,.32,.56);
     for(let j=0;j<6;j++)shape(g,sphere,wool,(j%2-.5)*.28,.64,(Math.floor(j/2)-1)*.26,.209,.195,.238);
     const head=group(g,0,.59,-.49);
     shape(head,sphere,dark,0,0,0,.183,.22,.219);
     const legs=[];
     for(const s of [-1,1]){
       shape(head,sphere,dark,s*.2,.1,0,.116,.055,.072);
       shape(head,sphere,cream,s*.13,.03,-.14,.029,.029,.029);
       for(const l of [-1,1])legs.push(shape(g,cyl,dark,s*.17,.17,l*.31,.047,.34,.047));
     }
     return {g,head,legs};
   });
   let origin,dx=0,dz=0,walk=0;
   const stop=()=>{origin=null;dx=dz=0;stick.firstChild.style.transform='none'};
   on(window,'blur',()=>{keys.clear();stop()});
   on(window,'keydown',e=>{
     if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){
       e.preventDefault();keys.add(e.code);
     }
   });
   on(window,'keyup',e=>keys.delete(e.code));
   for(const pad of [canvas,stick]){
     on(pad,'pointerdown',e=>{
       const rect=stick.getBoundingClientRect();
       origin=pad===stick?[rect.x+rect.width/2,rect.y+rect.height/2]:[e.clientX,e.clientY];
       pad.setPointerCapture(e.pointerId);drag(e);
     });
     function drag(e){
       if(!origin)return;
       dx=(e.clientX-origin[0])/32;dz=(e.clientY-origin[1])/32;
       const n=Math.max(1,Math.hypot(dx,dz));dx/=n;dz/=n;
       stick.firstChild.style.transform='translate('+dx*28+'px,'+dz*28+'px)';
     }
     on(pad,'pointermove',drag);on(pad,'lostpointercapture',stop);
   }
   const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
   let previous=-1;
   return (dt,time)=>{
     const x=dx+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft');
     const z=dz+pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp');
     const speed=Math.hypot(x,z),step=dt*2.65/Math.max(1,speed);
     if(speed&&!over){
       player.x=clamp(player.x+x*step,-6,6);player.z=clamp(player.z+z*step,-5.45,8);
       walk+=dt*10;avatar.rotation.y=Math.atan2(-x,-z);
       hint.hidden=true;if(!over)help.hidden=true;
     }
     avatar.position.set(player.x,0,player.z);
     boots.forEach((leg,i)=>leg.rotation.x=speed?Math.sin(walk+i*PI)*.58:0);
     moveFlock(flock,player,dt);
     let n=0;
     flock.forEach((a,i)=>{
       const {g,head,legs}=models[i];
       if(a.home){n++;a.x+=(a.tx-a.x)*dt*3;a.z+=(a.tz-a.z)*dt*3}
       const v=Math.hypot(a.vx,a.vz);
       g.position.set(a.x,Math.abs(Math.sin(time*9+i))*.035*Math.min(1,v),a.z);
       if(v>.14)g.rotation.y=Math.atan2(-a.vx,-a.vz);
       head.rotation.x=v>.2?0:-.56+.21*Math.sin(time*2+i);
       legs.forEach((l,j)=>l.rotation.x=Math.min(1,v)*Math.sin(time*11+i+(j===1||j===2?PI:0))*.48);
     });
     if(previous!==n){
       previous=n;count.textContent=t('Хотонд   |In pen   ')+n+' / 6';
       if(n===6){stick.hidden=true;win('Зургаан хонь бүрэн ирлээ. Сүргийн захыг ажиглаж туугаарай.|All six are safe. Watch the edges of the flock.')}
     }
     const focus=over?-7:player.z-2.8;
     cam.position.set(player.x*.66,mobile?9:6.1,focus+(mobile?9:7.3));
     cam.lookAt(player.x*.62,.2,focus);
   };
 }
 function visit(){
   const wall=new T.CylinderGeometry(4,4,2.55,80,1,true,.226,2*PI-.452);
   shape(scene,wall,0xffedd1,0,1.28,0);
   shape(scene,new T.CylinderGeometry(.85,4.08,1.44,80,1,true),0xffedcb,0,3.26,0);
   shape(scene,cyl,0x91532d,0,.1,0,4,.19,4);
   for(const y of [.32,1.3,2.4])shape(scene,new T.CylinderGeometry(4.02,4.02,.088,80,1,true,.226,2*PI-.452),teal,0,y,0);
   const ring=(r,y,c,w)=>{shape(scene,new T.TorusGeometry(r,w,8,60),c,0,y,0).rotation.x=PI/2};
   ring(.82,3.97,red,.12);ring(.59,3.97,gold,.046);ring(3.95,2.54,wood,.07);
   const pt=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)];
   for(let i=0;i<56;i++){
     const a=i*PI/28;
     rod(scene,i%2?red:wood,pt(a,.82,3.95),pt(a,3.94,2.5),.048);
     if(i%7===0)rod(scene,gold,[0,3.99,0],pt(a,.83,3.99),.034);
     if(i<5||i>51)continue;
     for(const k of [-1,1])rod(scene,0x995124,pt(a-k*.31,3.97,.24),pt(a+k*.31,3.97,2.52),.024);
   }
   for(const s of [-1,1]){
     shape(scene,box,red,.95*s,1.3,3.91,.17,2.6,.24);
     shape(scene,cyl,red,.76*s,2.03,0,.088,3.82,.088);
     for(const y of [.42,1.75,3.63])shape(scene,cyl,gold,.76*s,y,0,.097,.096,.097);
   }
   shape(scene,box,teal,0,2.49,3.91,2.3,.23,.32);
   shape(scene,box,wood,0,.19,3.91,1.98,.22,.32);
   const door=group(scene,-.865,.3,3.99);
   shape(door,box,red,.865,1.04,0,1.73,2.1,.12);
   for(const x of [.47,1.26])for(const y of [.54,1.54]){
     shape(door,box,gold,x,y,.073,.707,.91,.025);
     shape(door,box,teal,x,y,.098,.64,.84,.027);
     diamond(door,x,y,.126,.394);
   }
   shape(door,sphere,gold,1.58,1.04,.17,.076,.076,.076);
   const room=group(scene);
   // Woven floor rug, painted chests, low beds and central hearth.
   for(const [i,col] of [red,gold,teal,cream,0x9f3725].entries())
     shape(room,box,col,0,.21+i*.008,0,5.48-i*.21,.012,4.84-i*.21);
   for(let i=-3;i<=3;i++)for(const s of [-1,1]){
     const motif=group(room,i*.62,.254,s*1.69);motif.rotation.x=-PI/2;diamond(motif,0,0,0,.33);
   }
   for(const s of [-1,1]){
     shape(room,box,wood,3*s,.47,0,1.03,.49,3.1);
     shape(room,box,teal,3*s,.78,0,1.1,.15,3.15);
     shape(room,box,gold,3*s,.9,-1.1,.99,.16,.68);
     const chest=group(room,1.13*s,.66,-2.94);
     shape(chest,box,red,0,0,0,1.98,.91,.78);
     shape(chest,box,wood,0,.49,0,2.08,.09,.84);
     for(const x of [-.48,.48]){
       shape(chest,box,gold,x,0,.4,.86,.74,.02);
       shape(chest,box,0x953f20,x,0,.42,.79,.68,.02);
       diamond(chest,x,0,.445,.42);
     }
   }
   shape(room,box,dark,0,.65,0,1.07,.76,.86);
   shape(room,box,0xea6a25,0,.62,.44,.56,.29,.035);
   shape(room,cyl,dark,0,2.73,-.2,.103,3.52,.103);
   shape(room,sphere,0x45484b,0,1.11,.14,.32,.22,.29);
   shape(room,cyl,0x2b3135,0,1.34,.14,.2,.065,.2);
   const seat=group(room,-1.86,.36,1.09);
   shape(seat,box,0x124540,0,0,0,1.15,.24,.99);
   shape(seat,box,gold,0,.13,0,1.05,.028,.88);
   shape(seat,box,teal,0,.16,0,.97,.03,.8);
   const table=group(room,-1.66,.62,-.49);
   shape(table,box,0xa34920,0,0,0,1.38,.13,.82);
   for(const x of [-.54,.54])shape(table,box,wood,x,-.18,0,.12,.4,.65);
   const bowl=group(room,-1.66,.72,-.34);
   shape(bowl,new T.CylinderGeometry(.238,.104,.166,36),0xfff6dd,0,.082,0);
   shape(bowl,cyl,0xac7347,0,.167,0,.221,.009,.221);
   shape(bowl,cyl,0x255593,0,.115,0,.203,.027,.203);
   const lamp=new T.PointLight(0xffd792,12,8);lamp.position.set(-1,2.54,1);scene.add(lamp);
   const marker=ui('target','◎');
   let state=0,elapsed=0,pan=0,drag,selected,look=new T.Vector3(),eye=new T.Vector3();
   const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
   const steps=[
     ['Эзэн таныг урьж байна. Хаалган дээр дараарай.|You are invited. Tap the door.','Хаалга нээх|Open door',door],
     ['Босгон дээр гишгэлгүй давж ороорой.|Step over the threshold without stepping on it.','Босго давах|Step inside',null],
     ['“Сайн байна уу?” Зүүн талд харагдах ногоон олбогт морилно уу. Чирж эргэн хараарай.|Welcome! Take the green cushion on your left. Drag to look around.','Олбогт суух|Take a seat',seat],
     ['Эзэн цай барилаа. Аяган дээр дарж хоёр гараараа аваарай.|Tea is offered. Tap the bowl to take it with both hands.','Цай авах|Accept tea',bowl]
   ];
   function show(){
     const [msg,verb,obj]=steps[state];selected=obj;help.textContent=t(msg);action.textContent=t(verb);
     count.textContent=t('Гэрт зочлох  |Ger visit  ')+(state+1)+' / 4';
     action.hidden=false;marker.hidden=!obj;
   }
   function advance(){
     if(action.hidden||over)return;
     dirty=true;state++;elapsed=0;pan=0;action.hidden=true;marker.hidden=true;
   }
   action.onclick=advance;show();
   on(canvas,'pointerdown',e=>{drag=[e.clientX,e.clientY,pan];canvas.setPointerCapture(e.pointerId)});
   on(canvas,'pointermove',e=>{if(drag)dirty=true;if(drag&&state>=2)pan=clamp(drag[2]+(e.clientX-drag[0])*.005,-1.48,1.48)});
   on(canvas,'pointerup',e=>{
     if(!drag)return;
     const moved=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null;
     if(moved>8||action.hidden||over)return;
     const ray=new T.Raycaster();
     ray.setFromCamera({x:2*e.clientX/canvas.clientWidth-1,y:1-2*e.clientY/canvas.clientHeight},cam);
     if(!selected||ray.intersectObject(selected,true).length)advance();
     else help.textContent=t('◎ тэмдэгтэй зүйл дээр дараарай.|Tap the object marked ◎.');
   });
   on(canvas,'pointercancel',()=>drag=null);
   const mix=(a,b,k)=>a+(b-a)*k;
   return (dt)=>{
     elapsed+=dt;
     const k=reduced?1:T.MathUtils.smoothstep(elapsed,0,state===2?1.7:1.03);
     door.rotation.y=state===0?0:-1.68*(state===1?k:1);
     const distance=mobile?9.1:8.1;
     if(state<2){
       eye.set(0,1.6,state===0?distance:mix(distance,5.23,k));look.set(0,1.47,3);
     }else if(state===2){
       eye.set(-.12*k,1.65+.13*Math.sin(k*PI),mix(5.23,2.83,k));
       look.set((mobile?-2.28:-1.06)*k,1.36-.42*k,0);
     }else{
       const f=state===3?k:1;
       eye.set(mix(-.12,-1.85,f),mix(1.65,1.38,f),mix(2.83,1.16,f));
       look.set(mix(mobile?-2.28:-1.06,-1.55,f),.94,-.4*f);
       if(state===4)bowl.position.set(-1.66-.04*k,.72+.42*k,-.34+.85*k);
     }
     cam.position.copy(eye);cam.lookAt(look);cam.rotateY(pan);cam.updateMatrixWorld();
     if(k===1&&action.hidden){
       if(state<4)show();
       else win('Цайг хүндэтгэн авлаа. Айл бүрийн ёс өөр тул эзний урилгыг дагаарай.|Tea accepted. Customs vary. Follow your host’s invitation.');
     }
     if(!marker.hidden){
       const v=new T.Box3().setFromObject(selected).getCenter(new T.Vector3()).project(cam);
       marker.style.left=(1+v.x)*50+'%';marker.style.top=(1-v.y)*50+'%';
       marker.style.visibility=v.z>1?'hidden':'visible';
     }
   };
 }
 update=herd?pasture():visit();
 function resize(){
   dirty=true;const w=root.clientWidth,h=root.clientHeight;mobile=w/h<1;
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.35,1150/Math.max(w,h)));renderer.setSize(w,h,false);
   cam.aspect=w/h;cam.fov=mobile?64:54;cam.updateProjectionMatrix();
 }
 resize();on(window,'resize',resize);
 let clock=0;
 function tick(ms){
   if(disposed)return;
   const dt=last?Math.min(.5,(ms-last)/1000):0;last=ms;clock+=dt;
   if(dirty||(!over&&(herd||action.hidden))){
     dirty=false;const steps=herd?Math.max(1,Math.ceil(dt*45)):1;for(let i=0;i<steps;i++)update(dt/steps,clock);renderer.render(scene,cam);
   }
   frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
 return ()=>{
   disposed=true;cancelAnimationFrame(frame);events.abort();
   scene.traverse(obj=>{obj.geometry?.dispose();if(obj.isInstancedMesh)obj.dispose()});
   mats.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();
 };
}
