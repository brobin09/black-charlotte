import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {CSS2DRenderer,CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const D=await fetch('data/brooklyn.json').then(r=>r.json());
const LAT=35.2214,LON=-80.8420,KX=111320*Math.cos(LAT*Math.PI/180),KY=111200;
const xz=p=>[(p[1]-LON)*KX,(LAT-p[0])*KY];
const OLD=[[35.21401415592607, -80.85251794258097], [35.228534744968044, -80.83350828776908]];
const stage=$('#stage'),scene=new THREE.Scene();scene.background=new THREE.Color(0xd9e2ea);
const cam=new THREE.PerspectiveCamera(40,1,5,8000),gl=new THREE.WebGLRenderer({antialias:true}),lab=new CSS2DRenderer();
gl.setPixelRatio(Math.min(2,devicePixelRatio));stage.append(gl.domElement);lab.domElement.className='labels';stage.append(lab.domElement);
const ctl=new OrbitControls(cam,lab.domElement);ctl.maxPolarAngle=1.45;ctl.minDistance=60;ctl.maxDistance=2600;ctl.enableDamping=true;
// look square down the old street grid
const g=D.grid,dir=(()=>{const a=xz(g.u.Trade[0]),b=xz(g.u.Trade[1]),n=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/n,(b[1]-a[1])/n]})();
const YAW=Math.atan2(dir[1],dir[0]);
function home(){const c=xz([35.2213,-80.8423]);ctl.target.set(c[0],0,c[1]);cam.position.set(c[0]-Math.sin(YAW)*520,520,c[1]+Math.cos(YAW)*520)}
home();
scene.add(new THREE.HemisphereLight(0xffffff,0x8a7a66,2.1));const sun=new THREE.DirectionalLight(0xfff2dd,1.4);sun.position.set(-300,600,200);scene.add(sun);
// ground: the 1948 USGS map
const [[s,w],[n,e]]=OLD,[x0,z0]=xz([n,w]),[x1,z1]=xz([s,e]);
const tex=new THREE.TextureLoader().load('brooklyn1948.jpg');tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
const ground=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshBasicMaterial({map:tex,color:0xffffff,transparent:true,opacity:.42}));
const paper=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000),new THREE.MeshBasicMaterial({color:0xe4ddcc}));paper.rotation.x=-Math.PI/2;paper.position.y=-1;scene.add(paper);
ground.rotation.x=-Math.PI/2;ground.position.set((x0+x1)/2,0,(z0+z1)/2);scene.add(ground);
function label(text,cls,pos){const el=document.createElement('div');el.className=cls;el.textContent=text;const o=new CSS2DObject(el);o.position.set(...pos);scene.add(o);el.obj=o;return el}
const road=new THREE.MeshBasicMaterial({color:0x7d776c}),oldGrid=[];
for(const [kind,list] of [['u',g.u],['v',g.v]])for(const [name,[a,b]] of Object.entries(list)){
 const p=xz(a),q=xz(b),len=Math.hypot(q[0]-p[0],q[1]-p[1]),m=new THREE.Mesh(new THREE.BoxGeometry(len,.8,9),road);
 m.position.set((p[0]+q[0])/2,.5,(p[1]+q[1])/2);m.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);scene.add(m);oldGrid.push(m);
 oldGrid.push(label(/^\d/.test(name)?name+' St':name+(name==='McDowell'?' St':' St'),'st',[p[0]+(q[0]-p[0])*(kind==='u'?.04:.97),4,p[1]+(q[1]-p[1])*(kind==='u'?.04:.97)]))}
const mat=c=>new THREE.MeshLambertMaterial({color:c});const pick=[],roofP=mat(0xf08a00),doorM=mat(0x3b2d22);
// houses: five types drawn from the Redevelopment Commission photographs
const C=(g,hex,clap)=>{g=g.index?g.toNonIndexed():g;const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)c.toArray(a,i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));if(!clap){const u=g.attributes.uv;for(let i=0;i<n;i++)u.setXY(i,.5,.995)}return g};
const box=(w,h,d,x,y,z,hex,clap)=>C(new THREE.BoxGeometry(w,h,d).translate(x,y,z),hex,clap);
function gable(w,h,d,x,y,z,roof,end){const a=w/2+.4,b=d/2+.4,P=[],U=[],tri=(...v)=>{v.forEach(p=>P.push(...p));U.push(0,0,1,0,.5,.9)};
 const L=[-a,0,b],R=[a,0,b],T=[0,h,b],l=[-a,0,-b],r=[a,0,-b],t=[0,h,-b];
 const mk=(tris,hex,clap)=>{P.length=U.length=0;tris.forEach(v=>tri(...v));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...P],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([...U],2));g.computeVertexNormals();return C(g.translate(x,y,z),hex,clap)};
 return [mk([[L,T,t],[L,t,l],[T,R,r],[T,r,t]],roof),mk([[L,R,T],[r,l,t]],end,true)]}
