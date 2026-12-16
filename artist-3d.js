import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

/* OUTCAST character system v3.1
 * Eight independent procedural studies. Geometry is deliberately modular so
 * artist-specific sculpting and licensed scan assets can replace parts later.
 * v2.1: neck-length locs, distinct OsamaSon/Che hair silhouettes, OsamaSon white locs.
 */
const PROFILES={
 'Nettspend':{iris:'#7c5365',skin:'#d7aa91',hair:'#d8c6a9',style:'shag',coat:'#34313a',pants:'#17171d',face:'slim',head:[.345,.475,.305],jaw:.83,nose:.92,eye:.94,shoulder:.88,build:.88,length:1.28,metal:'silver',brow:.88,cheek:.91,lip:1.0,ear:1.0},
 'OsamaSon':{iris:'#4b302d',skin:'#895c49',hair:'#21191b',style:'dreads-blonde',coat:'#17191f',pants:'#111116',face:'broad',head:[.405,.46,.34],jaw:1.08,nose:1.12,eye:1.04,shoulder:1.05,build:1.02,length:1.22,metal:'silver',brow:1.08,cheek:1.08,lip:1.08,ear:1.0},
 'Che':{iris:'#392b2c',skin:'#986d5c',hair:'#171416',style:'locs',coat:'#17171c',pants:'#111218',face:'long',head:[.355,.50,.30],jaw:.91,nose:.95,eye:.98,shoulder:.96,build:.92,length:1.30,metal:'silver',brow:1.02,cheek:.94,lip:.96,ear:.96},
 'prettifun':{iris:'#563a35',skin:'#9b6e59',hair:'#d1ae7b',style:'blonde-locs',coat:'#171820',pants:'#15151a',face:'angular',head:[.365,.46,.315],jaw:.94,nose:.96,eye:.94,shoulder:.93,build:.90,length:1.16,metal:'silver',brow:.96,cheek:1.02,lip:1.12,ear:1.0},
 'xaviersobased':{iris:'#49332e',skin:'#b98268',hair:'#171416',style:'afro',coat:'#47734c',pants:'#202126',face:'soft',head:[.385,.455,.325],jaw:.98,nose:1.05,eye:1.08,shoulder:1.0,build:1.02,length:1.0,metal:'silver',brow:.94,cheek:1.04,lip:1.06,ear:1.06},
 'fakemink':{iris:'#5d463e',skin:'#bd927b',hair:'#241b1b',style:'mullet',coat:'#202126',pants:'#17191a',face:'sharp',head:[.37,.465,.32],jaw:1.02,nose:.93,eye:.92,shoulder:1.0,build:.98,length:1.08,metal:'silver',brow:1.12,cheek:.96,lip:.94,ear:1.0},
 'phreshboyswag':{iris:'#6d5149',skin:'#e0bda9',hair:'#30252a',style:'messy',coat:'#d1c2b1',pants:'#262329',face:'soft',head:[.385,.45,.32],jaw:.96,nose:.96,eye:1.07,shoulder:.92,build:.90,length:1.02,metal:'silver',brow:.93,cheek:1.0,lip:1.12,ear:1.0},
 'Lucy Bedroque':{iris:'#44313b',skin:'#986f61',hair:'#241b1c',style:'lucy-locs',coat:'#171922',pants:'#111217',face:'slim',head:[.355,.465,.31],jaw:.88,nose:.94,eye:1.0,shoulder:.94,build:.91,length:.66,metal:'silver',brow:1.0,cheek:.94,lip:1.0,ear:1.0}
};
const M=(c,r=.72,me=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:me});
function add(g,geo,mat,pos=[0,0,0],scale=[1,1,1],rot=[0,0,0]){const o=new THREE.Mesh(geo,mat);o.position.set(...pos);o.scale.set(...scale);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function ball(g,m,p,s,seg=28){return add(g,new THREE.SphereGeometry(1,seg,22),m,p,s);}
function line(g,pts,r,m,radial=9){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));return add(g,new THREE.TubeGeometry(c,Math.max(14,pts.length*7),r,radial,false),m);}
function capsule(g,m,a,b,r1,r2=r1){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A);const o=add(g,new THREE.CapsuleGeometry((r1+r2)/2,Math.max(.01,v.length()-(r1+r2)),6,12),m,A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
function face(g,d,skin,hair,eyeMat,lip){
 const [hx,hy,hz]=d.head, jaw=d.jaw||1, cheek=d.cheek||1, brow=d.brow||1;
 // Layered cranial mass, tapered lower face and cheek planes.
 ball(g,skin,[0,2.045,0],[hx,hy,hz],40);
 ball(g,skin,[0,1.835,.075],[hx*.77*jaw,.245,hz*.83]);
 ball(g,skin,[0,1.69,.105],[hx*.40*jaw,.105,hz*.66]);
 for(const side of [-1,1]){
  ball(g,skin,[side*hx*.94,2.00,0],[.072*d.ear,.125,.095]);
  ball(g,skin,[side*hx*.70*cheek,1.99,.145],[.105*cheek,.115*cheek,.10]);
  // orbital socket, eye white, iris and sculpted eyelids
  ball(g,M('#68483f',.95),[side*.137*d.eye,2.105,.274],[.094,.067,.028]);
  ball(g,M('#ead8ca',.34),[side*.137*d.eye,2.105,.291],[.073,.043,.025]);
  ball(g,eyeMat,[side*.137*d.eye,2.105,.313],[.034,.032,.014]);
  ball(g,M('#171316',.16),[side*.137*d.eye,2.104,.326],[.016,.021,.009],16);
  ball(g,M('#fff5ec',.18),[side*.124*d.eye,2.119,.337],[.010,.011,.006],12);
  ball(g,M('#fff5ec',.22),[side*.151*d.eye,2.094,.336],[.004,.005,.003],8);
  line(g,[[side*.055,2.105,.299],[side*.13,2.145,.307],[side*.215,2.112,.286]],.014,skin);
  line(g,[[side*.065,2.075,.295],[side*.14,2.064,.305],[side*.21,2.082,.285]],.009,skin);
  // Individual brow shape varies per performer.
  line(g,[[side*.055,2.19,.286],[side*.135,2.215+(brow-1)*.055,.30],[side*.225,2.185,.27]],.022* brow,hair);
 }
 // Nasal bridge, tip, alae and nostril shadow, with profile-specific width.
 ball(g,skin,[0,2.015,.305],[.052*d.nose,.155,.066]);
 ball(g,skin,[0,1.925,.354],[.072*d.nose,.052,.075]);
 for(const side of [-1,1]){ball(g,skin,[side*.055*d.nose,1.925,.34],[.035,.029,.045]);ball(g,M('#70483f',.95),[side*.039*d.nose,1.906,.383],[.014,.009,.009],12);}
 // Philtrum and dimensional cupid's bow / lower lip.
 line(g,[[-.085,1.82,.315],[-.04,1.833,.337],[0,1.825,.34],[.04,1.833,.337],[.085,1.82,.315]],.018*(d.lip||1),lip);
 ball(g,lip,[0,1.803,.329],[.072*(d.lip||1),.018,.012],20);
 line(g,[[-.025,1.87,.315],[0,1.85,.326],[.025,1.87,.315]],.008, M('#99695e'));
}

function hairBuild(g,d,hair,accent){
 const style=d.style;
 if(style==='mullet'){
  // Fakemink: close low fade, short textured top and compact back mullet.
  ball(g,hair,[0,2.405,-.012],[.365,.105,.30],36);
  const fade=M('#493735',.98);
  for(let i=0;i<130;i++){const a=i*2.399,rr=.12+(i%13)*.014,x=Math.cos(a)*rr,z=Math.sin(a)*rr*.78;ball(g,fade,[x,2.395+.09*Math.sqrt(Math.max(.04,1-(x/.37)**2-(z/.31)**2)),z],[.006,.007,.006],8);}
  for(let i=0;i<34;i++){const a=i*2.4;ball(g,hair,[Math.cos(a)*.23,2.48+Math.sin(i*1.7)*.035,Math.sin(a)*.20],[.052,.035,.055],12);}
  ball(g,hair,[0,2.20,-.245],[.31,.24,.13]);
  for(let side of [-1,1])for(let j=0;j<4;j++)line(g,[[side*.25,2.36,-.12],[side*.30,2.19-j*.015,-.24],[side*.27,2.04-j*.035,-.31]],.025,hair);
  return;
 }
 if(style==='lucy-locs'){
  // Lucy Bedroque: dark locs with a few warm light tips, framing the face.
  ball(g,hair,[0,2.40,-.01],[.37,.19,.32],32);
  for(let i=0;i<26;i++){const a=i/26*Math.PI*2,x=Math.cos(a)*.30,z=Math.sin(a)*.27;
   const pts=[[x*.65,2.47,z*.65],[x,2.28,z],[x*1.04,2.08,z*1.08],[x*1.02,1.91,z*1.10]];
   line(g,pts,.034,hair,9);
   if([2,7,13,19,23].includes(i))line(g,[pts[2],pts[3]],.033,M('#b8a18e',.86),8);
  }
  return;
 }
 if(style==='afro'){
  ball(g,hair,[0,2.42,-.01],[.49,.405,.445],40);
  for(let i=0;i<280;i++){const a=i*2.399, y=2.40+Math.sin(i*1.71)*.31, rr=.15+(i%19)*.018;const x=Math.cos(a)*rr,z=Math.sin(a)*rr;ball(g,hair,[x,y,z],[.031,.034,.032],12);if(i%3===0)ball(g,M('#3a2926',.92),[x+.012,y+.018,z+.012],[.009,.010,.009],8);}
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
  for(let i=0;i<24;i++){const x=-.34+(i%8)*.095,y=2.39-Math.floor(i/8)*.105;ball(g,hair,[x,y,.17],[.055,.065,.05],12);}
  ball(g,M('#6d5547',.96),[0,2.49,-.015],[.31,.055,.27]); // darker root depth
  for(let i=0;i<36;i++){const x=-.35+(i%12)*.064,row=Math.floor(i/12);line(g,[[x*.7,2.39,-.20],[x,2.18,-.30],[x*1.04,1.94-row*.035,-.33],[x*.98,1.72-row*.06,-.30]],.029+(i%4)*.004,hair);}
  for(const s of [-1,1])for(let j=0;j<8;j++)line(g,[[s*.27,2.39,-.03],[s*.39,2.18-j*.012,-.06],[s*.37,1.97-j*.04,.02],[s*.29,1.80-j*.065,.10]],.032,hair);
  return;
 }
 // Locs / dreads: all hanging strands stop at the top of the neck.
 // OsamaSon has thicker, freer-form locs; Che has finer, more orderly,
 // slightly side-parted locs so the two silhouettes cannot read as one model.
 const isOsama=style==='dreads-blonde';
 const isPretti=style==='blonde-locs';
 const count=isOsama?38:(isPretti?34:30);
 const endY=1.735; // neck begins at y=1.715; leave a tiny natural clearance
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2+(isOsama?0:.10);
  let x=Math.cos(a)* (isOsama?.335:.325), z=Math.sin(a)*(isOsama?.30:.292);
  // Che's part and distribution are deliberately asymmetric, with a tighter
  // swept-back crown; OsamaSon keeps a fuller, more irregular crown.
  if(!isOsama){x+=.035*Math.sin(a*2);z-=.018;}
  const sway=Math.sin(i*1.7+(isOsama?0:.8))*(isOsama?.052:.026);
  const endX=x*(isOsama?1.12:1.04)+sway;
  const endZ=z*(isOsama?1.16:1.10);
  const thickness=isOsama?.046:(isPretti?.040:.032);
  const pts=[
   [x*.52,2.49,z*.52],
   [x,2.29,z],
   [x*1.08+sway*.35,2.08,z*1.06],
   [endX*.98,1.91,endZ],
   [endX,endY+Math.sin(i*1.3)*.012,endZ]
  ];
  line(g,pts,thickness,hair,12);
  ball(g,hair,[endX,endY+Math.sin(i*1.3)*.012,endZ],[thickness*.82,thickness*.9,thickness*.82],12);
  // OsamaSon's signature pale/white locs: only four clearly readable strands,
  // not a repeated highlight on every few locs.
  if(isOsama && [3,12,22,31].includes(i)){
   const white=M('#eee9df',.72);
   line(g,pts,.014,white,8);
  }
  // Che's finer locs have restrained, low-contrast strand definition.
  if(!isOsama && i%5===1){
   line(g,pts,.007,M(isPretti?'#ead6b6':'#4a3733',.86),7);
  }
  if(isPretti && [2,8,15,23,29].includes(i)){
   line(g,pts,.010,M('#ead8bd',.72),7);
  }
 }
 // Artist-specific strand breakup: fine tapered highlight ribbons add depth without
 // replacing the underlying loc/twist silhouette.
 if(isOsama || isPretti || style==='locs'){
  const strandMat=M(isPretti?'#ead9bd':(isOsama?'#4a3838':'#38282a'),.82);
  for(let i=0;i<Math.floor(count*.62);i++){
   const a=i/count*Math.PI*2+(isOsama?0:.10);
   const x=Math.cos(a)*(isOsama?.335:.325), z=Math.sin(a)*(isOsama?.30:.292);
   const sway=Math.sin(i*1.7+(isOsama?0:.8))*(isOsama?.052:.026);
   const ex=x*(isOsama?1.12:1.04)+sway, ez=z*(isOsama?1.16:1.10);
   line(g,[[x*.52,2.47,z*.52],[x*.98,2.28,z],[x*1.06+sway*.35,2.08,z*1.06],[ex*.98,1.92,ez]],.0045,strandMat,5);
  }
 }
 // Rear row follows the same neck-level limit; no strands hang over the torso.
 for(let i=0;i<(isOsama?13:(isPretti?12:11));i++){
  const x=-.30+i*(isOsama?.05:.055);
  const sway=Math.sin(i*1.4)*(isOsama?.035:.018);
  const pts=[
   [x,2.44,-.22],
   [x*1.04,2.19,-.32],
   [x*1.08+sway,1.98,-.35],
   [x*1.06+sway,1.84,-.34],
   [x*1.04+sway,endY,-.31]
  ];
  line(g,pts,isOsama?.036:(isPretti?.030:.026),hair,8);
  if(isOsama && [2,8,11].includes(i))line(g,pts,.012,M('#eee9df',.72),7);
 }

}

