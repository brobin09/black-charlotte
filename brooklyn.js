// 1948 USGS map over today's map, split by a slider. Built by build/brooklyn.py.
(()=>{const el=document.getElementById('brooklyn');if(!el)return;
const B=[[35.21401415592607, -80.85251794258097], [35.228534744968044, -80.83350828776908]],P=[["Second Ward High School", 35.2186, -80.8414, "institutions.html#second-ward-high-school"], ["Brevard Street Library, 401 S Brevard", 35.2222, -80.8436, "neighborhoods.html#brooklyn"], ["Friendship Baptist Church, 300 block of S Brevard", 35.2229, -80.8425, "institutions.html#friendship-baptist-church"], ["Mecklenburg Investment Company, 221 S Brevard", 35.2237, -80.8414, "institutions.html#mecklenburg-investment-company"]];
el.innerHTML='<div class="bk-tags"><span>1948: before</span><span>Today</span></div><div class="bk-map"><div class="bk-line"></div></div><label class="bk-range">Slide to compare<input type="range" min="0" max="100" value="72" aria-label="Share of the map showing 1948"></label><ol class="bk-key">'+P.map(p=>'<li><a href="'+p[3]+'">'+p[0]+'</a></li>').join('')+'</ol>';
const box=el.querySelector('.bk-map'),line=el.querySelector('.bk-line'),s=el.querySelector('input');
const map=L.map(box,{scrollWheelZoom:false,zoomAnimation:false,minZoom:15,maxZoom:17,maxBounds:B,maxBoundsViscosity:1}).setView([35.2214,-80.8424],16);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap · 1948 map: USGS'}).addTo(map);
map.createPane('old').style.zIndex=350;
const old=L.imageOverlay('brooklyn1948.jpg',B,{pane:'old',alt:'1948 USGS map of Brooklyn'}).addTo(map);
P.forEach((p,i)=>L.marker([p[1],p[2]],{icon:L.divIcon({className:'bk-pin',html:String(i+1),iconSize:[26,26]}),title:p[0]}).addTo(map).bindPopup('<a href="'+p[3]+'">'+p[0]+'</a>'));
function cut(){const img=old.getElement();if(!img)return;const x=box.clientWidth*s.value/100,r=img.getBoundingClientRect(),m=box.getBoundingClientRect();
 img.style.clipPath='inset(0 '+Math.max(0,r.right-m.left-x)+'px 0 0)';line.style.left=x+'px'}
s.addEventListener('input',cut);map.on('move zoomend resize viewreset',cut);old.on('load',cut);cut()})();
