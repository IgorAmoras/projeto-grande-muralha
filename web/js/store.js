let state={
 person:people[0],
 changes:{},
 ratings:{},
 plan:{},
 scenarios:[],
 activeScenarioId:'plan-candidate',
 groups:[],
 tv:false,
 fullscreen:false,
 budget:trip.budget,
 rates:trip.rates,
 ui:{
  leftOpen:true,
  rightOpen:true,
  perspective:'grafo',
  groupBy:'region',
  layers:{regions:true,cities:true,experiences:true,events:true,themes:true,clusters:true,scenario:true},
  edgeKinds:{geographic:true,thematic:true,historical:true,logistical:true,hierarchical:true,editorial:true},
  hideRejected:false,
  globalGraph:true
 }
}
try{
 const saved=JSON.parse(localStorage.getItem(storage)||'{}')
 if(saved&&typeof saved==='object'){
  const savedUi=saved.ui&&typeof saved.ui==='object'?saved.ui:{}
  Object.assign(state,saved)
  state.ui={
   leftOpen:savedUi.leftOpen??true,
   rightOpen:savedUi.rightOpen??true,
   perspective:savedUi.perspective||'grafo',
   groupBy:savedUi.groupBy||'region',
   layers:{regions:true,cities:true,experiences:true,events:true,themes:true,clusters:true,scenario:true,...(savedUi.layers||{})},
   edgeKinds:{geographic:true,thematic:true,historical:true,logistical:true,hierarchical:true,editorial:true,...(savedUi.edgeKinds||{})},
   hideRejected:!!savedUi.hideRejected,
   globalGraph:savedUi.globalGraph??true
  }
 }
}catch{toast('Armazenamento local indisponível. Exporte antes de sair.')}
if(!state.person||!people.includes(state.person))state.person=people[0]
if(!state.changes||typeof state.changes!=='object')state.changes={}
if(!state.ratings||typeof state.ratings!=='object')state.ratings={}
if(!state.plan||typeof state.plan!=='object')state.plan={}
if(!Array.isArray(state.groups))state.groups=[]
if(!Array.isArray(state.scenarios)||!state.scenarios.length){
 const seed=(D.itineraries[0]?.items||[]).reduce((acc,it)=>{acc[it.experience_id]=it.day;return acc},{})
 const baseItems=Object.keys(state.plan).length?{...state.plan}:seed
 state.scenarios=[{id:'plan-candidate',name:'Cenário base',description:'Lista candidata principal para explorar combinações de viagem.',items:baseItems,created_at:new Date().toISOString(),updated_at:new Date().toISOString()}]
 state.activeScenarioId='plan-candidate'
}
function activeScenario(){
 let sc=state.scenarios.find(s=>s.id===state.activeScenarioId)
 if(!sc){sc=state.scenarios[0];state.activeScenarioId=sc.id}
 if(state.plan!==sc.items){
  if(state.plan&&typeof state.plan==='object'&&Object.keys(state.plan).length&&!Object.keys(sc.items).length){
   sc.items=state.plan
  }else if(state.plan&&typeof state.plan==='object'&&state.plan!==sc.items){
   // Se state.plan foi reatribuído externamente (ex.: testes ou importação), sincroniza.
   sc.items=state.plan
  }
  state.plan=sc.items
 }
 return sc
}
activeScenario()
function save(){
 try{
  const sc=activeScenario()
  sc.items=state.plan
  localStorage.setItem(storage,JSON.stringify(state))
 }catch{toast('Não foi possível salvar neste navegador. Exporte agora.')}
}
function download(name,value){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}))
 a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const pair=(id,p)=>id+'|'+p