/* Fine sculpt pass: layered facial, hair, tailoring and sneaker details. */
function addSculptDetails(root,d,name,skin,hair,cloth,pants,metal){
 const stitch=M('#a9a0a0',.9),shadow=M('#59413b',.98),highlight=M('#f0d7c8',.48),dark=M('#111116',.9);
 // Sculpted ears, inner ear folds, cheek freckles and subtle under-eye accents.
 for(const side of [-1,1]){
  line(root,[[side*.315,2.035,.035],[side*.365,2.075,.045],[side*.385,2.015,.055],[side*.35,1.965,.065]],.012,shadow,7);
  line(root,[[side*.325,2.025,.075],[side*.35,2.04,.082],[side*.36,2.005,.082]],.008,highlight,7);
  // Delicate lower eyelid highlight adds depth without changing eye placement.
  line(root,[[side*.075,2.073,.315],[side*.14,2.055,.33],[side*.205,2.076,.306]],.006,highlight,7);
 }
 // Face-specific tiny details and facial hair / beauty marks.
 if(name==='Nettspend'){
  for(let i=0;i<5;i++)ball(root,shadow,[-.17+i*.018,1.91+(i%2)*.018,.318],[.006,.006,.004],8);
  line(root,[[-.10,1.78,.319],[0,1.765,.333],[.10,1.78,.319]],.006,shadow,7);
 }else if(name==='OsamaSon'){
  ball(root,shadow,[.20,1.91,.292],[.014,.009,.006],10);
  const stud=new THREE.Mesh(new THREE.TorusGeometry(.025,.006,8,18),metal);stud.position.set(-.37,1.99,.055);stud.rotation.y=Math.PI/2;root.add(stud);
 }else if(name==='Che'){
  line(root,[[-.09,1.79,.321],[0,1.775,.337],[.09,1.79,.321]],.007,shadow,7);
 }else if(name==='prettifun'){
  for(let i=0;i<3;i++)ball(root,metal,[.36,2.00-i*.035,.035],[.012,.012,.012],10);
 }else if(name==='fakemink'){
  line(root,[[-.17,1.80,.31],[0,1.79,.33],[.17,1.80,.31]],.006,shadow,7);
 }else if(name==='phreshboyswag'){
  ball(root,highlight,[-.18,1.91,.307],[.009,.009,.005],8);
 }
 // Tailoring: raised collar, double-stitched seams, pocket flaps, cuff ribs.
 for(const side of [-1,1]){
  line(root,[[side*.09,1.49,.238],[side*.16,1.43,.272],[side*.24,1.39,.23]],.014,cloth,8);
  line(root,[[side*.285,1.31,.205],[side*.30,1.12,.224],[side*.27,.94,.20]],.006,stitch,7);
  for(let k=0;k<3;k++)line(root,[[side*.44,.67+k*.018,.08],[side*.51,.67+k*.018,.08]],.006,stitch,6);
 }
 // Front closure, pocket construction and garment folds.
 line(root,[[0,1.43,.265],[0,1.12,.292],[0,.91,.245]],.009,stitch,7);
 for(const side of [-1,1]){
  const pocket=add(root,new THREE.BoxGeometry(.115,.12,.018),cloth,[side*.19,1.02,.246],[1,1,1],[0,0,-side*.08]);
  line(root,[[side*.135,1.08,.258],[side*.19,1.08,.262],[side*.245,1.08,.258]],.006,stitch,7);
  // Natural fabric fold ridges on sleeve and trouser knee.
  line(root,[[side*.35,1.22,.13],[side*.39,1.16,.16],[side*.43,1.10,.14]],.008,stitch,7);
  line(root,[[side*.13,.57,.09],[side*.17,.53,.105],[side*.21,.56,.09]],.009,stitch,7);
 }
 // Trouser side piping and ankle cuffs.
 for(const side of [-1,1]){
  line(root,[[side*.27,.78,.02],[side*.275,.54,.035],[side*.22,.28,.05]],.008,stitch,7);
  line(root,[[side*.09,.20,.035],[side*.16,.18,.045],[side*.23,.20,.035]],.012,pants,8);
 }
 // Shoe panels, heel counter, toe cap and side emblem-like abstract detail.
 const soleLine=M('#f5eee7',.56);
 for(const side of [-1,1]){
  line(root,[[side*.04,.12,.29],[side*.16,.13,.31],[side*.27,.12,.28]],.009,soleLine,7);
  line(root,[[side*.045,.19,-.12],[side*.16,.205,-.13],[side*.27,.19,-.10]],.008,metal,7);
  for(let n=0;n<3;n++)line(root,[[side*.27,.055,-.02+n*.06],[side*.28,.055,.01+n*.06]],.006,dark,6);
 }
 // Material breakup: subtle matte panels keep the toy from reading as one plastic shell.
 const matteFabric=M(d.coat,.96),rib=M(d.coat,.82);
 for(const side of [-1,1]){
  add(root,new THREE.BoxGeometry(.018,.40,.012),rib,[side*.295,1.15,.236]);
 }
}

