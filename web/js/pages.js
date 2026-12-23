function header(){
 document.documentElement.classList.toggle('tv',state.tv)
 document.documentElement.classList.toggle('fs-mode',state.fullscreen)
 $('header').innerHTML=link('grafo','<b class="seal">长城<br>计划</b> GREAT WALL','logo')+
 `<nav>${Object.entries(nav).map(([k,v])=>link(k,v,(page===k||page==='atlas'&&k==='grafo')?'current':'')).join('')}</nav><div class="tools">${btn('tv','▣ TV','',state.tv?'active':'')}${sel('person',members,state.person,'Participante ativo')}</div>`
}
function voteBox(id){
 return sel('vote:'+id,{'':'Remover voto',...scale},record(id)?vote(id):'pending','Voto em '+X[id].name.pt)
}
function add(id){return btn('plan',id in state.plan?'✓ Na lista':'+ Lista',id,id in state.plan?'active':'')}
function card(e){
 const sc=userScore(e.id), fav=isFavorite(e.id), must=isMustDo(e.id)
 return `<article class="card">${link('ficha/'+e.id,photo(e)+`<b class="code">${e.id}${sc!=null?' · '+sc+'/10':''}${fav?' ★':''}${must?' ◆':''}</b>`)}<section><small>${esc(R[e.region_id].name)} · ${esc(T[e.categories[0]])}</small>${link('ficha/'+e.id,`<h3>${esc(e.name.pt)}</h3>`)}<p>${esc(e.summary)}</p><div class="meta">${avail[e.visit.availability]} · ${e.duration_hours.recommended==null?'Duração em aberto':e.duration_hours.recommended+' h sugeridas'}</div><div class="row">${voteBox(e.id)}${add(e.id)}</div></section></article>`
}
const cards=rows=>rows.length?`<div class="cards ${list?'list':''}">${rows.map(card).join('')}</div>`:'<p>Nenhuma ficha encontrada com esses filtros.</p>'
function toolbar(){
 const f=(key,name,o)=>sel('f:'+key,{'':name,...o},filters[key]||'',name)
 return `<div class="toolbar"><input type="search" id="search" placeholder="Pesquisar nome, tema ou palavra…" aria-label="Pesquisar" value="${esc(filters.q)}">
 ${f('region','Região',titles(D.regions))}${f('city','Cidade',titles(D.cities))}${f('theme','Tema',T)}${f('vote','Voto',scale)}
 ${btn('reset','Limpar')}${page==='explorar'?btn('list',list?'Cartões':'Lista'):''}</div>
 <details ${filters.more?'open':''} id="more"><summary>Mais filtros e ordenação</summary><div class="toolbar">
 ${f('env','Ambiente',env)}${f('avail','Disponibilidade',avail)}${f('foreign','Estrangeiros',foreignAccess)}
 ${f('rated','Nota 1–10',{yes:'Com nota',no:'Sem nota','8plus':'Nota 8+','9plus':'Nota 9+'})}
 ${f('dur','Duração',{'?':'Sem duração',a2:'Até 2 h',a4:'Até 4 h',a8:'Até 8 h'})}
 ${f('depth','Profundidade cultural',{'?':'Sem avaliação',a3:'Média ou alta',a4:'Alta (4–5)'})}
 ${f('fav','Seleção',{yes:'No cenário ativo'})}
 ${f('sort','Ordem do atlas',{name:'Nome',time:'Duração',score_desc:'Maior nota',score_asc:'Menor nota'})}</div></details>`
}
function home(){
 const features=[X['HK-003'],X['SC-001'],X['HK-001'],X['SC-015']].filter(Boolean)
 const e=features[slide%features.length]||E[0]
 const countdown=Math.ceil((Date.parse(trip.departure||trip.start+'T00:00:00+08:00')-Date.now())/86400000)
 const done=mainRecords.filter(e=>e.research_status==='verified').length
 const stats=[[trip.start?days:'—','dias de viagem'],[mainRecords.length,'experiências'],[D.regions.length,'regiões'],[evaluatedCount(state.person),'avaliadas por '+members[state.person]]]
 return `<div class="hero">${photo(e,0,true)}<div class="shade"></div><section><small>中国 &nbsp; / &nbsp; China &nbsp; · &nbsp; ${trip.start?date(trip.start)+' — '+date(trip.end):'Atlas cultural'}</small>
 <h1>Great Wall<span lang="zh">长城计划</span></h1><p>Operação Grande Muralha</p>
 <div class="row">${link('grafo','Abrir Grafo de Conhecimento &nbsp; ↗','primary')}${link('descoberta','Modo Descoberta','ghost')}${link('conselho','Abrir conselho','ghost')}</div>
 </section><div class="slider">${btn('prev','←')}<span>0${slide+1} &nbsp; / &nbsp; 0${features.length}</span>${btn('next','→')}</div>${link('ficha/'+e.id,'⌖ &nbsp; '+esc(e.name.pt)+' &nbsp; ↗','location')}</div>
 <div class="stats">${stats.map(([n,label])=>`<div><strong>${n}</strong> ${esc(label)}</div>`).join('')}<small>${!trip.start?'Datas em aberto':countdown>0?'Faltam '+countdown+' dias '+(trip.departure?'para o embarque':'para a chegada'):'Período iniciado'}</small></div>
 <div class="heading"><h2>Regiões em foco</h2>${link('regioes','Todas as regiões ↗')}</div>${regions()}
 <section class="panel"><h2>Diário de pesquisa</h2><p>${done} de ${mainRecords.length} fichas principais verificadas por completo. ${E.length-mainRecords.length} subexperiência(s) em separado.</p>
 <h3>Próximas regiões</h3>${research.queue.slice(2).map(esc).join(' &nbsp; / &nbsp; ')||'Fila aberta para novas contribuições.'}<p>${link('pesquisa','Revisar pendências →')}</p></section>`
}
function regions(){
 return `<div class="regions">${D.regions.map((r,i)=>link('regioes/'+r.id,`${photo(X[r.cover])}<div class="shade"></div><section><small>${String(i+1).padStart(2,'0')} &nbsp; / &nbsp; ${mainRecords.filter(x=>x.region_id===r.id).length} experiências</small><h2>${esc(r.name)} <i>${esc(r.zh)}</i></h2></section><b>↗</b>`)).join('')}</div>`
}
const groups=()=>D.clusters.concat(state.groups)
function region(r){
 const rows=E.filter(e=>e.region_id===r.id),ids=rows.map(e=>e.id)
 const cities=D.cities.filter(c=>c.region_id===r.id)
 const themes=Object.entries(T).map(([k,n])=>[k,n,rows.filter(e=>e.categories.includes(k)).length]).filter(a=>a[2]).sort((a,b)=>b[2]-a[2])
 return `<div class="hero short">${photo(X[r.cover],0,true)}<div class="shade"></div><section><small>${esc(r.status)}</small><h1>${esc(r.name)} <i>${esc(r.zh)}</i></h1></section></div>${credit(X[r.cover].images[0])}
 <p class="lead">${esc(r.context)}</p>
 <div class="row">${cities.map(c=>link('cidade/'+c.id,esc(c.name),'chip')).join(' ')}</div>
 <div class="row">${btn('regionMap','Entrar na região →',r.id,'primary')}${btn('regionGraph','Explorar no grafo',r.id)}${btn('regionResearch','Pendências',r.id)}</div>
 <details><summary>Temas e conjuntos</summary>${themes.map(([k,n,l])=>btn('theme',esc(n)+' · '+l,k)).join(' ')}
 ${groups().filter(g=>g.members.some(id=>ids.includes(id))).map(groupPanel).join('')}</details>${cards(rows)}`
}
function cityPage(c){
 const rows=E.filter(e=>e.city_id===c.id||e.base_city_id===c.id)
 return summit(c.name,`${R[c.region_id]?.name||''} ${c.zh?'· '+c.zh:''} · ${rows.length} experiências`)+
 `<div class="row">${link('regioes/'+c.region_id,'← '+esc(R[c.region_id]?.name||'Região'),'chip')}${btn('enterTerritory','Entrar na localidade →',c.id,'primary')}${btn('filterCityGo','Explorar no grafo',c.id)}</div>`+cards(rows)
}
function themePage(tId){
 const rows=E.filter(e=>e.categories.includes(tId))
 return summit(T[tId]||tId,`${rows.length} experiências em ${new Set(rows.map(e=>e.region_id)).size} regiões`)+
 `<div class="row">${btn('filterThemeGo','Explorar no grafo',tId,'primary')}</div>`+cards(rows)
}
function ballot(e){
 const v=record(e.id), r=rating(e.id)
 return `<section class="panel"><h3>Avaliação de ${esc(members[state.person])}</h3>
  ${ratingWidget(e,false)}
  <hr>
  <form id="ballot" data-id="${e.id}">
   <small>Justificativa e voto categórico</small>
   ${sel('choice',scale,v?.vote||'pending','Classificação categórica')}
   <label>Justificativa<textarea name="reason">${esc(r?.reason||v?.reason||'')}</textarea></label>
   <label>Comentário<textarea name="comment">${esc(r?.comment||v?.comment||'')}</textarea></label>
   <div class="row"><button class="primary">Salvar avaliação</button>${btn('removeVote','Remover voto/nota',e.id)}</div>
  </form>
  <hr>${comparison(e)}</section>`
}
function comparison(e){
 return people.map(p=>{
  const v=record(e.id,p), r=rating(e.id,p), sc=r?.score
  const tags=[sc!=null?`Nota ${sc}/10`:null,r?.favorite?'★ Favorita':null,r?.must_do?'◆ Inegociável':null,r?.research_more?'🔍 Pesquisar+':null,r?.already_know?'✓ Já conheço':null].filter(Boolean)
  return `<p><b>${esc(members[p])}</b> · ${tags.length?tags.join(' · '):'Sem nota 1–10'} · <em>Voto: ${esc(scale[vote(e.id,p)])}</em>${(r?.reason||r?.comment||v?.reason||v?.comment)?`<br><span class="meta">${esc([r?.reason||v?.reason,r?.comment||v?.comment,v?.updated_at&&date(v.updated_at)].filter(Boolean).join(' · '))}</span>`:''}</p>`
 }).join('')
}
function detail(e){
 const id=e.id,v=e.visit,c=e.cost,h=e.duration_hours,coords=e.coordinates, pos=E.indexOf(e)
 const rel=D.relations.filter(r=>[r.origin,r.target].includes(id))
 const children=E.filter(x=>x.parent_id===id).map(x=>x.id)
 const next=E[(pos+1)%E.length]
 const conf=experienceConflicts(e,state.plan[id]??null)
 return `<div class="heading">${link('regioes/'+e.region_id,esc(R[e.region_id].name)+' / '+id)}${link('ficha/'+next.id,'Próxima ficha →')}</div>
 <h1>${esc(e.name.pt)} <i>${esc(e.name.zh)}</i></h1>
 <p>${[e.name.en,e.name.pinyin,C[e.city_id]?link('cidade/'+e.city_id,esc(C[e.city_id].name)):''].filter(Boolean).join(' · ')}</p>
 <div class="gallery">${e.images.length?e.images.map((im,i)=>`<figure>${btn('zoom',photo(e,i,i===0),id+':'+i)}<figcaption>${credit(im)}</figcaption></figure>`).join(''):photo(e)}</div>
 <div class="columns"><section>
 <div class="row">${add(id)}${btn('local','Grafo local',id,'primary')}${children.length?btn('enterTerritory','Explorar por dentro →',id,'primary'):''}${hasGeo(e)?btn('pin','Ver no mapa',id):''}</div>
 ${impactPreview(e)}
 ${conf.length?`<div class="alert-box warn"><strong>Sinalizadores operacionais</strong><p>${conf.map(x=>esc(x.text)).join(' · ')}</p></div>`:''}
 <p class="lead">${esc(e.summary)}</p>${e.categories.map(k=>link('tema/'+k,esc(T[k]),'chip')).join(' ')}
 ${[e.description,e.historical_context,e.why_visit!==e.summary&&e.why_visit,e.personal_relevance].filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')}
 ${e.highlights.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}
 <h2>Planejar a visita</h2>
 <p class="gold">${avail[v.availability]} · ${env[v.environment]} ${v.event_date?' · '+date(v.event_date):''}</p>
 <p>${esc(v.opening_hours||'Horários a verificar')} ${v.closed_days.length?' · Fecha: '+esc(v.closed_days.join(', ')):''} ${v.reservation_required===true?' · Reserva necessária':''} ${v.reservation_url?`<a target="_blank" rel="noopener" href="${esc(v.reservation_url)}">Informações oficiais ↗</a>`:''}</p>
 <p>Acesso de estrangeiros · <b>${foreignAccess[v.foreign_visitor_access]}</b></p>
 <p>Base sugerida · ${esc(C[e.base_city_id]?.name||'A definir')}<br>${hasGeo(e)?`Referência WGS84 · ${coords.latitude}, ${coords.longitude}`:'Localização WGS84 a verificar'}</p>
 <p>Visita em horas · mínima ${h.minimum??'—'} / sugerida ${h.recommended??'—'} / aprofundada ${h.deep_dive??'—'}<br>Deslocamento · ${e.time_hours.travel??'—'} h &nbsp; Espera · ${e.time_hours.waiting??'—'} h &nbsp; Total · ${e.time_hours.total??'—'} h</p>
 ${effortDisplay(e)}
 <p>Custo · ${c.minimum==null&&c.maximum==null?'A pesquisar':c.currency+' '+(c.minimum??'—')+' a '+(c.maximum??'—')+' · '+date(c.verified_at)}</p>
 ${[...e.notes,...v.seasonality].map(x=>'<p class="gold">'+esc(x)+'</p>').join('')}
 <h2>Conexões</h2>${chips([e.parent_id,...children].filter(Boolean))}
 ${rel.map(r=>{const fam=REL_FAMILY_META[relFamily(r.kind)];return `<p><span class="dot" style="background:${fam.color}"></span> <b>${esc(REL_KIND_LABELS[r.kind]||r.kind)}:</b> ${esc(r.note)} ${chips([r.origin===id?r.target:r.origin])}</p>`}).join('')}
 ${groups().filter(g=>g.members.includes(id)).map(groupPanel).join('')}
 <h2>Fontes e pendências</h2><p>${e.research_status==='verified'?'Verificada':'Pesquisa parcial'} · Última revisão operacional · ${date(e.last_verified)}</p>
 ${e.sources.map(s=>`<p>${s.url?`<a target="_blank" rel="noopener" href="${esc(s.url)}">${esc(s.title)} ↗</a>`:esc(s.title)} · ${esc(s.publisher)} · ${esc(s.supports.join(', '))} ${s.accessed_at?date(s.accessed_at):''}</p>`).join('')}
 <p>${issues(e).map(k=>flags[k]).join(' · ')||'Sem pendências operacionais.'}</p></section>${ballot(e)}</div>`
}
function council(){
 const rows=E.filter(e=>{
  if(!councilFilter)return true
  if(councilFilter==='different')return diverges(e.id)
  if(councilFilter==='unrated')return userScore(e.id)==null
  if(councilFilter==='star')return isFavorite(e.id)
  if(councilFilter==='must')return isMustDo(e.id)
  if(councilFilter==='researchMore')return isResearchMore(e.id)
  if(councilFilter==='alreadyKnow')return isAlreadyKnow(e.id)
  if(councilFilter==='8plus')return (userScore(e.id)??0)>=8
  return vote(e.id)===councilFilter
 })
 return summit('Conselho','Notas individuais de 1 a 10, sinalizadores e votos categóricos preservados por participante.')+
 `<div class="row">${people.map(p=>btn('person',`${esc(members[p])} · ${ratedCount(p)} notas · ${voted(p)} votos / ${mainRecords.length}`,p,state.person===p?'active':'')).join('')}</div>
 <div class="toolbar">${sel('council',{'':'Todos os registros',unrated:'Sem nota 1–10',different:'Divergências entre participantes',star:'★ Favoritos',must:'◆ Inegociáveis',researchMore:'🔍 Quero pesquisar mais',alreadyKnow:'✓ Já conheço','8plus':'Nota 8+',...scale},councilFilter,'Filtrar conselho')}
 ${btn('export','Exportar votos ('+Object.keys(state.changes).length+')')}${btn('import','Importar votos')}
 ${btn('exportWorkspace','Exportar pacote completo','','primary')}${btn('importWorkspace','Importar pacote completo')}
 <input id="votes" type="file" accept=".json" hidden><input id="workspaceFile" type="file" accept=".json" hidden></div>
 <p>Votos categóricos antigos são preservados sem conversão arbitrária em nota. Tudo fica salvo localmente; exporte o pacote completo para backup entre dispositivos.</p>
 ${rows.length?`<div class="heading"><h3>${rows.length} fichas</h3>${link('descoberta','Avaliar no Modo Descoberta →')}</div>`:'<p>Nenhuma ficha nesse filtro.</p>'}
 ${rows.slice(0,250).map(e=>{
  const st=scoreStats(e.id), curSc=userScore(e.id)
  return `<article class="voteRow">
   <div>${link('ficha/'+e.id,esc(e.name.pt)+' ↗')}<div class="meta">${esc(R[e.region_id]?.name)} · ${st.count?`Média ${st.avg.toFixed(1)} (${st.min}–${st.max})`:'Sem notas'} ${isFavorite(e.id)?'★':''} ${isMustDo(e.id)?'◆':''}</div></div>
   ${people.map(p=>{
    const sc=userScore(e.id,p), r=rating(e.id,p), vt=vote(e.id,p)
    return `<span><small>${esc(members[p])}</small><br>${p===state.person?
     `<div class="inline-eval">${sel('score:'+e.id,{'':'Nota —',...Object.fromEntries(Array.from({length:10},(_,i)=>[String(i+1),String(i+1)]))},curSc??'','Nota de '+e.name.pt)}${voteBox(e.id)}</div>`:
     `<b>${sc!=null?sc+'/10':'—'}</b> ${r?.favorite?'★':''}${r?.must_do?'◆':''}<br><span class="meta">${esc(scale[vt])}</span>`}</span>`
   }).join('')}
  </article>`
 }).join('')}
 ${rows.length>250?`<p class="meta">Exibindo os primeiros 250 de ${rows.length} registros. Use o filtro ou o Modo Descoberta para navegar os demais.</p>`:''}`
}
function groupPanel(g){
 return `<details><summary>${esc(g.name)} · ${kind[g.kind]} (${g.members.length})</summary>${chips(g.members)}</details>`
}
function clusters(){
 return summit('Conjuntos','Hipóteses de combinação. Verifique tempos e deslocamentos antes de reservar um dia.')+
 `<form id="group" class="panel"><h3>Criar com a lista do cenário ativo (${Object.keys(state.plan).length})</h3><div class="toolbar"><input name="name" required placeholder="Nome do conjunto">${sel('kind',kind,'geographic','Tipo de conjunto')}<button>Criar conjunto local</button></div>${link('grafo','Selecionar no grafo →')}</form>`+
 state.groups.map(g=>groupPanel(g)+btn('delGroup','Excluir conjunto local',g.id)).join('')+D.clusters.map(groupPanel).join('')
}
function researchPage(){
 const rows=E.filter(e=>!arg||e.region_id===arg)
 return summit('Pesquisa',arg?'Pendências de '+R[arg].name:'O que ainda precisamos confirmar antes da viagem.')+
 `${arg?link('pesquisa','Todas as regiões'):''}<div class="toolbar">${Object.entries(flags).map(([k,n])=>btn('issue',n+' · '+rows.filter(e=>issues(e).includes(k)).length,k,k===researchFilter?'active':'')).join('')}</div>
 <section class="panel"><h3>${flags[researchFilter]}</h3>${chips(rows.filter(e=>issues(e).includes(researchFilter)).map(e=>e.id))||'Sem pendências.'}</section>
 <h2>Ordem de pesquisa</h2><ol>${research.queue.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol>
 <details><summary>Fila adicional · ${research.backlog.length}</summary>${research.backlog.map(esc).join(' · ')}</details>
 <details><summary>Objetivos transversais · ${research.goals.length}</summary>${research.goals.map(g=>`<p>${esc(g.name)} ${chips(g.members)}</p>`).join('')}</details>
 <h2>Calendário e logística</h2>${trip.events.map(x=>`<p>${date(x.date)} · ${esc(x.name)} · ${esc(x.status)} · ${esc(x.source)}</p>`).join('')}
 <p>Possíveis bases em Hong Kong · ${research.bases.map(esc).join(' · ')}</p><p>${research.hypotheses.map(esc).join(' ')}</p>`
}
let showScenarioCompare=false
function plan(){
 const sc=activeScenario()
 const a=analyzeScenario(state.plan)
 const items=a.items
 const totals=a.costLines.map(x=>`${x.currency} ${x.min} – ${x.max}`+(x.brlMin!=null&&x.currency!=='BRL'?` (R$ ${x.brlMin.toFixed(2)} – ${x.brlMax.toFixed(2)} em ${date(x.rateDate)})`:''))
 const options=Object.fromEntries(Array.from({length:days},(_,i)=>[i+1,'Dia '+(i+1)+' · '+(trip.start?date(tripDayIso(i+1)):'livre')]))
 const b=state.budget
 const cmp=showScenarioCompare?compareScenarios():[]
 return summit('Planejamento & Cenários',!trip.start?'Rascunho sem datas · 30 posições disponíveis.':days+' dias · '+(days-1)+' noites · '+Math.max(0,days-2)+' dias inteiros. Chegada e saída parciais.')+
 `<div class="panel scenario-bar">
  <div class="toolbar">
   ${sel('scenario',Object.fromEntries(state.scenarios.map(s=>[s.id,`${s.name} (${Object.keys(s.items).length})`])),sc.id,'Cenário ativo')}
   ${btn('newScenario','＋ Novo cenário')}
   ${btn('dupScenario','⧉ Duplicar cenário')}
   ${btn('renScenario','✎ Renomear')}
   ${state.scenarios.length>1?btn('delScenario','✕ Excluir cenário'):''}
   ${btn('toggleCompare',showScenarioCompare?'Ocultar comparação':'⚖ Comparar cenários ('+state.scenarios.length+')','',showScenarioCompare?'active':'')}
   ${btn('exportPlan','Exportar seleção (JSON)')}
   ${link('grafo','Explorar no grafo','primary')}
  </div>
  ${showScenarioCompare?`<div class="compare-wrap"><h3>Comparação de cenários (sem escolha automática)</h3>
   <div class="table-scroll"><table class="cmp-table">
    <thead><tr><th>Cenário</th><th>Fichas</th><th>Duração sugerida</th><th>Custos conhecidos</th><th>Regiões / Cidades</th><th>Cobertura favoritos</th><th>Temas</th><th>Conflitos / Lacunas</th><th>Nota média</th></tr></thead>
    <tbody>${cmp.map(({scenario:s,stats:st})=>`<tr class="${s.id===sc.id?'active-row':''}">
     <td><b>${esc(s.name)}</b>${s.id===sc.id?' <small>(ativo)</small>':''}</td>
     <td>${st.items.length} (${st.counted.length} princ.)</td>
     <td>${st.hoursRec} h <span class="meta">(${st.missingDur}?)</span></td>
     <td>${st.costLines.map(x=>`${x.currency} ${x.min}–${x.max}`).join('<br>')||'—'}</td>
     <td>${st.regionCount} reg · ${st.cityCount} cid · ${st.regionTransitions} trans.</td>
     <td>${st.covFav}/${st.totalFav} ★ · ${st.covMust}/${st.totalMust} ◆</td>
     <td>${st.themesCount}</td>
     <td>${st.conflicts.length} confl. · ${st.gaps.total} c/ lacunas</td>
     <td>${st.avgScore!=null?st.avgScore.toFixed(1):'—'}</td>
    </tr>`).join('')}</tbody>
   </table></div></div>`:''}
 </div>
 <div class="plan-metrics">
  <section class="panel"><h3>Resumo do cenário · ${esc(sc.name)}</h3>
   <p><b>${items.length} fichas</b> (${a.counted.length} contabilizadas${a.coveredChildren.length?`, ${a.coveredChildren.length} subexperiências já cobertas pelo item principal`:''}).</p>
   <p>Duração sugerida conhecida · <b>${a.counted.some(e=>e.duration_hours.recommended!=null)?a.hoursRec+' h':'—'}</b> (mín. ${a.hoursMin} h · aprof. ${a.hoursDeep} h) · ${a.missingDur} sem duração.</p>
   <p>Custos conhecidos · <b>${totals.join(' / ')||'—'}</b>${a.brlTotal&&a.brlTotal.complete?` · Total em BRL: R$ ${a.brlTotal.min.toFixed(2)} – ${a.brlTotal.max.toFixed(2)}`:''} · ${a.missingCostCount} sem faixa completa.</p>
   <p>Geografia · <b>${a.regionCount}</b> regiões · <b>${a.cityCount}</b> cidades · ${a.regionTransitions} transições entre regiões nos dias alocados. <em>Tempos de transporte não são estimados sem fonte.</em></p>
   <p>Prioridades · ${a.priorityDist.must} ◆ inegociáveis · ${a.priorityDist.fav} ★ favoritos · ${a.priorityDist.high} notas 8+ · Cobertura de favoritos: ${a.covFav}/${a.totalFav}.</p>
   <p>Lacunas de informação · ${a.gaps.total} itens com pendências (${a.gaps.duration} duração, ${a.gaps.cost} custo, ${a.gaps.hours} horário, ${a.gaps.geo} WGS84, ${a.gaps.foreign} estrangeiros).</p>
  </section>
  <section class="panel"><h3>Alertas logísticos e dispersão</h3>
   ${a.conflicts.length?a.conflicts.map(c=>`<p class="warn-text"><b>${esc(c.name)}</b>: ${esc(c.text)}</p>`).join(''):'<p class="jade">Nenhum conflito de calendário ou restrição detectado nos itens atuais.</p>'}
   ${a.isolated.length?`<p class="gold"><b>Dispersão geográfica (${a.isolated.length}):</b> ${a.isolated.map(x=>`${esc(x.name)} (${esc(x.region)}${x.nearestKm!=null?`, ~${x.nearestKm} km em linha reta do ponto mais próximo`:''})`).join(' · ')}</p>`:''}
   <details><summary>Agrupamento geográfico por região (${a.regionCount})</summary>
    ${Object.entries(a.byRegion).map(([rId,list])=>`<p><b>${esc(R[rId]?.name||rId)} (${list.length}):</b> ${list.map(e=>esc(e.name.pt)).join(', ')}</p>`).join('')}
   </details>
  </section>
 </div>
 ${items.map(e=>{
  const conf=experienceConflicts(e,state.plan[e.id]??null)
  return `<div class="planRow">
   <div>${link('ficha/'+e.id,esc(e.name.pt))} <span class="meta">· ${esc(R[e.region_id]?.name)} · ${avail[e.visit.availability]} · ${e.duration_hours.recommended!=null?e.duration_hours.recommended+' h':'?'}</span>${conf.length?`<div class="warn-text">${conf.map(x=>esc(x.text)).join(' · ')}</div>`:''}</div>
   ${sel('day:'+e.id,{'':'Sem dia',...options},state.plan[e.id]??'','Dia de '+e.name.pt)} ${btn('plan','Remover',e.id)}
  </div>`
 }).join('')}
 <details><summary>Orçamento terrestre e câmbio manual</summary><form id="money"><p>Faixa em reais, sem voos internacionais</p><input type="number" min="0" step=".01" name="min" placeholder="Mínimo" value="${b.minimum??''}"> <input type="number" min="0" step=".01" name="max" placeholder="Máximo" value="${b.maximum??''}">
 ${['HKD','CNY','MOP'].map(c=>{const r=state.rates.find(x=>x.currency===c);return `<p>1 ${c} em reais <input type="number" step="any" min="0" name="${c}" value="${r?.brl??''}"> <input type="date" name="date${c}" value="${r?.date||''}"></p>`}).join('')}<button>Salvar parâmetros</button></form></details>
 ${trip.flights.length?`<h2>${esc(trip.carrier)} · via ${esc(trip.connection)}</h2>${trip.flights.map(f=>`<p>${esc(f.place)} · ${date(f.time)} às ${f.time.slice(11,16)} locais</p>`).join('')}`:''}`
}
function mapView(rows){
 renderSynchronizedMap('results')
}

