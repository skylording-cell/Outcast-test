import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

/* OUTCAST character system v2.0
 * Eight independent procedural studies. Geometry is deliberately modular so
 * artist-specific sculpting and licensed scan assets can replace parts later.
 */
const PROFILES={
 'Nettspend':{skin:'#d7aa91',hair:'#d8c6a9',style:'shag',coat:'#34313a',pants:'#17171d',face:'slim',head:[.345,.475,.305],jaw:.83,nose:.92,eye:.94,shoulder:.88,build:.88,length:1.28,metal:'silver'},
 'OsamaSon':{skin:'#895c49',hair:'#21191b',style:'dreads-blonde',coat:'#17171c',pants:'#111116',face:'broad',head:[.405,.46,.34],jaw:1.08,nose:1.12,eye:1.04,shoulder:1.05,build:1.02,length:1.22,metal:'gold'},
 'Che':{skin:'#986d5c',hair:'#21191b',style:'locs',coat:'#202126',pants:'#111218',face:'long',head:[.355,.50,.30],jaw:.91,nose:.95,eye:.98,shoulder:.96,build:.92,length:1.30,metal:'silver'},
 'prettifun':{skin:'#9b6e59',hair:'#d1ae7b',style:'blonde-locs',coat:'#171820',pants:'#15151a',face:'angular',head:[.365,.46,.315],jaw:.94,nose:.96,eye:.94,shoulder:.93,build:.90,length:1.16,metal:'gold'},
 'xaviersobased':{skin:'#b98268',hair:'#171416',style:'afro',coat:'#47734c',pants:'#202126',face:'soft',head:[.385,.455,.325],jaw:.98,nose:1.05,eye:1.08,shoulder:1.0,build:1.02,length:1.0,metal:'silver'},
 'fakemink':{skin:'#bd927b',hair:'#241b1b',style:'buzz',coat:'#202126',pants:'#17191a',face:'sharp',head:[.37,.465,.32],jaw:1.02,nose:.93,eye:.92,shoulder:1.0,build:.98,length:.08,metal:'silver'},
 'phreshboyswag':{skin:'#e0bda9',hair:'#30252a',style:'messy',coat:'#d1c2b1',pants:'#262329',face:'soft',head:[.385,.45,.32],jaw:.96,nose:.96,eye:1.07,shoulder:.92,build:.90,length:1.02,metal:'silver'},
 'Lucy Bedroque':{skin:'#986f61',hair:'#d8d1c5',style:'crop',coat:'#171922',pants:'#111217',face:'slim',head:[.355,.465,.31],jaw:.88,nose:.94,eye:1.0,shoulder:.94,build:.91,length:.66,metal:'silver'}
};
const M=(c,r=.72,me=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:me});
function add(g,geo,mat,pos=[0,0,0],scale=[1,1,1],rot=[0,0,0]){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.scale.set(...scale);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function ball(g,m,p,s,seg=28){return add(g,new THREE.SphereGeometry(1,seg,22),m,p,s);}
function line(g,pts,r,m,radial=9){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));return add(g,new THREE.TubeGeometry(c,Math.max(14,pts.length*7),r,radial,false),m);}
function capsule(g,m,a,b,r1,r2=r1){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const o=add(g,new THREE.CapsuleGeometry((r1+r2)/2,Math.max(.01,v.length()-(r1+r2)),6,12),m,A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
function face(g,d,skin,hair,eyeMat,lip){
 const [hx,hy,hz]=d.head;
 // Skull, tapered jaw and chin form a layered silhouette rather than a single sphere.
 ball(g,skin,[0,2.045,0],[hx,hy,hz]);
 ball(g,skin,[0,1.835,.075],[hx*.77,.245,hz*.83]);
 ball(g,skin,[0,1.69,.105],[hx*.40,.105,hz*.66]);
 for(const s of [-1,1]){
  ball(g,skin,[s*hx*.94,2.00,0],[.072,.125,.095]);
  ball(g,skin,[s*hx*.70,1.99,.145],[.105,.115,.10]); // cheek volume
  ball(g,skin,[s*.137*d.eye,2.105,.267],[.083,.055,.042]);
  ball(g,eyeMat,[s*.137*d.eye,2.105,.302],[.047,.031,.018]);
  ball(g,M('#f1d8c9',.34),[s*.124*d.eye,2.117,.318],[.012,.012,.008],12);
  // upper/lower eyelid arcs and brows
  line(g,[[s*.055,2.105,.299],[s*.13,2.145,.307],[s*.215,2.112,.286]],.014,skin);
  line(g,[[s*.065,2.075,.295],[s*.14,2.064,.305],[s*.21,2.082,.285]],.009,skin);
  line(g,[[s*.055,2.19,.286],[s*.135,2.215,.30],[s*.225,2.185,.27]],.021,hair);
 }
 // Nasal bridge, tip, alae and nostril shadow.
 ball(g,skin,[0,2.015,.305],[.052,.155,.066]);
 ball(g,skin,[0,1.925,.354],[.072,.052,.075]);
 for(const s of [-1,1]){ball(g,skin,[s*.055,1.925,.34],[.035,.029,.045]);ball(g,M('#70483f',.95),[s*.039,1.906,.383],[.014,.009,.009],12);}
 // Distinct upper/lower lip volume, philtrum and mouth crease.
 line(g,[[-.085,1.82,.315],[-.04,1.833,.337],[0,1.825,.34],[.04,1.833,.337],[.085,1.82,.315]],.018,lip);
 line(g,[[-.075,1.805,.32],[0,1.795,.341],[.075,1.805,.32]],.016,M('#a56e65',.68));
 line(g,[[-.025,1.87,.315],[0,1.85,.326],[.025,1.87,.315]],.008,M('#99695e'));
}
function hairBuild(g,d,hair,accent){
 const style=d.style;
 if(style==='afro'){
  ball(g,hair,[0,2.42,-.01],[.515,.445,.47],32);
  for(let i=0;i<190;i++){const a=i*2.399, y=2.40+Math.sin(i*1.71)*.34, rr=.18+(i%17)*.021;ball(g,hair,[Math.cos(a)*rr,y,Math.sin(a)*rr],[.048,.052,.05],12);}
  return;
 }
 if(style==='buzz'){
  // Close crop hugs skull; hairline is high and temples stay exposed.
  ball(g,hair,[0,2.405,-.012],[.356,.095,.292],32);
  const stubble=M('#3c2d2b',.98);for(let i=0;i<180;i++){const a=i*2.399,rr=.07+(i%17)*.017,x=Math.cos(a)*rr,z=Math.sin(a)*rr*.8,y=2.405+.095*Math.sqrt(Math.max(.04,1-(x/.36)**2-(z/.30)**2));ball(g,stubble,[x,y,z],[.006,.007,.006],8);}
  for(const s of [-1,1])ball(g,hair,[s*.305,2.32,-.005],[.047,.052,.18],16);return;
 }
 ball(g,hair,[0,2.37,-.012],[style==='crop'?.37:.38,.235,.34]);
 if(style==='crop'){
  for(let i=0;i<42;i++){const a=i*2.4;ball(g,hair,[Math.cos(a)*.26,2.49+Math.sin(i*1.7)*.035,Math.sin(a)*.23],[.065,.055,.07],12);}return;
 }
 if(style==='shag'||style==='messy'){
  // crown clumps, fringe and a full rear nape mass
  for(let i=0;i<48;i++){const x=-.39+(i%12)*.071,y=2.43+Math.sin(i*1.8)*.10,z=.10+(i%5)*.035;line(g,[[x*.65,2.48,-.04],[x,2.36,z],[x*1.08,2.18,z+.08],[x*1.1,2.02+(i%3)*.035,z+.10]],.032+(i%3)*.004,hair);}
  ball(g,hair,[0,2.14,-.235],[.37,.39,.19]);
  for(let i=0;i<36;i++){const x=-.35+(i%12)*.064,row=Math.floor(i/12);line(g,[[x*.7,2.39,-.20],[x,2.18,-.30],[x*1.04,1.94-row*.035,-.33],[x*.98,1.72-row*.06,-.30]],.029+(i%4)*.004,hair);}
  for(const s of [-1,1])for(let j=0;j<8;j++)line(g,[[s*.27,2.39,-.03],[s*.39,2.18-j*.012,-.06],[s*.37,1.97-j*.04,.02],[s*.29,1.80-j*.065,.10]],.032,hair);
  return;
 }
 // Locs / dreads: varying lengths, widths and alternating light accents, distributed around skull.
 const count=style==='dreads-blonde'?42:style==='blonde-locs'?38:36;
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2,x=Math.cos(a)*.335,z=Math.sin(a)*.30,len=d.length*(.78+(i%9)*.065),sway=Math.sin(i*1.7)*.055;
  const pts=[[x*.55,2.49,z*.55],[x,2.28,z],[x*1.12+sway,2.03-len*.28,z*1.12],[x*1.16+sway,1.78-len*.56,z*1.18],[x*1.12+sway,1.55-len*.75,z*1.18]];
  line(g,pts,style==='locs'?.043:.047,hair,10);
  if(style==='dreads-blonde'&&i%3===0)line(g,pts,.015,accent,7);
  if(style==='blonde-locs'&&i%4===0)line(g,pts,.012,M('#80634b'),7);
 }
 // Explicit back row fills the silhouette when viewed from behind.
 for(let i=0;i<15;i++){const x=-.31+i*.044;line(g,[[x,2.43,-.22],[x*1.08,2.17,-.33],[x*1.1,1.88,-.36],[x*1.05,1.58-(i%4)*.05,-.32]],.037,hair,8);}
}
function buildCharacter(name){
 const d=PROFILES[name]||PROFILES.Nettspend,root=new THREE.Group();
 const skin=M(d.skin,.82),hair=M(d.hair,.9),accent=M(d.style==='dreads-blonde'?'#d7c09a':'#a98a69',.85),cloth=M(d.coat,.86),pants=M(d.pants,.9),seam=M('#77717a',.78),metal=M(d.metal==='gold'?'#c5a15e':'#c6c8d0',.24,.82),eye=M('#171316',.28),lip=M('#87564f',.8),shoe=M('#111116',.8);
 // torso, neck and shoulder/chest volumes
 const sh=d.shoulder,b=d.build;
 add(root,new THREE.CapsuleGeometry(.29*b,.43*b,7,18),cloth,[0,1.12,0],[1.18*sh,1.05,.78]);
 ball(root,cloth,[0,1.40,0],[.37*sh,.22,.28]);
 add(root,new THREE.CylinderGeometry(.115,.13,.25,20),skin,[0,1.59,0]);
 // lower body and separated legs
 add(root,new THREE.CylinderGeometry(.245*b,.27*b,.31,24),pants,[0,.70,0],[1,1,.78]);
 for(const s of [-1,1]){
  capsule(root,cloth,[s*.145,.66,0],[s*.16,.18,0],.115,.09);
  ball(root,cloth,[s*.16,.19,0],[.105,.13,.11]);
  add(root,new THREE.BoxGeometry(.23,.105,.39),shoe,[s*.16,.045,.095],[1,1,1]);
  // sleeves and anatomically separate forearms
  capsule(root,cloth,[s*.34,1.39,0],[s*.47,.91,.025],.105,.085);
  capsule(root,skin,[s*.47,.91,.025],[s*.49,.57,.055],.073,.058);
  ball(root,skin,[s*.49,.53,.07],[.073,.09,.055]);
  // thumb and four individually modelled fingers
  for(let f=0;f<4;f++){const x=s*(.455+(f-1.5)*.027);capsule(root,skin,[x,.50,.08],[x+s*(f===0?.005:0),.385-(f%2)*.018,.09],.014,.011);}
  capsule(root,skin,[s*.435,.52,.09],[s*.39,.445,.13],.018,.014);
 }
 // outerwear details: front panels, collar, seams, cuff geometry
 for(const s of [-1,1]){
  add(root,new THREE.BoxGeometry(.16,.60,.035),cloth,[s*.125,1.12,.235],[1,1,1],[0,0,-s*.07]);
  line(root,[[s*.27,1.38,.22],[s*.31,1.10,.235],[s*.27,.86,.20]],.008,seam);
  add(root,new THREE.CylinderGeometry(.09,.09,.07,16),cloth,[s*.47,.62,.03]);
 }
 face(root,d,skin,hair,eye,lip);
 hairBuild(root,d,hair,accent);
 // signature accessories and material-specific geometry
 if(name==='Lucy Bedroque'){
  for(const s of [-1,1]){add(root,new THREE.BoxGeometry(.17,.105,.055),M('#080b12',.16,.22),[s*.14,2.105,.315]);line(root,[[s*.055,2.16,.31],[s*.14,2.17,.32],[s*.225,2.15,.30]],.012,metal);}
  line(root,[[-.055,2.11,.31],[0,2.12,.35],[.055,2.11,.31]],.009,metal);
 }
 if(['OsamaSon','Che','prettifun'].includes(name)){line(root,[[-.21,1.48,.24],[0,1.13,.31],[.21,1.48,.24]],.012,metal);ball(root,metal,[0,1.13,.32],[.045,.055,.025]);}
 if(name==='Nettspend'){line(root,[[-.19,1.48,.25],[0,1.18,.31],[.19,1.48,.25]],.012,metal);ball(root,metal,[0,1.19,.32],[.025,.045,.02]);}
 if(name==='fakemink'){
  // dark jacket draped over shoulders, with lapels and a plain black tee
  const jacket=M('#303039',.92);for(const s of [-1,1]){add(root,new THREE.BoxGeometry(.22,.62,.19),jacket,[s*.36,1.34,-.01],[1,1,1],[0,0,s*.12]);add(root,new THREE.BoxGeometry(.11,.43,.045),jacket,[s*.14,1.16,.27],[1,1,1],[0,0,-s*.22]);}
 }
 if(name==='phreshboyswag'){for(const s of [-1,1])add(root,new THREE.BoxGeometry(.12,.48,.045),M('#e8dfd3',.9),[s*.14,1.13,.27],[1,1,1],[0,0,s*.30]);}
 // waist seam and subtle clothing hardware
 line(root,[[-.23,.84,.19],[0,.82,.22],[.23,.84,.19]],.009,seam);
 root.position.y=.12;return root;
}
const active=new Map();
function mount(name,host){unmount(host);const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(w,h);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x100d17,8,18);const camera=new THREE.PerspectiveCamera(31,w/h,.1,60);let distance=7.15;camera.position.set(0,2.35,distance);camera.lookAt(0,1.23,0);
 scene.add(new THREE.HemisphereLight(0xd9e4ff,0x211522,2.0));const key=new THREE.DirectionalLight(0xffe6d0,3.0);key.position.set(-3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const rim=new THREE.PointLight(0xa982ff,25,9);rim.position.set(3,3,-2);scene.add(rim);const fill=new THREE.PointLight(0x8dbbff,10,8);fill.position.set(-3,2,3);scene.add(fill);
 const floor=add(scene,new THREE.CylinderGeometry(1.25,1.3,.12,64),M('#25202e',.32,.55),[0,-.12,0]);add(scene,new THREE.TorusGeometry(1.12,.012,8,80),M('#a98bd1',.28,.8),[0,-.045,0],[1,1,1],[Math.PI/2,0,0]);const model=buildCharacter(name);scene.add(model);
 let dragging=false,lastX=0,lastY=0,rx=0,ry=-.16,pinch=0;const canvas=renderer.domElement;
 const down=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;ry+=(e.clientX-lastX)*.009;rx=Math.max(-.28,Math.min(.28,rx+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;model.rotation.set(rx,ry,0)};const up=()=>dragging=false;
 const wheel=e=>{e.preventDefault();distance=THREE.MathUtils.clamp(distance+Math.sign(e.deltaY)*.38,5.1,9.2);camera.position.z=distance;};
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('wheel',wheel,{passive:false});
 const reset=()=>{rx=0;ry=-.16;distance=7.15;camera.position.set(0,2.35,distance);camera.lookAt(0,1.23,0);model.rotation.set(0,ry,0)};
 const controls=document.createElement('div');controls.className='outcast-3d-controls';controls.innerHTML='<button type="button" aria-label="Уменьшить" data-zoom="in">−</button><button type="button" aria-label="Сбросить камеру" data-reset="1">↺</button><button type="button" aria-label="Увеличить" data-zoom="out">+</button>';host.appendChild(controls);
 const click=e=>{if(e.target.dataset.reset){reset();return;}if(e.target.dataset.zoom){distance=THREE.MathUtils.clamp(distance+(e.target.dataset.zoom==='out'?.55:-.55),5.1,9.2);camera.position.z=distance;}};controls.addEventListener('click',click);
 const resize=()=>{if(!host.isConnected)return;const ww=Math.max(1,host.clientWidth),hh=Math.max(1,host.clientHeight);camera.aspect=ww/hh;camera.updateProjectionMatrix();renderer.setSize(ww,hh)};const observer=new ResizeObserver(resize);observer.observe(host);let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);if(!dragging)model.rotation.y+=.0015;renderer.render(scene,camera)};animate();active.set(host,{renderer,scene,model,observer,frame,reset,controls,canvas,click,wheel,down,move,up});return active.get(host);
}
function unmount(host){const old=active.get(host);if(!old)return;cancelAnimationFrame(old.frame);old.observer.disconnect();old.controls.removeEventListener('click',old.click);old.canvas.removeEventListener('pointerdown',old.down);old.canvas.removeEventListener('pointermove',old.move);old.canvas.removeEventListener('pointerup',old.up);old.canvas.removeEventListener('pointercancel',old.up);old.canvas.removeEventListener('wheel',old.wheel);old.renderer.dispose();old.renderer.domElement.remove();old.controls.remove();old.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose();}});active.delete(host);}
window.OUTCAST3D={mount,unmount,reset(host){active.get(host)?.reset();},profiles:Object.keys(PROFILES),version:'2.0.0'};