function buildCharacter(name){
 const d=PROFILES[name]||PROFILES.Nettspend,root=new THREE.Group();
 const skin=M(d.skin,.39,.015),hair=M(d.hair,.66),accent=M(d.style==='dreads-blonde'?'#d7c09a':'#a98a69',.78),cloth=M(d.coat,.94),pants=M(d.pants,.96),seam=M('#77717a',.82),metal=M(d.metal==='gold'?'#c5a15e':'#c6c8d0',.2,.88),eye=M(d.iris||'#171316',.2,.03),lip=M('#87564f',.72),shoe=M('#111116',.62,.04);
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
  // Chunky collector-toy sneaker: layered sole, rounded toe, heel and lacing.
  const sneaker=M(d.shoe||d.coat,.48,.04),sole=M('#e7e1dc',.58,.02),rubber=M('#bcb5b0',.72);
  add(root,new THREE.BoxGeometry(.255,.075,.405),sole,[s*.16,.035,.105]);
  add(root,new THREE.BoxGeometry(.245,.035,.392),rubber,[s*.16,.012,.105]);
  ball(root,sneaker,[s*.16,.105,.145],[.133,.092,.225],24);
  ball(root,sneaker,[s*.16,.105,-.075],[.119,.09,.13],20);
  add(root,new THREE.BoxGeometry(.19,.035,.19),M('#d9d1ca',.68),[s*.16,.185,.055],[1,1,1],[0,0,-s*.05]);
  for(let lace=0;lace<4;lace++){
   const yy=.19-lace*.018, zz=.13-lace*.045;
   line(root,[[s*.105,yy,zz],[s*.16,yy+.018,zz+.025],[s*.215,yy,zz]],.009,sole,7);
  }
  for(const side of [-1,1])for(let eyelet=0;eyelet<3;eyelet++)ball(root,metal,[s*.16+side*.075,.19-eyelet*.022,.14-eyelet*.045],[.009,.009,.009],8);
  line(root,[[s*.16,.19,.16],[s*.16,.205,.21],[s*.16,.19,.25]],.009,sole,7);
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
 const hairGroup=new THREE.Group();
 hairBuild(hairGroup,d,hair,accent);
 // Recenter the hair assembly around the crown so its secondary motion pivots
 // at the scalp instead of swinging around the character origin.
 hairGroup.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='TubeGeometry')o.geometry.translate(0,-2.4,0);if(o.isMesh)o.position.y-=2.4;});
 hairGroup.position.y=2.4;root.add(hairGroup);
 root.userData.hairDynamics=[{pivot:hairGroup,baseZ:0,baseX:0,phase:.7,weight:.45}];
 addSculptDetails(root,d,name,skin,hair,cloth,pants,metal);
 // Premium designer-toy sculpt pass: enlarge the cranial silhouette and
 // facial features while retaining each profile's individual geometry.
 root.children.forEach(o=>{
  if(o.position.y>1.72 && o.position.y<2.58){
   o.scale.x*=1.075; o.scale.y*=1.055; o.scale.z*=1.055;
  }
  if(o.position.y>2.02 && o.position.y<2.19 && o.position.z>.25){
   o.scale.x*=1.13; o.scale.y*=1.10;
  }
 });
 // Artist-specific silhouettes and garment construction; avoid one shared outfit.
 if(name==='Nettspend'){
  const puffer=M('#292832',.72);for(const y of [1.48,1.34,1.19,1.04])line(root,[[-.31,y,.18],[0,y-.025,.255],[.31,y,.18]],.012,seam);
  add(root,new THREE.BoxGeometry(.08,.30,.035),M('#b8b2aa',.35,.35),[.25,1.29,.245]);
 }
 if(name==='OsamaSon'){
  const dark=M('#0d0e13',.9);for(const side of [-1,1]){add(root,new THREE.BoxGeometry(.09,.46,.04),dark,[side*.245,1.22,.245]);}
  line(root,[[-.23,1.47,.26],[0,1.10,.32],[.23,1.47,.26]],.018,metal);
 }
 if(name==='Che'){
  // REST IN BASS-era collectible: long black locs, ivory faux-fur coat and dark stagewear.
  const fur=M('#e4ddd3',.94), furShadow=M('#bdb4aa',.98), leather=M('#090a0f',.34,.12);
  ball(root,leather,[0,1.19,.205],[.355,.34,.12],32);
  for(const side of [-1,1]){
   capsule(root,fur,[side*.30,1.48,.12],[side*.22,1.02,.18],.115,.105);
   line(root,[[side*.28,1.48,.235],[side*.18,1.28,.315],[side*.24,1.04,.245]],.018,furShadow,8);
   for(let k=0;k<25;k++){
    const y=1.49-k*.019, x=side*(.245+Math.sin(k*1.7)*.035);
    const len=.075+(k%5)*.012;
    line(root,[[x,y,.235],[x+side*.018,y-len*.48,.29],[x+side*.012,y-len,.275]],.010+(k%4)*.002,(k%4===0)?furShadow:fur,6);
   }
   // Layered shoulder tufts create a plush silhouette at the collar.
   for(let k=0;k<9;k++){
    const x=side*(.18+k*.018);
    line(root,[[x,1.48,.19],[x+side*.025,1.42,.285],[x+side*.012,1.35,.31]],.013,fur,6);
   }
  }
  const eyeInk=M('#21151d',.94), gem=M('#e8dfe8',.22,.35);
  for(const side of [-1,1]){
   line(root,[[side*.09,2.18,.365],[side*.14,2.27,.35],[side*.19,2.18,.365],[side*.14,2.10,.375],[side*.09,2.18,.365]],.012,eyeInk,7);
   const stone=add(root,new THREE.OctahedronGeometry(.034,0),gem,[side*.14,2.16,.398],[.72,1.18,.30]);stone.rotation.z=Math.PI/4;
  }
  line(root,[[-.18,1.47,.24],[0,1.13,.31],[.18,1.47,.24]],.012,metal,8);
  const pendant=add(root,new THREE.OctahedronGeometry(.075,1),metal,[0,1.12,.34],[.65,1.35,.42]);pendant.rotation.z=.18;
 }
 if(name==='prettifun'){
  // Editorial Prettifun styling: bleached locs, tailored black suit, white shirt and slim tie.
  const jacket=M('#111116',.48,.06), lapel=M('#24242b',.54,.08), shirt=M('#eeeae4',.7), tie=M('#17171d',.42,.04), accent=M('#b9a2c9',.48,.12);
  ball(root,shirt,[0,1.20,.242],[.19,.31,.045],28);
  for(const side of [-1,1]){
   add(root,new THREE.BoxGeometry(.19,.56,.065),jacket,[side*.18,1.18,.245],[1,1,1],[0,0,-side*.09]);
   line(root,[[side*.04,1.45,.29],[side*.13,1.31,.31],[side*.22,1.06,.29]],.022,lapel,8);
   line(root,[[side*.25,1.40,.22],[side*.28,1.15,.25],[side*.24,.94,.22]],.008,accent,7);
  }
  add(root,new THREE.BoxGeometry(.055,.25,.028),tie,[0,1.22,.306]);
  add(root,new THREE.BoxGeometry(.09,.055,.034),tie,[0,1.36,.30]);
  line(root,[[0,1.39,.325],[0,1.18,.327],[0,1.02,.30]],.006,M('#c7c1ba',.78),7);
  for(let k=0;k<3;k++)ball(root,M('#aaa4a0',.52,.25),[0,1.27-k*.065,.335],[.008,.008,.006],8);
  for(const side of [-1,1]){
   line(root,[[side*.20,1.03,.282],[side*.27,1.03,.28],[side*.29,1.07,.27]],.008,lapel,7);
   ball(root,M('#c6c8d0',.22,.82),[side*.245,1.10,.292],[.009,.009,.006],8);
  }
  line(root,[[-.035,1.61,.135],[-.018,1.635,.15],[0,1.615,.16],[.018,1.635,.15],[.035,1.61,.135]],.009,M('#5d333b',.7),7);
  line(root,[[.20,1.30,.285],[.25,1.28,.29],[.22,1.25,.29]],.009,accent,7);
 }
 if(name==='xaviersobased'){
  // Relaxed green skatewear with a hood and drawcords.
  const hood=M('#355d3d',.9);ball(root,hood,[0,1.48,-.10],[.27,.20,.16]);
  for(const side of [-1,1]){line(root,[[side*.10,1.38,.26],[side*.08,1.13,.30],[side*.10,1.02,.29]],.009,M('#c9c4b8',.8));}
 }
 if(name==='phreshboyswag'){
  const cream=M('#e4d8c8',.92);for(const side of [-1,1]){line(root,[[side*.29,1.42,.18],[side*.33,1.14,.20],[side*.29,.91,.17]],.012,cream);}
 }
 if(name==='Lucy Bedroque'){
  const leather=M('#090b10',.32,.16);for(const side of [-1,1]){line(root,[[side*.30,1.43,.19],[side*.34,1.12,.22],[side*.29,.89,.18]],.014,leather);}
  line(root,[[0,1.43,.27],[0,1.08,.285]],.012,metal);
 }
 // signature accessories and material-specific geometry
 // Signature facial details and small identity cues, kept as separate geometry.
 if(name==='fakemink'){
  // eyebrow slit and fine silver hoop; grill is only a restrained tooth glint.
  line(root,[[.13,2.205,.305],[.17,2.19,.30]],.009,M('#d9c8b7',.42));
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.025,.006,8,24),metal);hoop.position.set(.075,1.925,.395);hoop.rotation.x=.25;root.add(hoop);
 }
 if(name==='prettifun'){
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.026,.006,8,24),metal);hoop.position.set(0,1.89,.394);root.add(hoop);
 }
 if(name==='Lucy Bedroque'){
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(.023,.006,8,24),metal);hoop.position.set(0,1.91,.397);root.add(hoop);
 }
 if(name==='phreshboyswag'){
  const stud=ball(root,metal,[.205,2.105,.315],[.018,.018,.012],12);
 }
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
 // Four-artist refinement: additional bespoke sculpt layers for Che and Prettifun.
 if(name==='Che'){
  const furHi=M('#f0e9e1',.96),furMid=M('#d2c9c0',.98),furLow=M('#aaa19a',.99),ink=M('#17131a',.9);
  // Layered fur collar with individually directed locks, keeping the dark centre visible.
  for(const side of [-1,1]){
   for(let i=0;i<18;i++){
    const x=side*(.12+(i%6)*.035), y=1.48-Math.floor(i/6)*.105;
    const len=.075+(i%4)*.018;
    line(root,[[side*.10,1.52,.20],[x,y,.285],[x+side*.025,y-len*.55,.315],[x+side*.012,y-len,.29]],.009+(i%3)*.001,(i%5===0)?furLow:(i%2?furHi:furMid),6);
   }
  }
  // Signature dark layered shirt and restrained gothic hardware.
  add(root,new THREE.BoxGeometry(.20,.29,.035),ink,[0,1.20,.276]);
  line(root,[[-.17,1.48,.255],[0,1.28,.315],[.17,1.48,.255]],.014,metal,8);
  const charm=add(root,new THREE.OctahedronGeometry(.043,1),metal,[0,1.14,.323],[.65,1.35,.55]);charm.rotation.z=.2;
  for(const side of [-1,1]){
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.026,.006,7,18),metal);ring.position.set(side*.37,1.98,.065);ring.rotation.y=Math.PI/2;root.add(ring);
  }
  // Fine loc ridges add strand definition without changing the existing silhouette.
  for(let i=0;i<18;i++){
   const a=i/18*Math.PI*2, x=Math.cos(a)*.325, z=Math.sin(a)*.292-.018;
   line(root,[[x*.62,2.43,z*.62],[x*.98,2.25,z],[x*1.03,2.06,z*1.08],[x*1.02,1.91,z*1.1]],.006,M('#514044',.86),5);
  }
 }
 if(name==='prettifun'){
  const suitHi=M('#33323a',.72),suitLow=M('#08090d',.92),shirtHi=M('#f5f1eb',.7),tieMat=M('#26242b',.48),thread=M('#77727a',.9);
  // Tailored lapels as raised, tapered panels rather than flat surface markings.
  for(const side of [-1,1]){
   const lapel=add(root,new THREE.BufferGeometry(),suitHi,[0,0,0]);
   const verts=new Float32Array([side*.035,1.49,.282, side*.19,1.43,.27, side*.255,1.08,.245, side*.105,1.20,.315]);
   lapel.geometry.setAttribute('position',new THREE.BufferAttribute(verts,3));lapel.geometry.setIndex([0,1,2,0,2,3]);lapel.geometry.computeVertexNormals();
   lapel.material.side=THREE.DoubleSide;
   line(root,[[side*.08,1.44,.317],[side*.15,1.28,.33],[side*.22,1.10,.29]],.007,thread,7);
   line(root,[[side*.245,1.31,.255],[side*.25,1.12,.275],[side*.23,.99,.25]],.006,suitHi,7);
   add(root,new THREE.BoxGeometry(.105,.075,.025),suitLow,[side*.205,1.02,.27]);
  }
  // Crisp shirt placket, tie knot, tie blade and tiny buttons.
  add(root,new THREE.BoxGeometry(.135,.34,.026),shirtHi,[0,1.23,.282]);
  add(root,new THREE.BoxGeometry(.075,.075,.035),tieMat,[0,1.405,.313],[1,1,1],[0,0,.03]);
  const tieBlade=add(root,new THREE.BufferGeometry(),tieMat);
  tieBlade.geometry.setAttribute('position',new THREE.Float32BufferAttribute([-.032,1.37,.33,.032,1.37,.33,.052,1.04,.305,0,.98,.31,-.052,1.04,.305],3));
  tieBlade.geometry.setIndex([0,1,2,0,2,3,0,3,4]);tieBlade.geometry.computeVertexNormals();tieBlade.material.side=THREE.DoubleSide;
  for(let i=0;i<4;i++)ball(root,M('#aaa8a4',.38,.55),[0,1.30-i*.065,.312],[.007,.009,.006],8);
  // Cufflinks and pocket square make the suit read as a designed miniature garment.
  for(const side of [-1,1]){
   ball(root,metal,[side*.45,.68,.095],[.018,.018,.012],10);
   line(root,[[side*.19,1.42,.275],[side*.24,1.39,.28],[side*.28,1.42,.26]],.009,shirtHi,7);
  }
 }
 // waist seam and subtle clothing hardware
 line(root,[[-.23,.84,.19],[0,.82,.22],[.23,.84,.19]],.009,seam);
 root.position.y=.12;return root;
}

