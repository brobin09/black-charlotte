const $=id=>document.getElementById(id),R=$('reader'),F=$('file'),nav=[...document.querySelectorAll('nav button')],main=document.querySelector('main')
const label=y=>y==1945?'1945–46':String(y),post=(d,p)=>'https://newspapers.digitalnc.org/lccn/sn88063138/'+d+'/ed-1/seq-'+p+'.pdf'
function add(p,t,s,fn){const a=document.createElement(t);a.textContent=s;p.append(a);if(fn)a.onclick=fn;return a}
function link(p,t,u){const a=add(p,'a',t);a.href=u;a.target='_blank';a.rel='noopener';return a}
const map=L.map('map',{scrollWheelZoom:false}),pins=L.layerGroup().addTo(map)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map)
const all=sites.flatMap(s=>s.records.map(([name,type,note,page,y=1940,source])=>({s,name,type,note,page,y,source})))
for(const y of [...new Set(all.map(a=>a.y))].sort())add($('yr'),'option',y==2007?'2007 · Post':label(y)).value=y
for(const k of [...new Set(all.map(a=>a.type))].sort())add($('kind'),'option',k)
function card(p,a){
 const box=add(p,'article','')
 add(box,'small',label(a.y)+'  /  '+a.type)
 add(box,'h3',a.name);add(box,'p',a.note)
 if(a.source){
 if(a.name==='Band’s Beauty College')link(add(box,'p',''),'Carson Beckwith · UNC Charlotte oral history ↗','https://goldmine.charlotte.edu/record/26463/files/uncc_260.pdf')
 if(a.source.owned)add(box,'small','Documented Black ownership · ')
 if(a.source.extra)link(add(box,'p',''),a.source.extra[0]+' ↗',a.source.extra[1])
 link(box,a.source.label+' ↗',a.source.url);return
 }
 link(box,a.y===2007?'The Charlotte Post · Oct 11, p. 2A ↗':'Directory · PDF p. '+a.page+' ↗',a.y===2007?post('2007-10-11',2):editions[a.y][1]+'#page='+a.page)
}
function openSite(s,rows=all.filter(a=>a.s===s),home=''){
 if(s.west)rows=rows.slice().sort((a,b)=>a.y-b.y)
 
 $('browse').hidden=true;F.hidden=false;F.replaceChildren()
 add(F,'button','← Back to all locations',render)
 add(F,'small',s.area);add(F,'h2',s.address)
 if(s.xy)map.setView(s.xy,16,{animate:false});else map.fitBounds(sites.filter(t=>t.xy).map(t=>t.xy),{animate:false})
 if(s.source)link(F,'Building history and coordinates ↗','https://en.wikipedia.org/wiki/'+s.source)
 else add(F,'p',s.ref||'Historical address · no pin assigned')
 if(s.west){
 const full=all.filter(a=>a.s===s)
 if(s.area==='McCrorey Heights'||s===seniorHomes){
 const addresses=[...new Set(full.map(a=>a.note.split(' · ')[0]).filter(x=>/^\d+ /.test(x)))]
 const pick=add(F,'select','');pick.setAttribute('aria-label','Compare a home across years')
 add(pick,'option','Choose a home · all years').value=''
 for(const addr of addresses.sort())add(pick,'option',addr)
 pick.value=home
 pick.onchange=()=>openSite(s,full.filter(a=>!pick.value||a.note.split(' · ')[0]===pick.value),pick.value)
 }
 const numbers=[...new Set(full.map(a=>a.note.match(/^(\d+) Beatties Ford Road/)?.[1]).filter(Boolean))]
 if(numbers.length){
 const picker=add(F,'select','');picker.setAttribute('aria-label','Compare street number across years')
 add(picker,'option','Compare an address across years').value=''
 for(const n of numbers.sort())add(picker,'option',n+' Beatties Ford Road').value=n
 picker.value=home
 picker.onchange=()=>openSite(s,full.filter(a=>!picker.value||a.note.startsWith(picker.value+' ')),picker.value)
 }
 if(rows.length<full.length)add(F,'button','Show all years at this location',()=>openSite(s))
 if(s===wc||s===senior)add(F,'button','Trace the school’s move →',()=>openSite(s===wc?senior:wc))
 }
 if(s===alex&&!home){
 for(const num of new Set(rows.map(a=>a.note.split(' ')[0]))){
 const match=all.filter(a=>a.s===s&&a.note.startsWith(num+' '))
 add(F,'button',num+'  ·  '+match.map(a=>a.name).join('  /  '),()=>openSite(s,match,num))
 }
 }else{
 if(home&&s===alex)add(F,'button','← Compare another house',()=>openSite(s))
 for(const a of rows.slice().sort((a,b)=>a.y-b.y))card(F,a)
 }
 F.parentElement.scrollTop=0
}
let area='west'
const controls=[...document.querySelectorAll('[data-area]')]
for(const b of controls)b.onclick=()=>{area=b.dataset.area;$('q').value=$('kind').value=$('yr').value='';$('owned').checked=false;render()}
$('owned').onchange=render
function render(){
 controls.forEach(b=>{b.classList.toggle('on',b.dataset.area===area);b.setAttribute('aria-pressed',b.dataset.area===area)})
 let total=0
 
 $('browse').hidden=false;F.hidden=true;pins.clearLayers();$('list').replaceChildren()
 const groups=[],pts=[],q=$('q').value.trim().toLowerCase()
 sites.forEach((s,i)=>{
 if(area==='mc'&&s.area!=='McCrorey Heights')return
 if(area==='west'&&!s.west&&s!==sites[2]&&s!==oak)return
 if(area==='park'&&!s.area.includes('University Park'))return
 if(area==='ford'&&!/Beatt.*Ford/.test(s.address)&&s!==church)return
 const rows=all.filter(a=>a.s===s&&(area!=='post'||a.source?.issue)&&(area!=='homes'||(a.type==='Residents'&&a.y>=1950&&a.y<1990))&&(!$('owned').checked||a.source?.owned)&&(!$('yr').value||$('yr').value==a.y)&&(!$('kind').value||$('kind').value===a.type)&&[a.name,a.note,s.area,s.address].join(' ').toLowerCase().includes(q))
 if(!rows.length)return;total+=rows.length
 const go=()=>openSite(s,rows)
 const b=add($('list'),'button',(s.xy?i+1+' · ':'Unplaced · ')+s.address,go)
 add(b,'span',s.area+' · '+rows.length+' entries · '+rows[0].name)
 if(s.xy){pts.push(s.xy);groups.push({s,i,go})}
 })
 $('total').textContent=total+' entries · '+pts.length+' mapped groups. '+(area==='park'?'University Park developed in the late 1950s. ':'')+'Years show directory listings or documented events, not continuous occupancy. Select a + marker to choose nearby addresses.'
 if(!pts.length)map.setView([35.24,-80.854],12,{animate:false});else map.fitBounds(pts,{padding:[30,30],maxZoom:17,animate:false})
 map.closePopup()
 const draw=()=>{
  pins.clearLayers()
  const clusters=[]
  for(const group of groups){
   const xy=map.latLngToLayerPoint(group.s.xy)
   let bucket=clusters.find(c=>c.xy.distanceTo(xy)<37)
   if(!bucket){bucket={xy,items:[]};clusters.push(bucket)}
   bucket.items.push(group)
  }
  for(const {items} of clusters){
   const first=items[0]
   L.marker(first.s.xy,{title:items.map(g=>g.s.address).join(' / '),icon:L.divIcon({className:'pin',html:items.length>1?'+'+items.length:String(first.i+1),iconSize:[35,35]})}).addTo(pins).on('click',()=>{
    if(items.length===1)return first.go()
    const div=document.createElement('div')
    for(const g of items)add(div,'button',(g.i+1)+' · '+g.s.address,()=>{map.closePopup();g.go()})
    div.style.cssText='max-height:26vh;overflow:auto'
    L.popup().setLatLng(first.s.xy).setContent(div).openOn(map)
   })
  }
 }
 if(render.draw)map.off('zoomend',render.draw)
 render.draw=draw;draw();map.on('zoomend',draw)
 if(!$('list').children.length)add($('list'),'p','No curated match. Try Directory search for the full volumes.')
}
$('q').oninput=$('yr').onchange=$('kind').onchange=render
function archive(){
 add(R,'small','FIVE EDITIONS   /   5,414 PDF PAGES')
 add(R,'h2','Search the city directories')
 add(R,'p','Full-text coverage ends in 1945–46. Search the atlas for selected 1950s–1980s entries transcribed in published house histories.')
 link(R,'UNC Charlotte · 1950–1974 directory holdings ↗','https://guides.library.charlotte.edu/c.php?g=1510434&p=11295415')
 add(R,'button','Browse later households',()=>{tab(0);document.querySelector('[data-area="homes"]').click()})
 add(R,'p','Search every transcribed page, including listings outside the atlas. Try a surname or a street. The first search loads each edition in turn. Scans can merge columns or misread names. Check the linked page before drawing conclusions.')
 const form=add(R,'form',''),q=add(form,'input','');q.placeholder='Try Hercules, McCrorey or Brevard';q.required=true;q.type='search';q.setAttribute('aria-label','Search directories')
 const btn=add(form,'button','Search'),out=add(R,'div','')
 for(const [y,[count,url]] of Object.entries(editions))link(add(R,'p',''),label(y)+' · '+count+' pages ↗',url)
 form.onsubmit=async e=>{
 e.preventDefault();const term=q.value.trim().toLowerCase();if(!term||btn.disabled)return
 btn.disabled=true;out.replaceChildren()
 for(const y of Object.keys(editions)){
 if(!out.isConnected)break
 const box=add(out,'details',''),head=add(box,'summary','Searching '+label(y)+'…')
 try{
 await new Promise((ok,no)=>{const tag=document.createElement('script');tag.src='archive/'+y+'.js';tag.onload=()=>{tag.remove();ok()};tag.onerror=no;document.head.append(tag)})
 const hits=[]
 window.pages.forEach((p,j)=>{let i=p.toLowerCase().indexOf(term);if(i>=0)hits.push([j+1,p.slice(Math.max(0,i-65),i+term.length+85)])})
 window.pages=null
 head.textContent=label(y)+' · '+hits.length+' matching pages';box.open=hits.length>0
 const more=()=>{for(const [page,s] of hits.splice(0,6)){const a=add(box,'article','');link(a,'PDF p. '+page+' ↗',editions[y][1]+'#page='+page);add(a,'p',s)}
 if(hits.length){const b=add(box,'button','More pages',()=>{b.remove();more()})}}
 more()
 }catch{head.textContent=label(y)+' unavailable · use scan below'}
 }
 btn.disabled=false
 }
}
function register(){
 add(R,'h2','Institution files')
 const input=add(R,'input','');input.type='search';input.placeholder='Search by name, type or address';input.setAttribute('aria-label',input.placeholder)
 const list=add(R,'div','')
 ;(input.oninput=()=>{list.replaceChildren();for(const s of sites){
 const rows=all.filter(a=>a.s===s&&a.type!=='Residents'&&[a.type,a.name,s.address,a.note].join(' ').toLowerCase().includes(input.value.toLowerCase()))
 if(!rows.length)continue
 const box=add(list,'details','');add(box,'summary',s.address+' · '+rows.length+' records')
 add(box,'button','See in atlas',()=>{area='';$('owned').checked=false;tab(0);openSite(s)})
 rows.sort((a,b)=>a.y-b.y).forEach(a=>card(box,a))
 }})()
}
function press(){
 add(R,'h2','The Charlotte Post')
 add(R,'p','Selected newspaper reports and scans. The October 2007 account traces a barbershop across two addresses during urban renewal.')
 const input=add(R,'input','');input.type='search';input.placeholder='Search names, streets and newspaper years';input.setAttribute('aria-label',input.placeholder)
 const hits=add(R,'div','')
 ;(input.oninput=()=>{
 hits.replaceChildren()
 for(const a of all.filter(a=>a.source?.label.includes('Charlotte Post')&&[a.name,a.note,a.s.address,a.y,a.s.area].join(' ').toLowerCase().includes(input.value.trim().toLowerCase())).sort((a,b)=>a.y-b.y)){
 card(hits,a)
 add(hits.lastChild,'button','View on map',()=>{area='';tab(0);openSite(a.s,[a])})
 }
 if(!hits.children.length)add(hits,'p','No matches in the selected reports.')
 })()
 const scans=add(R,'details','');add(scans,'summary','Additional newspaper scans');for(const [d,p] of [['1974-01-24',1],['1977-06-23',7],['1978-08-24',1],['1978-09-28',12],['2007-10-11',2]])link(add(scans,'p',''),d+' · scan '+p+' ↗',post(d,p))
 link(add(R,'p',''),'Browse the newspaper archive ↗','https://newspapers.digitalnc.org/lccn/sn88063138/')
}
function renewal(){
 add(R,'small','MCCROREY HEIGHTS · BROOKSHIRE FREEWAY')
 add(R,'h2','One family, two moves')
 add(R,'p','The Hughes family moved to Woodvalley Drive. A moving contractor took their former Van Buren house to Madison Avenue. Follow the two paths through the records below.')
 for(const a of all.filter(a=>a.source?.url===hughes).sort((a,b)=>a.y-b.y)){
 card(R,a);add(R.lastChild,'button','View street reference',()=>{area='';tab(0);openSite(a.s,[a])})
 }
 add(R,'small','BROOKLYN AND GREENVILLE')
 add(R,'h2','What changed on the block?')
 add(R,'p','At 312 South Alexander, the directories name Georgia Hunt in 1939, Clement T. Aiken in 1940 and Jas Wright in 1945–46. These listings precede urban renewal. They cannot tell us why a household left.')
 add(R,'button','Compare South Alexander',()=>{tab(0);openSite(alex)})
 add(R,'h3','Remembering Brooklyn')
 link(add(R,'p',''),'Curtina Simmons · UNC Charlotte oral history ↗',city.voices)
 link(add(R,'p',''),'Brooklyn and urban renewal · research collection ↗','https://brooklyn-oral-history.charlotte.edu/historic-sources/bibliography/')
 add(R,'h3','A move documented in the Black press')
 card(R,all.find(a=>a.s===oak))
}
function tab(i){
 nav.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
 R.replaceChildren();main.hidden=i!==0;R.hidden=i===0
 if(!i){map.invalidateSize();$('q').value=$('kind').value=$('yr').value='';render()}
 else [null,archive,register,press,renewal][i]()
}
nav.forEach((b,i)=>b.onclick=()=>tab(i));const start=new URLSearchParams(location.search).get('area');if(controls.some(b=>b.dataset.area===start))area=start;tab(0)
