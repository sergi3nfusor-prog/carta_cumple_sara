 const first=bird(0x23b8de),second=bird(0x448dff);
 const lid=group(root);
 for(let j of [-1,1]){
 part(root,cube,0x469bfc,0,.77,.481*j,1.1,.037,.054);
 part(root,cube,0x469bfc,.525*j,.77,0,.054,.037,.96);
 part(root,cube,0x0c45ad,0,.036,.481*j,1.1,.054,.054);
 }
 
 for(const [x,z,w,d] of [[0,.48,1.1,.05],[0,-.48,1.1,.05],[.525,0,.05,.96],[-.525,0,.05,.96]]){
 part(root,cube,blue,x,.39,z,w,.78,d);part(root,cube,gold,x,.39,z,x?.062:.17,.79,x?.17:.062)}
 part(root,cube,ink,0,.1,0,1,.1,.93);
 part(lid,cube,0x428cff,0,0,0,1.18,.18,1.085);
 part(lid,cube,gold,0,0,0,.184,.19,1.094);part(lid,cube,gold,0,0,0,1.19,.19,.18);
 for(let s of [-1,1])part(lid,new THREE.TorusGeometry(1,.185,10,32),gold,.19*s,.211,0,.206,.098,.19,.45*s);
 part(lid,sphere,0xffda65,0,.177,.01,.096,.091,.102);
 const flakes=inst(new THREE.BoxGeometry(.046,.091,.018),glow(0xffffff),115),specks=[];
 for(let j=0;j<115;j++){specks.push([rand()*6.28,rand()*1.6+.25,rand()*2.3+3.8]);put(flakes,0,0,0,0,1,1,1,col([0x3299ff,0xa3faff,0xffca47,0xffffff][j%4]))}
 root.add(flakes);
 const stars=[];
 for(let side of [-1,1])for(let k=0;k<3;k++){
 const x=side*(.19+k*.126),y=k===1?.53:.29;
 for(let a of [0,Math.PI/2])stars.push([new THREE.SphereGeometry(1,8,5),M(x,y,.507,0,0,a,.011,k===1?.054:.034,.008),col(0xffedaf)])}
 root.add(new THREE.Mesh(merge(stars),glow(0xffffff,{vertexColors:true})));
 for(let i=0;i<2;i++){
 const shade=new THREE.Mesh(new THREE.PlaneGeometry(1,1),glow(0x020820,{map:haloTex,transparent:true,opacity:.93,depthWrite:false}));
 shade.rotation.x=-Math.PI/2;shade.position.set(i?-.91:0,.005,i?.25:0);shade.scale.set(i?1.6:2.45,i?1:2.3,1);root.add(shade)}
