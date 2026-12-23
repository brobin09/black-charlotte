const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=p=>fetch('data/'+p).then(r=>{if(!r.ok)throw new Error(p);return r.json()});
const meta=get('meta.json');
const q=new URLSearchParams(location.search);
const pages=[['index.html','Black Charlotte'],['map.html','Map'],['streets.html','Streets'],['institutions.html','Institutions'],['atlas.html','West End atlas'],['then-now.html','Then & now'],['greenbook.html','Green Book'],['newspaper.html','Black press'],['census.html','Census'],['about.html','Sources & limits']];
document.body.insertAdjacentHTML('afterbegin','<nav>'+pages.map(([h,t])=>`<a href="${h}"${location.pathname.endsWith(h)?' aria-current="page"':''}>${t}</a>`).join('')+'</nav>');
const source=(m,y,page)=>m.ids[y]?`<a href="${m.ids[y]}#page=${page||1}" target="_blank" rel="noopener">${y}${page?', p. '+page:''} ↗</a>`:y+(page?', PDF p. '+page:'');
function table(head,rows){return `<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`}
