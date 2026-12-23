// USGS Charlotte East 1967 over today's map; bounds computed from the sheet's printed corner coordinates.
function charlotteOverlay(id,slider,center,zoom){
 const map=L.map(id,{scrollWheelZoom:false}).setView(center,zoom);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap · USGS 1967'}).addTo(map);
 const s=document.querySelector(slider),o=L.imageOverlay('usgs1967.jpg',[[35.11255,-80.88618],[35.25587,-80.73954]],{opacity:s.value/100}).addTo(map);
 s.oninput=()=>o.setOpacity(s.value/100);return map}