/* OUTCAST Designer Vinyl Toy v1 — bespoke sculpts for Nettspend + OsamaSon.
   Purpose-built toy proportions, layered facial forms, individual hair systems,
   tailored streetwear, oversized sneakers and separate material families. */
function buildDesignerToy(name){
 const nett=name==='Nettspend';
 const root=new THREE.Group();
 const skin=M(nett?'#e4bda9':'#895b49',.58), skinShade=M(nett?'#c99682':'#684235',.82);
 const hair=M(nett?'#d9c9b2':'#21191a',.72), hairLight=M(nett?'#f0e5d4':'#c6a06b',.66), hairRoot=M(nett?'#211b1b':'#100f12',.88), hairTip=M(nett?'#30272a':'#171316',.82);
 const cloth=M(nett?'#29272e':'#24171b',.88), cloth2=M(nett?'#49434b':'#8d2632',.8), pants=M(nett?'#24232a':'#17171b',.94);
 const seam=M(nett?'#77717a':'#8c7776',.82), silver=M('#d8d9df',.22,.86), silverDark=M('#777b86',.32,.8);
 const white=M('#f4eee8',.35), sole=M('#e9e3dc',.48), rubber=M('#a8a2a0',.72), eyeWhite=M('#fff0e8',.24), iris=M(nett?'#71909a':'#59382d',.26,.04), pupil=M('#171316',.16);
 // Compact vinyl-figure body: head is deliberately oversized and limbs shortened.
 // Shoes and garments are independent meshes to avoid a single-shell appearance.
 // Two distinct head sculpts: Nett has a narrower, softer lower face; OsamaSon a broader jaw and cheek structure.
 ball(root,skin,[0,1.99,0],nett?[.475,.535,.405]:[.505,.525,.415],52);
 ball(root,skin,[0,1.765,.075],nett?[.365,.275,.335]:[.425,.295,.35],44);
 for(const side of [-1,1]){
  ball(root,skin,[side*(nett?.445:.475),1.99,.005],[.092,.145,.105],26);
  ball(root,skinShade,[side*(nett?.46:.49),1.99,.075],[.045,.078,.035],20);
  ball(root,skinShade,[side*.295,1.965,.275],nett?[.105,.105,.055]:[.125,.12,.06],28);
  // Sculpted orbital recesses and layered vinyl eyes; OsamaSon's eyes are slightly narrower.
  const eyeX=side*(nett?.166:.178), eyeW=nett?.126:.118;
  ball(root,skinShade,[eyeX,2.075,.345],[eyeW+.025,.112,.060],34);
  ball(root,eyeWhite,[eyeX,2.079,.382],[eyeW,.087,.05],34);
  ball(root,iris,[eyeX,2.073,.423],[.061,.067,.027],30);
  ball(root,pupil,[eyeX,2.071,.445],[.034,.043,.014],22);
  ball(root,white,[eyeX-.022,2.101,.459],[.018,.021,.009],12);
  line(root,[[side*.045,2.104,.405],[side*.12,2.157,.421],[side*.22,2.15,.402],[side*.285,2.105,.37]],.022,skin,10);
  line(root,[[side*.06,2.025,.408],[side*.16,2.009,.425],[side*.27,2.035,.39]],.012,skinShade,8);
  line(root,[[side*.065,2.225,.365],[side*.16,nett?2.255:2.245,.382],[side*.27,2.225,.35]],nett?.029:.038,hairRoot,10);
 }
 // Nose bridge, tip, nostril wings and mouth are separate sculptural forms.
 ball(root,skin,[0,1.995,.405],[nett?.061:.073,.105,.075],30);
 ball(root,skin,[0,1.947,.438],[nett?.085:.102,.055,.07],30);
 for(const side of [-1,1])ball(root,skinShade,[side*(nett?.052:.063),1.925,.471],[.018,.011,.009],12);
 line(root,[[-.067,1.84,.393],[-.027,1.855,.42],[0,1.846,.426],[.027,1.855,.42],[.067,1.84,.393]],.014,skinShade,8);
 ball(root,M(nett?'#a56f69':'#74483f',.76),[0,1.819,.405],[.071,.021,.018],20);
 if(!nett){
  // Small metallic tooth/grill glint and a more defined lower lip, a recognisable styling cue in portraits.
  add(root,new THREE.BoxGeometry(.105,.025,.012),M('#d9d4c9',.22,.72),[0,1.805,.431],[1,1,1],[0,0,0]);
  line(root,[[-.07,1.785,.416],[0,1.772,.432],[.07,1.785,.416]],.009,skinShade,8);
 }
 // Neck and oversized designer jacket / tee layers.
 add(root,new THREE.CylinderGeometry(.13,.145,.22,24),skin,[0,1.49,0]);
 ball(root,cloth,[0,1.20,0],[.405,.39,.285],36);
 ball(root,cloth2,[0,1.43,.015],[.405,.12,.29],32);
 // Jacket front panels, lapels, cuffs, seams and pockets.
 for(const s of [-1,1]){
  add(root,new THREE.BoxGeometry(.205,.48,.075),cloth2,[s*.135,1.20,.263],[1,1,1],[0,0,-s*.10]);
  line(root,[[s*.035,1.43,.30],[s*.15,1.28,.335],[s*.245,1.06,.29]],.025,seam,9);
  line(root,[[s*.25,1.34,.235],[s*.29,1.15,.255],[s*.25,1.00,.24]],.009,silverDark,7);
  add(root,new THREE.BoxGeometry(.12,.115,.025),cloth,[s*.22,1.08,.302],[1,1,1],[0,0,-s*.06]);
  line(root,[[s*.16,1.135,.32],[s*.22,1.135,.325],[s*.28,1.13,.31]],.007,seam,7);
  // Short toy arms with separate hands and cuff rings.
  capsule(root,cloth,[s*.34,1.37,0],[s*.48,1.02,.04],.125,.105);
  capsule(root,skin,[s*.48,1.02,.04],[s*.50,.82,.09],.082,.071);
  ball(root,skin,[s*.505,.79,.105],[.095,.085,.075],24);
  for(let f=0;f<4;f++)capsule(root,skin,[s*(.46+f*.025),.80,.145],[s*(.46+f*.025),.715-(f%2)*.012,.15],.018,.014);
  capsule(root,skin,[s*.46,.80,.15],[s*.415,.745,.18],.022,.016);
  add(root,new THREE.CylinderGeometry(.113,.113,.065,24),cloth2,[s*.48,1.015,.04]);
 }
 // Loose toy trousers with visible folds and separate legs.
 ball(root,pants,[0,.82,0],[.36,.22,.255],32);
 for(const s of [-1,1]){
  capsule(root,pants,[s*.16,.82,0],[s*.18,.32,.005],.145,.112);
  for(let k=0;k<3;k++)line(root,[[s*.08,.59-k*.045,.105],[s*.16,.56-k*.045,.135],[s*.23,.59-k*.045,.10]],.012,seam,7);
  // Chunky premium sneakers: sole stack, toe shell, heel, tongue and laces.
  add(root,new THREE.BoxGeometry(.32,.09,.46),rubber,[s*.18,.135,.105]);
  add(root,new THREE.BoxGeometry(.325,.065,.465),sole,[s*.18,.185,.105]);
  ball(root,nett?M('#292832',.5):M('#242329',.48),[s*.18,.285,.17],[.17,.145,.255],32);
  ball(root,nett?M('#39343e',.58):M('#70262d',.55),[s*.18,.27,-.095],[.15,.125,.14],28);
  add(root,new THREE.BoxGeometry(.19,.035,.20),cloth2,[s*.18,.405,.055],[1,1,1],[0,0,-s*.06]);
  for(let l=0;l<5;l++)line(root,[[s*.105,.425-l*.025,.17-l*.047],[s*.18,.443-l*.025,.19-l*.047],[s*.255,.425-l*.025,.17-l*.047]],.012,white,7);
  line(root,[[s*.04,.19,-.12],[s*.18,.205,-.13],[s*.31,.19,-.10]],.009,silverDark,7);
 }
 // Head silhouette / hair. Nett: shaggy, chin-to-shoulder blonde layers with darker roots.
 const hairStart=root.children.length;
 if(nett){
  ball(root,hairRoot,[0,2.405,-.025],[.43,.235,.36],40);
  ball(root,hair,[0,2.405,-.005],[.435,.22,.36],40);
  // Distinct crown clumps, fringe and long side/back locks, not a helmet shell.
  for(let i=0;i<34;i++){
   const a=i/34*Math.PI*2, x=Math.cos(a)*.34, z=Math.sin(a)*.30;
   const pts=[[x*.45,2.53,z*.45],[x*.82,2.43,z*.82],[x,2.27,z],[x*1.04,2.10,z*1.03]];
   line(root,pts,.052,hair,11);
  }
  for(let i=0;i<19;i++){
   const x=-.36+i*.04, y=2.49+Math.sin(i*1.7)*.035;
   line(root,[[x*.5,y,.16],[x,y-.08,.31],[x*.98,y-.24,.37],[x*.91,y-.42,.34]],.045+(i%3)*.004,hair,10);
  }
  for(const s of [-1,1])for(let j=0;j<7;j++){
   const x=s*(.31+(j%2)*.035), yy=2.39-j*.035;
   const pts=[[s*.29,yy,-.01],[x,2.20-j*.012,-.10],[s*(.38+(j%3)*.018),1.99-j*.025,-.12],[s*(.34+(j%2)*.025),1.82-j*.018,-.06]];
   line(root,pts,.044,hair,10);
   // Dark-dipped ends, a key part of Nettspend's bleached shag silhouette.
   line(root,[pts[2],pts[3]],.029,hairTip,8);
  }
  // Fine dark roots and low-contrast strand grooves prevent a smooth helmet-like cap.
  for(let i=0;i<15;i++){const x=-.29+i*.041;line(root,[[x*.6,2.58,-.01],[x,2.51,.10],[x*1.03,2.43,.22]],.014,hairRoot,7);}
  for(let i=0;i<18;i++){const x=-.34+i*.04;line(root,[[x*.7,2.48,-.17],[x,2.35,.04],[x*.96,2.20,.20]],.008,hairLight,7);}
 }else{
  // OsamaSon: replace the old smooth helmet + triangular fringe with a scalp-hugging
  // foundation and individually sculpted, softly tapered two-strand twists.
  // The hairline stays open around the temples; lengths vary naturally around the head.
  const scalp= M('#191416',.94);
  ball(root,scalp,[0,2.405,-.055],[.405,.145,.315],40);
  const dynamics=[];
  function twistGeometry(points,radius,phase){
   const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(v[0],v[1],v[2])));
   const tubular=18, radial=9, frames=curve.computeFrenetFrames(tubular,false);
   const positions=[],normals=[],uv=[],indices=[];
   for(let j=0;j<=tubular;j++){
    const t=j/tubular, center=curve.getPointAt(t);
    const taper=.84+.16*Math.sin(Math.PI*Math.min(1,t));
    const twist=1+.075*Math.cos(t*Math.PI*8+phase);
    const r=radius*taper*twist*(1-.12*t);
    for(let k=0;k<=radial;k++){
     const a=k/radial*Math.PI*2;
     const n=frames.normals[j].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[j],Math.sin(a));
     positions.push(center.x+n.x*r,center.y+n.y*r,center.z+n.z*r);
     normals.push(n.x,n.y,n.z);uv.push(k/radial,t);
     if(j<tubular&&k<radial){const q=j*(radial+1)+k;indices.push(q,q+radial+1,q+1,q+1,q+radial+1,q+radial+2);}
    }
   }
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);return geo;
  }
  function addTwist(anchor,points,radius,mat,phase,index){
   const pivot=new THREE.Group();pivot.position.set(anchor[0],anchor[1],anchor[2]);root.add(pivot);
   const local=points.map(v=>[v[0]-anchor[0],v[1]-anchor[1],v[2]-anchor[2]]);
   const mesh=new THREE.Mesh(twistGeometry(local,radius,phase),mat);mesh.castShadow=true;mesh.receiveShadow=true;pivot.add(mesh);
   const tip=local[local.length-1];const end=add(pivot, new THREE.SphereGeometry(radius*.76,12,10),mat,tip,[1,.92,1]);
   dynamics.push({pivot,phase,index,baseX:0,baseZ:0,weight:.7+(index%5)*.09});
  }
  const darkTwist=M('#241b1d',.88), darkHighlight=M('#3a292a',.78), blondeTip=M('#d2b58a',.78), blondeLoc=M('#cdb58f',.78);
  // Crown: staggered rows of short twists, following the skull instead of forming a cap.
  let idx=0;
  for(let row=0;row<4;row++){
   const count=[9,11,12,10][row];
   for(let j=0;j<count;j++){
    const a=(j/count)*Math.PI*2+(row%2)*.19;
    const ring=[.12,.235,.325,.365][row];
    const x=Math.cos(a)*ring, z=Math.sin(a)*ring*.78-.025;
    const y=1.99+.525*Math.sqrt(Math.max(.025,1-Math.pow(x/.505,2)-Math.pow(z/.415,2)))+.012+Math.sin(j*1.9+row)*.006;
    const front=Math.sin(a)>.42, side=Math.abs(Math.cos(a))>.78;
    const len=front?.20+(j%3)*.035:(side?.28+(j%4)*.045:.18+(j%3)*.035);
    const end=[x+Math.cos(a)*.035, y-len, z+Math.sin(a)*.075+(front?.045:0)];
    const mid=[x+Math.cos(a)*.022,y-len*.48,z+Math.sin(a)*.045];
    const pale=[1,4,7,10,13,16,19,22,25,28,31,34,37,40].includes(idx);
    addTwist([x,y,z],[[x,y,z],mid,end],.022+(idx%3)*.002,pale?blondeLoc:darkTwist,idx*.71,idx);
    // Fine ridge highlight gives each twist a rope-like, tactile surface.
    idx++;
   }
  }
  // Side and nape twists: slightly longer, curved away from the cheeks and neck.
  for(let side of [-1,1]){
   for(let j=0;j<7;j++){
    const y=2.43-j*.047, z=.005+(j%3)*.055, x=side*(.505*Math.sqrt(Math.max(.08,1-Math.pow((y-1.99)/.525,2)-Math.pow(z/.415,2)))+.008);
    const len=.27+(j%4)*.055;
    const end=[side*(.405+(j%2)*.025),y-len,z+.065];
    const mid=[side*.395,y-len*.48,z+.035];
    const pale=(side===1&&(j===1||j===3||j===5))||(side===-1&&(j===2||j===5));
    addTwist([x,y,z],[[x,y,z],mid,end],.025,pale?blondeTip:darkTwist,idx*.63,idx++);
   }
  }
  // Back row completes the silhouette; locks bend inward slightly at the ends.
  for(let j=0;j<13;j++){
   const x=-.28+j*.046, z=-.285, y=1.99+.525*Math.sqrt(Math.max(.04,1-Math.pow(x/.505,2)-Math.pow(z/.415,2)))+.012;
   const len=.31+(j%4)*.045, end=[x*1.08,y-len,-.385], mid=[x*1.04,y-len*.52,-.35];
   addTwist([x,y,z],[[x,y,z],mid,end],.024,(j%3===0)?blondeLoc:darkTwist,idx*.57,idx++);
  }
  root.userData.hairDynamics=dynamics;
 }
 // Isolate the hair assembly on a crown pivot so Nettspend's longer shag
 // has its own restrained inertia instead of moving with the torso.
 const hairParts=root.children.splice(hairStart);
 const hairGroup=new THREE.Group();
 for(const part of hairParts)hairGroup.add(part);
 if(nett){
  hairGroup.traverse(o=>{
   if(o.isMesh&&o.geometry&&o.geometry.type==='TubeGeometry')o.geometry.translate(0,-2.4,0);
   o.position.y-=2.4;
  });
  hairGroup.position.y=2.4;
 }
 root.add(hairGroup);
 if(nett)root.userData.hairDynamics=[{pivot:hairGroup,baseZ:0,baseX:0,phase:.35,weight:.58}];
 // OsamaSon's individual twist pivots remain registered in the existing dynamics list.
 // Premium garment construction: raised seams, pocket flaps, zipper teeth, ribbed cuffs and stitched panels.
 const thread=M(nett?'#aaa1a2':'#c59a91',.92), zip=M('#c9cbd1',.24,.82), darkTrim=M('#17151a',.88);
 for(const side of [-1,1]){
  line(root,[[side*.035,1.42,.317],[side*.15,1.27,.34],[side*.245,1.04,.302]],.009,thread,7);
  line(root,[[side*.245,1.30,.275],[side*.245,1.12,.305],[side*.22,1.00,.28]],.007,zip,7);
  // Double stitched pocket edge and flap button.
  line(root,[[side*.155,1.145,.332],[side*.22,1.145,.337],[side*.28,1.14,.322]],.008,thread,7);
  ball(root,zip,[side*.22,1.09,.326],[.012,.012,.008],10);
  // Quilted shoulder seams and ribbed wrist cuffs.
  line(root,[[side*.25,1.47,.10],[side*.36,1.39,.12],[side*.43,1.27,.13]],.012,thread,8);
  for(let k=0;k<3;k++)line(root,[[side*.435,1.02+k*.018,.12],[side*.53,1.02+k*.018,.12]],.006,thread,6);
 }
 // Center zipper and waist hardware.
 line(root,[[0,1.43,.306],[0,1.20,.343],[0,.99,.30]],.009,zip,8);
 for(let k=0;k<7;k++)ball(root,zip,[0,1.39-k*.055,.348],[.008,.008,.006],8);
 add(root,new THREE.BoxGeometry(.16,.055,.018),silverDark,[0,.86,.265]);
 // Artist-specific jewelry, built as real geometry with layered chain curves.
 const chainY=nett?1.49:1.50;
 for(let row=0;row<(nett?2:3);row++){
  const w=.245-row*.018, drop=.18+row*.055;
  const pts=[[-w,chainY,.275],[-w*.72,chainY-drop*.65,.33],[0,chainY-drop,.35],[w*.72,chainY-drop*.65,.33],[w,chainY,.275]];
  line(root,pts,.012-row*.001,silver,9);
  // Tiny alternating oval links give the chains a manufactured metal finish without excessive polycount.
  const count=nett?13:17;
  for(let n=1;n<count;n++){
   const t=n/count, x=-w+2*w*t, y=chainY-drop*(1-Math.abs(2*t-1))*.92, z=.29+.06*(1-Math.abs(2*t-1));
   const link=new THREE.Mesh(new THREE.TorusGeometry(.012,.0035,6,10),silver);link.position.set(x,y,z);link.rotation.x=Math.PI/2;root.add(link);
  }
 }
 if(nett){
  const pendant=new THREE.Mesh(new THREE.OctahedronGeometry(.055,1),silver);pendant.position.set(0,1.20,.365);pendant.scale.set(.75,1.15,.42);root.add(pendant);
  // Tiny ear hoops and subtle rings.
  for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.TorusGeometry(.045,.009,8,24),silver);e.position.set(s*.49,1.98,.065);e.rotation.y=Math.PI/2;root.add(e);}
 }else{
  const pendant=new THREE.Mesh(new THREE.TorusKnotGeometry(.055,.014,48,8,2,3),silver);pendant.position.set(0,1.17,.37);pendant.scale.set(1,.9,.5);root.add(pendant);
  for(const s of [-1,1]){const stud=ball(root,silver,[s*.49,1.99,.075],[.025,.025,.018],14);}
 }
 // Sculpted collar / hood seam and subtle stitching.
 line(root,[[-.22,1.49,.18],[0,1.55,.28],[.22,1.49,.18]],.025,cloth2,10);
 for(const s of [-1,1]){
  line(root,[[s*.27,1.36,.24],[s*.30,1.14,.27],[s*.26,.98,.22]],.008,seam,7);
 }
 root.scale.set(1.0,1.0,1.0);root.position.y=.02;
 root.userData.designerToy=true;root.userData.artist=name;
 return root;
}


