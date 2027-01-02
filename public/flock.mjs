const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function createFlock(){
 return [[-1.55,.6],[-.4,.2],[.85,.1],[1.68,1.3],[-1.12,1.84],[.35,1.7]].map(([x,z])=>({x,z,vx:0,vz:0,home:false}));
}
// Animals turn away from the herder, keep some space and follow the moving flock.
export function moveFlock(flock,player,dt){
 const active=flock.filter(a=>!a.home);
 const mean=k=>active.reduce((s,a)=>s+a[k],0)/active.length;
 if(!active.length)return;
 const cx=mean('x'),cz=mean('z'),forward=mean('vz');
 for(const [i,a] of flock.entries()){
   if(a.home)continue;
   const dx=a.x-player.x,dz=a.z-player.z,d=Math.hypot(dx,dz);
   const pressure=clamp((4.6-d)*1.2,0,1);
   let x=dx*.33*pressure+(cx-a.x)*.45,z=Math.sign(dz)*pressure*2.45+forward*.33+(cz-a.z)*.34;
   for(const b of active)if(a!==b){
     const dist=Math.hypot(a.x-b.x,a.z-b.z);
     const push=Math.max(0,1.16-dist)*3;
     x+=(a.x-b.x)*push;z+=(a.z-b.z)*push;
   }
   if(a.z<-3.5 && player.z>a.z && d<5){
     x-=a.x*.48;z-=.62;
   }
   const blend=1-Math.exp(-dt*5);
   a.vx+=(x-a.vx)*blend;a.vz+=(z-a.vz)*blend;
   a.x=clamp(a.x+dt*a.vx,-5.5,5.5);
   a.z=clamp(a.z+dt*a.vz,-6,6.6);
   if(a.z<=-6 && Math.abs(a.x)<2.45){
     a.home=true;a.vx=a.vz=0;
     a.tx=(i%3-1)*1.38;a.tz=-8.5+Math.floor(i/3)*1.36;
   }
 }
}
