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
assert.ok(matches().length>=50)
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
const svgGroup={setAttribute(){},innerHTML:''},svgContainer={clientWidth:1280,clientHeight:720}
const infoPanel={}
const elements={'#graph':svgContainer,'#graph g':svgGroup,'#info':infoPanel}
document.querySelector=k=>elements[k]
// Global agrupado por região
globalGraph=true;state.ui.groupBy='region';drawGraph()
assert.ok(svgGroup.innerHTML.includes('CL:R:SC')&&svgGroup.innerHTML.includes('CL:R:HK'))
// Local em foco
globalGraph=false;graphId='SC-001';drawGraph()
assert.ok(svgGroup.innerHTML.includes('SC-001')&&svgGroup.innerHTML.includes('SC-002'))
assert.ok(infoPanel.innerHTML.includes('Abrir ficha'))
// Global expandido com 500+ nós
globalGraph=true;state.ui.groupBy='none';drawGraph()
assert.ok(svgGroup.innerHTML.includes('HK-001'))
// Filtrado por região
filters={region:'HK'};drawGraph()
assert.ok(!svgGroup.innerHTML.includes('SC-001'))
// Desempenho com catálogo grande (1.500 experiências sintéticas)
filters={};const baseLen=E.length
for(let i=0;i<1000;i++){
 const src=E[i%baseLen], id='HK-'+String(9000+i)
 const copy={...src,id,name:{...src.name,pt:src.name.pt+' '+i}}
 E.push(copy);X[id]=copy
}
const t0=Date.now()
globalGraph=true;state.ui.groupBy='none';drawGraph()
const elapsed=Date.now()-t0
assert.ok(E.length>=1500)
assert.ok(elapsed<2000,'Layout de 1.500+ nós demorou '+elapsed+' ms')
console.log('OK · Grafo agrupado, local, global expandido (500+), filtrado e escala 1.500+ nós ('+elapsed+' ms)')
`,ctx)
