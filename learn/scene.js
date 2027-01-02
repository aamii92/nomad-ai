import * as T from 'three'
import spec from './spec.json'
const P=spec.palette,pi=Math.PI
export function createStage(canvas,onPick){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const camera=new T.OrthographicCamera(-8,8,5,-5,.05,100)
 const world=new T.Scene(),sun=new T.DirectionalLight(0xffefd5,2.16)
 sun.position.set(-6,12,7);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:40})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.024
 world.add(sun,new T.HemisphereLight(0xfff9ee,0xe6cfa9,1.92))
 const materials=new Map(),geos=new Map()
 let root,focus,heading=.45,zoom=1,current,raf,start,flock=[],rider
 const geo=(key,fn)=>{if(!geos.has(key))geos.set(key,fn());return geos.get(key)}
 function group(p,x=0,y=0,z=0,target){
   const g=new T.Group();g.position.set(x,y,z);g.userData.target=target;p.add(g);return g
 }
 function obj(p,geometry,c,x,y,z,a=1,b=1,d=1){
   if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({...spec.material,color:c,side:T.DoubleSide}))
   const m=new T.Mesh(geometry,materials.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.castShadow=m.receiveShadow=true;p.add(m);return m
 }
 const box=(p,c,...args)=>obj(p,geo('box',()=>new T.BoxGeometry()),c,...args)
 const oval=(p,c,...args)=>obj(p,geo('oval',()=>new T.IcosahedronGeometry(1,1)),c,...args)
 function tube(p,c,x,y,z,r,h,ratio=1,n=20){
   return obj(p,geo([ratio,n].join(),()=>new T.CylinderGeometry(ratio,1,1,n)),c,x,y,z,r,h,r)
 }
 function line(p,c,a,b,r){
   const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A)
   const m=tube(p,c,0,0,0,r,v.length(),1,8);m.position.lerpVectors(A,B,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
 }
 function shade(p,r,z=0){
   const m=oval(p,'#34471b',.02,.012,z,r,.014,r*.79)
   m.material.transparent=true;m.material.opacity=.18;m.material.depthWrite=false;m.castShadow=false
 }
 function nomad(p,x,z,ride=false,seated=false){
   const n=spec.nomad,g=group(p,x,ride?1.39:0,z,'person')
   const y=ride?-.46:seated?-.35:0
   g.scale.setScalar(n.height/1.86)
   if(!ride)shade(g,.38)
   for(const s of [-1,1]){
     const k=s*(ride?.37:.144)
     line(g,n.boots,[s*.13,.6+y,0],[k,seated?.1:.12+y,seated?.44:.04],.09)
     oval(g,n.boots,k,seated?.11:.09+y,seated?.48:.105,.104,.095,.175)
     line(g,n.deel,[.19*s,1.11+y,0],[s*.35,.85+y,ride?.38:.15],.103)
     oval(g,n.skin,s*.35,.82+y,ride?.42:.17,.09,.102,.09)
   }
   tube(g,n.deel,0,.77+y,0,.344,.79,.69,12)
   tube(g,n.sash,0,.91+y,0,.308,.114,.97)
   tube(g,n.deel,0,1.19+y,0,.212,.12,.77)
   line(g,P.gold,[.16,1.16+y,.185],[-.085,.96+y,.275],.018)
   oval(g,n.skin,0,1.421+y,0,n.headRadius,.251,n.headRadius)
   for(const s of [-1,1])oval(g,n.boots,s*.089,1.431+y,.211,.022,.029,.019)
   tube(g,n.boots,0,1.589+y,0,.302,.065)
   tube(g,n.hat,0,1.686+y,0,.255,.165,.51,12)
   oval(g,P.gold,0,1.81+y,0,.067,.062,.067)
   return g
 }
 function horse(x,z,mounted){
   const h=spec.horse,g=group(root,x,0,z,'horse');g.rotation.y=.12;g.scale.setScalar(h.withers/1.38);shade(g,.85)
   oval(g,h.coat,0,1,0,.82,.4,.365)
   oval(g,h.coat,-.56,1.402,0,.26,.59,.25).rotation.z=.43
   oval(g,h.mane,-.43,1.53,0,.165,.525,.205).rotation.z=.4
   oval(g,h.coat,-.87,1.849,0,.43,.21,.192).rotation.z=.54
   oval(g,h.mane,-1.15,1.68,0,.157,.151,.16)
   oval(g,h.mane,.86,.73,0,.118,.635,.1).rotation.z=.245
   for(const s of [-1,1]){
     tube(g,h.coat,-.7,2.1,s*.1,.078,.231,.05,7)
     oval(g,'#231a15',-.9,1.918,s*.169,.032,.033,.028)
     for(const l of [-1,1]){
       const a=.49*l+s*.062
       oval(g,h.coat,a,.689,s*.198,.139,.376,.115)
       tube(g,h.mane,a,.287,s*.198,.065,.5,1.22,9)
       box(g,P.leather,a-.032,.073,s*.198,.19,.143,.137)
     }
     line(g,P.leather,[-1.03,1.75,.174*s],[-.22,1.35,.256*s],.016)
   }
   box(g,h.saddle,0,1.258,0,.656,.156,.718)
   oval(g,P.leather,0,1.34,0,.303,.132,.262)
   if(mounted)nomad(g,0,0,true).rotation.y=-pi/2
   return g
 }
 function sheep(x,z,i){
   const s=spec.sheep,g=group(root,x,0,z,'flock');g.rotation.y=i*.73;g.scale.setScalar(s.shoulder/.64);shade(g,.48)
   oval(g,s.fleece,0,.434,0,.466,.32,.31)
   for(const k of [-1,1]){
     for(const l of [-1,1])tube(g,s.face,k*.23,.164,l*.143,.05,.308,.84,7)
     oval(g,s.face,-.358,.62,k*.18,.068,.044,.116)
   }
   oval(g,s.face,-.431,.493,0,.178,.189,.164)
   oval(g,s.fleece,-.363,.677,0,.146,.082,.15)
   return g
 }
 function ger(x,z,cut,opened,smoke){
   const g=group(root,x,0,z,'ger'),{radius:r,wall:h,roof,crown,rafters}=spec.ger
   shade(g,r+.19);tube(g,P.wood,0,.073,0,r+.08,.143,1,48)
   if(!cut){
     tube(g,P.felt,0,h/2+.13,0,r,h,1,48)
     for(const y of [.23,.81,1.47,1.62])tube(g,P.trim,0,y,0,r+.015,.045,1,48)
     const top=h+.13+roof
     const roofGroup=group(g,0,0,0,'roof')
     obj(roofGroup,geo('roof',()=>new T.CylinderGeometry(crown,r+.055,roof,48,1,true)),P.felt,0,top-roof/2,0)
     for(let i=0;i<rafters;i+=2){
       const a=i*2*pi/rafters
       line(roofGroup,'#b29573',[Math.sin(a)*crown,top+.01,Math.cos(a)*crown],[Math.sin(a)*(r+.05),h+.148,Math.cos(a)*(r+.05)],.018)
     }
     tube(roofGroup,P.paint,0,top,0,crown+.056,.104)
     tube(roofGroup,P.leather,0,top+.057,0,crown-.045,.025)
     for(let i=0;i<4;i++)box(roofGroup,P.wood,0,top+.082,0,1.12,.047,.048).rotation.y=i*pi/4
     box(roofGroup,'#eed9ae',0,top+.136,opened?-.63:0,1.27,.082,opened?.26:1.22)
     tube(g,'#544345',.72,top+.226,0,.086,.84)
     if(smoke)for(let i=0;i<4;i++)oval(g,'#e1e5de',.72+i*.155,top+.79+.21*i,0,.11+i*.045,.155,.146)
     const door=group(g,0,0,r,'door')
     box(door,P.paint,0,.9,0,1.19,1.54,.152)
     box(door,P.trim,0,1.7,0,1.39,.119,.26)
     for(const a of [-.265,.265])for(const b of [.56,1.24]){
       box(door,P.gold,a,b,.093,.467,.613,.033);box(door,P.trim,a,b,.12,.405,.55,.03)
       for(const [j,c] of [P.gold,P.paint,P.felt].entries())box(door,c,a,b,.146+j*.02,.234-.078*j,.234-.078*j,.023).rotation.z=pi/4
     }
     box(door,P.wood,0,.086,.26,1.26,.163,.444)
   }else{
     obj(g,geo('wall',()=>new T.CylinderGeometry(r,r,h,44,1,true,1.44,3.4)),P.felt,0,h/2+.13,0)
     for(let i=0;i<21;i++){
       const a=1.68+i*.145
       for(const s of [-1,1])line(g,P.wood,[2.26*Math.sin(a-.21*s),.16,2.26*Math.cos(a-.21*s)],[2.26*Math.sin(a+.21*s),1.62,2.26*Math.cos(a+.21*s)],.024)
     }
     for(const [i,c] of [P.paint,P.gold,P.trim].entries())box(g,c,0,.157+i*.02,0,3.54-i*.23,.026,2.5-i*.23)
     for(const s of [-1,1]){
       box(g,P.paint,s*.71,.482,-1.51,1.27,.608,.49)
       box(g,P.gold,s*.71,.482,-1.25,1.09,.456,.025)
       box(g,P.wood,s*.71,.811,-1.51,1.34,.075,.526)
       const seat=group(g,s*1.47,.274,.23,s<0?'seat':'east')
       box(seat,s<0?'#efa544':'#bc5436',0,0,0,.621,.16,1.12)
     }
     const stove=group(g,0,0,0,'stove')
     box(stove,'#394348',0,.497,0,.78,.594,.74);tube(stove,'#454141',0,1.083,-.27,.072,.65)
     oval(stove,'#66787c',0,.902,.081,.283,.178,.275)
     tube(stove,P.gold,0,1.055,.081,.15,.045)
   }
   return g
 }
 function wood(stacked){
   const g=group(root,-2.78,0,1.25,'wood')
   for(let i=0;i<6;i++){
     const x=stacked?(i%3-1)*.238:-i*.29,y=stacked?.13+Math.floor(i/3)*.22:.126
     tube(g,P.wood,x,y,0,.116,.865).rotation.x=pi/2
     tube(g,'#edc58e',x,y,.435,.089,.022).rotation.x=pi/2
   }
 }
 function build(opts){
   if(root)world.remove(root)
   root=group(world);current=opts
   const {id=-1,step=0,cut=false,open=true}=opts
   const fall=id===2&&step>=5
   tube(root,'#bb8755',0,-.318,0,6.33,.51,1.025,56)
   tube(root,fall?'#e5b963':P.grass,0,-.111,0,6.52,.227,.98,56)
   let seed=148
   const rnd=()=> (seed=seed*16807%2147483647)/2147483647
   for(const [x,z,size] of [[-4,-3,1.24],[-3,-4.3,.78],[3,-4.12,1.2],[4.34,-2.99,.87],[5,-1.69,.58],[-5.43,-.83,.67]]){
     const pine=group(root,x,0,z);pine.scale.setScalar(size);shade(pine,.68)
     tube(pine,P.wood,0,.54,0,.123,1.08)
     for(let j=0;j<3;j++)tube(pine,[P.pine,'#428e64','#61a367'][j],0,1.19+j*.52,0,.8-.147*j,1.55,.022,9)
   }
   for(let i=0;i<95;i++){
     const a=rnd()*pi*2,d=4.23+rnd()*2,x=d*Math.sin(a),z=d*Math.cos(a)
     if(i%8===0)oval(root,'#998f7b',x,.097,z,.32,.235,.26)
     else{
       for(let j=-1;j<=1;j++)box(root,'#608e47',x+j*.053,.103,z,.045,.22,.045).rotation.z=-j*.46
       if(i%3===0)oval(root,i%2?P.felt:P.gold,x,.235,z,.077,.072,.075)
     }
   }
   if(id===1){
     for(const [x,z,c] of [[3,2.8,P.wood],[-3,.2,P.trim],[1,-3.4,P.paint]]){
       const flag=group(root,x,0,z,'route');
       oval(flag,c===P.wood?'#c4aa69':c===P.trim?'#70a04c':'#a2b774',0,.016,0,1.45,.027,1.19);
       if(c===P.trim)for(let i=0;i<12;i++){
         const blade=box(flag,'#3d743b',Math.sin(i*5),.12,Math.cos(i*5)*.83,.055,.24,.04)
         blade.rotation.z=.45
       }
       tube(flag,P.wood,0,.762,0,.043,1.524);box(flag,c,.32,1.32,0,.62,.371,.053)
     }
     for(let i=0;i<18;i++){
       const u=i/17
       oval(root,'#e7d4a5',3-u*6,.025,2.8-u*2.6,.097,.023,.097)
       oval(root,'#e7d4a5',-3+u*4,.025,.2-u*3.6,.097,.023,.097)
     }
     if(step===2){
       for(let i=0;i<3;i++){
         const z=-1.35+i*.4
         line(root,'#f6fcff',[1.15,1.45,z],[3.12-i*.28,1.45,z],.036)
         line(root,'#f6fcff',[1.15,1.45,z],[1.48,1.45,z-.15],.036)
         line(root,'#f6fcff',[1.15,1.45,z],[1.48,1.45,z+.15],.036)
       }
     }
     rider=horse(3,1,true);flock=Array.from({length:spec.sheep.count},(_,i)=>sheep(0,0,i))
   }else{
     ger(0,-.6,cut,open,id===0&&step===3)
     if(!cut){
       wood(id===0&&step>=2)
       horse(-3.68,-.72,false)
       nomad(root,1.68,2.18).rotation.y=-.32
       for(let i=0;i<5;i++)sheep([3.1,4.31,3.71,2.75,1.53][i],[.1,.54,1.69,2.86,3.91][i],i)
       for(let i=0;i<6;i++)oval(root,'#e2c089',Math.sin(i*.54)*.63,.017,2.13+i*.67,.62,.025,.48)
       if(id===2)tube(root,'#497b9a',1.02,.28,2.5,.235,.52,1.18)
     }else{
       nomad(root,1.31,-.25).rotation.y=-1.2
       if(id===2){
         if(step>=2)tube(root,'#ac6936',0,1.09,-.52,.151,.028)
         if(step>=3)tube(root,'#f0cf97',0,1.119,-.52,.157,.028)
         if(step>=4){const guest=nomad(root,-1.47,-.33,false,true);guest.position.y=.35;guest.rotation.y=1.34}
       }
     }
   }
 }
 const stops=[[2.26,2.45],[-2.43,.42],[.47,-2.69]]
 function position(x,z){
   flock.forEach((g,i)=>{g.position.set(x+(i%3-1)*1.09,0,z+(Math.floor(i/3)-.5)*1.05);g.rotation.y=i*.24-.5})
   const returning=current.step>=3
   rider.position.set(x+(returning?-1.78:1.8),0,z+(returning?1.26:-.36))
   rider.rotation.y=returning?-2.48:.12
 }
 function render(){
   const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight)
   const [x,y,z,size,tilt]=focus
   const width=Math.max(size,size*.69*aspect)/zoom
   camera.left=-width/2;camera.right=width/2;camera.top=width/(2*aspect);camera.bottom=-camera.top
   camera.position.set(x+20*Math.sin(heading),y+tilt,z+20*Math.cos(heading))
   camera.lookAt(x,y,z);camera.updateProjectionMatrix();renderer.render(world,camera)
 }
 function set(opts){
   cancelAnimationFrame(raf)
   const prev=current
   build(opts)
   const {id,step,view,cut}=opts
   heading=view===2?0:.43;zoom=1
   focus=view===2?[0,.4,0,14.2,94]:view===1?(id===1?[0,.65,0,11.7,14]:[0,1,-.25,7.6,15]):[0,.52,0,14.8,11]
   if(cut&&view!==2)focus=[0,.84,-.55,view===1?5.9:7.8,17]
   if(id!==1){render();return}
   const idx=s=>Math.min(2,Math.max(0,s-1)),to=stops[idx(step)],from=prev?.id===1?stops[idx(prev.step)]:to
   if(from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){position(...to);render();return}
   const t0=performance.now()
   function move(t){
     const k=T.MathUtils.smoothstep(t-t0,0,1750)
     const xPos=from[0]+(to[0]-from[0])*k,zPos=from[1]+(to[1]-from[1])*k;position(xPos,zPos)
     if(k<1){
       const rot=Math.atan2(to[1]-from[1],from[0]-to[0])
       ;[...flock,rider].forEach((m,i)=>{m.rotation.y=rot;m.position.y=.073*Math.abs(Math.sin(t*.009+i))})
       rider.position.x=xPos+Math.cos(rot)*2.12;rider.position.z=zPos-Math.sin(rot)*2.12
       raf=requestAnimationFrame(move)
     }
     render()
   }
   move(t0)
 }
 function resize(){
   if(!canvas.clientWidth)return
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
   if(focus)render()
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize()
 canvas.onpointerdown=e=>{start=[e.clientX,e.clientY,heading];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(start){heading=start[2]-(e.clientX-start[0])*.009;render()}}
 canvas.onlostpointercapture=()=>start=null
 canvas.onpointerup=e=>{
   if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>7)return
   const r=canvas.getBoundingClientRect(),ray=new T.Raycaster()
   ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-(e.clientY-r.top)*2/r.height},camera)
   let o=ray.intersectObject(root,true)[0]?.object
   while(o&&!o.userData.target)o=o.parent
   onPick(o?.userData.target)
 }
 return {set,scale(mult){zoom=T.MathUtils.clamp(zoom*mult,.65,2.4);render()},dispose(){
   observer.disconnect();cancelAnimationFrame(raf);geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose()
 }}
}