/* OUTCAST collection idle rig — pose changes are discrete, eased and held.
   Arms are animated independently; camera drag remains completely separate. */
function createIdleRig(model,name){
 const arms=[], armMeshes=[];
 model.traverse(o=>{
  if(o.isMesh && o.geometry && o.geometry.type==='CapsuleGeometry' &&
     Math.abs(o.position.x)>.30 && o.position.y>.72 && o.position.y<1.48){
   armMeshes.push(o);
  }
 });
 // Give upper arms and forearms real local pivots. Reparenting preserves each
 // mesh's local pose; rotations now happen at shoulder/elbow rather than its centre.
 for(const o of armMeshes){
  const side=Math.sign(o.position.x)||1;
  const upper=o.position.y>1.0;
  const pivot=new THREE.Group();
  pivot.position.set(upper?side*.34:side*.47,upper?1.37:.96,upper?0:.045);
  model.add(pivot);
  const oldPosition=o.position.clone(), oldQuaternion=o.quaternion.clone(), oldScale=o.scale.clone();
  o.parent.remove(o);
  o.position.copy(oldPosition).sub(pivot.position);
  o.quaternion.copy(oldQuaternion);o.scale.copy(oldScale);
  pivot.add(o);
  arms.push({pivot,side,base:0,upper});
 }
 // A dedicated head pivot animates the face and complete hair silhouette together.
 // Reparenting preserves world-space placement and leaves camera rotation untouched.
 const headPivot=new THREE.Group();headPivot.position.set(0,1.75,0);model.add(headPivot);
 const headParts=model.children.filter(o=>o!==headPivot && o.position.y>1.72 && o.position.y<2.85 && !arms.some(a=>a.pivot===o));
 headParts.forEach(o=>{const pos=o.position.clone();model.remove(o);o.position.copy(pos).sub(headPivot.position);headPivot.add(o);});
 const presets={
  Nettspend:[0,.075,-.035,.055,0],
  OsamaSon:[0,-.065,.045,-.035,0],
  Che:[0,.09,-.055,.075,0],
  prettifun:[0,-.075,.05,-.045,0]
 };
 const headStyle={Nettspend:.018,OsamaSon:.014,Che:.022,prettifun:.012}[name]||.014;
 return {arms,headPivot,headStyle,poses:presets[name]||[0,.07,-.04,.05,0],phase:0,from:0,to:0,
   start:performance.now(),hold:3000,transition:1050,poseIndex:0,
   bodyBase:0,model};
}
function updateIdleRig(rig,now){
 const elapsed=now-rig.start;
 let value=rig.from;
 if(elapsed<rig.transition){
  const t=THREE.MathUtils.clamp(elapsed/rig.transition,0,1);
  const eased=t*t*(3-2*t);value=THREE.MathUtils.lerp(rig.from,rig.to,eased);
 }else if(elapsed<rig.transition+rig.hold){
  value=rig.to;
 }else{
  rig.from=rig.to;
  rig.poseIndex=(rig.poseIndex+1)%rig.poses.length;
  rig.to=rig.poses[rig.poseIndex];
  rig.start=now;rig.hold=2700+(rig.poseIndex%3)*550;
 }
 rig.arms.forEach((a,i)=>{
  const side=a.side;
  const phase=(i%2===0?1:.72);
  a.pivot.rotation.z=a.base+value*side*phase*(a.upper?1:.72);
 });
 // Slow, character-specific head nod and micro-tilt; independent from user camera input.
 if(rig.headPivot){
  const t=now*.001;
  const nod=Math.sin(t*.72+rig.poseIndex*.8)*rig.headStyle;
  const tilt=Math.sin(t*.43+rig.poseIndex)*rig.headStyle*.72;
  rig.headPivot.rotation.x=nod+value*.10;
  rig.headPivot.rotation.z=tilt+value*.07;
 }
 // A very small breathing/weight-shift accent; never overwrites camera X/Y.
 rig.model.rotation.z=rig.bodyBase+Math.sin(now*.0008)*.003+value*.055;
}

