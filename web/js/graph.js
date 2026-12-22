const graphNodes=()=>[
 {id:'CN',label:'China',zh:'中国',type:'País'},
 ...D.regions.map(r=>({id:r.id,label:r.name,zh:r.zh,type:'Região',cover:r.cover})),
 ...D.cities.map(c=>({id:c.id,label:c.name,zh:c.zh,type:'Cidade',region_id:c.region_id})),
 ...Object.entries(T).map(([id,label])=>({id,label,type:'Tema'})),
 ...groups().map(g=>({id:g.id,label:g.name,type:'Conjunto',kind:g.kind,members:g.members})),
 ...D.itineraries.map(g=>({id:g.id,label:g.name,type:'Itinerário'})),
 ...E.map(e=>({id:e.id,label:e.name.pt,zh:e.name.zh,type:e.entity_type==='event'?'Evento':'Experiência',region_id:e.region_id,city_id:e.city_id}))
]
let graphControl, graphRenderNow
function buildGraphModel(){
 const baseNodes=index(graphNodes()), allEdges=[]
 const layers=state.ui.layers, edgeKinds=state.ui.edgeKinds
 const edge=(a,b,family,kindLabel,note='')=>{
  if(!a||!b||a===b)return
  if(!edgeKinds[family])return
  allEdges.push({a,b,family,kindLabel,note})
 }
 const chosen=matches().filter(e=>!hideRejected||vote(e.id)!=='rejected')
 const allowed=new Set(chosen.map(e=>e.id))
 for(const e of chosen){
  if(e.city_id&&layers.cities)edge(e.id,e.city_id,'geographic','Localizado em')
  else if(layers.regions)edge(e.id,e.region_id,'geographic','Região')
  if(e.parent_id)edge(e.parent_id,e.id,'hierarchical','Contém subexperiência')
  if(layers.themes)for(const t of e.categories)edge(e.id,t,'thematic','Tema: '+T[t])
 }
 if(layers.cities&&layers.regions){
  for(const c of D.cities)if(chosen.some(e=>e.city_id===c.id))edge(c.id,c.region_id,'geographic','Cidade da região')
 }
 if(layers.regions){
  for(const r of D.regions)if(chosen.some(e=>e.region_id===r.id))edge(r.id,'CN','geographic','China')
 }
 if(layers.clusters){
  for(const g of groups())for(const k of g.members)if(allowed.has(k)){
   const fam=g.kind==='seasonal'?'editorial':g.kind
   edge(g.id,k,fam,'Conjunto · '+kind[g.kind],g.name)
  }
 }
 if(layers.scenario){
  const sc=activeScenario()
  const scId='SCN:'+sc.id
  baseNodes[scId]={id:scId,label:sc.name,type:'Itinerário'}
  for(const k of Object.keys(sc.items))if(allowed.has(k))edge(scId,k,'logistical','No cenário: '+sc.name)
 }
 for(const it of D.itineraries)for(const item of it.items)if(allowed.has(item.experience_id))edge(it.id,item.experience_id,'logistical','Itinerário: '+it.name)
 for(const r of D.relations){
  if([r.origin,r.target].every(k=>!X[k]||allowed.has(k))){
   edge(r.origin,r.target,relFamily(r.kind),REL_KIND_LABELS[r.kind]||r.kind,r.note)
  }
 }
 // Remover nós por visibilidade de camada (mantendo o nó focal se for o atual).
 const nodeVisible=k=>{
  const n=baseNodes[k];if(!n)return false
  if(k===graphId)return true
  if(n.type==='Região')return layers.regions
  if(n.type==='Cidade')return layers.cities
  if(n.type==='Experiência')return layers.experiences
  if(n.type==='Evento')return layers.events
  if(n.type==='Tema')return layers.themes
  if(n.type==='Conjunto')return layers.clusters
  if(n.type==='Itinerário')return layers.scenario
  return true
 }
 const edges=allEdges.filter(e=>nodeVisible(e.a)&&nodeVisible(e.b))
 return {nodes:baseNodes,edges,chosen,allowed}
}
// A bounded view of the network. Traversal never allocates a full force layout.
function neighborhood(edges,center,limit){
 const adj=new Map()
 for(const edge of edges){
  for(const [from,to] of [[edge.a,edge.b],[edge.b,edge.a]]){
   if(!adj.has(from))adj.set(from,[])
   adj.get(from).push({to,edge})
  }
 }
 const seen=new Set([center]),links=[]
 let queue=[center]
 for(let level=1;level<=limit;level++){
  const next=[]
  for(const from of queue){
   for(const {to,edge} of adj.get(from)||[]){
    if(seen.has(to))continue
    seen.add(to);links.push({id:to,from,edge,level});next.push(to)
   }
  }
  queue=next
 }
 return links
}
function regionIndex(rows){
 const regions=new Map()
 for(const e of rows){
  if(!regions.has(e.region_id))regions.set(e.region_id,[])
  regions.get(e.region_id).push(e)
 }
 return regions
}
function graphPage(){return exploreWorkspace('grafo')}
function deckMarkup(){
 return `${globalGraph?btn('tours','Sobrevoos','','tours'):''}
    ${btn('randomPlace','✧ &nbsp;Surpreenda-me','','shuffle')}
    <span id="orbit-caption"></span>
    <span id="orbit-pages"></span>`
}
function graphStage(){
 return `<div id="orbit" class="${globalGraph?'':'local-orbit'}">
  <canvas id="graph-canvas" tabindex="0" aria-label="Globo terrestre. Arraste ou use setas para girar, + e − para zoom e 0 para voltar à China."></canvas>
  <div class="orbit-head">
   <div id="orbit-title"></div>
   <div class="orbit-actions">
    ${btn('openIndex','Índice','','index-btn')}
    ${btn('global',globalGraph?'Conexões ↗':'Globo 3D ↗','','mode-btn')}
   </div>
  </div>
  <div id="orbit-labels"></div>
  <div id="atlas-coverage" aria-label="Cobertura do catálogo"></div>
  <div class="orbit-zoom" ${globalGraph?'':'hidden'}>
    <button data-do="plus" aria-label="Aproximar">+</button>
    <button data-do="minus" aria-label="Afastar">−</button>
    <button data-do="center" aria-label="Centralizar seleção" title="Centralizar seleção">⌖</button>
    <button data-do="fit" aria-label="Enquadrar a China" title="Enquadrar a China">⤢</button>
  </div>
  <div class="orbit-bottom">
   <div class="flight-deck"></div>
   <div class="orbit-foot"><span id="orbit-hint"></span><span>Natural Earth · 1:10m</span></div>
  </div>
 </div>`
}
function openAtlasIndex(chosen){
 const byRegion=regionIndex(chosen)
 const modes={region:'Regiões',city:'Cidades',theme:'Temas',none:'Fichas'}
 const rows={
  region:[...byRegion.keys()].map(k=>[k,R[k].name,R[k].zh,byRegion.get(k).length+' fichas']),
  city:D.cities.filter(c=>chosen.some(e=>e.city_id===c.id)).map(c=>[c.id,c.name,c.zh,R[c.region_id].name]),
  theme:Object.entries(T).filter(([k])=>chosen.some(e=>e.categories.includes(k))).map(([k,v])=>[k,v,'','Tema']),
  none:chosen.map(e=>[e.id,e.name.pt,e.name.zh,R[e.region_id].name,e.name.pinyin,e.name.en])
 }
 modal.innerHTML=`<div class="atlas-index">
  <div class="heading"><h2>Índice do atlas</h2>${btn('close','Fechar ×')}</div>
  <div class="row">${sel('indexMode',modes,state.ui.groupBy,'Categoria do índice')}
  <input type="search" id="atlas-query" placeholder="Buscar por nome ou ID" aria-label="Buscar no índice"></div>
  <p class="meta" id="index-status"></p><div id="index-list"></div>
 </div>`
 const query=$('#atlas-query'),mode=$('[data-field="indexMode"]')
 function search(){
  const list=rows[mode.value].filter(r=>norm(r.join(' ')).includes(norm(query.value)))
  $('#index-status').textContent=list.length+' resultados nos filtros atuais'
  $('#index-list').innerHTML=list.map(([id,title,zh,subtitle])=>btn('selectNode',
    `<span>${esc(title)} <i lang="zh">${esc(zh)}</i></span><span>${esc(subtitle)} ↗</span>`,id)).join('')
 }
 mode.onchange=ev=>{ev.stopPropagation();state.ui.groupBy=mode.value;save();search()}
 query.oninput=search;search();modal.showModal();query.focus()
}
function graphDetails(id,nodes,chosen,links){
 const info=$('#info')
 if(!info)return
 const n=nodes[id]
 if(!chosen.length){info.innerHTML='<p>Nenhum resultado para estes filtros.</p>';return}
 if(id==='CN')info.innerHTML=atlasOverview(chosen)
 else if(X[id])info.innerHTML=contextualExperiencePanel(X[id])
 else if(R[id])info.innerHTML=contextualRegionPanel(R[id],chosen)
 else if(C[id])info.innerHTML=contextualCityPanel(C[id],chosen)
 else if(T[id])info.innerHTML=contextualThemePanel(id,T[id],chosen)
 else info.innerHTML=`<small>${esc(n?.type)}</small><h2>${esc(n?.label)}</h2>
    <p>Explore as ligações desta seleção.</p><div class="mini-list">${links.filter(l=>l.level===1).map(l=>btn('selectNode',esc(nodes[l.id]?.label),l.id,'chip')).join('')}</div>`
}
function focusAtlas(id,show=true){
 if(!id)return
 if(modal.open)modal.close()
 graphId=id;pushGraphNav(id);globe.page=0
 if(show)state.ui.rightOpen=true
 if(window.innerWidth<1160)state.ui.leftOpen=false
 save()
 if(!$('#stage')){state.ui.perspective='grafo';return go('grafo')}
 render()
 if(state.ui.perspective==='grafo'&&globalGraph){
  if(flightTour&&hasGeo(X[id]))moveGlobe(X[id].coordinates.longitude,X[id].coordinates.latitude,2.35)
  else aimAt(id)
 }
 if(!flightTour&&show&&$('#right-pane')&&window.innerWidth<=860)
  $('#right-pane').scrollIntoView({block:'start'})
}
function globeLabels(w,h,regions,current){
 const {cx,cy,r}=globeGeometry(w,h)
 const project=sphere(globe.lon,globe.lat).project
 const compact=w<620, lanes=h<544||compact?2:3
 const width=compact?Math.min(112,w*.32):Math.min(170,w*.218)
 const pad=compact?10:Math.max(24,w*.035)
 const candidates=[]
 const selected=X[graphId]
 // Opening a region reveals real points. Unlocated fichas keep a region label only.
 if(current&&globe.zoom>=1.75&&regions.has(current)){
  for(const e of regions.get(current)){
   if(hasGeo(e))candidates.push({id:e.id,title:e.name.pt,sub:e.id+' · WGS84',ll:[e.coordinates.longitude,e.coordinates.latitude],weight:e.id===graphId?100:5})
  }
 }
 for(const [id,rows] of regions){
  if(!anchors[id])continue
  const exact=candidates.some(e=>e.id===graphId)
  if(current===id&&exact)continue
  const preferred=['SC','HL','XJ','BJ','HK','YN'].includes(id)
  candidates.push({id,title:R[id].name,sub:rows.length+(rows.length===1?' ficha':' fichas'),ll:anchors[id],
   weight:id===current?90:preferred?3:1})
 }
 const points=candidates.map(p=>{
  const [u,v,z]=project(...p.ll)
  return {...p,x:cx+r*u,y:cy+r*v,z}
 }).filter(p=>p.z>.12&&p.x>12&&p.x<w-12&&p.y>68&&p.y<h-75)
 points.sort((a,b)=>b.weight-a.weight||b.z-a.z)
 const chosenPins=[],gap=compact?34:44
 for(const p of points){
  if(chosenPins.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<gap))continue
  chosenPins.push(p)
  if(chosenPins.length===lanes*2)break
 }
 chosenPins.sort((a,b)=>a.x-b.x)
 const split=clampGlobe(chosenPins.filter(p=>p.x<cx).length,chosenPins.length-lanes,lanes)
 let paths='',labels=''
 for(const side of [0,1]){
  const column=(side?chosenPins.slice(split):chosenPins.slice(0,split)).sort((a,b)=>a.y-b.y)
  column.forEach((p,i)=>{
   const left=side?w-width-pad:pad
   const top=compact?104:Math.max(162,h*.275),bottom=h-(compact?92:146)
   const y=column.length===1?clampGlobe(p.y,top,bottom):top+(bottom-top)*i/(column.length-1)
   const start=side?left:left+width,mid=(p.x+start)/2
   const active=p.id===graphId||p.id===current&&!hasGeo(selected)
   const ink=active?'#ffca77':'#b5e2ce'
   paths+=`<path stroke="${ink}" opacity=".78" fill="none" d="M${start},${y} C${mid},${y} ${mid},${p.y} ${p.x},${p.y}"/>
    <path fill="${ink}" stroke="#173c3e" stroke-width="1.5" d="M${p.x},${p.y-6}l5,6 -5,6 -5,-6Z"/>`
   labels+=`<button class="atlas-tag ${active?'chosen-tag':''}" style="left:${left}px;top:${y}px;width:${width}px"
    title="${esc(p.title)}" data-do="selectNode" data-id="${esc(p.id)}"><strong>${esc(p.title)}</strong><span>${esc(p.sub)}</span></button>`
  })
 }
 return `<svg width="${w}" height="${h}" aria-hidden="true">${paths}</svg>${labels}`
}
function networkLabels(w,h,links,nodes){
 const compact=w<660||h<540,limit=compact?4:6
 const pages=Math.max(1,Math.ceil(links.length/limit))
 globe.page=clampGlobe(globe.page,0,pages-1)
 $('#orbit-pages').innerHTML=pages===1?'':btn('linkPrev','‹')+` ${globe.page+1} / ${pages} `+btn('linkNext','›')
 const width=Math.min(222,w*(compact ? .445 : .282))
 const center=[w*.5,h*.49],offset=compact ? .26 : .325
 let paths='',labels=''
 function card(id,x,y,sub,color,tip='',primary=false){
  const n=nodes[id]
  return `<button data-do="${primary?'toggleRight':'selectNode'}" data-id="${esc(id)}" title="${esc(tip||n.label)}"
   class="link-card ${primary?'core-card':''}" style="left:${x}px;top:${y}px;width:${width}px;--ink:${color}">
   <span>${esc(sub)}</span><strong>${isFavorite(id)?'★ ':''}${esc(n.label)}</strong></button>`
 }
 links.slice(globe.page*limit,(globe.page+1)*limit).forEach(({id,edge,level,from},i)=>{
  const x=center[0]+w*offset*(i%2?1:-1)
  const y=center[1]+(compact?(i<2?-1:1)*Math.max(80,h*.225):(Math.floor(i/2)-1)*h*.255)
  const fam=REL_FAMILY_META[edge.family]||REL_FAMILY_META.editorial
  const detail=level>1?'Via '+nodes[from]?.label:edge.kindLabel
  const tip=[detail,nodes[id].label,edge.note].filter(Boolean).join(' · ')
  paths+=`<path stroke="${fam.color}" fill="none" stroke-width="1.6" stroke-dasharray="${level>1?'5 6':fam.dash.join(' ')||'none'}" d="M${center.join(' ')} C${center[0]+(x-center[0])*.48} ${center[1]} ${(x+center[0])/2} ${y} ${x} ${y}"/>`
  labels+=card(id,x,y,detail,fam.color,tip)
 })
 return `<svg width="${w}" height="${h}" aria-hidden="true">${paths}</svg>`+labels+card(graphId,...center,nodes[graphId].type+' · Ficha','#f7cf8a','Alternar ficha',true)
}
function drawGraph(){
 const canvas=$('#graph-canvas')
 if(!canvas)return
 haltGlobe()
 const model=buildGraphModel(),{nodes,chosen,edges}=model
 const regions=regionIndex(chosen),count=chosen.length
 const deck=$('.flight-deck')
 deck.innerHTML=deckMarkup()
 if(flightTour&&(!globalGraph||flightTour.ids[flightTour.at]!==graphId||!flightTour.ids.every(id=>model.allowed.has(id))))flightTour=null
 if(!nodes[graphId]||(X[graphId]&&!model.allowed.has(graphId))||(R[graphId]&&!regions.has(graphId)))graphId='CN'
 if(count===1&&graphId==='CN')graphId=chosen[0].id
 const current=X[graphId]?.region_id||C[graphId]?.region_id||(R[graphId]?graphId:filters.region)
 const links=neighborhood(edges,graphId,depth)
 // Show the name of the connected theme only once.
 for(const link of links)if(T[link.id]&&link.edge.kindLabel.startsWith('Tema:'))
  link.edge={...link.edge,kindLabel:'Tema'}
 graphDetails(graphId,nodes,chosen,links)
 const n=nodes[graphId],mapped=chosen.filter(hasGeo)
 const coverage=$('#atlas-coverage')
 coverage.hidden=!globalGraph||graphId!=='CN'
 coverage.innerHTML=atlasCoverage(chosen)
 $('#graph-stats').textContent=count+' de '+E.length+' fichas · '+regions.size+' regiões'
 $('#orbit-title').innerHTML=`<small>${globalGraph?(X[graphId]&&!hasGeo(X[graphId])?'Localização regional':'Atlas geográfico'):'Grafo de conhecimento'}</small>
 <h2>${esc(globalGraph?R[current]?.name||'China':n.label)} <i lang="zh">${esc(globalGraph?R[current]?.zh||'中国':n.zh)}</i></h2>`
 $('#orbit-caption').textContent=globalGraph?
   (X[graphId]?(hasGeo(X[graphId])?'WGS84 · ':'Só região · ')+n.label:
   graphId!=='CN'&&!R[graphId]?n.label:current?(regions.get(current)||[]).length+' fichas em '+R[current].name:
   mapped.length+' com coordenadas · '+(count-mapped.length)+' sem coordenadas'):
   links.length+' conexões · '+depth+(depth===1?' nível':' níveis')
 $('#orbit-hint').textContent=globalGraph?'Arraste para girar · Role para aproximar':'Escolha uma conexão para avançar'
 if(flightTour){
  deck.innerHTML=tourControls(flightTour)
  $('#orbit-hint').textContent='Conexão temática · sem indicação de trajeto'
 }else{
  const pick=deck.querySelector('.shuffle')
  pick.disabled=!count
 }
 const labels=$('#orbit-labels'),ctx=canvas.getContext('2d')
 const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(2,window.devicePixelRatio||1)
 if(!w||!h)return
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
 ctx.scale(ratio,ratio)
 function paint(moving=false){
  if(!canvas.isConnected)return
  ctx.clearRect(0,0,w,h)
  paintEarth(ctx,w,h,current,moving)
  if(moving){labels.style.visibility='hidden';return}
  labels.style.visibility=''
  if(!count){labels.innerHTML='<div class="no-orbit">Sem resultados. '+btn('reset','Limpar filtros')+'</div>';return}
  labels.innerHTML=flightTour?tourStage(w,h,flightTour):globalGraph?globeLabels(w,h,regions,current):networkLabels(w,h,links,nodes)
 }
 graphRenderNow=paint
 loadGlobe()
 if(globalGraph)globeGestures(canvas,paint,focusAtlas,regions)
 graphControl=action=>{
  if(action==='tours')return chooseTour(chosen)
  if(action==='tourNext'||action==='tourPrev'||action==='tourClose'){
   if(!flightTour)return
   const step=flightTour.at+(action==='tourNext'?1:-1)
   if(action==='tourClose'||step>=flightTour.ids.length){
    flightTour=null;return focusAtlas('CN',false)
   }
   flightTour.at=Math.max(0,step)
   return focusAtlas(flightTour.ids[flightTour.at])
  }
  if(action==='openIndex')return openAtlasIndex(chosen)
  if(action==='randomPlace'&&count){
   const options=chosen.filter(e=>e.id!==graphId)
   return focusAtlas((options[Math.floor(Math.random()*options.length)]||chosen[0]).id)
  }
  if(action==='linkNext'||action==='linkPrev'){
   const pages=Math.ceil(links.length/(w<660||h<540?4:6))
   globe.page=(globe.page+(action==='linkNext'?1:pages-1))%pages
   labels.innerHTML=networkLabels(w,h,links,nodes)
  }
  if(action==='fit')return aimAt('CN')
  if(action==='center')return aimAt(graphId)
  if(action==='plus'||action==='minus')moveGlobe(globe.lon,globe.lat,clampGlobe(globe.zoom*(action==='plus'?1.4:1/1.4),.73,10))
 }
 paint()
 if(globalGraph&&count===1&&globe.key!==graphId)aimAt(graphId)
 globe.key=graphId
}