const original=Object.fromEntries(D.votes.map(v=>[pair(v.experience_id,v.participant_id),v]))
const equal=(x,y)=>x===y||!!x&&!!y&&Object.keys(x).length===Object.keys(y).length&&Object.keys(x).every(k=>x[k]===y[k])
const record=(id,p=state.person)=>{const k=pair(id,p);return k in state.changes?state.changes[k].after:original[k]||null}
const vote=(id,p=state.person)=>record(id,p)?.vote||'pending'
const rating=(id,p=state.person)=>state.ratings[pair(id,p)]||null
const isFavorite=(id,p=state.person)=>!!rating(id,p)?.favorite
const isMustDo=(id,p=state.person)=>!!rating(id,p)?.must_do||vote(id,p)==='essential'
const isResearchMore=(id,p=state.person)=>!!rating(id,p)?.research_more||vote(id,p)==='investigate'
const isAlreadyKnow=(id,p=state.person)=>!!rating(id,p)?.already_know
const userScore=(id,p=state.person)=>{const s=rating(id,p)?.score;return Number.isInteger(s)&&s>=1&&s<=10?s:null}
const isEvaluated=(id,p=state.person)=>userScore(id,p)!=null||isFavorite(id,p)||isMustDo(id,p)||isResearchMore(id,p)||isAlreadyKnow(id,p)||vote(id,p)!=='pending'
const voted=(p,rows=mainRecords)=>rows.filter(e=>vote(e.id,p)!=='pending').length
const ratedCount=(p,rows=mainRecords)=>rows.filter(e=>userScore(e.id,p)!=null).length
const evaluatedCount=(p,rows=mainRecords)=>rows.filter(e=>isEvaluated(e.id,p)).length
const diverges=id=>{
 const votes=new Set(people.map(p=>vote(id,p)).filter(v=>v!=='pending'))
 if(votes.size>1)return true
 const scores=people.map(p=>userScore(id,p)).filter(s=>s!=null)
 return scores.length>1&&(Math.max(...scores)-Math.min(...scores)>=3)
}
function scoreStats(id){
 const vals=people.map(p=>({p,score:userScore(id,p)})).filter(x=>x.score!=null)
 if(!vals.length)return {count:0,avg:null,min:null,max:null,spread:0}
 const nums=vals.map(x=>x.score)
 return {count:nums.length,avg:nums.reduce((a,b)=>a+b,0)/nums.length,min:Math.min(...nums),max:Math.max(...nums),spread:Math.max(...nums)-Math.min(...nums)}
}
function editVote(id,value,reason,comment){
 const p=state.person, k=pair(id,p), old=record(id)
 const after=value?{experience_id:id,participant_id:p,vote:value,reason:reason??old?.reason??'',comment:comment??old?.comment??'',source:'atlas',updated_at:new Date().toISOString()}:null
 const before=original[k]||null
 if(equal(before,after))delete state.changes[k]
 else state.changes[k]={before,after}
 save()
}
function setRating(id,patch,p=state.person){
 if(!Object.hasOwn(X,id)||!people.includes(p))return
 const k=pair(id,p), cur=state.ratings[k]||{score:null,favorite:false,must_do:false,research_more:false,already_know:false,reason:'',comment:'',updated_at:null}
 const next={
  score:patch.score===undefined?cur.score:(patch.score==null?null:Math.max(1,Math.min(10,Math.round(Number(patch.score))))),
  favorite:patch.favorite===undefined?cur.favorite:!!patch.favorite,
  must_do:patch.must_do===undefined?cur.must_do:!!patch.must_do,
  research_more:patch.research_more===undefined?cur.research_more:!!patch.research_more,
  already_know:patch.already_know===undefined?cur.already_know:!!patch.already_know,
  reason:patch.reason===undefined?cur.reason:String(patch.reason||''),
  comment:patch.comment===undefined?cur.comment:String(patch.comment||''),
  updated_at:new Date().toISOString()
 }
 if(next.score!=null&&(!Number.isInteger(next.score)||next.score<1||next.score>10))next.score=null
 const empty=next.score==null&&!next.favorite&&!next.must_do&&!next.research_more&&!next.already_know&&!next.reason.trim()&&!next.comment.trim()
 if(empty)delete state.ratings[k]
 else state.ratings[k]=next
 save()
 return empty?null:next
}
function clearRating(id,p=state.person){
 delete state.ratings[pair(id,p)]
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
function exportWorkspace(){
 activeScenario()
 return {
  format:'great-wall-workspace',
  version:2,
  exported_at:new Date().toISOString(),
  catalog_count:E.length,
  person:state.person,
  changes:Object.values(state.changes),
  ratings:state.ratings,
  scenarios:state.scenarios,
  activeScenarioId:state.activeScenarioId,
  groups:state.groups,
  budget:state.budget,
  rates:state.rates
 }
}
function importWorkspace(pkg){
 if(!pkg||typeof pkg!=='object')throw Error('Arquivo inválido')
 if(pkg.version===1&&Array.isArray(pkg.changes)){reconcile(pkg);return 'votos'}
 if(pkg.format!=='great-wall-workspace'||pkg.version!==2)throw Error('Formato não reconhecido')
 if(Array.isArray(pkg.changes)&&pkg.changes.length)reconcile({version:1,changes:pkg.changes})
 const nextRatings={}
 if(pkg.ratings&&typeof pkg.ratings==='object'){
  for(const [k,r] of Object.entries(pkg.ratings)){
   const [id,p]=k.split('|')
   if(!Object.hasOwn(X,id)||!people.includes(p)||!r||typeof r!=='object')throw Error('Avaliação inválida: '+k)
   if(r.score!=null&&(!Number.isInteger(r.score)||r.score<1||r.score>10))throw Error('Nota inválida em '+k)
   nextRatings[k]={score:r.score??null,favorite:!!r.favorite,must_do:!!r.must_do,research_more:!!r.research_more,already_know:!!r.already_know,reason:String(r.reason||''),comment:String(r.comment||''),updated_at:r.updated_at||null}
  }
 }
 if(Array.isArray(pkg.scenarios)&&pkg.scenarios.length){
  const nextScenarios=[]
  for(const sc of pkg.scenarios){
   if(!sc||typeof sc.id!=='string'||!sc.name||typeof sc.items!=='object')throw Error('Cenário inválido')
   const cleanItems={}
   for(const [eid,d] of Object.entries(sc.items)){
    if(!Object.hasOwn(X,eid))throw Error('Experiência inexistente no cenário: '+eid)
    if(d!=null&&(!Number.isInteger(d)||d<1||d>days))throw Error('Dia inválido no cenário: '+eid)
    cleanItems[eid]=d
   }
   nextScenarios.push({id:sc.id,name:String(sc.name),description:String(sc.description||''),items:cleanItems,created_at:sc.created_at||new Date().toISOString(),updated_at:sc.updated_at||new Date().toISOString()})
  }
  state.scenarios=nextScenarios
  state.activeScenarioId=nextScenarios.some(s=>s.id===pkg.activeScenarioId)?pkg.activeScenarioId:nextScenarios[0].id
  state.plan=activeScenario().items
 }
 if(Object.keys(nextRatings).length)state.ratings=nextRatings
 if(Array.isArray(pkg.groups))state.groups=pkg.groups.filter(g=>g&&g.id&&g.name&&Array.isArray(g.members))
 if(pkg.budget&&typeof pkg.budget==='object')state.budget=pkg.budget
 if(Array.isArray(pkg.rates))state.rates=pkg.rates
 save()
 return 'workspace'
}
function setActiveScenario(id){
 const sc=state.scenarios.find(s=>s.id===id)
 if(!sc)return
 state.activeScenarioId=sc.id
 state.plan=sc.items
 save()
}
function createScenario(name,fromId=null){
 const src=fromId?state.scenarios.find(s=>s.id===fromId):null
 const sc={
  id:'scn-'+Date.now()+'-'+Math.random().toString(36).slice(2,5),
  name:String(name||'Novo cenário').trim()||'Novo cenário',
  description:src?`Derivado de ${src.name}`:'Cenário alternativo para comparação.',
  items:src?{...src.items}:{},
  created_at:new Date().toISOString(),
  updated_at:new Date().toISOString()
 }
 state.scenarios.push(sc)
 setActiveScenario(sc.id)
 return sc
}
function renameScenario(id,name){
 const sc=state.scenarios.find(s=>s.id===id)
 if(!sc||!String(name||'').trim())return
 sc.name=String(name).trim()
 sc.updated_at=new Date().toISOString()
 save()
}
function deleteScenario(id){
 if(state.scenarios.length<=1)return false
 state.scenarios=state.scenarios.filter(s=>s.id!==id)
 if(state.activeScenarioId===id)setActiveScenario(state.scenarios[0].id)
 else save()
 return true
}
function togglePlanItem(id){
 activeScenario()
 if(id in state.plan)delete state.plan[id]
 else state.plan[id]=null
 activeScenario().updated_at=new Date().toISOString()
 save()
}
function setPlanDay(id,day){
 activeScenario()
 state.plan[id]=day?Number(day):null
 activeScenario().updated_at=new Date().toISOString()
 save()
}
for(const [k,c] of Object.entries(state.changes)){
 if(equal(original[k]||null,c.after))delete state.changes[k]
 else if(!equal(original[k]||null,c.before))toast('Há votos locais em conflito com a nova base. Exporte e revise.')
}
let filters={}, list=false, slide=0, page, arg, graphId='SC-001', depth=1, globalGraph=state.ui.globalGraph, hideRejected=state.ui.hideRejected, researchFilter='event', councilFilter='', mapInstance
const graphNav={stack:['SC-001'],index:0}
const graphCamera={tx:null,ty:null,z:null,modeKey:null,positions:{}}
function pushGraphNav(id){
 if(!id)return
 if(graphNav.stack[graphNav.index]===id)return
 graphNav.stack=graphNav.stack.slice(0,graphNav.index+1)
 graphNav.stack.push(id)
 if(graphNav.stack.length>60)graphNav.stack.shift()
 graphNav.index=graphNav.stack.length-1
}
function stepGraphNav(delta){
 const next=graphNav.index+delta
 if(next<0||next>=graphNav.stack.length)return null
 graphNav.index=next
 graphId=graphNav.stack[next]
 return graphId
}
const canGraphBack=()=>graphNav.index>0
const canGraphForward=()=>graphNav.index<graphNav.stack.length-1
function matches(){
 const f=filters
 const found=E.filter(e=>{
  const h=e.duration_hours.recommended, sc=userScore(e.id)
  return (!f.q||norm([...Object.values(e.name),e.id,e.summary,e.description,R[e.region_id]?.name,C[e.city_id]?.name,...e.tags,...e.categories.map(c=>T[c])].join(' ')).includes(norm(f.q)))&&
  (!f.region||e.region_id===f.region)&&(!f.city||e.city_id===f.city)&&(!f.theme||e.categories.includes(f.theme))&&
  (!f.vote||vote(e.id)===f.vote)&&(!f.env||e.visit.environment===f.env)&&(!f.avail||e.visit.availability===f.avail)&&
  (!f.foreign||e.visit.foreign_visitor_access===f.foreign)&&
  (!f.dur||(f.dur==='?'?h==null:h!=null&&h<=+f.dur.slice(1)))&&
  (!f.depth||(f.depth==='?'?e.ratings.cultural_depth==null:e.ratings.cultural_depth>=+f.depth.slice(1)))&&
  (!f.fav||e.id in state.plan)&&
  (!f.star||isFavorite(e.id))&&
  (!f.must||isMustDo(e.id))&&
  (!f.researchMore||isResearchMore(e.id))&&
  (!f.alreadyKnow||isAlreadyKnow(e.id))&&
  (!f.hasGeo||(f.hasGeo==='yes'?hasGeo(e):!hasGeo(e)))&&
  (!f.hasImg||(f.hasImg==='yes'?e.images.length>0:!e.images.length))&&
  (!f.rated||(f.rated==='yes'?sc!=null:f.rated==='no'?sc==null:sc!=null&&sc>=parseInt(f.rated,10)))&&
  (!f.onlyMain||!e.parent_id)&&
  (!f.hideRejected||vote(e.id)!=='rejected')
 })
 if(f.sort==='name')found.sort((a,b)=>a.name.pt.localeCompare(b.name.pt,'pt-BR'))
 if(f.sort==='time')found.sort((a,b)=>(a.duration_hours.recommended??Infinity)-(b.duration_hours.recommended??Infinity))
 if(f.sort==='score_desc')found.sort((a,b)=>(userScore(b.id)??-1)-(userScore(a.id)??-1))
 if(f.sort==='score_asc')found.sort((a,b)=>(userScore(a.id)??99)-(userScore(b.id)??99))
 return found
}
