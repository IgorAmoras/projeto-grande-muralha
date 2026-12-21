const $ = sel=>document.querySelector(sel)
const D = JSON.parse($('#data').textContent), E=D.experiences, trip=D.trip
const index=rows=>Object.fromEntries(rows.map(x=>[x.id,x]))
const X=index(E), R=index(D.regions), C=index(D.cities), T=D.taxonomy, research=index(D.logistics).research
const {members,scale}=D.council, people=Object.keys(members)
const nav={inicio:'Início',explorar:'Explorar',regioes:'Regiões',mapa:'Mapa',grafo:'Grafo',conselho:'Conselho',conjuntos:'Conjuntos',pesquisa:'Pesquisa',roteiro:'Itinerários'}
const main=$('main'), modal=$('dialog'), storage='great-wall-v1-'+people.join('-')
const days=trip.start?Math.round((Date.parse(trip.end)-Date.parse(trip.start))/86400000)+1:30
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const date=s=>s?s.slice(0,10).split('-').reverse().join('/'):'A confirmar'
const opts=(o,value)=>Object.entries(o).map(([k,n])=>`<option value="${esc(k)}" ${k===String(value)?'selected':''}>${esc(n)}</option>`).join('')
const sel=(key,values,value,label)=>`<select aria-label="${esc(label||key)}" data-field="${esc(key)}">${opts(values,value)}</select>`
const btn=(action,text,id='',cls='')=>`<button class="${cls}" data-do="${action}" data-id="${esc(id)}">${text}</button>`
const link=(path,text,cls='')=>`<a class="${cls}" href="#${path}">${text}</a>`
const chips=ids=>ids.map(k=>X[k]?link('ficha/'+k,esc(X[k].name.pt),'chip'):'').join(' ')
const titles=rows=>Object.fromEntries(rows.map(o=>[o.id,o.name.pt||o.name]))
const mainRecords=E.filter(e=>!e.parent_id)
const avail={unverified:'A confirmar',unavailable:'Indisponível',confirmed:'Confirmada',seasonal:'Sazonal'}
const env={indoor:'Interno',outdoor:'Externo',mixed:'Misto',unknown:'Ambiente a verificar'}
const kind={geographic:'Geográfico',thematic:'Temático',logistical:'Logístico',historical:'Histórico',seasonal:'Sazonal'}
const flags={photo:'Sem foto',source:'Sem fonte externa',geo:'Sem ponto WGS84',cost:'Custo pendente',hours:'Horários pendentes',event:'Calendário pendente',foreign:'Acesso de estrangeiros',old:'Revisão necessária',duration:'Duração pendente'}
const hasGeo=e=>e.coordinates.system==='WGS84'&&e.coordinates.latitude!=null
function issues(e){
 const v=e.visit
 return Object.entries({photo:!e.images.length,source:!e.sources.some(s=>s.url),geo:!hasGeo(e),cost:e.cost.minimum==null||e.cost.maximum==null,hours:!v.opening_hours,event:e.entity_type==='event'&&v.availability!=='confirmed',foreign:v.foreign_visitor_access==='unknown',old:!e.last_verified||Date.now()-Date.parse(e.last_verified)>90*86400000,duration:e.duration_hours.recommended==null}).filter(([,v])=>v).map(([k])=>k)
}
let timer
function toast(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',5000)}
let state={person:people[0],changes:{},plan:{},groups:[],tv:false,budget:trip.budget,rates:trip.rates}
try{Object.assign(state,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{toast('Armazenamento local indisponível. Exporte antes de sair.')}
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{toast('Não foi possível salvar neste navegador. Exporte agora.')} }
function download(name,value){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}))
 a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const pair=(id,p)=>id+'|'+p
