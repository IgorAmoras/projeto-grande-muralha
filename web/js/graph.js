const colors={País:'#e34f39',Região:'#e0b464',Cidade:'#76bfa8',Experiência:'#e5dfd5',Evento:'#ff886d',Tema:'#8aaed0',Conjunto:'#bc96ce',Itinerário:'#d59a7a',Agrupamento:'#d5b479'}
const NODE_SHAPES={País:'seal',Região:'double-circle',Cidade:'square',Experiência:'circle',Evento:'star',Tema:'hex',Conjunto:'dashed-circle',Itinerário:'flag',Agrupamento:'cluster'}
const graphNodes=()=>[
 {id:'CN',label:'China',zh:'中国',type:'País'},
 ...D.regions.map(r=>({id:r.id,label:r.name,zh:r.zh,type:'Região',cover:r.cover})),
 ...D.cities.map(c=>({id:c.id,label:c.name,zh:c.zh,type:'Cidade',region_id:c.region_id})),
 ...Object.entries(T).map(([id,label])=>({id,label,type:'Tema'})),
 ...groups().map(g=>({id:g.id,label:g.name,type:'Conjunto',kind:g.kind,members:g.members})),
 ...D.itineraries.map(g=>({id:g.id,label:g.name,type:'Itinerário'})),
 ...E.map(e=>({id:e.id,label:e.name.pt,zh:e.name.zh,type:e.entity_type==='event'?'Evento':'Experiência',region_id:e.region_id,city_id:e.city_id}))
]
let expandedClusters=new Set()
let graphControl, graphRenderNow
function buildGraphModel(){
 const baseNodes=index(graphNodes()), allEdges=[]
 const layers=state.ui.layers, edgeKinds=state.ui.edgeKinds
 const edge=(a,b,family,kindLabel,note='')=>{
  if(!a||!b||a===b)return
  if(!edgeKinds[family])return
  allEdges.push({a,b,family,kindLabel,note})
 }
 const chosen=matches().filter(e=>!hideRejected||vote(e.id)!=='rejected')
 const allowed=new Set(chosen.map(e=>e.id))
 for(const e of chosen){
  if(e.city_id&&layers.cities)edge(e.id,e.city_id,'geographic','Localizado em')
  else if(layers.regions)edge(e.id,e.region_id,'geographic','Região')
  if(e.parent_id)edge(e.parent_id,e.id,'hierarchical','Contém subexperiência')
  if(layers.themes)for(const t of e.categories)edge(e.id,t,'thematic','Tema: '+T[t])
 }
 if(layers.cities&&layers.regions){
  for(const c of D.cities)if(chosen.some(e=>e.city_id===c.id))edge(c.id,c.region_id,'geographic','Cidade da região')
 }
 if(layers.regions){
  for(const r of D.regions)if(chosen.some(e=>e.region_id===r.id))edge(r.id,'CN','geographic','China')
 }
 if(layers.clusters){
  for(const g of groups())for(const k of g.members)if(allowed.has(k)){
   const fam=g.kind==='seasonal'?'editorial':g.kind
   edge(g.id,k,fam,'Conjunto · '+kind[g.kind],g.name)
  }
 }
 if(layers.scenario){
  const sc=activeScenario()
  const scId='SCN:'+sc.id
  baseNodes[scId]={id:scId,label:sc.name,type:'Itinerário'}
  for(const k of Object.keys(sc.items))if(allowed.has(k))edge(scId,k,'logistical','No cenário: '+sc.name)
 }
 for(const it of D.itineraries)for(const item of it.items)if(allowed.has(item.experience_id))edge(it.id,item.experience_id,'logistical','Itinerário: '+it.name)
 for(const r of D.relations){
  if([r.origin,r.target].every(k=>!X[k]||allowed.has(k))){
   edge(r.origin,r.target,relFamily(r.kind),REL_KIND_LABELS[r.kind]||r.kind,r.note)
  }
 }
 // Remover nós por visibilidade de camada (mantendo o nó focal se for o atual).
 const nodeVisible=k=>{
  const n=baseNodes[k];if(!n)return false
  if(k===graphId)return true
  if(n.type==='Região')return layers.regions
  if(n.type==='Cidade')return layers.cities
  if(n.type==='Experiência')return layers.experiences
  if(n.type==='Evento')return layers.events
  if(n.type==='Tema')return layers.themes
  if(n.type==='Conjunto')return layers.clusters
  if(n.type==='Itinerário')return layers.scenario
  return true
 }
 const edges=allEdges.filter(e=>nodeVisible(e.a)&&nodeVisible(e.b))
 return {nodes:baseNodes,edges,chosen,allowed}
}
function computeGroupedGraph(model){
 const {nodes,edges,chosen}=model
 const gMode=state.ui.groupBy
 if(!globalGraph||gMode==='none'||chosen.length<=45){
  return null
 }
 const clustersMap={}, expToCluster={}
 for(const e of chosen){
  let key, label, zh='', cover=e.id, kindLabel='Região'
  if(gMode==='region'){
   const reg=R[e.region_id]
   key='CL:R:'+e.region_id; label=reg.name; zh=reg.zh; cover=reg.cover; kindLabel='Região'
  }else if(gMode==='city'){
   const cId=e.city_id||('r:'+e.region_id)
   const cit=C[e.city_id]
   key='CL:C:'+cId; label=cit?cit.name:R[e.region_id].name; zh=cit?.zh||''; kindLabel='Localidade'
  }else{
   const tId=e.categories[0]
   key='CL:T:'+tId; label=T[tId]||tId; kindLabel='Tema principal'
  }
  if(expandedClusters.has(key))continue
  if(!clustersMap[key])clustersMap[key]={id:key,label,zh,type:'Agrupamento',kindLabel,cover,members:[],region_id:e.region_id}
  clustersMap[key].members.push(e.id)
  expToCluster[e.id]=key
 }
 const groupedNodes={...nodes,...clustersMap}
 const dedup=new Map(), groupedEdges=[]
 // Em visão macro agrupada, priorizar conexões entre os agrupamentos (ocultando nós auxiliares/cidades não expandidas até abrir o cluster).
 const isMacroVisible=k=>{
  if(k==='CN'||clustersMap[k])return true
  const n=groupedNodes[k];if(!n)return false
  if(n.type==='Experiência'||n.type==='Evento'||n.type==='Itinerário')return true
  if(n.type==='Cidade')return expandedClusters.has('CL:R:'+n.region_id)
  if(n.type==='Região')return expandedClusters.has('CL:R:'+k)
  return false
 }
 for(const ed of edges){
  const mapNode=id=>expToCluster[id]||(gMode==='region'&&clustersMap['CL:R:'+id]?'CL:R:'+id:id)
  const a=mapNode(ed.a)
  const b=mapNode(ed.b)
  if(a===b||!isMacroVisible(a)||!isMacroVisible(b))continue
  const k=a<b?`${a}|${b}|${ed.family}`:`${b}|${a}|${ed.family}`
  if(!dedup.has(k)){
   const item={a,b,family:ed.family,kindLabel:ed.kindLabel,note:ed.note,weight:1}
   dedup.set(k,item);groupedEdges.push(item)
  }else{
   const prev=dedup.get(k);prev.weight++
   if(ed.note&&!prev.note)prev.note=ed.note
  }
 }
 return {nodes:groupedNodes,edges:groupedEdges,expToCluster,clusters:clustersMap}
}
function layoutNodes(ids,edges,nodes,isLocal,focusId){
 const positions={}
 // Seed determinístico por região (baseado em média geográfica quando existir, senão espiral áurea).
 const regCenters={CN:[0,0]}
 const regList=D.regions
 regList.forEach((r,idx)=>{
  const pts=E.filter(e=>e.region_id===r.id&&hasGeo(e))
  if(pts.length){
   const avgLat=pts.reduce((s,e)=>s+e.coordinates.latitude,0)/pts.length
   const avgLon=pts.reduce((s,e)=>s+e.coordinates.longitude,0)/pts.length
   regCenters[r.id]=[(avgLon-108)*58,-(avgLat-33)*66]
  }else{
   const ang=idx*2.39996, rad=240+Math.sqrt(idx+1)*135
   regCenters[r.id]=[Math.cos(ang)*rad,Math.sin(ang)*rad]
  }
 })
 if(isLocal){
  positions[focusId]=[0,0]
  const adj=new Map(ids.map(k=>[k,[]]))
  edges.forEach(ed=>{if(adj.has(ed.a)&&adj.has(ed.b)){adj.get(ed.a).push({to:ed.b,ed});adj.get(ed.b).push({to:ed.a,ed})}})
  const ring1=(adj.get(focusId)||[]).filter((x,i,arr)=>arr.findIndex(y=>y.to===x.to)===i)
  const aux1=ring1.filter(x=>['Tema','Conjunto'].includes(nodes[x.to]?.type))
  const core1=ring1.filter(x=>!['Tema','Conjunto'].includes(nodes[x.to]?.type))
  const rCore=Math.max(210,core1.length*28), rAux=rCore+120
  core1.forEach((x,i)=>{
   const ang=(i/Math.max(1,core1.length))*Math.PI*2-Math.PI/2
   positions[x.to]=[Math.cos(ang)*rCore,Math.sin(ang)*rCore]
  })
  aux1.forEach((x,i)=>{
   const ang=(i/Math.max(1,aux1.length))*Math.PI*2-Math.PI/4
   positions[x.to]=[Math.cos(ang)*rAux,Math.sin(ang)*rAux]
  })
  // Demais níveis (profundidade 2–3).
  const placed=new Set(Object.keys(positions))
  let ringIdx=0
  for(const k of ids){
   if(placed.has(k))continue
   const nb=(adj.get(k)||[]).find(x=>placed.has(x.to))
   const base=nb?positions[nb.to]:[0,0]
   const ang=Math.atan2(base[1],base[0])+(ringIdx%5-2)*0.34
   const dist=165+Math.floor(ringIdx/5)*55
   positions[k]=[base[0]+Math.cos(ang)*dist,base[1]+Math.sin(ang)*dist]
   placed.add(k);ringIdx++
  }
 }else{
  const regCounters={}, themeCount=Object.keys(T).length
  let tIdx=0, clIdx=0
  const maxR=Math.max(...Object.values(regCenters).map(([x,y])=>Math.hypot(x,y)),650)
  ids.forEach((k,i)=>{
   if(graphCamera.positions[k]){positions[k]=[...graphCamera.positions[k]];return}
   const n=nodes[k]
   if(k==='CN'){positions[k]=[0,0];return}
   if(n.type==='Região'){const c=regCenters[k]||[0,0];positions[k]=[c[0],c[1]];return}
   if(n.type==='Agrupamento'){
    if(k.startsWith('CL:R:')){const c=regCenters[n.region_id]||[0,0];positions[k]=[c[0],c[1]];return}
    if(k.startsWith('CL:C:')){
     const c=regCenters[n.region_id]||[0,0], idx=(regCounters[n.region_id]=(regCounters[n.region_id]||0)+1)
     const ang=idx*2.39996, rad=70+Math.sqrt(idx)*42
     positions[k]=[c[0]+Math.cos(ang)*rad,c[1]+Math.sin(ang)*rad];return
    }
    const ang=i*2.39996, rad=160+Math.sqrt(i+1)*85
    positions[k]=[Math.cos(ang)*rad,Math.sin(ang)*rad];return
   }
   if(n.type==='Tema'){
    const ang=(tIdx++/Math.max(1,themeCount))*Math.PI*2, rad=maxR+260
    positions[k]=[Math.cos(ang)*rad,Math.sin(ang)*rad];return
   }
   if(n.type==='Conjunto'||n.type==='Itinerário'){
    const ang=(clIdx++)*2.39996, rad=maxR+390
    positions[k]=[Math.cos(ang)*rad,Math.sin(ang)*rad];return
   }
   const regId=n.region_id||(X[k]?.region_id)||'SC'
   const center=regCenters[regId]||[0,0]
   const idx=(regCounters[regId]=(regCounters[regId]||0)+1)
   const ang=idx*2.39996, rad=58+Math.sqrt(idx)*40
   positions[k]=[center[0]+Math.cos(ang)*rad,center[1]+Math.sin(ang)*rad]
  })
  // Relaxação espacial rápida O(N) por grade para evitar sobreposição mesmo em 1.200+ nós.
  const minDist=ids.length>300?52:68, cellSize=minDist
  for(let iter=0;iter<10;iter++){
   const grid=new Map()
   for(const k of ids){
    const [x,y]=positions[k], gx=Math.floor(x/cellSize), gy=Math.floor(y/cellSize), gk=gx+','+gy
    if(!grid.has(gk))grid.set(gk,[])
    grid.get(gk).push(k)
   }
   for(const k of ids){
    if(graphCamera.positions[k]||k==='CN')continue
    const p=positions[k], gx=Math.floor(p[0]/cellSize), gy=Math.floor(p[1]/cellSize)
    let fx=0, fy=0
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
     const cell=grid.get((gx+dx)+','+(gy+dy))
     if(!cell)continue
     for(const o of cell){
      if(o===k)continue
      const q=positions[o], vx=p[0]-q[0], vy=p[1]-q[1], d=Math.hypot(vx,vy)||0.1
      if(d<minDist){
       const push=(minDist-d)/minDist*0.42
       fx+=(vx/d)*push*minDist;fy+=(vy/d)*push*minDist
      }
     }
    }
    p[0]+=fx;p[1]+=fy
   }
  }
 }
 return positions
}
function drawStar(ctx,x,y,outerR,innerR,points=8){
 ctx.beginPath()
 for(let i=0;i<points*2;i++){
  const r=i%2?innerR:outerR, a=(i*Math.PI)/points-Math.PI/2
  if(i===0)ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)
  else ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)
 }
 ctx.closePath()
}
function drawPolygon(ctx,x,y,r,sides,rot=0){
 ctx.beginPath()
 for(let i=0;i<sides;i++){
  const a=rot+(i*Math.PI*2)/sides
  if(i===0)ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)
  else ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)
 }
 ctx.closePath()
}
function edgeControlPoint(ax,ay,bx,by,curve){
 if(!curve)return [(ax+bx)/2,(ay+by)/2]
 const mx=(ax+bx)/2, my=(ay+by)/2, dx=bx-ax, dy=by-ay, len=Math.hypot(dx,dy)||1
 return [mx-(dy/len)*(len*curve), my+(dx/len)*(len*curve)]
}
function distToEdge(px,py,ax,ay,bx,by,curve){
 if(!curve){
  const vx=bx-ax, vy=by-ay, len2=vx*vx+vy*vy
  if(!len2)return Math.hypot(px-ax,py-ay)
  const t=Math.max(0,Math.min(1,((px-ax)*vx+(py-ay)*vy)/len2))
  return Math.hypot(px-(ax+t*vx),py-(ay+t*vy))
 }
 const [cx,cy]=edgeControlPoint(ax,ay,bx,by,curve)
 let best=Infinity
 for(let i=0;i<=12;i++){
  const t=i/12, u=1-t
  const x=u*u*ax+2*u*t*cx+t*t*bx, y=u*u*ay+2*u*t*cy+t*t*by
  const d=Math.hypot(px-x,py-y)
  if(d<best)best=d
 }
 return best
}
function graphPage(){
 return exploreWorkspace('grafo')
}
function drawGraph(){
 const model=buildGraphModel()
 const grouped=!globalGraph?null:computeGroupedGraph(model)
 const nodes=grouped?grouped.nodes:model.nodes
 const edges=grouped?grouped.edges:model.edges
 const chosen=model.chosen
 const infoEl=$('#info')
 if(!chosen.length){
  if(infoEl)infoEl.innerHTML='<p class="meta">Nenhum resultado com esses filtros. Limpe os filtros no painel lateral.</p>'
  const svgGroup=$('#graph g');if(svgGroup)svgGroup.innerHTML=''
  graphControl=null;return
 }
 const neighborsOf=k=>edges.filter(e=>e.a===k||e.b===k).map(e=>e.a===k?e.b:e.a)
 if(!nodes[graphId]||(X[graphId]&&!model.allowed.has(graphId)))graphId=chosen[0].id
 let focusKey=graphId
 if(grouped&&grouped.expToCluster[graphId])focusKey=grouped.expToCluster[graphId]
 if(!globalGraph&&!neighborsOf(focusKey).length&&!nodes[focusKey]){
  focusKey=graphId=chosen[0].id
 }
 const show=new Set([focusKey])
 if(globalGraph){
  edges.forEach(e=>{show.add(e.a);show.add(e.b)})
  chosen.forEach(e=>{const k=grouped?.expToCluster[e.id]||e.id;if(nodes[k])show.add(k)})
 }else{
  for(let i=0;i<depth;i++)for(const k of [...show])neighborsOf(k).forEach(n=>show.add(n))
 }
 const visible=edges.filter(e=>show.has(e.a)&&show.has(e.b))
 const ids=[...show]
 const positions=layoutNodes(ids,visible,nodes,!globalGraph,focusKey)
 // Atualiza texto de resumo no painel lateral se houver.
 const statEl=$('#graph-stats')
 if(statEl)statEl.textContent=`${chosen.length} experiências · ${ids.length} nós visíveis · ${visible.length} conexões`
 // Atualiza painel de ficha contextual (#info).
 function updateInfo(selectedKey=focusKey){
  if(!infoEl)return
  const n=nodes[selectedKey]
  if(!n){infoEl.innerHTML='';return}
  if(X[n.id]){
   infoEl.innerHTML=contextualExperiencePanel(X[n.id],neighborsOf(selectedKey),nodes)
  }else if(n.type==='Agrupamento'){
   infoEl.innerHTML=contextualClusterPanel(n,nodes)
  }else if(R[n.id]){
   infoEl.innerHTML=contextualRegionPanel(R[n.id])
  }else if(C[n.id]){
   infoEl.innerHTML=contextualCityPanel(C[n.id])
  }else if(T[n.id]){
   infoEl.innerHTML=contextualThemePanel(n.id,T[n.id])
  }else{
   infoEl.innerHTML=`<small>${esc(n.type)}</small><h3>${esc(n.label)}</h3><div class="row">${btn('local','Explorar conexões',n.id,'primary')}</div><p>${[...new Set(neighborsOf(selectedKey))].slice(0,24).map(k=>nodes[k]?btn('selectNode',esc(nodes[k].label),k,'chip'):'').join(' ')}</p>`
  }
 }
 // Fallback leve para testes Node VM sem Canvas 2D.
 const canvas=$('#graph-canvas'), svg=$('#graph'), svgGroup=$('#graph g')
 if(!canvas||typeof canvas.getContext!=='function'){
  if(svgGroup){
   const near=neighborsOf(focusKey)
   svgGroup.innerHTML=visible.map(({a,b,note})=>`<path d="M${positions[a]}L${positions[b]}"><title>${esc(note||'Estrutural')}</title></path>`).join('')+
   ids.map(k=>{const n=nodes[k];return `<g data-node="${esc(k)}" transform="translate(${positions[k]})" opacity="${k===focusKey||near.includes(k)?1:.52}"><title>${esc(n.label)}</title><circle r="${k===focusKey?14:9}" fill="${colors[n.type]||'#ccc'}"/></g>`}).join('')
  }
  graphControl=()=>{}
  updateInfo(focusKey)
  return
 }
 // Motor Canvas 2D 60fps para o navegador real.
 const ctx=canvas.getContext('2d')
 const stage=$('#stage')
 const dpr=Math.min(window.devicePixelRatio||1,2)
 const w=Math.max(300,stage.clientWidth||900), h=Math.max(300,stage.clientHeight||560)
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 canvas.style.width=w+'px';canvas.style.height=h+'px'
 const modeKey=`${globalGraph?'G':'L'}:${state.ui.groupBy}:${JSON.stringify(filters)}:${hideRejected}`
 let tx=0, ty=0, z=1, hoverId=null, hoverEdge=null, pinnedEdge=null
 function fit(){
  const pts=ids.map(k=>positions[k])
  const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1])
  const minX=Math.min(...xs), maxX=Math.max(...xs), minY=Math.min(...ys), maxY=Math.max(...ys)
  const width=Math.max(120,maxX-minX), height=Math.max(120,maxY-minY)
  const padX=Math.min(190,w*0.28), padY=Math.min(140,h*0.24)
  z=Math.max(0.08,Math.min(1.35,Math.min((w-padX)/width,(h-padY)/height)))
  tx=w/2-(minX+width/2)*z
  ty=h/2-(minY+height/2)*z
  saveCam()
 }
 function centerOn(k,targetZoom=null){
  const p=positions[k];if(!p)return
  if(targetZoom!=null)z=targetZoom
  else if(z<0.65)z=0.95
  tx=w/2-p[0]*z;ty=h/2-p[1]*z
  saveCam()
 }
 function saveCam(){
  graphCamera.tx=tx;graphCamera.ty=ty;graphCamera.z=z;graphCamera.modeKey=modeKey
 }
 if(graphCamera.modeKey===modeKey&&graphCamera.z!=null){
  tx=graphCamera.tx;ty=graphCamera.ty;z=graphCamera.z
 }else{
  fit()
 }
 function zoomAt(factor,sx=w/2,sy=h/2){
  const next=Math.max(0.06,Math.min(4.5,z*factor))
  tx=sx-(sx-tx)*next/z;ty=sy-(sy-ty)*next/z;z=next
  saveCam();schedulePaint()
 }
 function nodeRadius(k,n){
  if(n.type==='País')return 26
  if(n.type==='Região')return 22
  if(n.type==='Agrupamento')return Math.min(34,18+Math.sqrt(n.members.length)*2.6)
  if(n.type==='Cidade')return 14
  if(n.type==='Tema'||n.type==='Conjunto')return 11
  if(n.type==='Itinerário')return 13
  if(n.type==='Evento')return 15
  const degBoost=isFavorite(k)||isMustDo(k)?3:0
  return 14+degBoost
 }
 let raf=0
 function schedulePaint(){
  if(raf)return
  raf=requestAnimationFrame(()=>{raf=0;paint()})
 }
 graphRenderNow=schedulePaint
 function paint(){
  ctx.save()
  ctx.scale(dpr,dpr)
  ctx.clearRect(0,0,w,h)
  // Fundo sutil com grade pontilhada imperial.
  const step=28*z
  if(step>=10){
   ctx.fillStyle='rgba(213,180,121,0.08)'
   const ox=((tx%step)+step)%step, oy=((ty%step)+step)%step
   for(let gx=ox;gx<w;gx+=step)for(let gy=oy;gy<h;gy+=step)ctx.fillRect(gx,gy,1.2,1.2)
  }
  const activeKey=focusKey
  const nearSet=new Set(neighborsOf(activeKey))
  const pad=80
  const toScreen=(wx,wy)=>[wx*z+tx,wy*z+ty]
  const inView=(sx,sy,r=40)=>sx>=-r-pad&&sx<=w+r+pad&&sy>=-r-pad&&sy<=h+r+pad
  // 1. Arestas
  for(const ed of visible){
   const pa=positions[ed.a], pb=positions[ed.b]
   if(!pa||!pb)continue
   const [ax,ay]=toScreen(pa[0],pa[1]), [bx,by]=toScreen(pb[0],pb[1])
   if((ax<-pad&&bx<-pad)||(ax>w+pad&&bx>w+pad)||(ay<-pad&&by<-pad)||(ay>h+pad&&by>h+pad))continue
   const fam=REL_FAMILY_META[ed.family]||REL_FAMILY_META.editorial
   const isRelated=ed.a===activeKey||ed.b===activeKey||ed.a===hoverId||ed.b===hoverId
   const isEdgeHot=ed===hoverEdge||ed===pinnedEdge
   ctx.save()
   ctx.beginPath()
   if(fam.curve){
    const [cx,cy]=edgeControlPoint(ax,ay,bx,by,fam.curve)
    ctx.moveTo(ax,ay);ctx.quadraticCurveTo(cx,cy,bx,by)
   }else{
    ctx.moveTo(ax,ay);ctx.lineTo(bx,by)
   }
   ctx.setLineDash(fam.dash)
   ctx.strokeStyle=isEdgeHot?'#ffffff':isRelated?fam.color:fam.color+'55'
   ctx.lineWidth=isEdgeHot?3:isRelated?fam.width*1.35:fam.width*(ed.weight>1?1.2:0.85)
   ctx.stroke()
   ctx.setLineDash([])
   // Seta direcional ou marcador de ponto médio quando relevante.
   if(fam.arrow&&(isRelated||isEdgeHot||z>0.65)){
    const ang=Math.atan2(by-ay,bx-ax), rb=nodeRadius(ed.b,nodes[ed.b])*z+4
    const tipX=bx-Math.cos(ang)*rb, tipY=by-Math.sin(ang)*rb
    ctx.fillStyle=isEdgeHot?'#fff':fam.color
    ctx.beginPath()
    ctx.moveTo(tipX,tipY)
    ctx.lineTo(tipX-Math.cos(ang-0.45)*8,tipY-Math.sin(ang-0.45)*8)
    ctx.lineTo(tipX-Math.cos(ang+0.45)*8,tipY-Math.sin(ang+0.45)*8)
    ctx.closePath();ctx.fill()
   }
   if(ed.note&&(isEdgeHot||(isRelated&&z>0.7))){
    const [mx,my]=edgeControlPoint(ax,ay,bx,by,fam.curve)
    ctx.fillStyle='#101113'
    ctx.strokeStyle=fam.color
    ctx.lineWidth=1.5
    ctx.beginPath()
    ctx.moveTo(mx,my-5);ctx.lineTo(mx+5,my);ctx.lineTo(mx,my+5);ctx.lineTo(mx-5,my);ctx.closePath()
    ctx.fill();ctx.stroke()
   }
   ctx.restore()
  }
  // 2. Nós (auxiliares primeiro, selecionados por último).
  const order=[...ids].sort((a,b)=>{
   const scoreA=(a===activeKey?100:a===hoverId?90:nearSet.has(a)?50:['Tema','Conjunto'].includes(nodes[a].type)?0:20)
   const scoreB=(b===activeKey?100:b===hoverId?90:nearSet.has(b)?50:['Tema','Conjunto'].includes(nodes[b].type)?0:20)
   return scoreA-scoreB
  })
  const labelCandidates=[]
  for(const k of order){
   const n=nodes[k], p=positions[k];if(!p)continue
   const [sx,sy]=toScreen(p[0],p[1])
   const baseR=nodeRadius(k,n), sr=Math.max(4,baseR*z)
   if(!inView(sx,sy,sr+30))continue
   const isSel=k===activeKey, isHover=k===hoverId, isNear=nearSet.has(k)
   const isAux=n.type==='Tema'||n.type==='Conjunto'
   const isRej=X[k]&&vote(k)==='rejected'
   const isFav=X[k]&&isFavorite(k), isMust=X[k]&&isMustDo(k), isPlan=k in state.plan
   const sc=X[k]?userScore(k):null
   let alpha=1
   if(isRej)alpha=0.32
   else if(isAux&&!isSel&&!isHover&&!isNear)alpha=0.58
   else if(!isSel&&!isHover&&!isNear&&!globalGraph)alpha=0.72
   ctx.save()
   ctx.globalAlpha=alpha
   // Halo externo para seleção ou item no cenário.
   if(isSel||isHover){
    ctx.beginPath();ctx.arc(sx,sy,sr+6,0,Math.PI*2)
    ctx.strokeStyle=isSel?'#f1ede4':'#d5b479';ctx.lineWidth=isSel?2.5:1.8;ctx.stroke()
   }else if(isPlan){
    ctx.beginPath();ctx.setLineDash([3,3]);ctx.arc(sx,sy,sr+4,0,Math.PI*2)
    ctx.strokeStyle='#89cdb2';ctx.lineWidth=1.6;ctx.stroke();ctx.setLineDash([])
   }
   const fill=colors[n.type]||'#e5dfd5'
   // Forma por tipo de entidade.
   if(n.type==='País'){
    const s=sr*1.1
    ctx.fillStyle='#bd402f';ctx.strokeStyle='#d5b479';ctx.lineWidth=2.4
    ctx.beginPath();ctx.roundRect(sx-s,sy-s,s*2,s*2,5);ctx.fill();ctx.stroke()
    if(sr>=12){ctx.fillStyle='#fff';ctx.font=`600 ${Math.round(sr*0.72)}px Georgia,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('中国',sx,sy+1)}
   }else if(n.type==='Cidade'){
    const s=sr*0.92
    ctx.fillStyle='#192223';ctx.strokeStyle=fill;ctx.lineWidth=2
    ctx.beginPath();ctx.roundRect(sx-s,sy-s,s*2,s*2,4);ctx.fill();ctx.stroke()
   }else if(n.type==='Tema'){
    drawPolygon(ctx,sx,sy,sr,6,Math.PI/6)
    ctx.fillStyle='#171e26';ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=1.4;ctx.stroke()
   }else if(n.type==='Conjunto'){
    ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2)
    ctx.fillStyle='#211c26';ctx.fill()
    ctx.setLineDash([4,3]);ctx.strokeStyle=fill;ctx.lineWidth=1.6;ctx.stroke();ctx.setLineDash([])
   }else if(n.type==='Itinerário'){
    drawPolygon(ctx,sx,sy,sr,4,0)
    ctx.fillStyle='#281d18';ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=1.8;ctx.stroke()
   }else if(n.type==='Evento'){
    const img=(sr>=14)?nodeImage(k,schedulePaint):null
    if(img){
     ctx.save();drawStar(ctx,sx,sy,sr*1.12,sr*0.84,8);ctx.clip()
     ctx.drawImage(img,sx-sr*1.12,sy-sr*1.12,sr*2.24,sr*2.24)
     ctx.restore()
    }else{
     drawStar(ctx,sx,sy,sr*1.08,sr*0.78,8);ctx.fillStyle='#3a201b';ctx.fill()
    }
    drawStar(ctx,sx,sy,sr*1.08,sr*0.78,8);ctx.strokeStyle=fill;ctx.lineWidth=2;ctx.stroke()
   }else{
    // Experiência, Região ou Agrupamento (com foto real quando disponível e zoom suficiente!).
    const photoExpId=X[k]?k:(n.cover||null)
    const img=(photoExpId&&sr>=13)?nodeImage(photoExpId,schedulePaint):null
    ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2)
    ctx.fillStyle=n.type==='Região'||n.type==='Agrupamento'?'#231f18':'#1d2024'
    ctx.fill()
    if(img){
     ctx.save();ctx.beginPath();ctx.arc(sx,sy,sr-1.5,0,Math.PI*2);ctx.clip()
     ctx.drawImage(img,sx-sr,sy-sr,sr*2,sr*2)
     ctx.restore()
    }
    ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2)
    if(isRej)ctx.setLineDash([4,3])
    ctx.strokeStyle=isSel?'#fff':isFav?'#d5b479':fill
    ctx.lineWidth=n.type==='Região'||n.type==='Agrupamento'?2.6:1.9
    ctx.stroke();ctx.setLineDash([])
    if(n.type==='Agrupamento'&&sr>=14){
     ctx.fillStyle='rgba(16,17,19,0.78)'
     ctx.beginPath();ctx.roundRect(sx-16,sy+sr-9,32,16,8);ctx.fill()
     ctx.strokeStyle='#d5b479';ctx.lineWidth=1;ctx.stroke()
     ctx.fillStyle='#f1ede4';ctx.font='600 10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillText(String(n.members.length),sx,sy+sr-1)
    }
   }
   // Glifos de estado não-cromáticos (sem depender só de cor!).
   if(sr>=9){
    if(isFav){
     ctx.fillStyle='#d5b479';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillText('★',sx+sr*0.85,sy-sr*0.85)
    }
    if(isMust){
     ctx.fillStyle='#ff886d';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillText('◆',sx-sr*0.85,sy-sr*0.85)
    }
    if(sc!=null){
     ctx.fillStyle='#101113';ctx.strokeStyle='#89cdb2';ctx.lineWidth=1.2
     ctx.beginPath();ctx.roundRect(sx+sr*0.45,sy+sr*0.45,18,14,5);ctx.fill();ctx.stroke()
     ctx.fillStyle='#89cdb2';ctx.font='700 10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillText(String(sc),sx+sr*0.45+9,sy+sr*0.45+7)
    }else if(isRej){
     ctx.fillStyle='#ff886d';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillText('✕',sx+sr*0.8,sy+sr*0.8)
    }
   }
   ctx.restore()
   // Coletar candidato a rótulo com prioridade.
   let prio=1
   if(isSel||isHover)prio=100
   else if(isNear)prio=60
   else if(n.type==='País'||n.type==='Região'||n.type==='Agrupamento')prio=45
   else if(isFav||isMust||(sc!=null&&sc>=8))prio=35
   else if(n.type==='Cidade')prio=25
   else if(!isAux)prio=15
   const minZ=prio>=45?0.05:prio>=35?0.28:prio>=25?0.42:0.65
   if(z>=minZ||isSel||isHover||isNear){
    labelCandidates.push({k,n,sx,sy,sr,prio,isSel,isHover,isNear,isRej})
   }
  }
  // 3. Rótulos com prevenção de sobreposição (AABB collision).
  labelCandidates.sort((a,b)=>b.prio-a.prio)
  const placedBoxes=[]
  const overlaps=(bx,by,bw,bh)=>placedBoxes.some(([x,y,w0,h0])=>bx<x+w0&&bx+bw>x&&by<y+h0&&by+bh>y)
  ctx.font='12px "Segoe UI",Arial,sans-serif'
  for(const item of labelCandidates){
   const text=item.n.label.length>26?item.n.label.slice(0,24)+'…':item.n.label
   const tw=ctx.measureText(text).width+12, th=20
   const lx=item.sx-tw/2, ly=item.sy+item.sr+6
   if(!item.isSel&&!item.isHover&&overlaps(lx,ly,tw,th))continue
   placedBoxes.push([lx,ly,tw,th])
   ctx.save()
   ctx.globalAlpha=item.isRej?0.5:1
   ctx.fillStyle=item.isSel?'rgba(189,64,47,0.92)':item.isHover?'rgba(38,40,44,0.95)':'rgba(16,17,19,0.84)'
   ctx.strokeStyle=item.isSel?'#f1ede4':item.isNear?'rgba(213,180,121,0.55)':'rgba(255,255,255,0.12)'
   ctx.lineWidth=1
   ctx.beginPath();ctx.roundRect(lx,ly,tw,th,4);ctx.fill();ctx.stroke()
   ctx.fillStyle='#f1ede4'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(text,item.sx,ly+th/2)
   if(item.isSel&&item.n.zh&&z>=0.55){
    ctx.font='11px Georgia,serif';ctx.fillStyle='#d5b479'
    ctx.fillText(item.n.zh,item.sx,ly+th+11)
   }
   ctx.restore()
  }
  ctx.restore()
 }
 function hitNode(sx,sy){
  const wx=(sx-tx)/z, wy=(sy-ty)/z
  for(let i=ids.length-1;i>=0;i--){
   const k=ids[i], p=positions[k];if(!p)continue
   const r=Math.max(10/z,nodeRadius(k,nodes[k])+5/z)
   if(Math.hypot(wx-p[0],wy-p[1])<=r)return k
  }
  return null
 }
 function hitEdge(sx,sy){
  let best=null, bestD=9
  for(const ed of visible){
   const pa=positions[ed.a], pb=positions[ed.b];if(!pa||!pb)continue
   const fam=REL_FAMILY_META[ed.family]||REL_FAMILY_META.editorial
   const d=distToEdge(sx,sy,pa[0]*z+tx,pa[1]*z+ty,pb[0]*z+tx,pb[1]*z+ty,fam.curve)
   if(d<bestD){bestD=d;best=ed}
  }
  return best
 }
 function updateEdgeTip(ed,sx=null,sy=null){
  const tip=$('#graph-edge-tip');if(!tip)return
  if(!ed){tip.hidden=true;return}
  const fam=REL_FAMILY_META[ed.family]||REL_FAMILY_META.editorial
  const aName=nodes[ed.a]?.label||ed.a, bName=nodes[ed.b]?.label||ed.b
  tip.innerHTML=`<span class="edge-badge" style="border-color:${fam.color};color:${fam.color}">${esc(fam.label)} · ${esc(ed.kindLabel)}</span><strong>${esc(aName)} ↔ ${esc(bName)}</strong>${ed.note?`<p>${esc(ed.note)}</p>`:`<p>${esc(fam.desc)}</p>`}`
  tip.hidden=false
 }
 function selectEntity(k,center=false){
  if(!k)return
  if(nodes[k]?.type==='Agrupamento'){
   expandedClusters.add(k)
   if(nodes[k].members[0]){graphId=nodes[k].members[0];pushGraphNav(graphId)}
   saveCam();drawGraph();return
  }
  graphId=k;pushGraphNav(k);focusKey=k
  if(center)centerOn(k)
  if(!state.ui.rightOpen){state.ui.rightOpen=true;save();const rp=$('#right-pane');if(rp)rp.classList.remove('collapsed')}
  updateInfo(k);updateHistoryButtons();schedulePaint()
 }
 function updateHistoryButtons(){
  const b=$('[data-do="graphBack"]'), f=$('[data-do="graphForward"]')
  if(b)b.disabled=!canGraphBack()
  if(f)f.disabled=!canGraphForward()
 }
 graphControl=action=>{
  if(action==='fit')fit()
  else if(action==='center')centerOn(focusKey,Math.max(z,1))
  else if(action==='plus')zoomAt(1.35)
  else if(action==='minus')zoomAt(1/1.35)
  else if(action==='graphBack'){const prev=stepGraphNav(-1);if(prev){focusKey=prev;centerOn(prev);updateInfo(prev);updateHistoryButtons()}}
  else if(action==='graphForward'){const next=stepGraphNav(1);if(next){focusKey=next;centerOn(next);updateInfo(next);updateHistoryButtons()}}
  else if(action==='collapseClusters'){expandedClusters.clear();drawGraph();return}
  schedulePaint()
 }
 let drag=null, moved=false
 canvas.onpointerdown=ev=>{
  const rect=canvas.getBoundingClientRect(), sx=ev.clientX-rect.left, sy=ev.clientY-rect.top
  const id=hitNode(sx,sy)
  moved=false
  drag={id,x:ev.clientX,y:ev.clientY,pos:id?[...positions[id]]:[tx,ty]}
  canvas.setPointerCapture?.(ev.pointerId)
 }
 canvas.onpointermove=ev=>{
  const rect=canvas.getBoundingClientRect(), sx=ev.clientX-rect.left, sy=ev.clientY-rect.top
  if(!drag){
   const hid=hitNode(sx,sy)
   const hedge=hid?null:hitEdge(sx,sy)
   if(hid!==hoverId||hedge!==hoverEdge){
    hoverId=hid;hoverEdge=hedge
    canvas.style.cursor=hid||hedge?'pointer':'grab'
    updateEdgeTip(hedge||pinnedEdge)
    schedulePaint()
   }
   return
  }
  const dx=ev.clientX-drag.x, dy=ev.clientY-drag.y
  if(Math.hypot(dx,dy)>4)moved=true
  if(drag.id){
   positions[drag.id]=[drag.pos[0]+dx/z,drag.pos[1]+dy/z]
   graphCamera.positions[drag.id]=[...positions[drag.id]]
  }else{
   tx=drag.pos[0]+dx;ty=drag.pos[1]+dy;saveCam()
  }
  schedulePaint()
 }
 canvas.onpointerup=ev=>{
  const rect=canvas.getBoundingClientRect(), sx=ev.clientX-rect.left, sy=ev.clientY-rect.top
  if(drag&&!moved){
   if(drag.id){pinnedEdge=null;updateEdgeTip(null);selectEntity(drag.id,false)}
   else{
    const edgeHit=hitEdge(sx,sy)
    pinnedEdge=edgeHit===pinnedEdge?null:edgeHit
    updateEdgeTip(pinnedEdge)
    schedulePaint()
   }
  }
  drag=null
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onwheel=ev=>{
  ev.preventDefault()
  const rect=canvas.getBoundingClientRect()
  zoomAt(ev.deltaY>0?0.86:1.16,ev.clientX-rect.left,ev.clientY-rect.top)
 }
 canvas.onkeydown=ev=>{
  if(ev.key==='+'||ev.key==='='){ev.preventDefault();graphControl('plus')}
  else if(ev.key==='-'||ev.key==='_'){ev.preventDefault();graphControl('minus')}
  else if(ev.key==='0'){ev.preventDefault();graphControl('center')}
  else if(ev.key==='f'||ev.key==='F'){ev.preventDefault();graphControl('fit')}
  else if(ev.key==='['||(ev.altKey&&ev.key==='ArrowLeft')){ev.preventDefault();graphControl('graphBack')}
  else if(ev.key===']'||(ev.altKey&&ev.key==='ArrowRight')){ev.preventDefault();graphControl('graphForward')}
  else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key)){
   ev.preventDefault()
   const cur=positions[focusKey];if(!cur)return
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key]
   const candidates=neighborsOf(focusKey).filter(k=>positions[k])
   let best=null, bestScore=-Infinity
   for(const k of candidates){
    const dx=positions[k][0]-cur[0], dy=positions[k][1]-cur[1], len=Math.hypot(dx,dy)||1
    const dot=(dx*dir[0]+dy*dir[1])/len
    if(dot>0.25&&dot/Math.sqrt(len)>bestScore){bestScore=dot/Math.sqrt(len);best=k}
   }
   if(!best&&candidates.length){
    // Fallback para o nó visível mais próximo na direção se não houver vizinho nesse quadrante.
    for(const k of ids){
     if(k===focusKey||!positions[k])continue
     const dx=positions[k][0]-cur[0], dy=positions[k][1]-cur[1], len=Math.hypot(dx,dy)||1
     const dot=(dx*dir[0]+dy*dir[1])/len
     if(dot>0.5&&dot/len>bestScore){bestScore=dot/len;best=k}
    }
   }
   if(best)selectEntity(best,true)
  }else if(ev.key==='Enter'&&X[focusKey]){
   go('ficha/'+focusKey)
  }
 }
 updateInfo(focusKey);updateHistoryButtons();schedulePaint()
}
