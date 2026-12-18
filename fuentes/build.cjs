const fs=require('fs'), path=require('path'), read=n=>fs.readFileSync(path.join(__dirname,n),'utf8')
let s=fs.readFileSync(path.join(__dirname,'../originales/Night Garden Path (Copy) (1).html'),'utf8')
function rep(a,b){if(!s.includes(a))throw Error(a);s=s.split(a).join(b)}
s=s.replace(/<link .*?>/g,'')
for(let [a,b] of Object.entries({
'lang="en"':'lang="es"','Night Garden Path (Copy)':'¡Feliz cumpleaños, Sara! 🐧','Night Garden Path':'Para Sara','Wander a lantern-lit garden after dark.':'Sigue los tulipanes azules. Un pingüino tiene algo para ti.','Step in':'Entrar al jardín','Controls':'Controles',' walk':' caminar','Mouse':'Ratón',' look<':' mirar<',' stroll<':' paseo<',' mute':' silenciar','A garden at night with a lantern-lit stone path, seen from eye height':'Jardín nocturno con tulipanes azules','This browser could not start 3D graphics, so the garden cannot be drawn here. Try a recent desktop browser.':'Abre el archivo en un navegador con WebGL para ver el jardín.','Stroll the path':'Ir al regalo','Strolling. Press to stop':'Pausar paseo','>Jump<':'>Saltar<','Sound on':'Sonido sí','Sound off':'Sonido no','Click the garden to look with the mouse. Space jumps. Esc frees the cursor.':'WASD para caminar · Espacio para saltar · Esc libera el cursor','Left thumb walks. Right thumb looks.':'Izquierda para caminar · Derecha para mirar','255,150,205':'76,168,255','255,170,210':'120,190,255','var U0=.9,':'var U0=.917,','Math.atan2(-s0.tx,-s0.tz)':'Math.atan2(s0.x-at(U0+.023).x,s0.z-at(U0+.023).z)','pitch:.02':'pitch:-.12','if(!still)P.tyaw+=dt*.04':'if(!still)P.tyaw=y0+.07*Math.sin(T*.32)','if(!started)return;':'if(!started||party)return;','if(!matchMedia(\'(pointer:coarse)\').matches)lock();':"if(LOW){$('hint').textContent='Izquierda para caminar · Derecha para mirar';$('jump').classList.remove('hide')}setStroll(true);",'soff=0}':'soff=0;P.tpitch=-.12; direction=((.05-su+1)%1)<.5?1:-1}','su=(su+1.4*dt/LEN)%1;':'su=(su+1+direction*2.25*dt/LEN)%1;','P.x=q.x;P.z=q.z;':'tg.multiplyScalar(direction);P.x=q.x;P.z=q.z;',"if(composer)composer.render();":"birthday(dt);if(composer)composer.render();",'var still=matchMedia':read('party.js')+'\nvar still=matchMedia','</head>':read('style.txt')+'</head>','<canvas id="world"':read('panel.txt')+'<canvas id="world"'})){
if(a===' walk'||a===' mute'||a==='Mouse')continue;rep(a,b)}
s=s.replace('>Mouse<','>Ratón<').replace(' walk</li>',' caminar</li>').replace(' mute</li>',' silenciar</li>')
s=s.replace(/<script src="([^"]+)"><\/script>/g,(_,url)=>'<script>\n'+read('lib/'+url.split('/').pop())+'\n</script>')

rep('function setMuted(m){muted=m;',"function setMuted(m){muted=m;$('volume').textContent=m?'Sonido no':'Sonido sí';$('volume').setAttribute('aria-label',m?'Activar sonido':'Silenciar');")
rep('vec3(.1,1.,.5)','vec3(.12,.74,1.)')
rep('vec3(.55,.25,1.)','vec3(.2,.36,1.)')
rep('acc*(6./30.)','acc*(9./30.)')
rep('Height),.75,.6,.52','Height),.48,.56,.69')
rep('Sigue los tulipanes azules. Un pingüino tiene algo para ti.','Sigue los tulipanes azules hasta encontrar tu sorpresa.')


rep('if(P.ground&&sdx','if(!party&&P.ground&&sdx')
rep('so.r+.22*e2,so.g+.42*e2,so.b+.58*e2','so.r+.055*e2,so.g+.12*e2,so.b+.21*e2')
rep('audioStart();','audioStart();if(AU)AU.ctx.resume().catch(()=>{});')


rep('var U0=.917','var U0=.413')
rep('at(U0+.023)','at(U0-.019)')
rep('direction=((.05-su+1)%1)<.5?1:-1','makeRoute()')
s=s.slice(0,s.lastIndexOf('      su=(su+'))+'      guide(dt);\n'+s.slice(s.lastIndexOf('    }else{\n      if(keys.ArrowLeft)'))
rep('}setStroll(true);','}beginWalk();')
rep('if(!started||party)return;', "if(!started||party)return;")
rep('if(!started){ if(!still)', 'if(party){P.vx=P.vz=0}else if(!started){ if(!still)')
for(const name of ['flowers','model','box','friends','show','audio'])rep('/* '+name+' */',read(name+'.js'))

rep('LOW?6500:13000','LOW?17100:18500');rep('0x9f78ff','0x165bec');rep('0xe6d8ff','0x98eaff')
rep('lit(.08,.2,.13,x,z,.5,.6)','lit(.065,.27,.185,x,z,.74,.76)')
rep('new THREE.OctahedronGeometry(.05,0),glow(0xffffff),NB','new THREE.SphereGeometry(.056,5,3),glow(0xffffff),NB')
rep('len=4+Math.floor(rnd()*11)','len=4+Math.floor(rnd()*12)')
rep('if(d<1.15)continue;', 'if(d<1.15||x>15&&x<24&&z<0&&z>-3.3)continue;');rep('birthday(dt);if(composer)','birthday(dt);if(composer&&!paperView)');
rep("function fail(){ $('err').style.display='block'; $('go').classList.add('hide'); }",read('compat.js'))
rep('var dt=Math.min(.05,(now-last)/1000);','var dt=Math.min(.05,Math.max(.0001,(now-last)/1000)); quality(now-last);')
rep('if(composer&&!paperView)','if(composer&&!paperView&&!eco)')

rep('function frame(now){','function frame(now){if(lost)return;')
rep('function up(e){', "addEventListener('blur',()=>{joy.x=joy.y=0;joy.id=look.id=null;$('stick').classList.add('hide')});function up(e){")
rep("</title>","</title>\n<link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2215%22%20fill%3D%22%23164487%22%2F%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2234%22%20rx%3D%2224%22%20ry%3D%2228%22%20fill%3D%22%23071e3b%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M32%2026C6%201%202%2058%2032%2058S58%201%2032%2026%22%2F%3E%3Cg%20fill%3D%22%23071e3b%22%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2232%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%2242%22%20cy%3D%2232%22%20r%3D%224%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23ffad28%22%20d%3D%22M22%2041Q32%2033%2042%2041L32%2049Z%22%2F%3E%3C%2Fsvg%3E\">")
for(let m of s.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1])
fs.writeFileSync(path.join(__dirname,'../web/index.html'),s)