const hip=(w,h,d,y,hex)=>{const g=new THREE.ConeGeometry(Math.SQRT1_2,h,4).rotateY(Math.PI/4).scale(w+1,1,d+1).translate(0,y+h/2,0);return C(g,hex)};
const WOOD=0xd8d4cb,DARK=0x2b2622,TRIM=0xf2efe8,BRICK=0x8c5a47,TIN=0x6e6560,RUST=0x7d5a46,SH=0x55504c;
const piers=(w,d)=>{const o=[];for(const x of [-w/2+.4,0,w/2-.4])for(const z of [-d/2+.4,0,d/2-.4])o.push(box(.7,1,.7,x,.5,z,BRICK));return o};
const porch=(w,z,y,roofY)=>[box(w,.3,2.4,0,y,z+1.2,0x9a8f80),...[-w/2+.2,-w/6,w/6,w/2-.2].map(x=>box(.22,roofY-y,.22,x,(y+roofY)/2,z+2.2,TRIM)),box(w+.3,.25,2.8,0,roofY+.1,z+1.25,TIN),box(w,.15,.15,0,y+1.1,z+2.25,TRIM)];
const door1=(x,y,z)=>box(1.1,2.2,.15,x,y+1.1,z+.06,DARK),win=(x,y,z)=>[box(1.5,1.7,.12,x,y,z+.03,TRIM),box(1.15,1.35,.14,x,y,z+.06,DARK)];
const chim=(x,z,y)=>box(.8,2.2,.8,x,y,z,BRICK),sides=(w,d,y)=>[-1,1].flatMap(s=>[-d/4,d/4].map(z=>box(.14,1.5,1.1,s*(w/2+.03),y,z,DARK)));
const TYPES={
 shotgun:[6,[...piers(6,12),box(6,3.6,12,0,2.8,0,WOOD,1),...gable(6,2.6,12,0,4.6,0,TIN,WOOD),...porch(6,6,1,4),door1(-1.2,1,6),...win(1.4,2.9,6),chim(0,-2,6.4),...sides(6,12,2.9)]],
 duplex:[10,[...piers(10,10),box(10,3.6,10,0,2.8,0,WOOD,1),hip(10,3.4,10,4.6,SH),...porch(10,5,1,4.2),door1(-1,1,5),door1(1,1,5),...win(-3.4,2.9,5),...win(3.4,2.9,5),chim(-2,-1,7),chim(2,-1,7),...sides(10,10,2.9)]],
 twostory:[11,[...piers(11,9),box(11,7,9,0,4.5,0,0xb9b2a6,1),hip(11,2.6,9,8,SH),...porch(11,4.5,1,4.3),...porch(11,4.5,4.6,7.8),door1(-2.4,1,4.5),door1(2.4,1,4.5),door1(-2.4,4.6,4.5),door1(2.4,4.6,4.5),...win(-4.4,2.9,4.5),...win(4.4,2.9,4.5),...win(0,6.4,4.5),chim(-3,0,9.6),chim(3,0,9.6),...sides(11,9,3),...sides(11,9,6.4)]],
 sidegable:[10,[...piers(10,7),box(10,3.6,7,0,2.8,0,WOOD,1),...gable(7,2.8,10,0,4.6,0,RUST,WOOD).map(g=>g.rotateY(Math.PI/2)),...porch(10,3.5,1,4),door1(0,1,3.5),...win(-3,2.9,3.5),...win(3,2.9,3.5),chim(3.6,0,6.8)]],
 crossgable:[9,[...piers(9,10),box(9,4,8,0,3,-1,0xc4bdb1,1),...gable(8,3,9,0,5,-1,RUST,0xc4bdb1).map(g=>g.translate(0,0,1).rotateY(Math.PI/2).translate(-1,0,-1)),box(4.4,4,2,-2.3,3,4,0xc4bdb1,1),...gable(4.4,2.4,6,-2.3,5,2,RUST,0xc4bdb1),...win(-2.3,3,5),...porch(4.2,3,1,4.2).map(g=>g.translate(2.3,0,0)),door1(2,1,3),chim(1.5,-2,7.6),...sides(9,8,3)]],
 store:[9,[box(9,4.6,11,0,2.3,0,0xbfb6a6,1),box(9.4,1.6,.5,0,5.2,5.5,0x9a8f80),box(9.2,.2,2,0,3.6,6.4,0x7a3f32),...win(-2.6,1.9,5.5),...win(2.6,1.9,5.5),door1(0,0,5.5),box(5,.8,.2,0,5.2,5.9,TRIM)]]};
