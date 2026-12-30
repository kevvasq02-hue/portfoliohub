
const $=id=>document.getElementById(id),m=$('modal'),key='kv-folio-v1',cats=['Projects','Experience','Classes','Skills'],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let data={name:'Kevin Vasquez',contact:'Staten Island, NY',education:'College of Staten Island, CUNY | 2024 – Present\nCommunications, digital design and marketing',items:[
[0,'My Dad’s Journey','After Effects · 2025','Animated an illustrated map of my father’s journey from Mexico to New York, using a bus and plane to connect each stop.','https://youtu.be/GqA-qdMtUkQ',true],
[0,'Floating','Lyric video · 2026','Paired handwritten lettering with soft color and atmospheric movement for Mac Miller’s “Floating.”','https://youtu.be/5vO24NbrOso',true],
[0,'Unfinished / In Progress','HTML & CSS · 2026','Built an interactive exhibition around an oil portrait. A loading bar stalls at 72% to introduce the idea of showing work in progress.','https://kevin-creative-index.rthjprxmsq.chatgpt.site/unfinished/index.html',false],
[0,'The Seven Year Itch','Title study · 2026','Studied timing and typography by recreating the opening titles. Lettering in progress.','https://youtu.be/_1b6Bjiv8LA',false],
[0,'Odie','Procreate','Created a series of digital portraits of my dog, exploring shape, light and color.','',false],
[1,'Str8 Drop — Manager / Sales Associate','June 2025 – Present','Coordinate schedules, opening and closing, and daily cash reconciliation. Organize displays and photograph merchandise for social media.','',true],
[1,'Freelance Model','2022 – Present','Model for Asspizza, Amber by Soul and SoDeadSoAlive. Collaborate with photographers and contribute styling ideas on set.','',false],
[1,'Valley Gas Carwash — Detailer','2017 – 2025','Detailed vehicles, inspected work before pickup and resolved customer concerns.','',false],
[1,'Michaels — Replenishment Associate','September 2020 – June 2021','Restocked merchandise, organized inventory and set up seasonal displays.','',false],
[1,'NYPIRG — Volunteer','Spring 2025','Supported a campus drive that collected over 5,000 menstrual products.','',false],
[2,'Web Design','COM 370 · Fall 2026','Designed and coded an interactive exhibition in HTML and CSS.','',true],
[2,'Multicultural Literacy','COM 225 · January 2026','','',false],
[2,'Typography','','','',false],[2,'Digital Imaging','','','',false],
[3,'Creative tools','','After Effects, Photoshop, Illustrator, Procreate, HTML and CSS','',true],
[3,'Retail operations','','Customer service, POS systems, cash handling, scheduling, inventory control and visual merchandising','',false]]}
let tab=-1
try{data=JSON.parse(localStorage.getItem(key))||data}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('status').textContent='Browser storage unavailable. Save a backup before leaving.'}render()}
function render(){
$('tabs').innerHTML=['All',...cats].map((c,i)=>'<button class="'+(tab===i-1?'on':'')+'" onclick="tab='+(i-1)+';render()">'+c+'</button>').join('')
$('count').textContent='Résumé ('+data.items.filter(x=>x[5]).length+') ↗'
drawCards()
}
$('q').oninput=render
function openBox(title,html){m.innerHTML='<button style="float:right" onclick="m.close()">Close</button><h2>'+title+'</h2>'+html;if(!m.open)m.showModal();m.scrollTop=0}
function form(title,fields,action,extra=''){openBox(title,'<form>'+fields+'<div class=row><button class=primary>Save</button>'+extra+'</div></form>');m.querySelector('form').onsubmit=e=>{e.preventDefault();action([...new FormData(e.target).values()].map(v=>v.trim()));m.close();save()}}
function field(n,v,type='text'){return '<label>'+n+(type==='area'?'<textarea name=f>'+esc(v)+'</textarea>':'<input name=f type='+type+' value="'+esc(v)+'" '+(n==='Title'||n==='Name'?'required':'')+'>')+'</label>'}
function profile(){form('Profile',field('Name',data.name)+field('Contact line',data.contact)+field('Education',data.education,'area'),v=>{[data.name,data.contact,data.education]=v;document.querySelector('h1').textContent=data.name})}
function edit(i){let [c,t,d,b,u,s]=data.items[i]||[Math.max(tab,0),'','','','',false];form(i<0?'Add entry':'Edit entry','<label>Section<select name=c>'+cats.map((a,j)=>'<option value='+j+' '+(c===j?'selected':'')+'>'+a+'</option>').join('')+'</select></label>'+field('Title',t)+field('Dates or medium',d)+field('Description',b,'area')+field('Link (https://)',u,'url')+'<label><input style="width:auto" type=checkbox name=s '+(s?'checked':'')+'> Include in résumé</label>',([a,...v])=>{data.items[i<0?data.items.length:i]=[+a,...v.slice(0,4),!!v[4]];tab=+a;$('q').value=''},i<0?'':'<button type=button onclick="if(confirm(\'Delete this entry?\')){data.items.splice('+i+',1);m.close();save()}">Delete</button>')}
function compose(){return [data.name,data.contact,'','EDUCATION',data.education,...[1,0,2,3].flatMap(c=>{let rows=data.items.filter(x=>x[5]&&x[0]===c);return rows.length?['',cats[c].toUpperCase(),rows.map(([,t,d,b,u])=>[[t,d].filter(Boolean).join(' | '),b,u].filter(Boolean).join('\n')).join('\n\n')]:[]})].join('\n')}
function review(){openBox('Résumé','<p>Tailor this copy before exporting. Closing resets the draft. Edit your profile to add contact details.</p><textarea aria-label="Résumé draft" id=draft></textarea><div class=row><button class=primary onclick="printDraft()">Print / PDF</button><button onclick="copyDraft(this)">Copy text</button><button onclick="download(\'Kevin-Vasquez.txt\',$(\'draft\').value)">Save text</button></div>');$('draft').value=compose()}
function printDraft(){$('paper').textContent=$('draft').value;m.close();window.addEventListener("afterprint",()=>{if(!m.open)m.showModal()},{once:true});window.print()}
async function copyDraft(btn){try{await navigator.clipboard.writeText($('draft').value);btn.textContent='Copied'}catch{$('draft').select();btn.textContent='Select Copy'}}
function download(name,v){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function backup(){download('KV-backup.json',JSON.stringify(data))}
$('file').onchange=async e=>{try{let v=JSON.parse(await e.target.files[0].text());if(![v.name,v.contact,v.education].every(x=>typeof x==='string')||!v.items.every(x=>Array.isArray(x)&&[0,1,2,3].includes(x[0])&&x.length===6&&x.slice(1,5).every(y=>typeof y==='string')&&typeof x[5]==='boolean'))throw Error();if(confirm('Replace current entries and profile with this backup?')){data=v;tab=-1;$('q').value='';document.querySelector('h1').textContent=data.name;save()}}catch{alert('Choose a valid portfolio backup.')}e.target.value=''}
function clearSelection(){data.items.forEach(x=>x[5]=false);save()}
if(data.name!=='Kevin Vasquez')document.querySelector('h1').textContent=data.name
let rows=false
const flower=$('art')
flower.innerHTML=Array.from({length:56},(_,i)=>'<ellipse cx="69" cy="0" rx="88" ry="34" transform="rotate('+i*360/56+')" fill="none" stroke="#def697" stroke-width=".56"/>').join('')
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
const cover=document.querySelector('section'),bloom=document.querySelector('.bloom')
cover.onpointermove=e=>{const r=cover.getBoundingClientRect();bloom.style.translate=((e.clientX-r.left)/r.width-.5)*32+'px '+((e.clientY-r.top)/r.height-.5)*24+'px'}
cover.onpointerleave=()=>bloom.style.translate='0 0'
}
function switchView(){rows=!rows;drawCards()}
function artwork(i,preview=false){
const [,t]=data.items[i]
let cls='plain',art='<i>'+esc(t.slice(0,2))+'</i>'
if(t==='My Dad’s Journey'){
cls='sky'
art='<svg viewBox="0 0 400 215"><circle cx="272" cy="65" r="40" fill="#fff0bd"/><path fill="#bd5938" d="M0 90L78 57 166 114 220 82 287 115 356 72 400 90V215H0Z"/><path fill="#733830" d="M0 103L82 134 166 94 308 151 400 105V215H0Z"/><path fill="#293e34" d="M0 137Q70 110 214 164L400 115V215H0Z"/><path fill="#efc988" d="M90 215Q380 174 166 146Q432 176 187 215Z"/><path d="M30 94Q104 -5 213 49" stroke="#52372c" stroke-width="1.6" fill="none" stroke-dasharray="5 5"/><text x="203" y="54" font-size="27" fill="#52372c" transform="rotate(23 214 49)">✈</text></svg>'
}else if(t==='Floating'){cls='float';art='<i>Floating</i>'}
else if(t.startsWith('Unfinished')){cls='unfinished';art='<i>Unfinished</i>'}
else if(t.includes('Seven Year')){cls='itch';art='<i>7</i>'}
else if(t==='Odie'){cls='odie';art='<i>Odie</i>'}
return preview?'<div class="cover '+cls+'"><span>'+art+'</span></div>':'<button class="cover '+cls+'" aria-label="Preview '+esc(t)+'" onclick="detail('+i+')"><span>'+art+'</span></button>'
}
function link(u){return /^https?:\/\//i.test(u)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">View work ↗</a>':''}
function detail(i){
const [,t,d,b,u]=data.items[i]
openBox(esc(t),artwork(i,true)+'<small>'+esc(d)+'</small><p>'+esc(b)+'</p>'+link(u)+'<p><small>Illustrative cover · Portfolio archive</small></p><button onclick="edit('+i+')">Edit project</button>')
}
function drawCards(){
let n=0
const list=$('list')
list.classList.toggle('rows',rows)
$('mode').textContent=rows?'▦  Grid view':'☰  List view'
list.innerHTML=data.items.map(([c,t,d,b,u,s],i)=>{
if((tab!==-1&&tab!==c)||![t,d,b].join(' ').toLowerCase().includes($('q').value.trim().toLowerCase()))return ''
n++
return '<article style="--delay:'+Math.min(n*25,160)+'ms">'+(c===0&&!rows?artwork(i):'')+'<div class="meta"><small>'+cats[c]+(d?' &nbsp; / &nbsp; '+esc(d):'')+'</small><h3>'+esc(t)+'</h3>'+(b?'<p>'+esc(b)+'</p>':'')+'</div><div class="actions"><label><input type=checkbox aria-label="Include '+esc(t)+'" '+(s?'checked':'')+' onchange="selectItem('+i+',this.checked)">Résumé</label>'+link(u)+'<button onclick="edit('+i+')">Edit</button></div></article>'
}).join('')||'<p>No matching entries.</p>'
$('total').textContent=String(n).padStart(2,'0')+' / '+(tab<0?'ALL ENTRIES':cats[tab].toUpperCase())
}
function selectItem(i,value){
data.items[i][5]=value
try{localStorage.setItem(key,JSON.stringify(data))}catch{$('status').textContent='Storage unavailable. Save a backup before leaving.'}
$('count').textContent='Résumé ('+data.items.filter(x=>x[5]).length+') ↗'
}
render()