// Editorial walks through existing records, independent of routes and ratings.
const flyovers=[
 {name:'Da sombra ao sinal',prompt:'Como medir o céu sem tocar nele?',ids:['HA-007','BJ-003','JS-003','GZ-001']},
 {name:'Depois da fábrica',prompt:'O que uma galeria de arte guarda do chão de fábrica?',ids:['LN-001','BJ-801','BJ-802','SH-802','JX-002']},
 {name:'A água e a máquina',prompt:'Quem controla a vazão de um rio?',ids:['YN-003','SC-011','CQ-001','HB-001']},
 {name:'Cidades em movimento',prompt:'Como se atravessa uma cidade que cresceu para cima?',ids:['HK-004','CQ-002','SH-001','LN-002']},
 {name:'Paisagens de outro mundo',prompt:'Como a rocha ganha cor, altura e forma?',ids:['GS-003','AH-001','HN-007','GZ-004','YN-008']},
 {name:'Manchúria: gelo e memória',prompt:'Que histórias e paisagens o inverno do Nordeste revela?',ids:['LN-826','JL-001','HL-006','HL-001','JL-819','JL-811']},
 {name:'Antes dos impérios',prompt:'O que o bronze e a escrita contam sobre as primeiras civilizações?',ids:['SC-001','SN-817','HA-001','GS-814']}
]
let flightTour=null
function tourOptions(chosen){
 const allowed=new Set(chosen.filter(hasGeo).map(e=>e.id))
 return flyovers.map(t=>({...t,ids:t.ids.filter(id=>allowed.has(id))})).filter(t=>t.ids.length>1)
}
function chooseTour(chosen){
 const tours=tourOptions(chosen)
 modal.innerHTML=`<div class="atlas-index tour-menu"><div class="heading"><h2>Sobrevoos</h2>${btn('close','Fechar ×')}</div>
 <p>Uma pergunta, vários lugares. As linhas indicam conexões culturais, sem estimar trajetos.</p>
 ${tours.map((t,i)=>`<button type="button" data-tour="${i}"><small>${t.ids.length} paradas</small>
 <strong>${esc(t.name)}</strong><span>${esc(t.prompt)}</span></button>`).join('')||'<p>Amplie os filtros para encontrar pelo menos duas paradas do mesmo tema.</p>'}</div>`
 modal.querySelectorAll('[data-tour]').forEach(el=>{
  el.onclick=()=>{
   flightTour={...tours[el.dataset.tour],at:0}
   focusAtlas(flightTour.ids[0])
  }
 })
 modal.showModal()
}
function tourStage(w,h,t){
 const {cx,cy,r}=globeGeometry(w,h)
 const project=sphere(globe.lon,globe.lat).project
 const points=t.ids.map(id=>{
  const e=X[id],{latitude,longitude}=e.coordinates
  const [x,y,z]=project(longitude,latitude)
  return {x:cx+r*x,y:cy+r*y,z,id}
 })
 let lines='',markers=''
 const sel=points[t.at]
 // Draw only the current span. Extremely close stops share one visual anchor.
 const other=points[t.at-1]||points[t.at+1]
 const dist=Math.hypot(sel.x-other.x,sel.y-other.y)
 if(sel.z>0&&other.z>0&&dist>40){
  const mid=(sel.x+other.x)/2,high=(sel.y+other.y)/2-Math.min(h*.29,dist*.56)
  lines=`<path d="M${other.x} ${other.y} Q${mid} ${high} ${sel.x} ${sel.y}" fill="none" stroke="#ffda93" stroke-width="2" stroke-dasharray="10 6" />`
  markers+=`<path fill="#d5f5ee" d="M${other.x},${other.y-6}l5,6 -5,6 -5,-6Z"/>`
 }
 if(sel.z>0&&sel.x>0&&sel.x<w&&sel.y>0&&sel.y<h){
  markers+=`<path fill="#ffda93" stroke="#34261b" stroke-width="2" d="M${sel.x},${sel.y-10}l8,10 -8,10 -8,-10Z"/>`
 }
 return `<svg width="${w}" height="${h}" aria-hidden="true">${lines+markers}</svg>
 <button class="tour-stop" data-do="toggleRight"><span>${esc(t.name)} · ${t.at+1} / ${t.ids.length}</span>
 <strong>${esc(X[sel.id].name.pt)}</strong></button>`
}
function tourControls(t){
 return `<div class="tour-controls">
 <button data-do="tourPrev" aria-label="Parada anterior" ${t.at===0?'disabled':''}>←</button>
 <button data-do="tourNext">${t.at+1<t.ids.length?'Próxima →':'Concluir'}</button>
 <button data-do="tourClose" aria-label="Sair do sobrevoo">×</button></div>`
}
