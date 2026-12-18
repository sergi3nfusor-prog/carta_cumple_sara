 const flock=[.397,.397,.347,.279,.279,.226,.164,.113,.113,.063,.019,.456,.508,.56,.618,.67,.737,.802,.877,.945,-1,-1].map((u,i)=>{
 const pal=bird(i%2?0x259fd7:0x5176ee,false);scene.add(pal.b);pal.b.scale.setScalar(.52+.12*rand());
 return {pal,u,side:i%2?1:-1,phase:rand()*6,yaw:0,speed:.47+rand()*.21,walk:0}
 });
 function encounters(dt){
 for(const [i,f] of flock.entries()){
 const {pal,u,side,phase}=f,p=pal.b.position;
 const pair=flock[i-1]?.u===u?flock[i-1]:null;
 const a=(still?0:T)*(pair?.speed||f.speed)+(pair?pair.phase-.24:phase);
 const shift=1.23*Math.sin(a),speed=Math.cos(a),v=(u+shift/LEN+1)%1;
 const pos=u<0?vec(26+shift,.02,0):curve.getPointAt(v);
 const dir=u<0?vec(1,0,0):curve.getTangentAt(v);
 pos.x-=dir.z*.737*side;pos.z+=dir.x*.737*side;
 const range=Math.hypot(P.x-pos.x,P.z-pos.z);
 pal.b.visible=range<19;if(!pal.b.visible)continue;
 let blocked=circles.some(([x,z,r])=>Math.hypot(x-pos.x,z-pos.z)<r+.27)||groundY(pos.x,pos.z)<-.05||flock.some(other=>other!==f&&other.pal.b.visible&&other.pal.b.position.distanceToSquared(pos)<.34);
 if(!blocked||!p.lengthSq())p.copy(pos);
 const near=range<4.2;
 if(range<.56){const push=.56-range;P.x+=(P.x-pos.x)*push/(range||1);P.z+=(P.z-pos.z)*push/(range||1)}
 const goal=near?Math.atan2(P.x-p.x,P.z-p.z):Math.atan2(dir.x,dir.z)+(speed<0?Math.PI:0);
 f.yaw+=angd(goal,f.yaw)*(1-Math.exp(-4*dt));pal.b.rotation.y=f.yaw;
 const walk=still||blocked?0:ss(.1,.7,Math.abs(speed));
 f.walk+=dt*(walk*7+1);
 pal.animate(still?1:f.walk+phase,walk,near&&!still?ss(0,.7,Math.sin(phase+T*1.6)):0,Math.sin(a)*.44)
 }}
