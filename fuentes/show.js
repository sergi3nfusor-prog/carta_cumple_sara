 // Theatre folds. One dynamic type surface takes its copy from the accessible HTML.
 const hinge=group(root);hinge.position.set(0,.86,-.51);hinge.add(lid);lid.position.z=.51;
 const card=group(root),page=group(card),cover=group(card),paper=0xfff9e9;
 const W=3.08,H=2.23;
 function sheet(parent,color,x,y,z,w,h){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,.024),glow(color));
 mesh.position.set(x,y,z);parent.add(mesh);return mesh}
 for(const [g,x] of [[page,W/4],[cover,-W/4]]){
 sheet(g,0x1e528e,x,0,0,W/2,H);
 sheet(g,0xfcca72,x,0,.015,W/2-.036,H-.046);
 sheet(g,paper,x,0,.031,W/2-.066,H-.078);
 }
 // Foil cover and layered paper flower
 sheet(cover,0xffc563,-W/4,0,-.018,W/2-.095,H-.094);
 sheet(cover,0x164588,-W/4,0,-.033,W/2-.119,H-.119);
 function bloom(parent,x,y,z,scale,front){
 const bud=group(parent);bud.position.set(x,y,z);bud.scale.setScalar(scale);if(!front)bud.rotation.y=Math.PI;
 const oval=(c,x,y,z,w,h,a)=>part(bud,sphere,c,x,y,z,w,h,.026,a);
 sheet(bud,0x68cdb8,0,-.235,0,.022,.57);
 for(const s of [-1,1]){
 oval(0x48ae9b,s*.1,-.32,0,.063,.245,-s*.49);
 oval(0x4eb7fc,s*.105,.111,.02,.121,.246,s*.34)}
 oval(0x1769dc,0,.093,.045,.14,.227,0);
 return bud}
 bloom(cover,-W/4,.06,-.06,1.73,false);
 for(let j=0;j<13;j++){
 const a=j*2.4,r=.41+.21*rand();const x=-W/4+Math.cos(a)*r,y=Math.sin(a)*r*1.43;
 for(const rot of [0,Math.PI/2])part(cover,sphere,0xffdc8a,x,y,-.07,.011,.041,.012,rot)}
 const popup=[];
 for(const s of [-1,1])for(let j=0;j<3;j++){
 const fold=group(card);fold.position.set(s*(1.35-j*.205),H*.505,.037+j*.023);
 bloom(fold,0,.17,0,.48+.16*(j%2),true);popup.push(fold)}
 const crown=group(card);crown.position.set(0,H*.48,.012);
 for(let j=-3;j<=3;j++){
 const strip=sheet(crown,j%2?0x63b8f4:0xffcc77,Math.sin(j*.36)*.31,Math.cos(j*.36)*.31,0,.045,.21);
 strip.rotation.z=-j*.36}
 const print=document.createElement('canvas');print.width=1440;print.height=1024;
 const ctx=print.getContext('2d');ctx.fillStyle='#fff9ea';ctx.fillRect(0,0,1440,1024);
 const grad=ctx.createLinearGradient(660,0,780,0);
 grad.addColorStop(0,'#89683300');grad.addColorStop(.5,'#89683318');grad.addColorStop(1,'#89683300');
 ctx.fillStyle=grad;ctx.fillRect(0,0,1440,1024);
 ctx.textAlign='center';ctx.fillStyle='#124887';ctx.font='bold italic 102px Georgia';ctx.fillText($('note').querySelector('h2').textContent,720,172,1330);
 ctx.fillStyle='#cc923e';ctx.fillRect(415,227,610,5);
 ctx.font='67px "Segoe UI", sans-serif';ctx.fillStyle='#142f51';
 const lines=[];let line='';
 for(const word of $('note').querySelector('p').textContent.split(' ')){
 if(ctx.measureText(line+' '+word).width>1300){lines.push(line);line=''}
 line+=(line?' ':'')+word}
 lines.push(line);lines.forEach((l,i)=>ctx.fillText(l,720,617+(i-(lines.length-1)/2)*90));
 const texture=new THREE.CanvasTexture(print);texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const textPage=new THREE.Mesh(new THREE.PlaneGeometry(W-.09,H-.093),glow(0xffffff,{map:texture,fog:false,transparent:true}));card.add(textPage);textPage.position.z=.052;
 // Firework particles in world space with depth testing and individual trails
 const total=5*82*8,geo=new THREE.BufferGeometry(),xyz=new THREE.BufferAttribute(new Float32Array(total*3),3),rgbFire=new THREE.BufferAttribute(new Float32Array(total*3),3);
 geo.setAttribute('position',xyz);geo.setAttribute('color',rgbFire);
 const fire=new THREE.Points(geo,new THREE.PointsMaterial({size:.19,map:haloTex,blending:THREE.AdditiveBlending,vertexColors:true,transparent:true,depthWrite:false,fog:false}));
 fire.frustumCulled=false;root.add(fire);
 const sparks=Array.from({length:82},(_,i)=>{const a=i*2.4,r=.46+.54*rand();return [Math.cos(a)*r,Math.sin(a)*r,rand()-.5,rand()]});
 function fireworks(t){
 fire.visible=t>=0&&(still||t<13.1);if(!fire.visible)return;
 let n=0;
 const portrait=camera.aspect<.88;
 for(let j=0;j<6;j++){
 const time=still?(j===0?.79:j===1?.59:4):t-[1.03,2.78,4.22,6.14,8.49,10.48][j];
 if(time<-.9||time>2.55)continue;
 const x=(j===0?-.46:j%2?-1:1)*(portrait?1.38:3.18),y=portrait?5.04:3.83,z=-3.9-j%2;
 let index=0;for(const [u,v,w,seed] of sparks){if(eco&&index++%3===2)continue;
 const c=seed<.36?[.17,.6,1.7]:seed<.72?[1.36,.81,.24]:[.9,1.18,1.38];
 for(let k=0;k<8;k++){
 const a=time-k*.027;
 if(a<0){if(time<0) {
 const q=1+a/.9;xyz.setXYZ(n,x*q,y*q,z);rgbFire.setXYZ(n++,1.2,.9,.45)}break}
 const r=(1-Math.exp(-a*2.3))*(j===0?2.28:1.65);
 xyz.setXYZ(n,x+u*r,y+v*r-a*a*.39,z+w*r);
 const b=(1-k/8)**2*ss(2.55,.41,a)*(k===0?2.45:1.18)*(.73+seed*.68);
 rgbFire.setXYZ(n++,c[0]*b,c[1]*b,c[2]*b)
 }}}
 xyz.needsUpdate=rgbFire.needsUpdate=true;geo.setDrawRange(0,n)
 }
 function display(time){
 const t=still&&time>=0?18:time,lift=ss(.02,1.18,t),rise=ss(.57,1.55,t),pop=ss(1.27,2.53,t);
 hinge.rotation.x=-lift*2.14;
 const book=ss(2.07,3.67,t),fold=ss(4.03,6.12,t);
 card.visible=t>2.07;card.position.set(-.77*book*(1-fold),.46+1.73*book,.04+.26*book);
 card.scale.setScalar(.23+.77*book);cover.rotation.y=(Math.PI-.035)*(1-fold);
 textPage.visible=fold>.994;textPage.material.opacity=ss(6,6.54,t);
 crown.visible=fold>.68;crown.scale.y=.001+ss(5.28,6.32,t);
 popup.forEach((leaf,i)=>{leaf.rotation.x=1.55*(1-ss(5.07+i*.065,6.45,t));leaf.visible=fold>.64});
 first.b.position.set(-1,.018,.25);first.b.rotation.y=.28;first.b.scale.setScalar(.71-.105*book);
 second.b.visible=t>.62;second.b.position.set(pop*.99,-.41+1.19*rise-.758*pop+.91*Math.sin(pop*Math.PI),.16+.46*Math.sin(pop*Math.PI));
 second.b.scale.setScalar(.5+.112*rise);second.b.rotation.y=-.32;
 const dance=!still&&t>1&&t<12.45;
 for(const [i,actor] of [first,second].entries()){
 const a=still?0:dance?t*6.41+i*Math.PI:T*3.7+i*3;
 if(dance)actor.b.position.y+=Math.abs(Math.sin(a))*.078;
 actor.animate(a,dance?.86:0,dance?1:.5+.38*Math.cos(a*.27),Math.sin(a*.52)*.5)}
 flakes.count=eco?65:115;flakes.visible=t>.72&&t<3.66&&!still;
 if(flakes.visible){const f=t-.72;specks.forEach(([a,r,v],i)=>{D.position.set(Math.cos(a)*r*f,.88+v*f-3.75*f*f,Math.sin(a)*r*f);D.rotation.set(a+f*5,i+f*7,a+f*4);D.scale.setScalar(1);D.updateMatrix();flakes.setMatrixAt(i,D.matrix)});flakes.instanceMatrix.needsUpdate=true}
 fireworks(time)
 }


