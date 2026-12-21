// Testes das funções puras e dos templates sem baixar fotos nem iniciar navegador.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/portable.html','utf8')
const data=html.match(/type="application\/json">([\s\S]*?)<\/script>/)[1]
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length,2)
new vm.Script(scripts[0][1])
let cache={}
const ctx={console,assert,location:{hash:''},setTimeout(){},clearTimeout(){},localStorage:{setItem(k,v){cache[k]=v},getItem(k){return cache[k]}},document:{querySelector(k){return k==='#data'?{textContent:data}:k==='main'||k==='header'||k==='dialog'?{}:null},addEventListener(){},documentElement:{classList:{toggle(){}}}},window:{addEventListener(){}}}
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
assert.ok(graphPage().includes('SC-001'))
assert.ok(graphNodes().length>100)
assert.ok(clusters().includes('Jianchuan'))
assert.ok(researchPage().includes('Calendário'))
assert.ok(council().includes('Convidado'))
editVote('SC-001','approved','motivo','teste')
assert.equal(vote('SC-001'),'approved')
assert.equal(vote('SC-001',people[2]),'pending')
assert.equal(vote('SC-001',people[1]),'pending')
const pkg={version:1,changes:Object.values(state.changes)}
state.changes={}
reconcile(pkg);assert.equal(vote('SC-001'),'approved')
editVote('SC-001','conditional')
assert.throws(()=>reconcile(pkg))
editVote('SC-001',null);assert.equal(vote('SC-001'),'pending')
state.plan={'SC-001':1,'HK-004':2,'HK-003':3,'HK-022':3}
assert.ok(plan().includes('6 h'));assert.ok(plan().includes('HKD 4 – 6.5'))
assert.equal(JSON.parse(localStorage.getItem(storage)).person,people[0])
`,ctx)
console.log('OK · catálogo, filtros, fichas, grafo, conselho, conflitos e lista')
vm.runInNewContext(`
const svgGroup={setAttribute(){},innerHTML:''},svgContainer={clientWidth:1280,clientHeight:720}
const infoPanel={}
const elements={'#graph':svgContainer,'#graph g':svgGroup,'#info':infoPanel}
document.querySelector=k=>elements[k]
drawGraph()
assert.ok(svgGroup.innerHTML.includes('SC-001')&&svgGroup.innerHTML.includes('SC-002'))
assert.ok(infoPanel.innerHTML.includes('Abrir ficha'))
graphControl('plus');graphControl('center')
globalGraph=true;drawGraph()
assert.ok(svgGroup.innerHTML.includes('HK-001'))
filters={region:'HK'};drawGraph()
assert.ok(!svgGroup.innerHTML.includes('SC-001'))
`,ctx)
console.log('OK · SVG local, global e filtrado')
