let discoverState={
 queue:[],
 index:0,
 photoIndex:0,
 random:false,
 statusFilter:'unrated',
 region:'',
 city:'',
 theme:'',
 undoStack:[],
 sessionKey:''
}
function buildDiscoverQueue(forceShuffle=false){
 const key=`${discoverState.statusFilter}|${discoverState.region}|${discoverState.city}|${discoverState.theme}|${discoverState.random}`
 if(!forceShuffle&&discoverState.sessionKey===key&&discoverState.queue.length)return
 const pool=E.filter(e=>{
  if(discoverState.region&&e.region_id!==discoverState.region)return false
  if(discoverState.city&&e.city_id!==discoverState.city)return false
  if(discoverState.theme&&!e.categories.includes(discoverState.theme))return false
  const sc=userScore(e.id), ev=isEvaluated(e.id)
  if(discoverState.statusFilter==='unrated')return sc==null
  if(discoverState.statusFilter==='unevaluated')return !ev
  if(discoverState.statusFilter==='research')return isResearchMore(e.id)
  if(discoverState.statusFilter==='favorites')return isFavorite(e.id)
  if(discoverState.statusFilter==='main')return !e.parent_id
  return true
 }).map(e=>e.id)
 if(discoverState.random){
  for(let i=pool.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[pool[i],pool[j]]=[pool[j],pool[i]]
  }
 }
 discoverState.queue=pool
 discoverState.index=0
 discoverState.photoIndex=0
 discoverState.sessionKey=key
}
function pushDiscoverUndo(id){
 const snapRating=rating(id)?{...rating(id)}:null
 const snapInPlan=id in state.plan
 const snapDay=state.plan[id]??null
 discoverState.undoStack.push({id,index:discoverState.index,rating:snapRating,inPlan:snapInPlan,day:snapDay})
 if(discoverState.undoStack.length>40)discoverState.undoStack.shift()
}
function undoDiscover(){
 const item=discoverState.undoStack.pop()
 if(!item)return toast('Nada para desfazer nesta sessão.')
 if(item.rating)state.ratings[pair(item.id,state.person)]=item.rating
 else delete state.ratings[pair(item.id,state.person)]
 activeScenario()
 if(item.inPlan)state.plan[item.id]=item.day
 else delete state.plan[item.id]
 save()
 discoverState.index=Math.max(0,Math.min(discoverState.queue.length-1,item.index))
 discoverState.photoIndex=0
 toast('Última ação desfeita')
}
function discoverAction(act,val=null){
 const id=discoverState.queue[discoverState.index]
 if(!id&&act!=='undo'&&act!=='shuffle')return
 if(act==='next'){discoverState.index=Math.min(discoverState.queue.length-1,discoverState.index+1);discoverState.photoIndex=0;return}
 if(act==='prev'){discoverState.index=Math.max(0,discoverState.index-1);discoverState.photoIndex=0;return}
 if(act==='undo'){undoDiscover();return}
 if(act==='shuffle'){discoverState.random=!discoverState.random;buildDiscoverQueue(true);return}
 if(act==='photo'){const e=X[id];if(e?.images.length)discoverState.photoIndex=(discoverState.photoIndex+1)%e.images.length;return}
 pushDiscoverUndo(id)
 if(act==='score'){
  const n=Number(val)
  setRating(id,{score:n})
  toast(`Nota ${n}/10 salva para ${X[id].name.pt}`)
  if(discoverState.index<discoverState.queue.length-1){discoverState.index++;discoverState.photoIndex=0}
 }else if(act==='flag'){
  const cur=rating(id)
  setRating(id,{[val]:!cur?.[val]})
 }else if(act==='plan'){
  togglePlanItem(id)
 }
}
function discoverPage(){
 buildDiscoverQueue()
 const q=discoverState.queue, total=q.length
 const id=q[discoverState.index], e=id?X[id]:null
 const evaluatedInSession=q.filter(k=>isEvaluated(k)).length
 const pct=total?Math.round((discoverState.index+1)/total*100):0
 return `<div class="discover-shell">
  <div class="discover-bar">
   <div class="ws-group">
    <small>Modo Descoberta · ${esc(members[state.person])}</small>
    ${sel('disc:status',{unrated:'Sem nota 1–10',unevaluated:'Nunca avaliadas',research:'Quero pesquisar mais',favorites:'Favoritas',main:'Experiências principais',all:'Todo o catálogo'},discoverState.statusFilter,'Filtro de sessão')}
    ${sel('disc:region',{'':'Todas regiões',...titles(D.regions)},discoverState.region,'Região')}
    ${sel('disc:city',{'':'Todas cidades',...titles(D.cities)},discoverState.city,'Cidade')}
    ${sel('disc:theme',{'':'Todos temas',...T},discoverState.theme,'Tema')}
    ${btn('discShuffle',discoverState.random?'🔀 Aleatório: ON':'🔀 Ordem do catálogo','',discoverState.random?'active':'')}
   </div>
   <div class="ws-group">
    <span class="meta">${total?`${discoverState.index+1} / ${total} (${evaluatedInSession} avaliadas)`:'0 na fila'}</span>
    ${btn('discUndo',`↶ Desfazer (${discoverState.undoStack.length})`,'','small-btn')}
   </div>
  </div>
  <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${pct}%"></div></div>
  ${!e?`<section class="panel"><h2>Nenhuma experiência restante neste filtro</h2><p>Altere o filtro da sessão acima (ex.: "Todo o catálogo" ou outra região) para continuar descobrindo.</p>${btn('discReset','Mostrar todo o catálogo','','primary')}</section>`:`
  <article class="discover-card">
   <div class="discover-media">
    ${e.images.length?`<button type="button" class="discover-photo-btn" data-do="discPhoto">${photo(e,discoverState.photoIndex%e.images.length,true)}</button>`:photo(e,0,true)}
    <div class="discover-photo-foot">
     ${e.images.length?credit(e.images[discoverState.photoIndex%e.images.length]):'<span class="meta">Fotografia ainda não cadastrada</span>'}
     ${e.images.length>1?btn('discPhoto',`Foto ${(discoverState.photoIndex%e.images.length)+1}/${e.images.length} →`,'','small-btn'):''}
    </div>
   </div>
   <div class="discover-body">
    <div class="discover-meta-top">
     <small>${esc(R[e.region_id]?.name)} · ${esc(C[e.city_id]?.name||'Localidade a definir')} · ${esc(e.id)}</small>
     <span class="chip">${avail[e.visit.availability]}</span>
    </div>
    <h1>${esc(e.name.pt)} ${e.name.zh?`<i lang="zh">${esc(e.name.zh)}</i>`:''}</h1>
    <p class="ctx-names">${[e.name.en,e.name.pinyin].filter(Boolean).map(esc).join(' · ')}</p>
    <p class="lead">${esc(e.summary)}</p>
    ${e.why_visit&&e.why_visit!==e.summary?`<p>${esc(e.why_visit)}</p>`:''}
    ${e.historical_context?`<p class="meta"><b>Contexto:</b> ${esc(e.historical_context)}</p>`:''}
    <div class="discover-facts">
     <span>⏱ ${e.duration_hours.recommended!=null?e.duration_hours.recommended+' h sugeridas':'Duração ?'}</span>
     <span>💴 ${e.cost.minimum!=null?`${e.cost.currency} ${e.cost.minimum}–${e.cost.maximum??'?'}`:'Custo ?'}</span>
     <span>🛂 ${foreignAccess[e.visit.foreign_visitor_access]}</span>
    </div>
    <div class="discover-eval">
     <small>Avaliação rápida (teclas 1–9, 0 = nota 10)</small>
     <div class="score-strip large">
      ${Array.from({length:10},(_,i)=>{const n=i+1, cur=userScore(e.id);return `<button type="button" class="score-btn ${cur===n?'active':''}" data-do="discScore" data-id="${n}">${n}</button>`}).join('')}
     </div>
     <div class="flag-row">
      ${btn('discFlag','★ Favorita (F)','favorite','chip-btn '+(isFavorite(e.id)?'active-gold':''))}
      ${btn('discFlag','◆ Inegociável (I)','must_do','chip-btn '+(isMustDo(e.id)?'active-red':''))}
      ${btn('discFlag','🔍 Pesquisar+ (M)','research_more','chip-btn '+(isResearchMore(e.id)?'active':''))}
      ${btn('discFlag','✓ Já conheço (J)','already_know','chip-btn '+(isAlreadyKnow(e.id)?'active':''))}
      ${btn('discPlan',e.id in state.plan?'✓ Na lista (L)':'+ Lista (L)','','chip-btn '+(e.id in state.plan?'active':''))}
     </div>
    </div>
    <div class="discover-nav">
     ${btn('discPrev','← Anterior','','ghost')}
     ${btn('discNext','Pular / Próxima →','','primary')}
     ${link('ficha/'+e.id,'Abrir ficha completa ↗','ghost')}
     ${btn('local','Ver no grafo',e.id,'ghost')}
    </div>
    <p class="meta hide-sm">Atalhos: 1–0 Nota · F Favorita · I Inegociável · M Pesquisar · J Já conheço · L Lista · ←/→ Navegar · Z Desfazer · T Modo TV</p>
   </div>
  </article>`}
 </div>`
}