const cv=document.createElement('canvas');cv.width=cv.height=128;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,128,128);cx.fillStyle='#b9b6b0';for(let y=14;y<128;y+=11)cx.fillRect(0,y,128,2);
const clap=new THREE.CanvasTexture(cv);clap.colorSpace=THREE.SRGBColorSpace;clap.anisotropy=8;
const hmat=new THREE.MeshLambertMaterial({vertexColors:true,map:clap,side:THREE.DoubleSide});
const near=(a,b)=>{const p=xz(a),q=xz(b);return Math.hypot(p[0]-q[0],p[1]-q[1])};
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
// what the photographs show at these addresses and blocks
const SEEN={'330 S Myers':'shotgun','408 S Alexander':'shotgun','610 S Myers':'crossgable','727 S Alexander':'duplex'};
const BLOCK={'S Myers 3':['crossgable','shotgun','crossgable'],'S McDowell 3':['twostory'],'E 2nd 8':['duplex','twostory'],'S Alexander 7':['duplex','shotgun'],'E Hill 10':['duplex','crossgable','shotgun']};
const MIX=['shotgun','shotgun','shotgun','shotgun','duplex','duplex','duplex','sidegable','crossgable','twostory'];
const houses=D.houses.map(h=>{const [n,d,...st]=h.a.split(' '),k=d+' '+st.join(' ')+' '+Math.floor(n/100),r=hash(h.a);
 const type=h.b?'store':SEEN[h.a]||(BLOCK[k]?BLOCK[k][r%BLOCK[k].length]:MIX[r%MIX.length]);
 const [x,z]=xz(h.p),[a,b]=xz(h.c),sc=Math.max(.45,Math.min(1,h.gap/(TYPES[type][0]+1)));
 return {h,type,x,z,rot:Math.atan2(a-x,b-z),sc,tint:.82+(r%19)/100,photos:D.photos.filter(p=>p.addr===h.a),up:1,target:1}});
const dummy=new THREE.Object3D(),meshes={},rubble=new THREE.InstancedMesh(new THREE.BoxGeometry(6,.5,8),new THREE.MeshLambertMaterial({color:0x8d7357}),houses.length);
scene.add(rubble);
for(const [type,[,parts]] of Object.entries(TYPES)){const list=houses.filter(h=>h.type===type),m=new THREE.InstancedMesh(mergeGeometries(parts),hmat,list.length);m.userData.list=list;m.frustumCulled=false;
 list.forEach((h,i)=>{h.m=m;h.i=i;m.setColorAt(i,new THREE.Color(h.tint,h.tint,h.tint*.98))});meshes[type]=m;scene.add(m);pick.push(m)}
const marks=houses.filter(h=>h.photos.length),dots=new THREE.InstancedMesh(new THREE.SphereGeometry(2,12,8),new THREE.MeshLambertMaterial({color:0xf08a00}),marks.length);dots.frustumCulled=false;scene.add(dots);
function draw(h){const u=h.up;dummy.position.set(h.x,0,h.z);dummy.rotation.set((1-u)*.5,h.rot,(1-u)*.35,'YXZ');const s=u<.02?0:h.sc;dummy.scale.set(s,s*Math.max(.05,u),s);dummy.updateMatrix();h.m.setMatrixAt(h.i,dummy.matrix);h.m.instanceMatrix.needsUpdate=true;
 dummy.rotation.set(0,h.rot,0);dummy.scale.setScalar(h.cleared?h.sc:0);dummy.updateMatrix();rubble.setMatrixAt(houses.indexOf(h),dummy.matrix);rubble.instanceMatrix.needsUpdate=true;
 const j=marks.indexOf(h);if(j>=0){dummy.position.y=14;dummy.scale.setScalar(u>.5?1:0);dummy.updateMatrix();dots.setMatrixAt(j,dummy.matrix);dots.instanceMatrix.needsUpdate=true}}
