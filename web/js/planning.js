const WEEKDAY_TOKENS=[
 ['domingo','sunday','dom','sun'],
 ['segunda','segunda-feira','monday','seg','mon'],
 ['terca','terca-feira','tuesday','ter','tue'],
 ['quarta','quarta-feira','wednesday','qua','wed'],
 ['quinta','quinta-feira','thursday','qui','thu'],
 ['sexta','sexta-feira','friday','sex','fri'],
 ['sabado','saturday','sab','sat']
]
function tripDayDate(day){
 if(!trip.start||!day)return null
 const ms=Date.parse(trip.start+'T12:00:00Z')+(day-1)*86400000
 return new Date(ms)
}
function tripDayIso(day){
 const d=tripDayDate(day)
 return d?d.toISOString().slice(0,10):null
}
function dayMatchesClosed(day,closedDays){
 if(!day||!closedDays?.length)return []
 const d=tripDayDate(day)
 if(!d)return []
 const wd=d.getUTCDay(), iso=d.toISOString().slice(0,10), tokens=WEEKDAY_TOKENS[wd]
 return closedDays.filter(c=>{
  const nc=norm(c)
  return nc.includes(iso)||tokens.some(t=>nc.includes(t))
 })
}
function experienceConflicts(e,day=null){
 const v=e.visit, out=[]
 if(v.availability==='unavailable')out.push({level:'danger',text:'Indisponível no levantamento atual'})
 if(v.availability==='seasonal')out.push({level:'warn',text:`Disponibilidade sazonal${v.seasonality.length?' ('+v.seasonality.join(', ')+')':''}`})
 if(v.foreign_visitor_access==='restricted')out.push({level:'danger',text:'Acesso de estrangeiros restrito'})
 if(v.event_date){
  if(trip.start&&trip.end&&(v.event_date<trip.start||v.event_date>trip.end)){
   out.push({level:'danger',text:`Evento em ${date(v.event_date)}, fora da janela ${date(trip.start)}–${date(trip.end)}`})
  }else if(day&&trip.start){
   const plannedIso=tripDayIso(day)
   if(plannedIso&&plannedIso!==v.event_date){
    out.push({level:'warn',text:`Evento em ${date(v.event_date)}, diferente do Dia ${day} (${date(plannedIso)})`})
   }
  }
 }
 if(day&&trip.start&&v.closed_days?.length){
  const hits=dayMatchesClosed(day,v.closed_days)
  if(hits.length)out.push({level:'danger',text:`Possível fechamento no Dia ${day} (${hits.join(', ')})`})
 }
 return out
}
function countedItems(itemsMap){
 const items=E.filter(e=>e.id in itemsMap)
 const coveredChildren=[]
 const counted=items.filter(e=>{
  let p=e.parent_id
  while(p){
   if(p in itemsMap){coveredChildren.push({child:e,parent:X[p]});return false}
   p=X[p]?.parent_id
  }
  return true
 })
 return {items,counted,coveredChildren}
}
function analyzeScenario(itemsMap,p=state.person){
 const {items,counted,coveredChildren}=countedItems(itemsMap)
 const sorted=[...items].sort((a,b)=>(itemsMap[a.id]??999)-(itemsMap[b.id]??999))
 let hoursMin=0, hoursRec=0, hoursDeep=0, missingDur=0
 const costs={}, missingCost=[]
 const byRegion={}, byCity={}, themes=new Set()
 const gaps={total:0,duration:0,cost:0,hours:0,geo:0,foreign:0,photo:0}
 const conflicts=[]
 for(const e of counted){
  const d=e.duration_hours
  if(d.recommended!=null){
   hoursRec+=d.recommended
   hoursMin+=d.minimum??d.recommended
   hoursDeep+=d.deep_dive??d.recommended
  }else missingDur++
  const c=e.cost
  if(c.minimum!=null&&c.maximum!=null){
   const bucket=costs[c.currency]??=[0,0]
   bucket[0]+=c.minimum;bucket[1]+=c.maximum
  }else missingCost.push(e.id)
 }
 for(const e of items){
  const rId=e.region_id, cId=e.base_city_id||e.city_id||('reg:'+rId)
  ;(byRegion[rId]??=[]).push(e)
  ;(byCity[cId]??=[]).push(e)
  e.categories.forEach(t=>themes.add(t))
  const iss=issues(e)
  if(iss.length)gaps.total++
  for(const k of ['duration','cost','hours','geo','foreign','photo'])if(iss.includes(k))gaps[k]++
  const ec=experienceConflicts(e,itemsMap[e.id]??null)
  ec.forEach(c=>conflicts.push({id:e.id,name:e.name.pt,...c}))
 }
 // Conversão BRL apenas com taxas datadas explícitas.
 let brlMin=0, brlMax=0, brlComplete=true
 const costLines=Object.entries(costs).map(([cur,[a,b]])=>{
  const rate=state.rates.find(r=>r.currency===cur)
  if(rate){brlMin+=a*rate.brl;brlMax+=b*rate.brl}
  else if(cur==='BRL'){brlMin+=a;brlMax+=b}
  else brlComplete=false
  return {currency:cur,min:a,max:b,brlMin:rate?a*rate.brl:(cur==='BRL'?a:null),brlMax:rate?b*rate.brl:(cur==='BRL'?b:null),rateDate:rate?.date||null}
 })
 // Detectar itens geograficamente isolados (região unitária com >1 região no cenário, ou >350 km de qualquer outro ponto WGS84 do cenário).
 const regionKeys=Object.keys(byRegion)
 const geoItems=items.filter(hasGeo)
 const isolated=[]
 for(const e of items){
  const singleInRegion=regionKeys.length>1&&byRegion[e.region_id].length===1
  let minKm=null
  if(hasGeo(e)&&geoItems.length>1){
   for(const other of geoItems){
    if(other.id===e.id)continue
    const km=haversineKm(e,other)
    if(km!=null&&(minKm==null||km<minKm))minKm=km
   }
  }
  if(singleInRegion||(minKm!=null&&minKm>350)){
   isolated.push({id:e.id,name:e.name.pt,region:R[e.region_id]?.name,singleInRegion,nearestKm:minKm!=null?Math.round(minKm):null})
  }
 }
 // Transições geográficas sequenciais nos dias alocados (sem estimar horas de viagem).
 const dayBuckets={}
 for(const e of sorted){
  const d=itemsMap[e.id]
  if(d!=null)(dayBuckets[d]??=[]).push(e)
 }
 const dayNums=Object.keys(dayBuckets).map(Number).sort((a,b)=>a-b)
 let regionTransitions=0, lastRegion=null
 for(const d of dayNums){
  const regs=[...new Set(dayBuckets[d].map(e=>e.region_id))]
  if(lastRegion&&!regs.includes(lastRegion))regionTransitions++
  if(regs.length>1)regionTransitions+=regs.length-1
  lastRegion=regs[regs.length-1]
 }
 // Prioridades e cobertura de favoritos.
 const allFavs=E.filter(e=>isFavorite(e.id,p))
 const allMust=E.filter(e=>isMustDo(e.id,p))
 const covFav=allFavs.filter(e=>e.id in itemsMap).length
 const covMust=allMust.filter(e=>e.id in itemsMap).length
 const scores=items.map(e=>userScore(e.id,p)).filter(s=>s!=null)
 const avgScore=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:null
 const priorityDist={
  must:items.filter(e=>isMustDo(e.id,p)).length,
  fav:items.filter(e=>isFavorite(e.id,p)).length,
  high:items.filter(e=>(userScore(e.id,p)??0)>=8).length,
  mid:items.filter(e=>{const s=userScore(e.id,p);return s!=null&&s>=5&&s<8}).length,
  unrated:items.filter(e=>userScore(e.id,p)==null).length
 }
 const cityIds=Object.keys(byCity).filter(k=>!k.startsWith('reg:'))
 return {
  items:sorted,
  counted,
  coveredChildren,
  hoursMin:+hoursMin.toFixed(1),
  hoursRec:+hoursRec.toFixed(1),
  hoursDeep:+hoursDeep.toFixed(1),
  missingDur,
  costLines,
  missingCostCount:missingCost.length,
  brlTotal:Object.keys(costs).length?{min:brlMin,max:brlMax,complete:brlComplete}:null,
  byRegion,
  byCity,
  regionCount:regionKeys.length,
  cityCount:cityIds.length,
  regionTransitions,
  isolated,
  conflicts,
  gaps,
  themesCount:themes.size,
  covFav,totalFav:allFavs.length,
  covMust,totalMust:allMust.length,
  avgScore,
  priorityDist,
  dayBuckets,
  unassigned:sorted.filter(e=>itemsMap[e.id]==null)
 }
}
function incrementalImpact(expId,itemsMap=state.plan){
 const e=X[expId];if(!e)return null
 if(expId in itemsMap)return {alreadyIn:true}
 let parentIn=null, p=e.parent_id
 while(p){if(p in itemsMap){parentIn=X[p];break}p=X[p]?.parent_id}
 const cur=analyzeScenario(itemsMap)
 const nextMap={...itemsMap,[expId]:null}
 const next=analyzeScenario(nextMap)
 const deltaHours=parentIn?0:(e.duration_hours.recommended??null)
 const newRegion=!(e.region_id in cur.byRegion)
 const cityKey=e.base_city_id||e.city_id
 const newCity=cityKey?!(cityKey in cur.byCity):false
 const expConflicts=experienceConflicts(e,null)
 const expGaps=issues(e)
 return {
  alreadyIn:false,
  coveredByParent:parentIn,
  deltaHours,
  cost:e.cost,
  newRegion,
  newCity,
  newlyIsolated:next.isolated.some(x=>x.id===expId),
  conflicts:expConflicts,
  gaps:expGaps,
  deltaRegions:next.regionCount-cur.regionCount,
  deltaThemes:next.themesCount-cur.themesCount
 }
}
function compareScenarios(){
 return state.scenarios.map(sc=>({scenario:sc,stats:analyzeScenario(sc.items)}))
}
