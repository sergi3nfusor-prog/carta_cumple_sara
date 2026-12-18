var paperView=false,party=false,route=[],routeIndex=0,beginWalk,makeRoute,guide,birthday=(function(){
 const dest=vec(17,0,-1.42),root=new THREE.Group();scene.add(root);root.position.copy(dest);root.position.y=.055;root.rotation.y=Math.PI/2;circle(dest.x,dest.z,.66);
 const key='sara.garden.3',ui=(id,on)=>$(id).classList.toggle('hide',!on);
 let zoom=0,readingClose=false; $('zoom').onclick=()=>{readingClose=!readingClose;$('zoom').textContent=readingClose?'Alejar':'Ampliar'};let state='EXPLORACIÓN',opened=false,elapsed=-1,blend=0,wall=0,saveAt=0,leaving=false;
 let saved=null;try{saved=JSON.parse(sessionStorage.getItem(key))}catch{}
 function save(){if(!started)return;try{sessionStorage.setItem(key,JSON.stringify({x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch,opened,stroll,party,muted}))}catch{}}
 addEventListener('pagehide',save);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
 makeRoute=()=>{
 route=[];routeIndex=0;
 const wp=(x,z)=>route.push(vec(x,0,z));
 const near=distPath(P.x,P.z).i/NS;
 if(P.x<14.7&&Math.abs(P.z)<1.4){wp(15.4,0)}
 else if(P.x<6&&Math.abs(P.z)<6){wp(3,0);wp(15,0)}
 else if(!(P.x>13&&P.x<37&&Math.abs(P.z)<Math.max(2.2,Math.abs(36-P.x)*.14))){
 const sign=near<.55?-1:1;
 for(let u=near;sign<0?u>.014:u<.986;u+=sign/LEN){
 const a=curve.getPointAt(u);wp(a.x,a.z)}
 wp(35.85,sign<0?1.65:-1.65);wp(35.42,sign<0?.63:-.63);wp(34.25,0)
 }
 if(P.x>24||route.length&&route[route.length-1].x>30)wp(23,0);
 wp(20.25,-.17)
 };
 guide=dt=>{
 let a=route[routeIndex],d=Math.hypot(a.x-P.x,a.z-P.z);
 while(d<.56&&routeIndex<route.length-1){a=route[++routeIndex];d=Math.hypot(a.x-P.x,a.z-P.z)}
 const v=Math.min(2.82,d/dt),dx=(a.x-P.x)/Math.max(.0001,d),dz=(a.z-P.z)/Math.max(.0001,d);
 P.vx=dx*v;P.vz=dz*v;P.x+=P.vx*dt;P.z+=P.vz*dt;
 const b=route[Math.min(routeIndex+2,route.length-1)];
 sy+=angd(Math.atan2(P.x-b.x,P.z-b.z),sy)*(1-Math.exp(-4.4*dt));
 soff*=Math.exp(-1.35*dt);P.tyaw=sy+soff;P.tpitch+=(-.095-P.tpitch)*(1-Math.exp(-2*dt))
 };
 beginWalk=()=>{
 if(!saved){setStroll(!still);return}
 Object.assign(P,{x:saved.x,z:saved.z,yaw:saved.yaw,tyaw:saved.yaw,pitch:saved.pitch,tpitch:saved.pitch,fy:groundY(saved.x,saved.z)});
 setMuted(saved.muted);opened=saved.opened;elapsed=opened?30:-1;
 if(opened){state='LIBRE';ui('again',true);$('stroll').textContent='Ver felicitación'}
 if(saved.party)approach();else if(saved.stroll)setStroll(true)
 };
 /* model */
 /* flowers */
 /* friends */
 /* box */
 /* audio */
 /* show */
 function approach(){
 party=true;leaving=false;state='ACERCAMIENTO';setStroll(false);keys={};joy.x=joy.y=P.vx=P.vz=0;joy.id=look.id=null;
 if(document.pointerLockElement)document.exitPointerLock();
 for(const id of ['low','stick','note','again','open'])ui(id,false);
 ui('volume',true);ui('party',true);save()
 }
 $('open').onclick=()=>{
 if(state!=='LISTO'||opened)return;state='APERTURA';opened=true;elapsed=0;wall=performance.now();ui('open',false);save();song()
 };
 $('volume').onclick=()=>setMuted(!muted);
 $('again').onclick=()=>{started=false;try{sessionStorage.removeItem(key)}catch{}location.reload()};
 $('back').onclick=()=>{readingClose=false;$('zoom').textContent='Ampliar';leaving=true;state='REGRESO';ui('party',false);ui('volume',false)};
 return function(dt){
 const distance=Math.hypot(P.x-dest.x,P.z-dest.z);
 if(started&&!party&&(stroll||!opened)&&distance<3.86&&P.ground&&P.x>=(stroll?19.65:16)&&P.x<20.65&&P.z<.85)approach();
 if(opened&&elapsed<25)elapsed=(performance.now()-wall)/1000;
 if(party){
 blend=Math.min(1,Math.max(0,blend+(leaving?-1:1)*dt*(still?10:.77)));
 if(blend===1&&state==='ACERCAMIENTO'){state=opened?'FINALIZADO':'LISTO';ui('open',!opened)}
 if(state==='APERTURA'&&elapsed>1.2)state='CELEBRACIÓN';
 if(state==='CELEBRACIÓN'&&(elapsed>6.6||still))state='FINALIZADO';
 if(state==='FINALIZADO')ui('note',true);
 if(leaving&&blend===0){party=false;leaving=false;state='LIBRE';ui('low',true);ui('again',true);$('stroll').textContent='Ver felicitación';save()}
 zoom+=((readingClose&&camera.aspect>1.35?1:0)-zoom)*(1-Math.exp(-7*dt));const k=ss(0,1,blend),reading=still&&opened?1:ss(2.4,6.45,elapsed),d=Math.max(3.34,2.56/camera.aspect)+reading*.53-zoom*1.54;
 const pos=root.localToWorld(vec(-.31*(1-reading),1.55+reading*.4+zoom*.24,d)),aim=root.localToWorld(vec(0,1.25+.74*reading+.2*zoom+.42*ss(-.1,1,elapsed)*(1-reading),0));
 camera.position.lerp(pos,k);camera.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(pos,aim,vec(0,1,0))),k)
 }
 if(T>saveAt){saveAt=T+1.5;save()}
 paperView=opened&&(party||distance<23);root.visible=distance<44;encounters(dt);garden(dt);fly();display(elapsed)
 }
})();