// institutions stand out
const taken=[];const navy=mat(0x002D56),gold=mat(0xFFB81C),white=mat(0xffffff),insts=[...D.inst].sort((a,b)=>!!b.fate-!!a.fate).map(i=>{
 const o=new THREE.Group();let [x,z]=xz(i.p);const along=[Math.cos(YAW),Math.sin(YAW)];for(let k=0;k<12&&taken.some(t=>Math.hypot(t[0]-x,t[1]-z)<42);k++){x+=along[0]*44;z+=along[1]*44}taken.push([x,z]);const church=i.t==='Churches',school=/School/.test(i.n),W=school?70:church?20:24,H=school?22:church?22:30,L=school?34:church?32:22;
 const b=new THREE.Mesh(new THREE.BoxGeometry(W,H,L),navy);b.position.y=H/2;const cap=new THREE.Mesh(new THREE.BoxGeometry(W+3,3,L+3),gold);cap.position.y=H+1.5;o.add(b,cap);
 for(let r=8;r<H-3;r+=8)for(let c=-W/2+5;c<=W/2-5;c+=7){const win=new THREE.Mesh(new THREE.BoxGeometry(3,4,.5),gold);win.position.set(c,r,L/2+.3);o.add(win)}
 if(church){const t=new THREE.Mesh(new THREE.BoxGeometry(9,38,9),white);t.position.set(-W/2,19,L/2-4);const sp=new THREE.Mesh(new THREE.ConeGeometry(7,20,4),gold);sp.position.set(-W/2,48,L/2-4);sp.rotation.y=Math.PI/4;o.add(t,sp)}
 o.position.set(x,0,z);o.rotation.y=-YAW;scene.add(o);
 const top=(church?64:H+14)+(taken.length%3)*17,el=label(i.n,'inst',[x,top,z]),item={o,i,el,top};o.traverse(m=>{if(m.isMesh){m.userData={inst:item};pick.push(m)}});el.onclick=()=>showInst(item);return item});
// photo posts for places without a house model
const ball=new THREE.SphereGeometry(5,16,12),post=new THREE.CylinderGeometry(.6,.6,22),seen={},posts=[];
D.photos.forEach(p=>{if(!p.p||houses.some(h=>h.h.a===p.addr))return;const k=p.p.join();if(seen[k]){seen[k].push(p);return}const list=seen[k]=[p],[x,z]=xz(p.p),o=new THREE.Group();
 const a=new THREE.Mesh(post,doorM);a.position.y=11;const c=new THREE.Mesh(ball,roofP);c.position.y=25;o.add(a,c);o.position.set(x,0,z);scene.add(o);posts.push(o);a.userData=c.userData={photo:list};pick.push(a,c)});
// panel
const panel=$('#panel');let year=0;
const img=(p,s)=>`${p.img}/full/${s},/0/default.jpg`;
const fig=p=>`<figure><a href="https://goldmine.charlotte.edu/record/${p.id}" target="_blank" rel="noopener"><img src="${img(p,600)}" alt="${esc(p.t)}"></a><figcaption>${esc(p.t)}, ${p.y}. Charlotte Redevelopment Commission, UNC Charlotte.</figcaption></figure>`;
function open(html){panel.innerHTML='<button class="x" aria-label="Close">×</button>'+html;panel.hidden=false;panel.scrollTop=0;panel.querySelector('.x').onclick=()=>panel.hidden=true}
function showHouse({h,photos}){const rows=h.r.filter(r=>!year||r[0]===year).sort((a,b)=>a[0]-b[0]);
 open(`<h3>${esc(h.a)}</h3>${photos.map(fig).join('')}<h4>Listed here</h4><ul>${rows.map(r=>`<li><b>${r[0]}</b> ${esc(r[1])}${r[2]?' <span>'+esc(r[2])+'</span>':''}</li>`).join('')||'<li>No listing read for this year.</li>'}</ul><p class="small">From scanned city directories. Not checked line by line.</p>`)}
function showInst({i}){const ph=D.photos.filter(p=>p.p&&near(p.p,i.p)<60).slice(0,4);
 open(`<h3>${esc(i.n)}</h3><p>${esc(i.t)} · ${esc(i.at)}</p>${i.y.length?`<p>Listed ${i.y.join(', ')}</p>`:''}${i.fate?`<p><b>${esc(i.fate)}.</b></p>`:''}<p><a href="${i.url||'institutions.html#'+i.id}">Open the file →</a></p>${ph.length?'<h4>Photographed nearby</h4>'+ph.map(fig).join(''):''}`)}
