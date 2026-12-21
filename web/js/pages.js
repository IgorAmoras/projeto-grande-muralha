function home(){
 const features=[X['HK-003'],X['SC-001'],X['HK-001'],X['SC-015']].filter(Boolean)
 const e=features[slide%features.length]||E[0]
 const countdown=Math.ceil((Date.parse(trip.departure||trip.start+'T00:00:00+08:00')-Date.now())/86400000)
 const done=mainRecords.filter(e=>e.research_status==='verified').length
 const stats=[[trip.start?days:'—','dias de viagem'],[mainRecords.length,'experiências'],[D.regions.length,'regiões'],[voted(state.person),'avaliadas por '+members[state.person]]]
 return `<div class="hero">${photo(e,0,true)}<div class="shade"></div><section><small>中国 &nbsp; / &nbsp; China &nbsp; · &nbsp; ${trip.start?date(trip.start)+' — '+date(trip.end):'Atlas cultural'}</small>
 <h1>Great Wall<span lang="zh">长城计划</span></h1><p>Operação Grande Muralha</p>
 <div class="row">${link('explorar','Explorar o atlas &nbsp; ↗','primary')}${link('conselho','Abrir conselho','ghost')}</div>
 </section><div class="slider">${btn('prev','←')}<span>0${slide+1} &nbsp; / &nbsp; 0${features.length}</span>${btn('next','→')}</div>${link('ficha/'+e.id,'⌖ &nbsp; '+esc(e.name.pt)+' &nbsp; ↗','location')}</div>
 <div class="stats">${stats.map(([n,label])=>`<div><strong>${n}</strong> ${esc(label)}</div>`).join('')}<small>${!trip.start?'Datas em aberto':countdown>0?'Faltam '+countdown+' dias '+(trip.departure?'para o embarque':'para a chegada'):'Período iniciado'}</small></div>
 <div class="heading"><h2>Regiões em foco</h2>${link('regioes','Todas as regiões ↗')}</div>${regions()}
 <section class="panel"><h2>Diário de pesquisa</h2><p>${done} de ${mainRecords.length} fichas principais verificadas por completo. ${E.length-mainRecords.length} subexperiência(s) em separado.</p>
 <h3>Próximas regiões</h3>${research.queue.slice(2).map(esc).join(' &nbsp; / &nbsp; ')||'Fila aberta para novas contribuições.'}<p>${link('pesquisa','Revisar pendências →')}</p></section>`
}
function regions(){
 return `<div class="regions">${D.regions.map((r,i)=>link('regioes/'+r.id,`${photo(X[r.cover])}<div class="shade"></div><section><small>0${i+1} &nbsp; / &nbsp; ${mainRecords.filter(x=>x.region_id===r.id).length} experiências</small><h2>${esc(r.name)} <i>${esc(r.zh)}</i></h2></section><b>↗</b>`)).join('')}</div>`
}
const groups=()=>D.clusters.concat(state.groups)
function region(r){
 const rows=E.filter(e=>e.region_id===r.id),ids=rows.map(e=>e.id)
 const themes=Object.entries(T).map(([k,n])=>[k,n,rows.filter(e=>e.categories.includes(k)).length]).filter(a=>a[2]).sort((a,b)=>b[2]-a[2])
 return `<div class="hero short">${photo(X[r.cover],0,true)}<div class="shade"></div><section><small>${esc(r.status)}</small><h1>${esc(r.name)} <i>${esc(r.zh)}</i></h1></section></div>${credit(X[r.cover].images[0])}
 <p class="lead">${esc(r.context)}</p><p>${D.cities.filter(c=>c.region_id===r.id).map(c=>esc(c.name)).join(' · ')}</p>
 <div class="row">${btn('regionMap','Ver no mapa',r.id,'primary')}${btn('regionResearch','Pendências',r.id)}</div>
 <details><summary>Temas e conjuntos</summary>${themes.map(([k,n,l])=>btn('theme',esc(n)+' · '+l,k)).join(' ')}
 ${groups().filter(g=>g.members.some(id=>ids.includes(id))).map(groupPanel).join('')}</details>${cards(rows)}`
}
function ballot(e){
 const v=record(e.id)
 return `<section class="panel"><h3>Voto de ${esc(members[state.person])}</h3><form id="ballot" data-id="${e.id}">
 ${sel('choice',scale,v?.vote||'pending','Classificação')}
 <label>Justificativa<textarea name="reason">${esc(v?.reason)}</textarea></label><label>Comentário<textarea name="comment">${esc(v?.comment)}</textarea></label>
 <div class="row"><button class="primary">Registrar voto</button>${btn('removeVote','Remover',e.id)}</div></form>
 <hr>${comparison(e)}</section>`
}
function comparison(e){
 return people.map(p=>{const v=record(e.id,p);return `<p><b>${esc(members[p])}</b> · ${esc(scale[vote(e.id,p)])}${v?`<br><span class="meta">${esc([v.reason,v.comment,v.source,v.updated_at&&date(v.updated_at)].filter(Boolean).join(' · '))}</span>`:''}</p>`}).join('')
}
function detail(e){
 const id=e.id,v=e.visit,c=e.cost,h=e.duration_hours,coords=e.coordinates, pos=E.indexOf(e)
 const rel=D.relations.filter(r=>[r.origin,r.target].includes(id))
 const children=E.filter(x=>x.parent_id===id).map(x=>x.id)
 const next=E[(pos+1)%E.length]
 return `<div class="heading">${link('regioes/'+e.region_id,esc(R[e.region_id].name)+' / '+id)}${link('ficha/'+next.id,'Próxima ficha →')}</div>
 <h1>${esc(e.name.pt)} <i>${esc(e.name.zh)}</i></h1>
 <p>${[e.name.en,e.name.pinyin,C[e.city_id]?.name].filter(Boolean).map(esc).join(' · ')}</p>
 <div class="gallery">${e.images.length?e.images.map((im,i)=>`<figure>${btn('zoom',photo(e,i,i===0),id+':'+i)}<figcaption>${credit(im)}</figcaption></figure>`).join(''):photo(e)}</div>
 <div class="columns"><section>
 <div class="row">${add(id)}${btn('local','Grafo local',id)}${hasGeo(e)?btn('pin','Localizar',id):''}</div>
 <p class="lead">${esc(e.summary)}</p>${e.categories.map(k=>btn('theme',esc(T[k]),k,'chip')).join(' ')}
 ${[e.description,e.historical_context,e.why_visit!==e.summary&&e.why_visit,e.personal_relevance].filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')}
 ${e.highlights.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}
 <h2>Planejar a visita</h2>
 <p class="gold">${avail[v.availability]} · ${env[v.environment]} ${v.event_date?' · '+date(v.event_date):''}</p>
 <p>${esc(v.opening_hours||'Horários a verificar')} ${v.reservation_required===true?' · Reserva necessária':''} ${v.reservation_url?`<a href="${esc(v.reservation_url)}">Informações oficiais ↗</a>`:''}</p>
 <p>Base sugerida · ${esc(C[e.base_city_id]?.name||'A definir')}<br>${hasGeo(e)?`Referência WGS84 · ${coords.latitude}, ${coords.longitude}`:'Localização a verificar'}</p>
 <p>Visita em horas · mínima ${h.minimum??'—'} / sugerida ${h.recommended??'—'} / aprofundada ${h.deep_dive??'—'}<br>Deslocamento · ${e.time_hours.travel??'—'} h &nbsp; Espera · ${e.time_hours.waiting??'—'} h &nbsp; Total · ${e.time_hours.total??'—'} h</p>
 <p>Custo · ${c.minimum==null&&c.maximum==null?'A pesquisar':c.currency+' '+(c.minimum??'—')+' a '+(c.maximum??'—')+' · '+date(c.verified_at)}</p>
 ${[...e.notes,...v.seasonality].map(x=>'<p class="gold">'+esc(x)+'</p>').join('')}
 <h2>Conexões</h2>${chips([e.parent_id,...children].filter(Boolean))}
 ${rel.map(r=>`<p>${esc(r.note)} ${chips([r.origin===id?r.target:r.origin])}</p>`).join('')}
 ${groups().filter(g=>g.members.includes(id)).map(groupPanel).join('')}
 <h2>Fontes e pendências</h2><p>${e.research_status==='verified'?'Verificada':'Pesquisa parcial'} · Última revisão operacional · ${date(e.last_verified)}</p>
 ${e.sources.map(s=>`<p>${s.url?`<a target="_blank" rel="noopener" href="${esc(s.url)}">${esc(s.title)} ↗</a>`:esc(s.title)} · ${esc(s.publisher)} · ${esc(s.supports.join(', '))} ${s.accessed_at?date(s.accessed_at):''}</p>`).join('')}
 <p>${issues(e).map(k=>flags[k]).join(' · ')}</p></section>${ballot(e)}</div>`
}
function council(){
 const rows=E.filter(e=>!councilFilter||(councilFilter==='different'?diverges(e.id):vote(e.id)===councilFilter))
 return summit('Conselho','Decisões por participante. A contagem considera apenas as experiências principais.')+
 `<div class="row">${people.map(p=>btn('person',esc(members[p])+' · '+voted(p)+' / '+mainRecords.length,p,state.person===p?'active':'')).join('')}</div>
 <div class="toolbar">${sel('council',{'':'Todos os votos',different:'Divergências',...scale},councilFilter,'Filtrar conselho')}
 ${btn('export','Exportar alterações ('+Object.keys(state.changes).length+')')}${btn('import','Importar votos')}<input id="votes" type="file" accept=".json" hidden></div>
 <p>Os votos ficam neste navegador. Exporte o JSON antes de mudar de dispositivo.</p>
 ${rows.length?`<div class="heading"><h3>${rows.length} fichas</h3>${link('ficha/'+rows[0].id,'Começar pelas fichas →')}</div>`:'Não há votos nesse filtro.'}
 ${rows.map(e=>`<article class="voteRow">${link('ficha/'+e.id,esc(e.name.pt)+' ↗')}${people.map(p=>`<span><small>${esc(members[p])}</small><br>${p===state.person?voteBox(e.id):esc(scale[vote(e.id,p)])}</span>`).join('')}</article>`).join('')}`
}
function groupPanel(g){
 return `<details><summary>${esc(g.name)} · ${kind[g.kind]} (${g.members.length})</summary>${chips(g.members)}</details>`
}
function clusters(){
 return summit('Conjuntos','Hipóteses de combinação. Verifique tempos e deslocamentos antes de reservar um dia.')+
 `<form id="group" class="panel"><h3>Criar com a lista candidata (${Object.keys(state.plan).length})</h3><div class="toolbar"><input name="name" required placeholder="Nome do conjunto">${sel('kind',kind,'geographic','Tipo de conjunto')}<button>Criar conjunto local</button></div>${link('explorar','Selecionar no atlas →')}</form>`+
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
function plan(){
 const items=E.filter(e=>e.id in state.plan).sort((a,b)=>(state.plan[a.id]??999)-(state.plan[b.id]??999))
 const counted=items.filter(e=>{let p=e.parent_id;while(p){if(p in state.plan)return false;p=X[p].parent_id}return true})
 const timed=counted.filter(e=>e.duration_hours.recommended!=null), costs={}, known=counted.filter(e=>e.cost.minimum!=null&&e.cost.maximum!=null)
 known.forEach(({cost:c})=>{const a=costs[c.currency]??=[0,0];a[0]+=c.minimum;a[1]+=c.maximum})
 const totals=Object.entries(costs).map(([c,[a,b]])=>{
 const rate=state.rates.find(r=>r.currency===c)
 return c+' '+a+' – '+b+(rate?` (R$ ${(a*rate.brl).toFixed(2)} – ${(b*rate.brl).toFixed(2)} em ${date(rate.date)})`:'')
 })
 const options=Object.fromEntries(Array.from({length:days},(_,i)=>[i+1,'Dia '+(i+1)+' · '+(trip.start?date(new Date(Date.parse(trip.start)+i*86400000).toISOString()):'livre')]))
 const b=state.budget
 return summit('Lista candidata',!trip.start?'Rascunho sem datas · 30 posições disponíveis.':days+' dias · '+(days-1)+' noites · '+Math.max(0,days-2)+' dias inteiros. Chegada e saída parciais.')+
 `<div class="row">${link('explorar','Adicionar experiências','primary')}${btn('exportPlan','Exportar seleção')}</div>
 <section class="panel"><h3>${items.length} fichas na lista</h3><p>Horas sugeridas conhecidas · ${timed.length?timed.reduce((s,e)=>s+e.duration_hours.recommended,0)+' h':'—'} · ${counted.length-timed.length} sem duração</p>
 <p>Custos parciais · ${totals.join(' / ')||'—'} · ${counted.length-known.length} sem faixa completa</p><p>Sem esperas ou deslocamentos. Subexperiências com o item principal selecionado ficam fora das somas.</p></section>
 ${items.map(e=>`<div class="planRow">${link('ficha/'+e.id,esc(e.name.pt))} ${avail[e.visit.availability]} ${sel('day:'+e.id,{'':'Sem dia',...options},state.plan[e.id]??'','Dia de '+e.name.pt)} ${btn('plan','Remover',e.id)}</div>`).join('')}
 <details><summary>Orçamento terrestre e câmbio manual</summary><form id="money"><p>Faixa em reais, sem voos internacionais</p><input type="number" min="0" step=".01" name="min" placeholder="Mínimo" value="${b.minimum??''}"> <input type="number" min="0" step=".01" name="max" placeholder="Máximo" value="${b.maximum??''}">
 ${['HKD','CNY','MOP'].map(c=>{const r=state.rates.find(x=>x.currency===c);return `<p>1 ${c} em reais <input type="number" step="any" min="0" name="${c}" value="${r?.brl??''}"> <input type="date" name="date${c}" value="${r?.date||''}"></p>`}).join('')}<button>Salvar parâmetros</button></form></details>
 ${trip.flights.length?`<h2>${esc(trip.carrier)} · via ${esc(trip.connection)}</h2>${trip.flights.map(f=>`<p>${esc(f.place)} · ${date(f.time)} às ${f.time.slice(11,16)} locais</p>`).join('')}`:''}`
}
