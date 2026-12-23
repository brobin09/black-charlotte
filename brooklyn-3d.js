import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {CSS2DRenderer,CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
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
function label(text,cls,pos){const el=document.createElement('div');el.className=cls;el.textContent=text;const o=new CSS2DObject(el);o.position.set(...pos);scene.add(o);return el}
const road=new THREE.MeshBasicMaterial({color:0x7d776c});
for(const [kind,list] of [['u',g.u],['v',g.v]])for(const [name,[a,b]] of Object.entries(list)){
 const p=xz(a),q=xz(b),len=Math.hypot(q[0]-p[0],q[1]-p[1]),m=new THREE.Mesh(new THREE.BoxGeometry(len,.8,9),road);
 m.position.set((p[0]+q[0])/2,.5,(p[1]+q[1])/2);m.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);scene.add(m);
 label(/^\d/.test(name)?name+' St':name+(name==='McDowell'?' St':' St'),'st',[p[0]+(q[0]-p[0])*(kind==='u'?.04:.97),4,p[1]+(q[1]-p[1])*(kind==='u'?.04:.97)])}
// houses: one per listed address
const mat=c=>new THREE.MeshLambertMaterial({color:c});
const wall=new THREE.BoxGeometry(9,6,11),roofG=new THREE.ConeGeometry(8,4.5,4);roofG.rotateY(Math.PI/4);roofG.scale(.9,1,1.05);
const pick=[],houseGroup=new THREE.Group();scene.add(houseGroup);
const wallH=mat(0xf4ead8),wallB=mat(0x9fc3d6),roofH=mat(0x8a4b32),roofB=mat(0x23607f),roofP=mat(0xf08a00),doorM=mat(0x3b2d22),door=new THREE.BoxGeometry(2,3.4,.4);
const near=(a,b)=>{const p=xz(a),q=xz(b);return Math.hypot(p[0]-q[0],p[1]-q[1])};
const houses=D.houses.map(h=>{const o=new THREE.Group(),[x,z]=xz(h.p);
 const photos=D.photos.filter(p=>p.addr===h.a);
 const body=new THREE.Mesh(wall,h.b?wallB:wallH);body.position.y=3;const roof=new THREE.Mesh(roofG,photos.length?roofP:h.b?roofB:roofH);roof.position.y=8.2;
 const d=new THREE.Mesh(door,doorM);d.position.set(0,1.7,5.6);o.add(body,roof,d);o.position.set(x,0,z);o.rotation.y=-YAW;houseGroup.add(o);
 const item={o,h,photos};body.userData=roof.userData={house:item};pick.push(body,roof);return item});
// institutions stand out
const taken=[];const navy=mat(0x002D56),gold=mat(0xFFB81C),white=mat(0xffffff),insts=D.inst.map(i=>{
 const o=new THREE.Group();let [x,z]=xz(i.p);const along=[Math.cos(YAW),Math.sin(YAW)];for(let k=0;k<12&&taken.some(t=>Math.hypot(t[0]-x,t[1]-z)<42);k++){x+=along[0]*44;z+=along[1]*44}taken.push([x,z]);const church=i.t==='Churches',school=/School/.test(i.n),W=school?70:church?20:24,H=school?22:church?22:30,L=school?34:church?32:22;
 const b=new THREE.Mesh(new THREE.BoxGeometry(W,H,L),navy);b.position.y=H/2;const cap=new THREE.Mesh(new THREE.BoxGeometry(W+3,3,L+3),gold);cap.position.y=H+1.5;o.add(b,cap);
 for(let r=8;r<H-3;r+=8)for(let c=-W/2+5;c<=W/2-5;c+=7){const win=new THREE.Mesh(new THREE.BoxGeometry(3,4,.5),gold);win.position.set(c,r,L/2+.3);o.add(win)}
 if(church){const t=new THREE.Mesh(new THREE.BoxGeometry(9,38,9),white);t.position.set(-W/2,19,L/2-4);const sp=new THREE.Mesh(new THREE.ConeGeometry(7,20,4),gold);sp.position.set(-W/2,48,L/2-4);sp.rotation.y=Math.PI/4;o.add(t,sp)}
 o.position.set(x,0,z);o.rotation.y=-YAW;scene.add(o);
 const top=(church?64:H+14)+(taken.length%3)*17,el=label(i.n,'inst',[x,top,z]),item={o,i,el};o.traverse(m=>{if(m.isMesh){m.userData={inst:item};pick.push(m)}});el.onclick=()=>showInst(item);return item});
