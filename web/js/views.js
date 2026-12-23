function ratingWidget(e,compact=false){
 const id=e.id, r=rating(id), v=record(id), curVote=vote(id), sc=r?.score??null
 const conflicts=experienceConflicts(e,state.plan[id]??null)
 const tension=(sc>=8||r?.favorite||r?.must_do||curVote==='essential')&&conflicts.length
 return `<div class="pref-box ${compact?'compact':''}">
  <div class="pref-head"><small>Interesse pessoal · ${esc(members[state.person])}</small>${sc!=null?`<span class="score-pill">${sc}/10</span>`:'<span class="meta">Sem nota 1–10</span>'}</div>
  <div class="score-strip" role="group" aria-label="Nota de 1 a 10 para ${esc(e.name.pt)}">
   ${Array.from({length:10},(_,i)=>{const n=i+1;return `<button type="button" class="score-btn ${sc===n?'active':''}" data-do="setScore" data-id="${esc(id)}:${n}">${n}</button>`}).join('')}
   ${sc!=null?btn('setScore','×',id+':0','score-clear'):''}
  </div>
  <div class="flag-row">
   ${btn('toggleFlag','★ Favorito',id+':favorite','chip-btn '+(r?.favorite?'active-gold':''))}
   ${btn('toggleFlag','◆ Inegociável',id+':must_do','chip-btn '+(r?.must_do?'active-red':''))}
   ${btn('toggleFlag','🔍 Pesquisar mais',id+':research_more','chip-btn '+(r?.research_more?'active':''))}
   ${btn('toggleFlag','✓ Já conheço',id+':already_know','chip-btn '+(r?.already_know?'active':''))}
  </div>
  <div class="row compact-row">
   ${voteBox(id)}
   ${add(id)}
  </div>
  ${v&&sc==null?`<p class="meta">Voto histórico preservado: <b>${esc(scale[v.vote])}</b>${v.reason?' · '+esc(v.reason):''}</p>`:''}
  ${tension?`<div class="alert-box warn"><strong>Interesse alto · Atenção logística</strong><p>${conflicts.map(c=>esc(c.text)).join(' · ')}</p><small>A viabilidade logística não reduz sua nota pessoal.</small></div>`:''}
 </div>`
}
function impactPreview(e){
 const imp=incrementalImpact(e.id)
 if(!imp)return ''
 if(imp.alreadyIn)return `<div class="impact-box"><small>No cenário ativo (${esc(activeScenario().name)})</small><p>Esta experiência já faz parte da lista${state.plan[e.id]!=null?' · Dia '+state.plan[e.id]:' · Sem dia definido'}.</p></div>`
 const parts=[]
 if(imp.coveredByParent)parts.push(`Coberta pelo item principal ${esc(imp.coveredByParent.name.pt)} (0 h adicionais)`)
 else parts.push(imp.deltaHours!=null?`+${imp.deltaHours} h sugeridas`:'Duração sugerida pendente')
 const c=imp.cost
 parts.push(c.minimum!=null&&c.maximum!=null?`+${c.currency} ${c.minimum}–${c.maximum}`:'Custo pendente')
 if(imp.newRegion)parts.push('Adiciona nova região')
 if(imp.newCity)parts.push('Adiciona nova cidade')
 if(imp.newlyIsolated)parts.push('Ficaria geograficamente isolada')
 return `<div class="impact-box"><small>Impacto incremental em ${esc(activeScenario().name)}</small><p>${parts.join(' · ')}</p>${imp.conflicts.length?`<p class="warn-text">${imp.conflicts.map(x=>esc(x.text)).join(' · ')}</p>`:''}</div>`
}
function atlasMetrics(rows){
 return {total:rows.length,regions:new Set(rows.map(e=>e.region_id)).size,
  mapped:rows.filter(hasGeo).length,photos:rows.reduce((n,e)=>n+e.images.length,0),
  photographed:rows.filter(e=>e.images.length).length}
}
function atlasCoverage(rows){
 const m=atlasMetrics(rows)
 return `<div><strong>${m.total}</strong><span>fichas</span></div><div><strong>${m.regions}</strong><span>regiões</span></div>
 <div><strong>${m.mapped}</strong><span>WGS84</span></div><div><strong>${m.photos.toLocaleString('pt-BR')}</strong><span>fotografias</span></div>`
}
function atlasOverview(rows){
 const m=atlasMetrics(rows)
 return `<div class="ctx-panel"><small>Catálogo cultural · 中国</small><h2>Explore a China</h2>
 <p>${m.total} fichas em ${m.regions} regiões. Selecione o território no globo ou busque qualquer experiência pelo índice.</p>
 <div class="ctx-facts"><div><small>Com coordenadas</small><b>${m.mapped} / ${m.total}</b></div>
 <div><small>Com fotografias</small><b>${m.photographed} / ${m.total}</b></div></div>
 <p class="meta">As ${m.total-m.mapped} fichas sem ponto WGS84 permanecem disponíveis no índice e no catálogo.</p>
 <div class="row">${btn('openIndex','Abrir índice','','primary')}${btn('tours','Sobrevoos')}</div>
 <div class="mini-list">${[...regionIndex(rows)].map(([id,items])=>btn('selectNode',esc(R[id].name)+' · '+items.length+' fichas',id,'chip')).join('')}</div></div>`
}
function effortDisplay(e){
 const fields=[['physical','Físico'],['cognitive','Cognitivo'],['emotional','Emocional']]
 return `<div class="effort-panel"><small>Esforço estimado · 1–5</small>${fields.map(([key,label])=>{
  const n=e.effort[key]
  return `<div class="effort-row"><span>${label}</span><div class="effort-track" aria-hidden="true"><i style="width:${n==null?0:20*n}%"></i></div><b>${n??'—'}</b></div>`
 }).join('')}<p class="meta">Estimativas editoriais, independentes da sua nota pessoal.</p></div>`
}
function contextualExperiencePanel(e,neighbors=[],nodes={}){
 const id=e.id, v=e.visit, c=e.cost, h=e.duration_hours, coords=e.coordinates
 const rel=D.relations.filter(r=>[r.origin,r.target].includes(id))
 const children=E.filter(x=>x.parent_id===id)
 const iss=issues(e)
 return `<div class="ctx-panel">
  <div class="ctx-top">
   <small>${esc(ENTITY_PT[e.entity_type]||e.entity_type)} · ${esc(id)} · ${esc(R[e.region_id]?.name)}</small>
   <div class="row">${link('ficha/'+id,'Ficha completa ↗','primary small-btn')}${hasGeo(e)?btn('syncMap','Ver no mapa',id,'small-btn'):''}${children.length?btn('enterTerritory','Explorar por dentro →',id,'primary small-btn'):''}</div>
  </div>
  <h2>${esc(e.name.pt)}</h2>
  <p class="ctx-names">${[e.name.zh?`<span lang="zh">${esc(e.name.zh)}</span>`:'',esc(e.name.pinyin),esc(e.name.en),C[e.city_id]?esc(C[e.city_id].name):''].filter(Boolean).join(' · ')}</p>
  <div class="ctx-gallery">
   ${e.images.length?`<button type="button" class="ctx-photo-btn" data-do="zoom" data-id="${esc(id)}:0">${photo(e,0,true)}</button>${credit(e.images[0])}${e.images.length>1?`<div class="thumb-strip">${e.images.slice(0,4).map((im,i)=>btn('zoom',photo(e,i),id+':'+i,'thumb-btn')).join('')}</div>`:''}`:`${photo(e)}<span class="meta">Fotografia ainda não cadastrada</span>`}
  </div>
  <p class="ctx-summary">${esc(e.summary)}</p>
  ${ratingWidget(e,true)}
  ${impactPreview(e)}
  <div class="ctx-facts">
   <div><small>Duração (mín / sug / aprof)</small><b>${h.minimum??'—'} / ${h.recommended??'—'} / ${h.deep_dive??'—'} h</b></div>
   <div><small>Preço</small><b>${c.minimum==null&&c.maximum==null?'A pesquisar':`${c.currency} ${c.minimum??'—'}–${c.maximum??'—'}`}</b></div>
   <div><small>Disponibilidade</small><b>${avail[v.availability]}${v.event_date?' · '+date(v.event_date):''}</b></div>
   <div><small>Estrangeiros</small><b>${foreignAccess[v.foreign_visitor_access]}</b></div>
   <div><small>Horários</small><b>${esc(v.opening_hours||'A verificar')}</b></div>
   <div><small>Reserva</small><b>${v.reservation_required==null?'A confirmar':v.reservation_required?'Necessária':'Não indicada como necessária'}</b>${v.reservation_url?'<a target="_blank" rel="noopener" href="'+esc(v.reservation_url)+'">Informações ↗</a>':''}</div>
   <div><small>Localização</small><b>${hasGeo(e)?`${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`:'Coordenadas ausentes'}</b></div>
  </div>
  ${effortDisplay(e)}
  ${e.description?`<details open><summary>O que observar</summary><p>${esc(e.description)}</p></details>`:''}
  ${e.historical_context?`<details><summary>Contexto histórico</summary><p>${esc(e.historical_context)}</p></details>`:''}
  ${e.why_visit&&e.why_visit!==e.summary?`<details><summary>Por que conhecer</summary><p>${esc(e.why_visit)}</p></details>`:''}
  ${e.highlights.length?`<div class="ctx-block"><small>Destaques</small><div>${e.highlights.map(x=>`<span class="chip">${esc(x)}</span>`).join(' ')}</div></div>`:''}
  <div class="ctx-block"><small>Temas</small><div>${e.categories.map(k=>btn('filterTheme',esc(T[k]),k,'chip')).join(' ')}</div></div>
  ${(rel.length||children.length||e.parent_id)?`<div class="ctx-block"><small>Relações e hierarquia</small>
   ${e.parent_id?`<p class="meta">Parte de: ${btn('selectNode',esc(X[e.parent_id]?.name.pt||e.parent_id),e.parent_id,'chip')}</p>`:''}
   ${children.length?`<p class="meta">Subexperiências: ${children.map(ch=>btn('selectNode',esc(ch.name.pt),ch.id,'chip')).join(' ')}</p>`:''}
   ${rel.slice(0,8).map(r=>{const other=r.origin===id?r.target:r.origin, fam=REL_FAMILY_META[relFamily(r.kind)];return `<p class="rel-line"><span class="dot" style="background:${fam.color}"></span><b>${esc(REL_KIND_LABELS[r.kind]||r.kind)}:</b> ${esc(r.note)} ${X[other]?btn('selectNode',esc(X[other].name.pt),other,'chip'):esc(other)}</p>`}).join('')}
  </div>`:''}
  <details><summary>Fontes e estado da pesquisa (${e.research_status==='verified'?'Verificada':'Parcial'})</summary>
   <p class="meta">Última revisão: ${date(e.last_verified)}</p>
   ${e.sources.map(s=>`<p class="meta">${s.url?`<a target="_blank" rel="noopener" href="${esc(s.url)}">${esc(s.title)} ↗</a>`:esc(s.title)} · ${esc(s.publisher)} · ${esc(s.supports.join(', '))} ${s.accessed_at?date(s.accessed_at):''}</p>`).join('')}
   ${iss.length?`<p class="warn-text">Pendências: ${iss.map(k=>flags[k]).join(' · ')}</p>`:'<p class="jade">Sem pendências operacionais registradas.</p>'}
  </details>
  <div class="row">${btn('local','Centralizar grafo local',id,'small-btn')}${link('ficha/'+id,'Abrir ficha editorial ↗','primary small-btn')}</div>
 </div>`
}
function contextualRegionPanel(r,scope=E){
 const rows=scope.filter(e=>e.region_id===r.id)
 const cities=D.cities.filter(c=>c.region_id===r.id&&rows.some(e=>e.city_id===c.id))
 const done=rows.filter(e=>isEvaluated(e.id)).length
 return `<div class="ctx-panel">
  <small>Região · ${esc(r.id)} · ${esc(r.status)}</small>
  <h2>${esc(r.name)} <i lang="zh">${esc(r.zh)}</i></h2>
  ${X[r.cover]?photo(X[r.cover],0,true):''}
  <p>${esc(r.context)}</p>
  <p class="meta">${rows.length} fichas (${done} avaliadas) · ${cities.length} localidades · Base: ${esc(C[r.base]?.name||r.base)}</p>
  <div class="row">${btn('enterTerritory','Entrar na região →',r.id,'primary small-btn')}${link('regioes/'+r.id,'Página da região ↗','small-btn')}</div>
  <div class="ctx-block"><small>Localidades</small><div>${cities.map(c=>btn('selectNode',esc(c.name),c.id,'chip')).join(' ')}</div></div>
  <div class="ctx-block"><small>Todas as fichas</small><div class="mini-list">${rows.map(e=>btn('selectNode',`${esc(e.name.pt)}${userScore(e.id)!=null?' · '+userScore(e.id):''}`,e.id,'chip')).join(' ')}</div></div>
 </div>`
}
function contextualCityPanel(c,scope=E){
 const rows=scope.filter(e=>e.city_id===c.id)
 return `<div class="ctx-panel">
  <small>Localidade · ${esc(R[c.region_id]?.name)}</small>
  <h2>${esc(c.name)} ${c.zh?`<i lang="zh">${esc(c.zh)}</i>`:''}</h2>
  <p class="meta">${rows.length} fichas localizadas nesta localidade.</p>
  <div class="row">${btn('enterTerritory','Entrar na localidade →',c.id,'primary small-btn')}${btn('selectNode','Ver região',c.region_id,'small-btn')}</div>
  <div class="ctx-block"><small>Experiências</small><div class="mini-list">${rows.map(e=>btn('selectNode',esc(e.name.pt),e.id,'chip')).join(' ')}</div></div>
 </div>`
}
function contextualThemePanel(tId,tName,scope=E){
 const rows=scope.filter(e=>e.categories.includes(tId))
 return `<div class="ctx-panel">
  <small>Tema · ${esc(tId)}</small>
  <h2>${esc(tName)}</h2>
  <p class="meta">${rows.length} experiências associadas a este tema em ${new Set(rows.map(e=>e.region_id)).size} regiões.</p>
  <div class="row">${btn('filterTheme','Filtrar por este tema',tId,'primary small-btn')}</div>
  <div class="ctx-block"><small>Experiências</small><div class="mini-list">${rows.map(e=>btn('selectNode',esc(e.name.pt),e.id,'chip')).join(' ')}</div></div>
 </div>`
}
function workspaceFiltersHtml(view){
 const f=(key,name,o)=>sel('f:'+key,{'':name,...o},filters[key]||'',name)
 return `<div class="side-section">
  <input type="search" id="search" placeholder="Buscar PT, 中文, pinyin, tag…" aria-label="Pesquisar" value="${esc(filters.q)}">
  <div class="side-grid">
   ${view==='atlas'?'':f('region','Região',titles(D.regions))+f('city','Cidade',titles(D.cities))}
   ${f('theme','Tema',T)}
   ${f('rated','Nota 1–10',{yes:'Com nota',no:'Sem nota','8plus':'Nota 8+','9plus':'Nota 9+'})}
   ${f('vote','Voto histórico',scale)}
   ${f('avail','Disponibilidade',avail)}
   ${f('foreign','Estrangeiros',foreignAccess)}
   ${f('dur','Duração',{'?':'Sem duração',a2:'Até 2 h',a4:'Até 4 h',a8:'Até 8 h'})}
   ${f('hasGeo','Coordenadas',{yes:'Com WGS84',no:'Sem WGS84'})}
   ${f('hasImg','Fotografia',{yes:'Com foto',no:'Sem foto'})}
  </div>
  <div class="flag-row">
   ${btn('toggleFilterFlag','★ Favoritas','star','chip-btn '+(filters.star?'active-gold':''))}
   ${btn('toggleFilterFlag','◆ Inegociáveis','must','chip-btn '+(filters.must?'active-red':''))}
   ${btn('toggleFilterFlag','🔍 Pesquisar+','researchMore','chip-btn '+(filters.researchMore?'active':''))}
   ${btn('toggleFilterFlag','✓ No cenário','fav','chip-btn '+(filters.fav?'active':''))}
  </div>
  <div class="row compact-row">
   ${btn('hide',hideRejected?'Mostrar descartados':'Ocultar descartados','',hideRejected?'active':'')}
   ${btn('reset','Limpar filtros')}
  </div>
 </div>
 ${view==='grafo'&&!globalGraph?`<div class="side-section">
  <small>Estrutura do grafo</small>
  <div class="row compact-row">
   ${sel('depth',{1:'1 nível',2:'2 níveis',3:'3 níveis'},depth,'Profundidade')}
  </div>
  <details><summary>Camadas de nós</summary><div class="layer-checks">
   ${[['regions','Regiões'],['cities','Cidades'],['experiences','Experiências'],['events','Eventos'],['themes','Temas (aux.)'],['clusters','Conjuntos (aux.)'],['scenario','Cenário ativo']].map(([k,lbl])=>`<label class="chk"><input type="checkbox" data-layer="${k}" ${state.ui.layers[k]?'checked':''}> ${lbl}</label>`).join('')}
  </div></details>
  <details><summary>Tipos de conexão (6)</summary><div class="layer-checks">
   ${Object.entries(REL_FAMILY_META).map(([k,m])=>`<label class="chk"><input type="checkbox" data-edge="${k}" ${state.ui.edgeKinds[k]?'checked':''}> <span class="dot" style="background:${m.color}"></span> ${m.label}</label>`).join('')}
  </div></details>
 </div>`:''}`
}
function exploreWorkspace(view='grafo'){
 state.ui.perspective=view
 const sc=activeScenario()
 const chosen=view==='atlas'?territoryRows(arg):matches()
 const leftOpen=state.ui.leftOpen, rightOpen=state.ui.rightOpen
 const selExp=X[graphId]
 return `<div class="workspace ${state.fullscreen?'is-fullscreen':''}" id="workspace">
  <div class="ws-bar">
   <div class="ws-group">
    ${btn('toggleLeft',leftOpen?'◧ Ocultar filtros':'◧ Filtros','','small-btn '+(leftOpen?'active':''))}
    <div class="seg" role="tablist" aria-label="Perspectivas sincronizadas">
     ${btn('perspective',globalGraph?'Globo 3D':'Conexões','grafo',view==='grafo'?'active':'')}
     ${btn('perspective','Mapa 2D','mapa',view==='mapa'?'active':'')}
     ${view==='atlas'?btn('enterTerritory','Atlas local',arg,'active'):''}
     ${btn('perspective','Logística','logistica',view==='logistica'?'active':'')}
    </div>
    <span class="meta" id="graph-stats">${chosen.length} de ${E.length} experiências</span>
   </div>
   <div class="ws-group">
    <span class="meta hide-sm" id="ws-scenario-badge">Cenário: <b>${esc(sc.name)}</b> (${Object.keys(sc.items).length})</span>
    ${view==='atlas'?'':`<button type="button" class="small-btn" data-do="graphBack" ${canGraphBack()?'':'disabled'} title="Voltar no histórico de entidades">←</button>
    <button type="button" class="small-btn" data-do="graphForward" ${canGraphForward()?'':'disabled'} title="Avançar no histórico de entidades">→</button>`}
    ${btn('fullscreen',state.fullscreen?'⤢ Sair tela cheia':'⤢ Tela cheia','','small-btn '+(state.fullscreen?'active':''))}
    ${btn('toggleRight',rightOpen?'Ficha ◨':'◨ Ficha','','small-btn '+(rightOpen?'active':''))}
   </div>
  </div>
  <div class="ws-body">
   <aside id="left-pane" class="ws-pane left ${leftOpen?'':'collapsed'}" aria-label="Busca e filtros">
    ${workspaceFiltersHtml(view)}
    <div class="side-section">
     <small>Atalhos rápidos</small>
     <div class="row compact-row">
      ${link('descoberta','▶ Modo Descoberta','small-btn primary')}
      ${link('roteiro','Planejar cenário','small-btn')}
     </div>
    </div>
   </aside>
   <section id="stage" class="ws-stage">
    ${view==='grafo'?`
     ${graphStage()}
    `:view==='atlas'?`<div id="territory-wrap"></div>`:view==='mapa'?`<div id="map-wrap"></div>`:`<div id="logistics-wrap"></div>`}
   </section>
   <aside id="right-pane" class="ws-pane right ${rightOpen?'':'collapsed'}" aria-label="Ficha da seleção">
    <div id="info">${selExp?contextualExperiencePanel(selExp):''}</div>
   </aside>
  </div>
 </div>`
}
// Geographic containment is independent from thematic graph edges and user filters.
function territoryTrail(id){
 if(R[id])return [id]
 if(C[id])return [C[id].region_id,id]
 const e=X[id]
 if(!e)return []
 const ancestors=[]
 for(let p=e;p;p=X[p.parent_id])ancestors.unshift(p.id)
 const root=X[ancestors[0]]
 return [root.region_id,...(C[root.city_id]?[root.city_id]:[]),...ancestors]
}
function territoryRows(id,rows=matches({...filters,region:'',city:''}).filter(e=>!hideRejected||vote(e.id)!=='rejected')){
 if(R[id])return rows.filter(e=>e.region_id===id)
 if(C[id])return rows.filter(e=>e.city_id===id)
 if(X[id])return rows.filter(e=>territoryTrail(e.id).includes(id))
 return []
}
const territoryName=id=>R[id]?.name||C[id]?.name||X[id]?.name.pt||id
function territoryEntry(e){
 const children=E.filter(x=>x.parent_id===e.id).length
 return `<article class="territory-entry" data-entry="${esc(e.id)}">
  ${btn('selectNode',`${e.images.length?photo(e):''}<span class="territory-entry-text"><small>${esc(ENTITY_PT[e.entity_type]||e.entity_type)} · ${esc(e.id)}</small><strong>${esc(e.name.pt)}</strong><span class="meta">${e.duration_hours.recommended??'—'} h · ${hasGeo(e)?'WGS84':'Sem coordenadas'}${userScore(e.id)!=null?' · Nota '+userScore(e.id):''}</span>${X[e.parent_id]?`<span class="meta">Parte de ${esc(X[e.parent_id].name.pt)}</span>`:''}</span><span aria-hidden="true">↗</span>`,e.id,'territory-select')}
  ${children?btn('enterTerritory','Explorar '+children+' subfichas →',e.id,'territory-child'):''}
 </article>`
}
function renderTerritory(){
 const wrap=$('#territory-wrap');if(!wrap)return
 if(mapInstance){mapInstance.remove();mapInstance=null}
 const id=arg,rows=territoryRows(id),total=territoryRows(id,E),trail=territoryTrail(id)
 const cities=R[id]?D.cities.filter(c=>c.region_id===id).map(c=>[c,rows.filter(e=>e.city_id===c.id)]).filter(([,items])=>items.length):[]
 const listed=R[id]?rows.filter(e=>!C[e.city_id]):rows.filter(e=>e.id!==id)
 const groupRows=items=>{
  const ids=new Set(items.map(e=>e.id)),roots=items.filter(e=>!ids.has(e.parent_id)),nested=items.filter(e=>ids.has(e.parent_id))
  return roots.map(territoryEntry).join('')+(nested.length?`<details class="territory-nested"><summary>Subfichas vinculadas (${nested.length})</summary><div class="territory-entries">${nested.map(territoryEntry).join('')}</div></details>`:'')
 }
 const label=R[id]?'Região':C[id]?'Localidade':'Experiência'
 wrap.innerHTML=`<div class="territory-header">
  <div class="territory-trail" aria-label="Caminho de exploração">${btn('atlasHome','China 中国','','territory-crumb')}${trail.map((k,i)=>`<span aria-hidden="true">›</span>${i===trail.length-1?`<b aria-current="page">${esc(territoryName(k))}</b>`:btn('enterTerritory',esc(territoryName(k)),k,'territory-crumb')}`).join('')}</div>
  <div class="territory-title"><div><small>${label}</small><h2>${esc(territoryName(id))} <i lang="zh">${esc(R[id]?.zh||C[id]?.zh||X[id]?.name.zh)}</i></h2></div><div class="territory-title-meta"><span>${rows.length} de ${total.length} fichas</span>${btn('selectNode','Resumo ↗',id,'small-btn')}</div></div>
 </div>
 <div id="territory-map"></div>
 <section class="territory-directory">
  <div class="territory-heading"><h3>${R[id]?'Explore as localidades':X[id]?'Explore as subexperiências':'O que conhecer'}</h3><span class="meta">${rows.length} fichas nos filtros atuais</span></div>
  ${cities.length?`<div class="territory-cities">${cities.map(([c,items])=>btn('enterTerritory',`${photo(items.find(e=>e.images.length)||items[0])}<strong>${esc(c.name)} <i>${esc(c.zh)}</i></strong><span>${items.length} fichas · Entrar →</span>`,c.id,'territory-city')).join('')}</div>`:''}
  ${listed.length?`<div class="territory-entries">${groupRows(listed)}</div>`:''}
  ${cities.length?`<details class="territory-all"><summary>Todas as fichas nas localidades (${rows.length-listed.length})</summary><div class="territory-entries">${groupRows(rows.filter(e=>C[e.city_id]))}</div></details>`:''}
  ${!rows.length?'<p>Nenhuma ficha com estes filtros. Limpe os filtros para explorar o acervo.</p>':''}
 </section>`
 $('#graph-stats').textContent=rows.length+' de '+total.length+' fichas no território'
 if(!rows.some(e=>e.id===graphId)&&graphId!==id)graphId=id
 territoryPanel()
 renderSynchronizedMap('territory-map',rows,true)
}
function territoryPanel(){
 const info=$('#info');if(!info)return
 const rows=territoryRows(arg)
 if(X[graphId])info.innerHTML=contextualExperiencePanel(X[graphId])
 else if(R[graphId])info.innerHTML=contextualRegionPanel(R[graphId],rows)
 else if(C[graphId])info.innerHTML=contextualCityPanel(C[graphId],rows)
 else info.innerHTML=''
}
function selectTerritoryNode(id){
 graphId=id;state.ui.rightOpen=true
 $('#right-pane')?.classList.remove('collapsed')
 const toggle=$('[data-do="toggleRight"]')
 if(toggle)toggle.textContent='Ficha ◨'
 territoryPanel();save()
 if(hasGeo(X[id])&&mapInstance){const e=X[id];mapInstance.panTo([e.coordinates.latitude,e.coordinates.longitude])}
 if(window.innerWidth<=860)$('#right-pane')?.scrollIntoView({block:'nearest'})
 mapInstance?.invalidateSize()
}
function enterTerritory(id){
 if(!R[id]&&!C[id]&&!X[id])return
 graphId=id;flightTour=null;delete filters.region;delete filters.city;state.ui.rightOpen=false
 if(window.innerWidth<1160)state.ui.leftOpen=false
 save();go('atlas/'+id)
}
function renderSynchronizedMap(targetId='map-wrap',suppliedRows=null,territory=false){
 const container=document.getElementById(targetId)||$('#results')
 if(!container)return
 if(mapInstance){mapInstance.remove();mapInstance=null}
 const rows=suppliedRows??matches().filter(e=>!hideRejected||vote(e.id)!=='rejected')
 const points=rows.filter(hasGeo), missing=rows.filter(e=>!hasGeo(e))
 container.innerHTML=`<div class="map-shell">
  <div class="map-meta-bar">
   <span><b>${points.length}</b> referências WGS84 · <b>${missing.length}</b> sem coordenadas</span>
   <span id="mapstatus" class="meta">${territory?'Pontos reais do território · selecione para abrir a ficha':'Mapa sincronizado com filtros e seleção do grafo.'}</span>
  </div>
  <div id="map"></div>
  <details class="missing-geo-box" ${points.length===0?'open':''}>
   <summary>Registros sem coordenadas WGS84 (${missing.length}) — permanecem acessíveis para avaliação</summary>
   <div class="missing-geo-list">${missing.length?missing.map(e=>`<button type="button" class="chip ${e.id===graphId?'active':''}" data-do="selectNode" data-id="${esc(e.id)}">${esc(e.name.pt)} (${esc(R[e.region_id]?.name)})</button>`).join(''):'<span class="meta">Todos os itens filtrados possuem coordenadas.</span>'}</div>
  </details>
 </div>`
 const pos=e=>[e.coordinates.latitude,e.coordinates.longitude]
 const m=mapInstance=L.map('map',{scrollWheelZoom:true,maxZoom:18}).setView([33,108],4)
 const layer=L.layerGroup().addTo(m)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19}).on('tileerror',()=>{$('#mapstatus')&&($('#mapstatus').textContent='Fundo cartográfico indisponível offline. Os marcadores continuam interativos.')}).addTo(m)
 if(points.length){
  const focus=X[graphId]
  const regional=points.filter(e=>e.region_id===graphId)
  if(!territory&&focus&&hasGeo(focus)&&points.some(p=>p.id===focus.id))m.setView(pos(focus),7)
  else m.fitBounds((!territory&&regional.length?regional:points).map(pos),{padding:[40,40],maxZoom:14})
 }
 function markers(){
  layer.clearLayers()
  const clusters=[]
  const view=m.getSize()
  const padding=85
  // Limit simultaneous pins, including after zoom. Never scatter coincident points.
  const spacing=Math.max(87,Math.sqrt(view.x*view.y/8))
  for(const e of points){
   const pixel=m.latLngToLayerPoint(pos(e))
   const p=m.latLngToContainerPoint(pos(e))
   if(p.x<-padding||p.y<-padding||p.x>view.x+padding||p.y>view.y+padding)continue
   const match=clusters.find(g=>g.pixel.distanceTo(pixel)<spacing)
   if(match)match.items.push(e)
   else clusters.push({pixel,items:[e]})
  }
  for(const {items} of clusters){
   const e=items[0], multi=items.length>1
   const hasSel=items.some(x=>x.id===graphId), hasFav=items.some(x=>isFavorite(x.id)), hasPlan=items.some(x=>x.id in state.plan)
   const cls='pin '+(territory?'territory-pin ':'')+e.region_id+(hasSel?' pin-selected':hasFav?' pin-fav':hasPlan?' pin-plan':'')
   const html=multi?'＋ '+items.length:(hasFav?'★ ':'' )+esc(territory?e.name.pt:e.id)
   const marker=L.marker(pos(e),{title:multi?items.length+' experiências':e.name.pt,icon:L.divIcon({className:cls,iconSize:[territory&&!multi?Math.min(180,Math.max(85,e.name.pt.length*6)):71,30],html})}).addTo(layer)
   marker.on('click',()=>{
    if(!multi){
     if(territory){selectTerritoryNode(e.id);markers();return}
     if($('#info')){
      graphId=e.id;pushGraphNav(e.id)
      state.ui.rightOpen=true;save()
      $('#right-pane').classList.remove('collapsed')
      $('#info').innerHTML=contextualExperiencePanel(e)
      const toggle=$('[data-do="toggleRight"]')
      toggle.classList.add('active');toggle.textContent='Ficha ◨'
      if(window.innerWidth<=860)$('#right-pane').scrollIntoView({block:'nearest'})
      m.invalidateSize();markers()
     }else go('ficha/'+e.id)
     }else if(m.getZoom()>=17||items.every(x=>pos(x).join()===pos(e).join())){
     if(territory){
      const content=document.createElement('div')
      content.innerHTML=items.map(x=>btn('selectNode',esc(x.name.pt),x.id,'territory-popup')).join('')
      content.addEventListener('click',ev=>{
       const button=ev.target.closest('[data-do="selectNode"]')
       if(button){ev.preventDefault();ev.stopPropagation();m.closePopup();selectTerritoryNode(button.dataset.id);markers()}
      })
      marker.bindPopup(content,{maxHeight:260}).openPopup()
     }else marker.bindPopup(items.map(x=>`<a href="#ficha/${esc(x.id)}">${esc(x.name.pt)}</a>`).join('<br>')).openPopup()
    }else m.setView(pos(e),Math.min(18,m.getZoom()+2))
   })
  }
 }
 m.on('zoomend moveend resize',markers);markers()
}
function drawLogisticsView(){
 const wrap=$('#logistics-wrap');if(!wrap)return
 const rows=matches().filter(e=>!hideRejected||vote(e.id)!=='rejected')
 const byReg={}
 rows.forEach(e=>{(byReg[e.region_id]??=[]).push(e)})
 const sc=activeScenario()
 const conflictsCount=rows.filter(e=>experienceConflicts(e,sc.items[e.id]??null).length>0).length
 const restrictedCount=rows.filter(e=>e.visit.foreign_visitor_access==='restricted').length
 const noGeoCount=rows.filter(e=>!hasGeo(e)).length
 wrap.innerHTML=`<div class="log-shell">
  <div class="log-summary">
   <div><strong>${rows.length}</strong><span>experiências filtradas</span></div>
   <div><strong>${Object.keys(byReg).length}</strong><span>regiões</span></div>
   <div><strong>${conflictsCount}</strong><span>alertas de janela/calendário</span></div>
   <div><strong>${restrictedCount}</strong><span>restrição estrangeiros</span></div>
   <div><strong>${noGeoCount}</strong><span>sem WGS84</span></div>
  </div>
  <div class="log-groups">
   ${Object.entries(byReg).map(([regId,items])=>`<section class="log-region">
    <h3>${esc(R[regId]?.name||regId)} <i lang="zh">${esc(R[regId]?.zh||'')}</i> · ${items.length}</h3>
    <div class="log-table">
     ${items.map(e=>{
      const conf=experienceConflicts(e,sc.items[e.id]??null), iss=issues(e), score=userScore(e.id)
      const inPlan=e.id in sc.items
      return `<div class="log-row ${e.id===graphId?'selected':''}" data-do="selectNode" data-id="${esc(e.id)}">
       <div class="log-main">
        <b>${esc(e.name.pt)}</b> ${isFavorite(e.id)?'<span class="gold">★</span>':''} ${isMustDo(e.id)?'<span class="red-txt">◆</span>':''} ${score!=null?`<span class="score-pill">${score}/10</span>`:''}
        <div class="meta">${esc(C[e.city_id]?.name||'Cidade pendente')} · ${e.duration_hours.recommended!=null?e.duration_hours.recommended+' h':'Duração ?'} · ${avail[e.visit.availability]} · ${foreignAccess[e.visit.foreign_visitor_access]}</div>
        ${conf.length?`<div class="warn-text">${conf.map(c=>esc(c.text)).join(' · ')}</div>`:''}
        ${iss.length?`<div class="meta">Lacunas: ${iss.slice(0,4).map(k=>flags[k]).join(', ')}</div>`:''}
       </div>
       <div class="log-actions">
        ${btn('plan',inPlan?'✓ Cenário':'+ Cenário',e.id,inPlan?'active small-btn':'small-btn')}
        ${btn('local','Grafo',e.id,'small-btn')}
       </div>
      </div>`
     }).join('')}
    </div>
   </section>`).join('')}
  </div>
 </div>`
}

