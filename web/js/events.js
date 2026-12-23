function results(){
 if(mapInstance){mapInstance.remove();mapInstance=null}
 const rows=matches()
 if(page==='mapa'&&!$('#map-wrap'))mapView(rows)
 else if($('#results'))$('#results').innerHTML=`<div class="heading"><span>${rows.length} fichas</span>${link('mapa','Ver no mapa ↗')}</div>`+cards(rows)
}
function refreshActiveWorkspaceView(){
 const view=page==='mapa'?'mapa':page==='logistica'?'logistica':state.ui.perspective
 if(view==='grafo')drawGraph()
 else if(view==='atlas')renderTerritory()
 else if(view==='mapa')renderSynchronizedMap('map-wrap')
 else if(view==='logistica')drawLogisticsView()
}
function render(top=false){
 haltGlobe();graphRenderNow=graphControl=null;globe.hover=''
 activeScenario()
 if(mapInstance){mapInstance.remove();mapInstance=null}
 if(modal.open)modal.close()
 const rawHash=location.hash.slice(1)
 ;[page,arg]=rawHash.split('/')
 if(!page)page='grafo'
 const allowedPages={...nav,ficha:1,cidade:1,tema:1,logistica:1,atlas:1}
 if(!Object.hasOwn(allowedPages,page))page='grafo'
 if(page==='ficha'&&!Object.hasOwn(X,arg))page='explorar'
 if(page==='regioes'&&!Object.hasOwn(R,arg))arg=''
 if(page==='cidade'&&!Object.hasOwn(C,arg))page='explorar'
 if(page==='tema'&&!Object.hasOwn(T,arg))page='explorar'
 if(page==='atlas'&&!R[arg]&&!C[arg]&&!X[arg])page='grafo'
 if(page==='atlas'){state.ui.perspective='atlas';if(top)graphId=arg}
 else if(page==='grafo')state.ui.perspective='grafo'
 else if(page==='mapa')state.ui.perspective='mapa'
 else if(page==='logistica')state.ui.perspective='logistica'
 header()
 const pages={
  inicio:home,
  grafo:()=>exploreWorkspace(state.ui.perspective||'grafo'),
  mapa:()=>exploreWorkspace('mapa'),
  atlas:()=>exploreWorkspace('atlas'),
  logistica:()=>exploreWorkspace('logistica'),
  descoberta:discoverPage,
  regioes:()=>arg?region(R[arg]):summit('Regiões')+regions(),
  cidade:()=>cityPage(C[arg]),
  tema:()=>themePage(arg),
  ficha:()=>detail(X[arg]),
  conselho:council,
  conjuntos:clusters,
  pesquisa:researchPage,
  roteiro:plan
 }
 main.innerHTML=pages[page]?pages[page]():summit(nav[page])+toolbar()+'<div id="results"></div>'
 if($('#results'))results()
 if(page==='grafo'||page==='mapa'||page==='logistica'||page==='atlas')refreshActiveWorkspaceView()
 if(top)scrollTo(0,0)
}
function go(path){if(location.hash==='#'+path)render(true);else location.hash=path}
window.addEventListener('hashchange',()=>render(true))
let resizeTimer
window.addEventListener('resize',()=>{
 clearTimeout(resizeTimer)
 resizeTimer=setTimeout(()=>{
  if(page==='grafo'&&state.ui.perspective==='grafo')drawGraph()
  if(mapInstance)mapInstance.invalidateSize()
 },120)
})
document.addEventListener('error',ev=>{
 if(ev.target.matches?.('.photo img')){
  const el=ev.target
  if(el.dataset.original&&el.getAttribute('src')!==el.dataset.original){
   el.src=el.dataset.original
   return
  }
  if(el.previousElementSibling)el.previousElementSibling.textContent='Foto indisponível'
  el.remove()
 }
},true)
document.addEventListener('click',ev=>{
 const button=ev.target.closest('[data-do]')
 if(!button)return
 ev.preventDefault()
 const {do:action,id}=button.dataset
 switch(action){
  case 'tv':state.tv=!state.tv;break
  case 'fullscreen':{
   state.fullscreen=!state.fullscreen
   if(state.fullscreen&&document.documentElement.requestFullscreen){try{document.documentElement.requestFullscreen().catch?.(()=>{})}catch{}}
   else if(!state.fullscreen&&document.fullscreenElement&&document.exitFullscreen){try{document.exitFullscreen().catch?.(()=>{})}catch{}}
   break
  }
  case 'toggleLeft':
   if(window.innerWidth<1160&&!state.ui.leftOpen)state.ui.rightOpen=false
   state.ui.leftOpen=!state.ui.leftOpen;save()
   render()
   if(state.ui.leftOpen)$('#search')?.focus()
   return
  case 'toggleRight':
   if(window.innerWidth<1160&&!state.ui.rightOpen)state.ui.leftOpen=false
   state.ui.rightOpen=!state.ui.rightOpen;save();render()
   if(state.ui.rightOpen&&window.innerWidth<=860)$('#right-pane')?.scrollIntoView({block:'start'})
   return
  case 'perspective':
   state.ui.perspective=id;save()
   return go(id)
  case 'prev':case 'next':slide=(slide+(action==='next'?1:3))%4;break
  case 'reset':filters={};break
  case 'list':list=!list;break
  case 'plan':
   togglePlanItem(id)
   {const badge=$('#ws-scenario-badge');if(badge){const sc=activeScenario();badge.innerHTML=`Cenário: <b>${esc(sc.name)}</b> (${Object.keys(sc.items).length})`}}
   if($('#info')&&X[graphId]){$('#info').innerHTML=contextualExperiencePanel(X[graphId]);refreshActiveWorkspaceView();return}
   break
  case 'person':state.person=id;break
  case 'setScore':{
   const [eid,raw]=id.split(':'), n=Number(raw)
   setRating(eid,{score:n===0?null:n})
   toast(n===0?'Nota removida':`Nota ${n}/10 salva`)
   if($('#info')&&X[eid]){$('#info').innerHTML=contextualExperiencePanel(X[eid]);graphRenderNow?.();return}
   break
  }
  case 'toggleFlag':{
   const [eid,flag]=id.split(':'), cur=rating(eid)
   setRating(eid,{[flag]:!cur?.[flag]})
   if($('#info')&&X[eid]){$('#info').innerHTML=contextualExperiencePanel(X[eid]);graphRenderNow?.();return}
   break
  }
  case 'toggleFilterFlag':
   filters[id]=!filters[id]
   if(!filters[id])delete filters[id]
   break
  case 'removeVote':
   editVote(id,null);clearRating(id);toast('Voto e nota removidos');break
  case 'export':return download('votes',{version:1,changes:Object.values(state.changes)})
  case 'import':return $('#votes').click()
  case 'exportWorkspace':return download('great-wall-workspace',exportWorkspace())
  case 'importWorkspace':return $('#workspaceFile').click()
  case 'exportPlan':return download('itinerario',{id:activeScenario().id,name:activeScenario().name,items:Object.entries(state.plan).map(([experience_id,day])=>({experience_id,day}))})
  case 'issue':researchFilter=id;break
  case 'delGroup':state.groups=state.groups.filter(g=>g.id!==id);break
  case 'enterTerritory':case 'regionMap':return enterTerritory(id)
  case 'atlasHome':graphId='CN';globalGraph=true;state.ui.globalGraph=true;state.ui.rightOpen=true;go('grafo');return
  case 'regionGraph':filters={region:id};state.ui.perspective='grafo';globalGraph=true;save();return go('grafo')
  case 'regionResearch':return go('pesquisa/'+id)
  case 'pin':filters={q:id};graphId=id;state.ui.perspective='mapa';save();return go('mapa')
  case 'syncMap':if(page==='atlas'&&hasGeo(X[id])){const e=X[id];mapInstance?.setView([e.coordinates.latitude,e.coordinates.longitude],Math.max(14,mapInstance.getZoom()));return}
   graphId=id;state.ui.perspective='mapa';save();return go('mapa')
  case 'theme':filters={theme:id,...(arg&&Object.hasOwn(R,arg)?{region:arg}:{})};return go('explorar')
  case 'filterRegion':filters.region=id;break
  case 'filterCity':filters.city=id;break
  case 'filterTheme':filters.theme=id;break
  case 'filterCityGo':filters={city:id};state.ui.perspective='grafo';save();return go('grafo')
  case 'filterThemeGo':filters={theme:id};state.ui.perspective='grafo';save();return go('grafo')
  case 'selectNode':
   if(page==='atlas')return selectTerritoryNode(id)
   if($('#orbit'))return focusAtlas(id)
   graphId=id;pushGraphNav(id)
   state.ui.rightOpen=true;save()
   if($('#stage')){
    $('#right-pane')?.classList.remove('collapsed')
    if(state.ui.perspective==='grafo')drawGraph()
    else if(state.ui.perspective==='mapa')renderSynchronizedMap('map-wrap')
    else if(state.ui.perspective==='logistica'){drawLogisticsView();if($('#info')&&X[id])$('#info').innerHTML=contextualExperiencePanel(X[id])}
    return
   }
   return go('grafo')

  case 'local':
   graphId=id;pushGraphNav(id);globalGraph=false;state.ui.globalGraph=false;depth=1;state.ui.perspective='grafo'
   if(page!=='grafo'){filters={};hideRejected=false;state.ui.hideRejected=false}
   save();return go('grafo')
  case 'global':
   globalGraph=!globalGraph;state.ui.globalGraph=globalGraph;globe.page=0
   save();render()
   if(globalGraph)aimAt(graphId)
   return
  case 'hide':
   hideRejected=!hideRejected;state.ui.hideRejected=hideRejected;break
  case 'graphBack':case 'graphForward':{
   const dest=stepGraphNav(action==='graphBack'?-1:1)
   if(dest)focusAtlas(dest)
   return
  }
  case 'tours':case 'tourPrev':case 'tourNext':case 'tourClose':
  case 'openIndex':case 'randomPlace':case 'linkPrev':case 'linkNext':
  case 'plus':case 'minus':case 'center':case 'fit':
   return graphControl?.(action)
  case 'discScore':discoverAction('score',id);break
  case 'discFlag':discoverAction('flag',id);break
  case 'discPlan':discoverAction('plan');break
  case 'discNext':discoverAction('next');break
  case 'discPrev':discoverAction('prev');break
  case 'discUndo':discoverAction('undo');break
  case 'discShuffle':discoverAction('shuffle');break
  case 'discPhoto':discoverAction('photo');break
  case 'discReset':discoverState.statusFilter='all';discoverState.region='';discoverState.city='';discoverState.theme='';buildDiscoverQueue(true);break
  case 'newScenario':
   createScenario(`Cenário ${state.scenarios.length+1}`);toast('Novo cenário criado');break
  case 'dupScenario':
   createScenario(`${activeScenario().name} (cópia)`,state.activeScenarioId);toast('Cenário duplicado');break
  case 'renScenario':{
   const cur=activeScenario()
   modal.innerHTML=`<form id="renForm" class="panel"><h3>Renomear cenário</h3><input name="name" required value="${esc(cur.name)}"><div class="row"><button class="primary">Salvar</button>${btn('close','Cancelar')}</div></form>`
   modal.showModal();return
  }
  case 'delScenario':
   if(deleteScenario(state.activeScenarioId))toast('Cenário excluído')
   else toast('Mantenha pelo menos um cenário.')
   break
  case 'toggleCompare':showScenarioCompare=!showScenarioCompare;break
  case 'zoom':{
   const [k,num]=id.split(':'),e=X[k],i=+num
   modal.innerHTML=btn('close','Fechar ×')+photo(e,i,true)+credit(e.images[i])+(e.images.length>1?btn('zoom','Próxima foto →',k+':'+((i+1)%e.images.length)):'')
   if(!modal.open)modal.showModal();return
  }
  case 'close':return modal.close()
 }
 save();render()
})
document.addEventListener('input',ev=>{
 if(ev.target.id==='search'){
  filters.q=ev.target.value
  if($('#stage'))refreshActiveWorkspaceView()
  else results()
 }
})
document.addEventListener('change',async ev=>{
 const el=ev.target
 if(el.id==='votes'){
  try{reconcile(JSON.parse(await el.files[0].text()));render();toast('Importação de votos concluída')}
  catch(error){toast(error.message);el.value=''}
  return
 }
 if(el.id==='workspaceFile'){
  try{const kindImp=importWorkspace(JSON.parse(await el.files[0].text()));render();toast(`Importação de ${kindImp} concluída`)}
  catch(error){toast(error.message);el.value=''}
  return
 }
 if(el.dataset.layer){
  state.ui.layers[el.dataset.layer]=el.checked;save();refreshActiveWorkspaceView();return
 }
 if(el.dataset.edge){
  state.ui.edgeKinds[el.dataset.edge]=el.checked;save();refreshActiveWorkspaceView();return
 }
 if(!el.dataset.field)return
 const [key,id]=el.dataset.field.split(':'),v=el.value
 switch(key){
  case 'person':state.person=v;break
  case 'vote':editVote(id,v);toast(v?'Voto salvo neste navegador':'Voto removido');break
  case 'score':setRating(id,{score:v?Number(v):null});toast(v?`Nota ${v}/10 salva`:'Nota removida');break
  case 'f':
   filters[id]=v;filters.more=$('#more')?.open
   if($('#orbit')&&['region','city'].includes(id))return focusAtlas(v||'CN',false)
   break
  case 'day':setPlanDay(id,v);break
  case 'council':councilFilter=v;break
  case 'focus':graphId=v;pushGraphNav(v);globalGraph=false;break
  case 'depth':depth=Number(v);globalGraph=false;state.ui.globalGraph=false;break
  case 'groupBy':state.ui.groupBy=v;break
  case 'scenario':setActiveScenario(v);break
  case 'disc':
   if(id==='status')discoverState.statusFilter=v
   if(id==='region')discoverState.region=v
   if(id==='city')discoverState.city=v
   if(id==='theme')discoverState.theme=v
   buildDiscoverQueue(true)
   break
  default:return
 }
 save();render()
})
document.addEventListener('submit',ev=>{
 ev.preventDefault()
 const form=ev.target,fd=new FormData(form)
 if(form.id==='ballot'){
  const id=form.dataset.id, reason=String(fd.get('reason')||''), comment=String(fd.get('comment')||'')
  const choice=$('[data-field="choice"]').value
  if(choice&&choice!=='pending')editVote(id,choice,reason,comment)
  setRating(id,{reason,comment})
  toast('Avaliação salva')
 }
 if(form.id==='renForm'){
  renameScenario(state.activeScenarioId,fd.get('name'))
  modal.close();toast('Cenário renomeado')
 }
 if(form.id==='money'){
  const num=k=>fd.get(k)?Number(fd.get(k)):null
  const rates=[]
  for(const currency of ['HKD','CNY','MOP']){
   const brl=num(currency),day=fd.get('date'+currency)
   if(brl==null&&!day)continue
   if(!day||!(brl>0))return toast('Informe taxa positiva e data para '+currency)
   rates.push({currency,brl,date:day})
  }
  if(num('max')!=null&&num('min')>num('max'))return toast('Revise a faixa de orçamento.')
  state.rates=rates;state.budget={currency:'BRL',minimum:num('min'),maximum:num('max')};toast('Parâmetros salvos')
 }
 if(form.id==='group'){
  const members=Object.keys(state.plan)
  if(!members.length||!fd.get('name').trim())return toast('Escolha fichas no atlas e informe um nome.')
  state.groups.push({id:'custom-'+Date.now(),name:fd.get('name').trim(),kind:$('[data-field="kind"]').value,members})
 }
 save();render()
})
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&state.fullscreen){state.fullscreen=false;save();render();return}
 if(ev.target.matches('input,textarea,select'))return
 if(page==='descoberta'){
  if(/^[1-9]$/.test(ev.key)){ev.preventDefault();discoverAction('score',Number(ev.key));render()}
  else if(ev.key==='0'){ev.preventDefault();discoverAction('score',10);render()}
  else if(ev.key==='f'||ev.key==='F'){ev.preventDefault();discoverAction('flag','favorite');render()}
  else if(ev.key==='i'||ev.key==='I'){ev.preventDefault();discoverAction('flag','must_do');render()}
  else if(ev.key==='m'||ev.key==='M'){ev.preventDefault();discoverAction('flag','research_more');render()}
  else if(ev.key==='j'||ev.key==='J'){ev.preventDefault();discoverAction('flag','already_know');render()}
  else if(ev.key==='l'||ev.key==='L'){ev.preventDefault();discoverAction('plan');render()}
  else if(ev.key==='ArrowRight'||ev.key===' '||ev.key==='s'||ev.key==='S'){ev.preventDefault();discoverAction('next');render()}
  else if(ev.key==='ArrowLeft'||ev.key==='b'||ev.key==='B'){ev.preventDefault();discoverAction('prev');render()}
  else if(ev.key==='z'||ev.key==='Z'){ev.preventDefault();discoverAction('undo');render()}
  else if(ev.key==='t'||ev.key==='T'){ev.preventDefault();state.tv=!state.tv;save();render()}
  else if(ev.key==='Enter'||ev.key==='o'||ev.key==='O'){const cur=discoverState.queue[discoverState.index];if(cur)go('ficha/'+cur)}
 }
})
render()

