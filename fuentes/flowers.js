 const rand=rng(235);function tulip(kind){const L=[],leaf=0x21846c;
 L.push([new THREE.CylinderGeometry(.009,.014,.68,5),M(0,.34,0),col(leaf)]);
 for(let j=0;j<3;j++)L.push([petal(.55,.13,.06),M(0,.05+j*.06,0,0,2.1*j,1.04),col(j===1?0x51b581:leaf)]);
 for(let j=0;j<6;j++){
 const a=j*Math.PI/3,pts=[],colors=[];
 for(let v=0;v<=5;v++)for(let u=-2;u<=2;u++){
 const t=v/5,b=a+u*.39,r=(.014+.109*Math.sin(t*[1.58,2.36,2.99,2.22][kind])+.017*t**6)*(j%2?.84:1);
 pts.push(Math.sin(b)*r*(kind===2?.73:1)+(kind===3?.11*t:0),.64+t*.285-.058*(u*u/4)*t**4+.009*Math.cos(3*b)*t**3,Math.cos(b)*r*(kind===2?.73:1));
 colors.push(.025+.32*t**4,.093+.55*t**2,.34+.65*t**.7)}
 const g=new THREE.BufferGeometry(),ix=[];
 for(let k=0;k<25;k++)if(k%5!==4)ix.push(k,k+1,k+5,k+1,k+6,k+5);
 g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(ix);g.computeVertexNormals();L.push([g,null,col(j%2?0xb8eaff:0xffffff)])}
return merge(L,.34)}
 const beds=[],petalsMat=windy(glow(0xffffff,{vertexColors:true,side:THREE.DoubleSide}),.7,.18);
 const variants=[0,1,2,3].map(kind=>tulip(kind));
 function sector(points){
 const center=points[Math.floor(points.length/2)].p;
 const parts=[[],[],[],[]];
 for(const {p,d,spur} of points)for(const side of [-1,1]){
 const n=1+(rand()<.68?1:0)+(rand()<.2?1:0);
 for(let row=0;row<n;row++){
 const offset=side*(1.19+.17*rand()+row*.31+.069*Math.cos(p.x+p.z)),shift=rand()*.26-.13;
 const x=p.x-d.z*offset+shift*d.x,z=p.z+d.x*offset+shift*d.z;
 if(!spur&&Math.abs(z)<1.28&&x>14&&x<36.4||spur&&x>34.45||x>15&&x<22&&z<-.5&&z>-2.85||distPath(x,z).d<1.04)continue;
 const h=.66+rand()*.3+.1*row;
 parts[Math.floor(rand()*4)].push([x,height(x,z),z,rand()*6,h,h,h,col([0x86bcff,0x639dfb,0xc7eeff,0xffffff][Math.floor(rand()*4)]).multiplyScalar(.75+rand()*.26)])
 }}
 parts.forEach((rows,i)=>{if(!rows.length)return;const batch=inst(variants[i],petalsMat,rows.length);for(const args of rows)put(batch,...args);beds.push({batch,center})})
 }
 const count=Math.ceil(LEN/.29);
 for(let j=0;j<count;j+=46)sector(Array.from({length:Math.min(46,count-j)},(_,k)=>{const u=(j+k)/count;return {p:curve.getPointAt(u),d:curve.getTangentAt(u)}}));
 sector(Array.from({length:72},(_,k)=>({p:vec(14.98+k*.27,0,0),d:vec(1,0,0),spur:true})));
 for(let n=0;n<10;n++){
 const p=curve.getPointAt(A0+.009*n),d=curve.getTangentAt(A0+.009*n),side=n%2?1:-1;
 const x=p.x-side*d.z*1.38,z=p.z+side*d.x*1.38,y=2.04+rand()*.2;
 add(new THREE.SphereGeometry(.052,8,6),glow(0xffdd8c),x,y,z);halo(0xffb653,1.18,.81,x,y,z)}
 for(let j=0;j<5;j++)for(const side of [-1,1]){
 const x=33.6-j*2.6,z=side*1.04;add(new THREE.CylinderGeometry(.042,.052,.44,7),mat(0x513324),x,.22,z);
 add(new THREE.SphereGeometry(.074,10,6),glow(0xffdf91),x,.48,z);halo(0xffb242,1,.78,x,.49,z)}
 const comet=group(scene),tail=[];
 for(let i=0;i<32;i++){let s=halo(i?0x7ddfff:0xfff8da,1,1,0,0,0,true);comet.add(s);tail.push(s)}
 const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.065,12,8),glow(0xfffeee,{fog:false}));comet.add(nucleus);
 let age=10,next=11.5,crossed=false;
 function garden(dt){
 for(const {batch,center} of beds)batch.visible=center.distanceToSquared(camera.position)<(LOW?34:51)**2;
 const bridge=P.x<33.5&&P.x>20&&Math.abs(P.z)<1;
 if(started&&!party&&!still&&(T>=next||bridge&&!crossed)){
 if(bridge)crossed=true;age=0;next=T+9;
 comet.position.copy(camera.position);comet.rotation.set(0,camera.rotation.y,0);comet.scale.x=Math.min(1.65,camera.aspect);
 }
 age+=dt;comet.visible=age<3.25&&!party;
 if(comet.visible){
 const x=age/3.25;
 tail.forEach((s,i)=>{const a=x-i*.009,k=1-i/32;s.position.set((a-.5)*16,3.05-1.13*a-.36*a*a,-15-2*a);s.scale.setScalar(i?.42*k+.05:1.35);s.material.opacity=k*k*ss(0,.22,age)*ss(3.25,2.87,age)});
 nucleus.position.copy(tail[0].position);nucleus.scale.setScalar(tail[0].material.opacity)}
 }
 const butterflies=[];
 const wingGeo=merge([[new THREE.SphereGeometry(1,12,8),M(.054,.04,0,0,0,.68,.078,.041,.008),col(0x4edefe)],[new THREE.SphereGeometry(1,10,6),M(.045,-.029,0,0,0,-.5,.052,.029,.007),col(0x3282ed)],[new THREE.SphereGeometry(.012,8,6),M(.085,.069,.007),col(0xf2ffff)]],.16);
 const wingMat=glow(0xffffff,{side:THREE.DoubleSide,vertexColors:true});
 for(let i=0;i<13;i++){
 const a=.075+.026*i,p=curve.getPointAt(a%1),d=curve.getTangentAt(a%1),b=group(scene),w=[];
 for(let side of [-1,1]){let obj=new THREE.Mesh(wingGeo,wingMat);obj.scale.x=side;b.add(obj);w.push(obj)}
 b.rotation.order='YXZ';b.rotation.y=Math.atan2(-d.x,-d.z);
 butterflies.push({b,p,d,w})}
 function fly(){
 butterflies.forEach(({b,p,d,w},i)=>{
 const a=i*2.39+(still?0:T*1.18),o=Math.sin(a*.64)*.42+(i%2?-.88:.88);
 b.position.set(p.x-d.z*o+.25*Math.cos(a),1.32+.27*Math.cos(a*1.41)+.12*Math.sin(2*a),p.z+d.x*o+.18*Math.sin(a));
 b.rotation.z=.43*Math.sin(a);b.rotation.x=.28*Math.cos(a);
 b.visible=b.position.distanceToSquared(camera.position)<225;
 w[0].rotation.y=.61+.59*Math.sin(a*10);w[1].rotation.y=-w[0].rotation.y})}


