// Testes das funções puras e dos templates sem baixar fotos nem iniciar navegador.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/portable.html','utf8')
const data=html.match(/type="application\/json">([\s\S]*?)<\/script>/)[1]
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length,2)
new vm.Script(scripts[0][1])
let cache={}
const noop=()=>{};const mkEl=()=>({classList:{toggle:noop,add:noop,remove:noop},style:{},setAttribute:noop,innerHTML:'',textContent:''})
const ctx={console,assert,location:{hash:''},setTimeout(){},clearTimeout(){},localStorage:{setItem(k,v){cache[k]=v},getItem(k){return cache[k]}},document:{querySelector(k){return k==='#data'?{textContent:data}:k==='main'||k==='header'||k==='dialog'||k==='#toast'?mkEl():null},querySelectorAll(){return []},getElementById(){return null},addEventListener(){},documentElement:{classList:{toggle:noop}}},window:{addEventListener(){},devicePixelRatio:1}}
vm.runInNewContext(scripts[1][1]+`
assert.equal(matches().length,726)
assert.equal(D.regions.length,33)
assert.equal(E.filter(hasGeo).length,713)
assert.equal(E.reduce((n,e)=>n+e.images.length,0),2687)
assert.equal(E.filter(e=>e.images.length).length,659)
assert.equal(E.filter(e=>!hasGeo(e)).length,13)
assert.equal(E.filter(e=>Object.values(e.duration_hours).every(v=>v!=null)).length,726)
assert.equal(E.filter(e=>Object.values(e.effort).every(v=>v!=null)).length,726)
assert.equal(matches().length,D.experiences.length)
filters={region:'SC'};assert.equal(matches().length,D.experiences.filter(e=>e.region_id==='SC').length)
filters={q:'三星堆'};assert.ok(matches().some(e=>e.id==='SC-001'))
filters={q:'opera de sichuan'};assert.ok(matches().some(e=>e.id==='SC-019'))
filters={vote:'rejected'};assert.equal(matches().length,0)
filters={dur:'a8'};assert.ok(matches().some(e=>e.id==='SC-001'))
filters={};assert.ok(cards(matches()).includes('Victoria Peak'))
for(const e of E)assert.ok(detail(e).includes(esc(e.name.pt)))
for(const r of D.regions)assert.ok(region(r).includes(r.zh))
assert.ok(graphPage().includes('graph-canvas'))
assert.ok(graphNodes().length>100)
assert.ok(clusters().includes('Jianchuan'))
assert.ok(researchPage().includes('Calendário'))
assert.ok(council().includes('Convidado'))

// Atlas local: a contenção territorial não depende das conexões temáticas.
assert.deepEqual(territoryTrail('FJ'),['FJ'])
assert.deepEqual(territoryTrail('xiamen'),['FJ','xiamen'])
assert.deepEqual(territoryTrail('HK-022'),['HK','hong-kong','HK-003','HK-022'])
for(const r of D.regions){
 assert.deepEqual(territoryRows(r.id,E).map(e=>e.id),E.filter(e=>e.region_id===r.id).map(e=>e.id))
}
for(const c of D.cities){
 assert.deepEqual(territoryRows(c.id,E).map(e=>e.id),E.filter(e=>e.city_id===c.id).map(e=>e.id))
}
assert.ok(territoryRows('HK-003').some(e=>e.id==='HK-022'))
assert.ok(!territoryRows('HK-003').some(e=>e.region_id!=='HK'))
filters={region:'SC',city:'chengdu'}
assert.equal(territoryRows('FJ').length,E.filter(e=>e.region_id==='FJ').length)
filters={q:'HK-022'}
assert.equal(territoryRows('HK-003').length,1)
filters={}
assert.ok(contextualRegionPanel(R.FJ).includes('Entrar na região'))
assert.ok(contextualCityPanel(C['hong-kong']).includes('Entrar na localidade'))
assert.ok(contextualExperiencePanel(X['HK-003']).includes('Explorar por dentro'))
assert.ok(territoryEntry(X['HK-022']).includes('Parte de'))


// Votos categóricos + preservação histórica + reconciliação
editVote('SC-001','approved','motivo','teste')
assert.equal(vote('SC-001'),'approved')
assert.equal(userScore('SC-001'),null) // voto antigo não é convertido em nota arbitrária
assert.equal(vote('SC-001',people[2]),'pending')
assert.equal(vote('SC-001',people[1]),'pending')
const pkg={version:1,changes:Object.values(state.changes)}
state.changes={}
reconcile(pkg);assert.equal(vote('SC-001'),'approved')
editVote('SC-001','conditional')
assert.throws(()=>reconcile(pkg))
editVote('SC-001',null);assert.equal(vote('SC-001'),'pending')

// Preferências 1–10 e sinalizadores independentes
setRating('SC-001',{score:10,favorite:true,must_do:true,research_more:false})
assert.equal(userScore('SC-001'),10)
assert.equal(isFavorite('SC-001'),true)
assert.equal(isMustDo('SC-001'),true)
setRating('HK-003',{score:9,already_know:true})
filters={star:true};assert.deepEqual(matches().map(e=>e.id),['SC-001'])
filters={rated:'9plus'};assert.equal(matches().length,2)
filters={}

// Separação interesse pessoal x conflito logístico (sem reduzir nota)
const unavailExp=E.find(e=>e.visit.availability==='unavailable'||e.visit.foreign_visitor_access==='restricted')
if(unavailExp){
 setRating(unavailExp.id,{score:10,favorite:true})
 assert.equal(userScore(unavailExp.id),10)
 assert.ok(experienceConflicts(unavailExp).length>0)
 assert.ok(ratingWidget(unavailExp).includes('Atenção logística'))
 clearRating(unavailExp.id)
}

// Modo Descoberta e Desfazer
discoverState.statusFilter='all';discoverState.region='SC';buildDiscoverQueue(true)
assert.ok(discoverState.queue.length>0)
const firstDisc=discoverState.queue[0]
discoverAction('score',8)
assert.equal(userScore(firstDisc),8)
undoDiscover()
assert.equal(discoverState.index,0)

// Planejamento: sem dupla contagem de pai/filho, conflitos de calendário, isolamento e cenários
state.plan={'SC-001':1,'HK-004':2,'HK-003':3,'HK-022':3}
assert.ok(plan().includes('6 h'));assert.ok(plan().includes('HKD 4 – 6.5'))
const scAnalysis=analyzeScenario(state.plan)
assert.ok(scAnalysis.coveredChildren.some(x=>x.child.id==='HK-022'&&x.parent.id==='HK-003'))
assert.ok(scAnalysis.isolated.some(x=>x.id==='SC-001'))
const imp=incrementalImpact('SC-002',state.plan)
assert.equal(imp.newRegion,false)

// Conflito de calendário com trip.start temporário
const prevStart=trip.start, prevEnd=trip.end
trip.start='2027-02-01';trip.end='2027-02-15'
const evExp=E.find(e=>e.visit.event_date==='2027-02-07')
if(evExp){
 assert.ok(experienceConflicts(evExp,1).some(c=>c.text.includes('diferente do Dia 1')))
 assert.equal(experienceConflicts(evExp,7).length,0)
}
const closedExp=E.find(e=>e.visit.closed_days.some(d=>/segunda|monday/i.test(d)))
if(closedExp){
 // 2027-02-01 é segunda-feira (Dia 1)
 assert.ok(experienceConflicts(closedExp,1).some(c=>c.text.includes('fechamento')))
}
trip.start=prevStart;trip.end=prevEnd

// Cenários múltiplos e comparação
const sc1Id=activeScenario().id
const sc2=createScenario('Alternativo',sc1Id)
assert.equal(state.scenarios.length,2)
assert.ok(compareScenarios().length===2)
setActiveScenario(sc1Id)
assert.equal(deleteScenario(sc2.id),true)

// Exportação e importação completa do workspace
const ws=exportWorkspace()
state.ratings={}
assert.equal(importWorkspace(ws),'workspace')
assert.equal(userScore('SC-001'),10)
assert.throws(()=>importWorkspace({format:'great-wall-workspace',version:2,ratings:{'INVALID-999|traveler':{score:5}}}))
assert.equal(JSON.parse(localStorage.getItem(storage)).person,people[0])
`,ctx)
console.log('OK · catálogo, filtros, fichas, preferências 1–10, descoberta, planejamento, cenários e workspace')
vm.runInNewContext(`
// The browser now renders the globe and a paged network rather than hidden SVG.
const infoPanel={}
document.querySelector=k=>k==='#info'?infoPanel:null
const model=buildGraphModel()
const regionGroups=regionIndex(model.chosen)
assert.ok(regionGroups.has('SC')&&regionGroups.has('HK'))
assert.ok(regionGroups.get('HK').some(e=>e.id==='HK-001'))
assert.equal(regionGroups.size,D.regions.length)
for(const code of regionGroups.keys())assert.ok(anchors[code],code)
assert.equal(tourOptions(model.chosen).length,7)
assert.equal(atlasMetrics(model.chosen).photos,2687)
assert.ok(atlasOverview(model.chosen).includes("726 fichas"))
for(const e of E)assert.ok(contextualExperiencePanel(e).includes("Esforço estimado"))
assert.equal(tourOptions(model.chosen.filter(e=>!hasGeo(e))).length,0)
const near=neighborhood(model.edges,'SC-001',1)
assert.ok(near.some(x=>x.id==='SC-002'))
graphDetails('SC-001',model.nodes,model.chosen,near)
assert.ok(infoPanel.innerHTML.includes('Abrir ficha'))
const far=neighborhood(model.edges,'SC-001',3)
assert.equal(far.length,new Set(far.map(n=>n.id)).size)
assert.ok(far.length>near.length)
filters={region:'HK'}
assert.ok(!regionIndex(buildGraphModel().chosen).has('SC'))
for(const [lon,lat] of Object.values(anchors)){
 const camera=sphere(105,34), [x,y,z]=camera.project(lon,lat)
 assert.ok(z>0)
 const [lng,phi]=camera.inverse(x,y)
 assert.ok(Math.abs(lon-lng)+Math.abs(lat-phi)<1e-6)
}
assert.equal(sphere(0,0).inverse(2,0),null)
// Desempenho com catálogo grande (1.500 experiências sintéticas)
filters={};const baseLen=E.length
for(let i=0;i<1000;i++){
 const src=E[i%baseLen], id='HK-'+String(9000+i)
 const copy={...src,id,name:{...src.name,pt:src.name.pt+' '+i}}
 E.push(copy);X[id]=copy
}
const t0=Date.now()
const expanded=buildGraphModel(), expandedRegions=regionIndex(expanded.chosen)
assert.equal(expanded.chosen.length,E.length)
for(const [w,h,max] of [[390,500,4],[1366,760,6]]){
 const labels=globeLabels(w,h,expandedRegions,'')
 assert.ok((labels.match(/data-do="selectNode"/g)||[]).length<=max)
}
assert.ok(neighborhood(expanded.edges,'CN',3).length>=1500)
const elapsed=Date.now()-t0
assert.ok(E.length>=1500)
assert.ok(elapsed<2000,'Layout de 1.500+ nós demorou '+elapsed+' ms')
console.log('OK · Grafo agrupado, local, global expandido (500+), filtrado e escala 1.500+ nós ('+elapsed+' ms)')
`,ctx)