function fly(p){const [x,z]=xz(p);ctl.target.set(x,0,z);cam.position.set(x-Math.sin(YAW)*130,120,z+Math.cos(YAW)*130)}
const ray=new THREE.Raycaster();let down;
lab.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
lab.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6||e.target!==lab.domElement)return;
 const r=gl.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 Object.values(meshes).forEach(m=>m.computeBoundingSphere());const hit=ray.intersectObjects(pick).find(h=>h.object.parent.visible);if(!hit)return;const u=hit.object.userData;
 if(u.list){const h=u.list[hit.instanceId];if(h.up>.5)showHouse(h)}else if(u.house)showHouse(u.house);else if(u.inst)showInst(u.inst);else open('<h3>'+esc(u.photo[0].t.replace(/ image \d+$/,''))+'</h3>'+u.photo.map(fig).join(''))});
const STAGES=[
 ['Before',0,'Brooklyn as the directories listed it, 1925 to 1945. In 1960 the city’s urban renewal plan was approved.'],
 ['1961',1961,'The first Brooklyn house is demolished. Mayor Stan Brookshire strikes the first blow with a sledgehammer. In December the Brevard Street Library closes and is demolished.'],
 ['1963',1963,'Demolition speeds up. A photograph of the 300 block of South McDowell is marked “Demolished August 1963.”'],
 ['1965',1965,'Friendship Baptist Church is demolished (accounts give 1963 or 1965). Families and businesses are being pushed out.'],
 ['1967',1967,'Some houses still stand and are being photographed, on South Myers and East Hill among others.'],
 ['1970',1970,'Second Ward High School is mostly demolished; its gymnasium survives. Friendship Baptist settles on Beatties Ford Road.'],
 ['1975',1975,'The land is cleared. In all, more than 1,000 families were displaced and about 1,400 buildings came down.'],
 ['Today',2026,'What stands here now: government buildings, towers, wider roads and the freeway. Grace A.M.E. Zion Church and the Mecklenburg Investment building still stand.']];
let stage_=0,timer=null,today=null;
function refresh(){const [,sy]=STAGES[stage_];let n=0;
 const span=(y,ys)=>!y||(y>=Math.min(...ys)&&y<=Math.max(...ys));
 for(const h of houses){const listed=span(year,h.h.r.map(r=>r[0])),gone=sy>=h.h.gone||sy>=1975;h.target=listed&&!gone?1:0;h.cleared=listed&&gone&&sy<2026;n+=h.target;if(h.target===h.up)draw(h)}
 for(const i of insts){const d=i.i,known=!!d.fate,down=known&&d.end&&sy>=d.end;
  const on=sy===0?!year||!!d.fate||span(year,d.y):known&&!(sy===2026&&d.end);const gap=sy===0&&year&&!d.y.includes(year);i.el.classList.toggle('gap',!!gap);
  i.o.visible=on;i.el.obj.visible=on;i.o.scale.y=down?.05:1;i.el.obj.position.y=down?14:i.top;i.el.classList.toggle('gone',!!down);
  i.el.textContent=down?d.n+' · demolished '+d.end:sy&&known&&!d.end?d.n+' · still standing':gap?d.n+' · not read in '+year:d.n}
 const YS=[1925,1930,1932,1939,1940,1945];
 $('#fates').innerHTML=sy===0?'<li><table><tr><th>Institution</th>'+YS.map(y=>`<th class="${y===year?'on':''}">${y}</th>`).join('')+'</tr>'+insts.map(i=>i.i).sort((a,b)=>(a.y[0]||9999)-(b.y[0]||9999)||a.n.localeCompare(b.n)).map(d=>`<tr><td>${esc(d.n)}</td>`+YS.map(y=>`<td class="${y===year?'on':''}">${d.y.includes(y)?'●':d.fate||span(y,d.y)?'○':''}</td>`).join('')+'</tr>').join('')+'</table></li><li class="note">● listed in that directory. ○ open or between listings, but not read in that year’s scan. Blank: no listing before or after.</li>':insts.filter(i=>i.i.fate).sort((a,b)=>(a.i.end||9999)-(b.i.end||9999)).map(({i:d})=>`<li class="${d.end&&sy>=d.end?'down':''}"><b>${d.end||'Stands'}</b> ${esc(d.n)}. ${esc(d.fate)}.</li>`).join('')+'<li class="note">The other institutions are not shown after 1945: I found no record of when they closed or came down.</li>';
 for(const p of posts)p.visible=sy<1975;
 oldGrid.forEach(o=>{if(o.isMesh)o.visible=sy<2026;else o.obj.visible=sy<2026});ground.visible=sy<2026;if(today)today.visible=sy===2026;
 $('#story').textContent=STAGES[stage_][2];const read=houses.filter(h=>h.target&&h.h.r.some(r=>r[0]===year)).length;$('#count').textContent=year&&!sy?n.toLocaleString()+' addresses · '+read.toLocaleString()+' read in '+year+(year===1930?' (business lists only)':''):sy===2026?'Today':n.toLocaleString()+(sy?' of the listed addresses still standing':' addresses'+(year?' listed in '+year:' listed, 1925–1945'));
 document.querySelectorAll('#stages button').forEach((b,i)=>b.setAttribute('aria-pressed',i===stage_))}