// photo posts for places without a house model
const ball=new THREE.SphereGeometry(5,16,12),post=new THREE.CylinderGeometry(.6,.6,22),seen={};
D.photos.forEach(p=>{if(!p.p||houses.some(h=>h.h.a===p.addr))return;const k=p.p.join();if(seen[k]){seen[k].push(p);return}const list=seen[k]=[p],[x,z]=xz(p.p),o=new THREE.Group();
 const a=new THREE.Mesh(post,doorM);a.position.y=11;const c=new THREE.Mesh(ball,roofP);c.position.y=25;o.add(a,c);o.position.set(x,0,z);scene.add(o);a.userData=c.userData={photo:list};pick.push(a,c)});
// panel
const panel=$('#panel');let year=0;
const img=(p,s)=>`${p.img}/full/${s},/0/default.jpg`;
const fig=p=>`<figure><a href="https://goldmine.charlotte.edu/record/${p.id}" target="_blank" rel="noopener"><img src="${img(p,600)}" alt="${esc(p.t)}"></a><figcaption>${esc(p.t)}, ${p.y}. Charlotte Redevelopment Commission, UNC Charlotte.</figcaption></figure>`;
function open(html){panel.innerHTML='<button class="x" aria-label="Close">×</button>'+html;panel.hidden=false;panel.scrollTop=0;panel.querySelector('.x').onclick=()=>panel.hidden=true}
function showHouse({h,photos}){const rows=h.r.filter(r=>!year||r[0]===year).sort((a,b)=>a[0]-b[0]);
 open(`<h3>${esc(h.a)}</h3>${photos.map(fig).join('')}<h4>Listed here</h4><ul>${rows.map(r=>`<li><b>${r[0]}</b> ${esc(r[1])}${r[2]?' <span>'+esc(r[2])+'</span>':''}</li>`).join('')||'<li>No listing read for this year.</li>'}</ul><p class="small">From scanned city directories. Not checked line by line.</p>`)}
function showInst({i}){const ph=D.photos.filter(p=>p.p&&near(p.p,i.p)<60).slice(0,4);
 open(`<h3>${esc(i.n)}</h3><p>${esc(i.t)} · ${esc(i.at)}</p><p>Listed ${i.y.join(', ')}</p><p><a href="${i.url||'institutions.html#'+i.id}">Open the file →</a></p>${ph.length?'<h4>Photographed nearby</h4>'+ph.map(fig).join(''):''}`)}
function fly(p){const [x,z]=xz(p);ctl.target.set(x,0,z);cam.position.set(x-Math.sin(YAW)*130,120,z+Math.cos(YAW)*130)}
const ray=new THREE.Raycaster();let down;
lab.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
lab.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6||e.target!==lab.domElement)return;
 const r=gl.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 const hit=ray.intersectObjects(pick).find(h=>h.object.parent.visible);if(!hit)return;const u=hit.object.userData;
 if(u.house)showHouse(u.house);else if(u.inst)showInst(u.inst);else open('<h3>'+esc(u.photo[0].t.replace(/ image \d+$/,''))+'</h3>'+u.photo.map(fig).join(''))});
function setYear(y){year=y;document.querySelectorAll('#years button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.y===y));
 let n=0;for(const h of houses){h.o.visible=!y||h.h.r.some(r=>r[0]===y);n+=h.o.visible}
 for(const i of insts){const on=!y||i.i.y.includes(y);i.o.visible=on;i.el.style.display=on?'':'none'}
 $('#count').textContent=n.toLocaleString()+' addresses'+(y?' listed in '+y:' listed, 1925–1945')}
$('#years').innerHTML=[0,1925,1930,1932,1939,1940,1945].map(y=>`<button data-y="${y}">${y||'All years'}</button>`).join('');
$('#years').onclick=e=>{if(e.target.dataset.y!==undefined)setYear(+e.target.dataset.y)};
$('#reset').onclick=home;setYear(0);
$('#strip').innerHTML=D.photos.filter(p=>p.p).map((p,i)=>`<button title="${esc(p.t)}"><img src="${img(p,200)}" alt="${esc(p.t)}" loading="lazy"></button>`).join('');
[...$('#strip').children].forEach((b,i)=>b.onclick=()=>{const p=D.photos.filter(p=>p.p)[i];fly(p.p);open('<h3>'+esc(p.t)+'</h3>'+fig(p))});
function size(){const w=stage.clientWidth,h=stage.clientHeight;cam.aspect=w/h;cam.updateProjectionMatrix();gl.setSize(w,h);lab.setSize(w,h)}
addEventListener('resize',size);size();$('#wait').remove();
window.bk={houses,insts,showHouse,showInst,fly,setYear};
gl.setAnimationLoop(()=>{ctl.update();gl.render(scene,cam);lab.render(scene,cam)});
