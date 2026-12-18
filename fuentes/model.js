 const sphere=new THREE.SphereGeometry(1,24,16),cube=new THREE.BoxGeometry(1,1,1);
 function group(parent){const g=new THREE.Group();parent.add(g);return g}
 function part(parent,geo,c,x,y,z,w,h,d,rot=0){
 const material=glow(c);
 material.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 norm;\n'+shader.vertexShader.replace('#include <begin_vertex>','norm=normalize(normalMatrix*normal);\n#include <begin_vertex>');
 shader.fragmentShader='varying vec3 norm;\n'+shader.fragmentShader.replace('#include <output_fragment>','#include <output_fragment>').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','vec3 N=normalize(norm);float rim=pow(1.-abs(N.z),3.);gl_FragColor=vec4(outgoingLight*(.44+.377*max(0.,dot(N,normalize(vec3(-.46,.64,.74)))))+vec3(.064,.11,.19)*rim,diffuseColor.a);');
 };
 const o=new THREE.Mesh(geo,material);
 o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=rot;parent.add(o);return o}
 const blue=0x1968df,gold=0xffb63d,white=0xfffff7,ink=0x112347;
 const light=new THREE.PointLight(0xfff5e7,.09,3);light.position.set(-.8,3,1.9);root.add(light);

 const coat=new THREE.SphereGeometry(1,44,36);
 const pts=coat.attributes.position;
 for(let i=0;i<pts.count;i++){
 const h=pts.getY(i),r=.46*(1+.16*Math.cos((h+.06)*5.1)*-1-.08*h);
 pts.setXYZ(i,pts.getX(i)*r,.72+h*.644,pts.getZ(i)*r*.87)}
 coat.computeVertexNormals();
 const plumage=glow(ink);
 plumage.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vP,vN;\n'+s.vertexShader.replace('#include <begin_vertex>','vP=position;vN=normalMatrix*normal;\n#include <begin_vertex>');
 s.fragmentShader='varying vec3 vP,vN;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
 vec3 n=normalize(vN);vec2 p=vec2(abs(vP.x),vP.y);
 float mask=min(length((p-vec2(.14,.929))/vec2(.203,.238)),length((p-vec2(.0,.53))/vec2(.336,.44)));
 float snow=(1.-smoothstep(.976,1.,mask))*smoothstep(.06,.18,vP.z);
 vec3 c=mix(vec3(.044,.101,.192),vec3(.985,.975,.927),snow);
 c=mix(c,vec3(1.,.47,.39),.57*(1.-smoothstep(.15,1.,length((p-vec2(.24,.884))/vec2(.081,.038))))*snow);
 float light=max(0.,dot(n,normalize(vec3(-.42,.73,.66))));
 gl_FragColor=vec4(c*(.57+.34*light)+vec3(.08,.16,.24)*pow(1.-abs(n.z),2.)+.045*pow(light,8.),1.);`)
 };
 function bird(hat,festive=true){
 const b=group(root),body=group(b),head=group(body),eyes=[],arms=[],feet=[];
 body.add(new THREE.Mesh(coat,plumage));
 function ball(parent,c,...v){return part(parent,sphere,c,...v)}
 for(const side of [-1,1]){
 const f=group(b);f.position.set(.173*side,0,.091);feet.push(f);
 ball(f,0xffa52e,0,.067,.06,.142,.066,.193);
 const wing=group(body);wing.position.set(.362*side,.669,-.006);arms.push(wing);
 ball(wing,0x142f52,0,-.155,0,.085,.237,.138);
 const eye=group(head);eye.position.set(.155*side,.982,.363);eyes.push(eye);
 ball(eye,0x061129,0,0,0,.047,.063,.033);
 ball(eye,white,-.013,.022,.028,.014,.016,.008);
 ball(eye,0x9ad9ff,.015,-.022,.03,.006,.006,.004)
 }
 ball(head,0xff9b24,0,.888,.398,.093,.046,.079);
 ball(head,0xffc649,0,.9,.409,.087,.033,.078);
 ball(body,hat,0,.696,0,.402,.064,.357);
 ball(body,hat,.168,.58,.339,.066,.158,.04,.3);
 if(festive){
 part(head,new THREE.ConeGeometry(.162,.34,32),hat,-.087,1.456,0,1,1,1,.24);
 ball(head,white,-.125,1.635,0,.052,.052,.052);
 for(let k=0;k<3;k++)ball(head,white,-.061-k*.023,1.354+k*.074,.122-k*.033,.017,.017,.015)
 }
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.64,1.3),glow(0x010619,{map:haloTex,transparent:true,depthWrite:false,opacity:.89}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.018;b.add(shadow);
 function animate(t,walk,wave,turn){
 const step=Math.sin(t),sway=step*walk;
 body.rotation.z=sway*.105+wave*.063*Math.sin(t*.62);body.position.y=.032*Math.abs(sway);
 head.rotation.y=turn*.145;body.rotation.y=turn*.22;
 for(let j=0;j<2;j++){const side=j?1:-1;
 eyes[j].scale.y=1-.965*Math.max(0,1-Math.abs((t%29)-12)/.64);
 feet[j].position.z=.09+side*.143*sway;feet[j].position.y=Math.max(0,side*Math.cos(t))*.09*walk;
 arms[j].rotation.z=side*(.47+.15*walk+(j?wave*(1.62+.39*Math.sin(t*1.25)):wave*.44));
 arms[j].rotation.x=side*sway*.56}
 }
 return {b,animate,body,eyes,arms,feet}
 }