function setStage(i){const was=stage_;stage_=i;const k=i===STAGES.length-1?1.7:was===STAGES.length-1?1/1.7:1;cam.position.sub(ctl.target).multiplyScalar(k).add(ctl.target);refresh()}
function setYear(y){year=y;document.querySelectorAll('#years button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.y===y));refresh()}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='▶ Watch urban renewal happen'}
$('#stages').innerHTML=STAGES.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join('');
$('#stages').onclick=e=>{if(e.target.dataset.i!==undefined){stop();setStage(+e.target.dataset.i)}};
$('#play').onclick=()=>{if(timer)return stop();panel.hidden=true;setStage(0);$('#play').textContent='❚❚ Pause';timer=setInterval(()=>{setStage(stage_+1);if(stage_===STAGES.length-1)stop()},3600)};
// today, from OpenStreetMap
fetch('data/brooklyn-today.json').then(r=>r.json()).then(T=>{today=new THREE.Group();
 const bg=T.b.map(([h,g])=>{const sh=new THREE.Shape(g.map(p=>{const [x,z]=xz(p);return new THREE.Vector2(x,-z)}));return new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)});
 today.add(new THREE.Mesh(mergeGeometries(bg),mat(0xaab6c2)));
 const rg={1:[],3:[]};T.r.forEach(([k,g])=>{for(let i=1;i<g.length;i++){const p=xz(g[i-1]),q=xz(g[i]),len=Math.hypot(q[0]-p[0],q[1]-p[1]),w=k===3?16:9;rg[k].push(new THREE.BoxGeometry(len+w*.4,k,w).rotateY(-Math.atan2(q[1]-p[1],q[0]-p[0])).translate((p[0]+q[0])/2,k/2,(p[1]+q[1])/2))}});
 today.add(new THREE.Mesh(mergeGeometries(rg[1]),mat(0x77736c)),new THREE.Mesh(mergeGeometries(rg[3]),mat(0xc9586a)));scene.add(today);refresh()});
$('#years').innerHTML=[0,1925,1930,1932,1939,1940,1945].map(y=>`<button data-y="${y}">${y||'All years'}</button>`).join('');
$('#years').onclick=e=>{if(e.target.dataset.y!==undefined)setYear(+e.target.dataset.y)};
$('#reset').onclick=home;setYear(0);
$('#strip').innerHTML=D.photos.filter(p=>p.p).map((p,i)=>`<button title="${esc(p.t)}"><img src="${img(p,200)}" alt="${esc(p.t)}" loading="lazy"></button>`).join('');
[...$('#strip').children].forEach((b,i)=>b.onclick=()=>{const p=D.photos.filter(p=>p.p)[i];fly(p.p);open('<h3>'+esc(p.t)+'</h3>'+fig(p))});
function size(){const w=stage.clientWidth,h=stage.clientHeight;cam.aspect=w/h;cam.updateProjectionMatrix();gl.setSize(w,h);lab.setSize(w,h)}
addEventListener('resize',size);size();$('#wait').remove();
window.bk={houses,insts,showHouse,showInst,fly,setYear,setStage};
gl.setAnimationLoop(()=>{for(const h of houses)if(h.up!==h.target){h.up=h.target>h.up?Math.min(1,h.up+.05):Math.max(0,h.up-.025);draw(h)}ctl.update();gl.render(scene,cam);lab.render(scene,cam)});