const active=new Map();
function mount(name,host){unmount(host);const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setSize(w,h);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x100d17,8,18);const camera=new THREE.PerspectiveCamera(31,w/h,.1,60);let distance=6.25;camera.position.set(0,2.36,distance);camera.lookAt(0,1.30,0);
 scene.add(new THREE.HemisphereLight(0xf0e8e2,0x30252a,2.35));const key=new THREE.DirectionalLight(0xffe8d8,3.2);key.position.set(-3.5,5.5,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const rim=new THREE.PointLight(0xe4c4a8,15,9);rim.position.set(3,3,-2);scene.add(rim);const fill=new THREE.PointLight(0xd5d9ee,8,8);fill.position.set(-3,2,3);scene.add(fill);const front=new THREE.PointLight(0xffffff,4.2,7);front.position.set(0,2.2,4.5);scene.add(front);
 const floor=add(scene,new THREE.CylinderGeometry(1.25,1.3,.12,64),M('#332c30',.52,.24),[0,-.12,0]);add(scene,new THREE.TorusGeometry(1.12,.012,8,80),M('#b8a18e',.38,.55),[0,-.045,0],[1,1,1],[Math.PI/2,0,0]);const model=(name==='Nettspend'||name==='OsamaSon')?buildDesignerToy(name):buildCharacter(name);
 if(name==='Che'||name==='prettifun'){
  // Keep their individual face/hair/outfit sculpt, while bringing head scale
  // and presentation into the same premium vinyl-figure collection language.
  model.children.forEach(o=>{if(o.position.y>1.72&&o.position.y<2.62){o.scale.x*=1.10;o.scale.y*=1.10;o.scale.z*=1.08;}});
  model.userData.designerToy=true;
 }
 const idleRig=createIdleRig(model,name);scene.add(model);
 let dragging=false,lastX=0,lastY=0,rx=0,ry=-.16,pinch=0;const canvas=renderer.domElement;canvas.style.touchAction='none';
 const down=e=>{dragging=true;idleRig.start=performance.now();lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId)};
 const move=e=>{if(!dragging)return;ry+=(e.clientX-lastX)*.009;rx=Math.max(-.28,Math.min(.28,rx+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;model.rotation.set(rx,ry,0)};const up=()=>{dragging=false;idleRig.start=performance.now();idleRig.from=0;idleRig.to=0;};
 const wheel=e=>{e.preventDefault();distance=THREE.MathUtils.clamp(distance+Math.sign(e.deltaY)*.38,5.1,9.2);camera.position.z=distance;};
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('wheel',wheel,{passive:false});
 const reset=()=>{rx=0;ry=-.16;distance=6.25;camera.position.set(0,2.36,distance);camera.lookAt(0,1.30,0);model.rotation.set(0,ry,0)};
 const controls=document.createElement('div');controls.className='outcast-3d-controls';controls.innerHTML='<button type="button" aria-label="Уменьшить" data-zoom="in">−</button><button type="button" aria-label="Сбросить камеру" data-reset="1">↺</button><button type="button" aria-label="Увеличить" data-zoom="out">+</button>';host.appendChild(controls);
 const click=e=>{if(e.target.dataset.reset){reset();return;}if(e.target.dataset.zoom){distance=THREE.MathUtils.clamp(distance+(e.target.dataset.zoom==='out'?.55:-.55),5.1,9.2);camera.position.z=distance;}};controls.addEventListener('click',click);
 const resize=()=>{if(!host.isConnected)return;const ww=Math.max(1,host.clientWidth),hh=Math.max(1,host.clientHeight);camera.aspect=ww/hh;camera.updateProjectionMatrix();renderer.setSize(ww,hh)};const observer=new ResizeObserver(resize);observer.observe(host);let frame=0,lastRY=model.rotation.y,lastRX=model.rotation.x,velY=0,velX=0;const hairDynamics=model.userData.hairDynamics||[];const animate=()=>{frame=requestAnimationFrame(animate);if(!dragging)model.rotation.y+=.00115;const dy=model.rotation.y-lastRY,dx=model.rotation.x-lastRX;velY=THREE.MathUtils.clamp(dy*2.8,-.12,.12);velX=THREE.MathUtils.clamp(dx*2.8,-.10,.10);lastRY=model.rotation.y;lastRX=model.rotation.x;const now=performance.now();if(!dragging)updateIdleRig(idleRig,now);const t=now*.001;for(const h of hairDynamics){const wave=Math.sin(t*2.1+h.phase)*.012;const targetZ=h.baseZ+wave+velY*h.weight*.42;const targetX=h.baseX+Math.cos(t*1.7+h.phase)*.008+velX*h.weight*.35;h.pivot.rotation.z+=(targetZ-h.pivot.rotation.z)*.18;h.pivot.rotation.x+=(targetX-h.pivot.rotation.x)*.18;}renderer.render(scene,camera)};animate();active.set(host,{renderer,scene,model,observer,frame,reset,controls,canvas,click,wheel,down,move,up});return active.get(host);
}
function unmount(host){const old=active.get(host);if(!old)return;cancelAnimationFrame(old.frame);old.observer.disconnect();old.controls.removeEventListener('click',old.click);old.canvas.removeEventListener('pointerdown',old.down);old.canvas.removeEventListener('pointermove',old.move);old.canvas.removeEventListener('pointerup',old.up);old.canvas.removeEventListener('pointercancel',old.up);old.canvas.removeEventListener('wheel',old.wheel);old.renderer.dispose();old.renderer.domElement.remove();old.controls.remove();old.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose();}});active.delete(host);}
window.OUTCAST3D={mount,unmount,reset(host){active.get(host)?.reset();},profiles:Object.keys(PROFILES),aliases:{Pretefan:'prettifun'},version:'4.5.0-ultimate-four-artist-refinement'};