const original=Object.fromEntries(D.votes.map(v=>[pair(v.experience_id,v.participant_id),v]))
const equal=(x,y)=>x===y||!!x&&!!y&&Object.keys(x).length===Object.keys(y).length&&Object.keys(x).every(k=>x[k]===y[k])
const record=(id,p=state.person)=>{const k=pair(id,p);return k in state.changes?state.changes[k].after:original[k]||null}
const vote=(id,p)=>record(id,p)?.vote||'pending'
const voted=(p,rows=mainRecords)=>rows.filter(e=>vote(e.id,p)!=='pending').length
const diverges=id=>new Set(people.map(p=>vote(id,p)).filter(v=>v!=='pending')).size>1
function editVote(id,value,reason,comment){
 const p=state.person, k=pair(id,p), old=record(id)
 const after=value?{experience_id:id,participant_id:p,vote:value,reason:reason??old?.reason??'',comment:comment??old?.comment??'',source:'atlas',updated_at:new Date().toISOString()}:null
 const before=original[k]||null
 if(equal(before,after))delete state.changes[k]
 else state.changes[k]={before,after}
 save()
}
function reconcile(pkg){
 if(pkg.version!==1||!Array.isArray(pkg.changes))throw Error('Formato de votos inválido')
 const next={...state.changes},seen=new Set()
 for(const {before,after} of pkg.changes){
  const {experience_id:id,participant_id:p}=before||after||{}
  const k=pair(id,p)
  if(!Object.hasOwn(X,id)||!people.includes(p)||seen.has(k))throw Error('ID inválido ou duplicado')
  seen.add(k)
  for(const v of [before,after])if(v!==null){
   if(!v||Object.keys(v).length!==7||v.experience_id!==id||v.participant_id!==p||!Object.hasOwn(scale,v.vote)||typeof v.reason!=='string'||typeof v.comment!=='string'||typeof v.source!=='string'||!v.source||(v.updated_at!==null&&(!/^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:\d\d)$/.test(v.updated_at)||isNaN(Date.parse(v.updated_at)))))throw Error('Voto inválido em '+id)
  }
  const current=record(id,p)
  if(equal(current,after))continue
  if(!equal(current,before))throw Error('Conflito em '+id+' · '+members[p]+'. Nenhuma alteração importada.')
  if(equal(after,original[k]||null))delete next[k]
  else next[k]={before,after}
 }
 state.changes=next;save()
}
for(const [k,c] of Object.entries(state.changes)){
 if(equal(original[k]||null,c.after))delete state.changes[k]
 else if(!equal(original[k]||null,c.before))toast('Há votos locais em conflito com a nova base. Exporte e revise.')
}
let filters={}, list=false, slide=0, page, arg, graphId='SC-001', depth=1, globalGraph=false, hideRejected=false, researchFilter='event', councilFilter='', mapInstance
const summit=(title,subtitle='')=>`<div class="title"><small>长城计划 &nbsp; / &nbsp; Caderno de viagem</small><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>`
function header(){
 document.documentElement.classList.toggle('tv',state.tv)
 $('header').innerHTML=link('inicio','<b class="seal">长城<br>计划</b> GREAT WALL','logo')+
 `<nav>${Object.entries(nav).map(([k,v])=>link(k,v,page===k?'current':'')).join('')}</nav><div class="tools">${btn('tv','▣ &nbsp;TV','',state.tv?'active':'')}${sel('person',members,state.person,'Participante ativo')}</div>`
}
function art(e){
 // Estampa cartográfica decorativa, sem simular uma fotografia.
 const n=Number(e.id.split('-')[1])||0
 return `<svg class="art" aria-hidden="true" viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice"><circle cx="${610+n%5*24}" cy="172" r="94" fill="#b74635"/>${Array.from({length:26},(_,i)=>{
 i*=2;let path='M-5 480 '
 for(let x=-5;x<=915;x+=18)path+=`L${x} ${(185+i*5+56*Math.sin(x/155+n+i/32)+37*Math.sin(x/71+1+i/27)+16*Math.sin(x/37+i/12)).toFixed(1)} `
 return `<path d="${path}L915 480Z" fill="${i<22?'#263336':'#192426'}" stroke="#c2ad8059" stroke-width=".85"/>`
 }).join('')}</svg>`
}
function photo(e,i=0,eager=false){
 const im=e.images[i], originalUrl=im?.remote_url
 const thumb=originalUrl?.startsWith('https://upload.wikimedia.org/wikipedia/commons/')?
  originalUrl.replace('/commons/','/commons/thumb/')+'/960px-'+originalUrl.split('/').pop():originalUrl
 const src=im&&(D.media[im.id]||thumb)
 return `<div class="photo ${e.region_id}">${art(e)}<span>${im?'Foto online':'Foto pendente'}</span>${src?`<img ${eager?'fetchpriority="high"':'loading="lazy"'} data-original="${esc(originalUrl)}" alt="${esc(im.alt_pt)}" src="${esc(src)}">`:''}</div>`
}
function credit(im){return im?`<span class="credit">${esc(im.caption_pt)} · <a target="_blank" rel="noopener" href="${esc(im.source_url)}">${esc(im.author)}</a> · <a target="_blank" rel="noopener" href="${esc(im.license_url)}">${esc(im.license)}</a></span>`:''}
function voteBox(id){
 return sel('vote:'+id,{'':'Remover voto',...scale},record(id)?vote(id):'pending','Voto em '+X[id].name.pt)
}
function add(id){return btn('plan',id in state.plan?'✓ Na lista':'+ Lista',id,id in state.plan?'active':'')}
function card(e){
 return `<article class="card">${link('ficha/'+e.id,photo(e)+`<b class="code">${e.id}</b>`)}<section><small>${esc(R[e.region_id].name)} · ${esc(T[e.categories[0]])}</small>${link('ficha/'+e.id,`<h3>${esc(e.name.pt)}</h3>`)}<p>${esc(e.summary)}</p><div class="meta">${avail[e.visit.availability]} · ${e.duration_hours.recommended==null?'Duração em aberto':e.duration_hours.recommended+' h sugeridas'}</div><div class="row">${voteBox(e.id)}${add(e.id)}</div></section></article>`
}
const cards=rows=>rows.length?`<div class="cards ${list?'list':''}">${rows.map(card).join('')}</div>`:'<p>Nenhuma ficha encontrada com esses filtros.</p>'
function matches(){
 const f=filters
 const found=E.filter(e=>{
 const h=e.duration_hours.recommended
 return (!f.q||norm([...Object.values(e.name),e.id,e.summary,e.description,...e.tags,...e.categories.map(c=>T[c])].join(' ')).includes(norm(f.q)))&&
 (!f.region||e.region_id===f.region)&&(!f.city||e.city_id===f.city)&&(!f.theme||e.categories.includes(f.theme))&&
 (!f.vote||vote(e.id)===f.vote)&&(!f.env||e.visit.environment===f.env)&&(!f.avail||e.visit.availability===f.avail)&&
 (!f.dur||(f.dur==='?'?h==null:h!=null&&h<=+f.dur.slice(1)))&&(!f.depth||(f.depth==='?'?e.ratings.cultural_depth==null:e.ratings.cultural_depth>=+f.depth.slice(1)))&&
 (!f.fav||e.id in state.plan)
 })
 if(f.sort==='name')found.sort((a,b)=>a.name.pt.localeCompare(b.name.pt,'pt-BR'))
 if(f.sort==='time')found.sort((a,b)=>(a.duration_hours.recommended??Infinity)-(b.duration_hours.recommended??Infinity))
 return found
}
function toolbar(){
 const f=(key,name,o)=>sel('f:'+key,{'':name,...o},filters[key]||'',name)
 return `<div class="toolbar"><input type="search" id="search" placeholder="Pesquisar nome, tema ou palavra…" aria-label="Pesquisar" value="${esc(filters.q)}">
 ${f('region','Região',titles(D.regions))}${f('city','Cidade',titles(D.cities))}${f('theme','Tema',T)}${f('vote','Voto',scale)}
 ${btn('reset','Limpar')}${page==='explorar'?btn('list',list?'Cartões':'Lista'):''}</div>
 <details ${filters.more?'open':''} id="more"><summary>Mais filtros e ordenação</summary><div class="toolbar">
 ${f('env','Ambiente',env)}${f('avail','Disponibilidade',avail)}${f('dur','Duração',{'?':'Sem duração',a2:'Até 2 h',a4:'Até 4 h',a8:'Até 8 h'})}
 ${f('depth','Profundidade cultural',{'?':'Sem avaliação',a3:'Média ou alta',a4:'Alta (4–5)'})}${f('fav','Seleção',{yes:'Minha lista'})}${f('sort','Ordem do atlas',{name:'Nome',time:'Duração'})}</div></details>`
}

