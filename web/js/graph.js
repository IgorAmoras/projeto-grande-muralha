const colors={País:'#e34f39',Região:'#e0b464',Cidade:'#76bfa8',Experiência:'#e5dfd5',Evento:'#ff886d',Tema:'#8aaed0',Conjunto:'#bc96ce',Itinerário:'#d59a7a'}
const graphNodes=()=>[{id:'CN',label:'China',type:'País'},
 ...D.regions.map(r=>({id:r.id,label:r.name,type:'Região'})),
 ...D.cities.map(r=>({id:r.id,label:r.name,type:'Cidade'})),
 ...Object.entries(T).map(([id,label])=>({id,label,type:'Tema'})),
 ...groups().map(g=>({id:g.id,label:g.name,type:'Conjunto'})),
 ...D.itineraries.map(g=>({id:g.id,label:g.name,type:'Itinerário'})),
 ...E.map(e=>({id:e.id,label:e.name.pt,type:e.entity_type==='event'?'Evento':'Experiência'}))]
function graphPage(){
 const nodeLabels=Object.fromEntries(graphNodes().map(n=>[n.id,n.label]))
 return summit('Grafo de conhecimento','Selecione um nó para destacar vizinhos. Arraste os nós ou o fundo e use a roda para ampliar.')+
 `<div class="toolbar">${sel('focus',nodeLabels,graphId,'Nó central')}${btn('global',globalGraph?'Ver grafo local':'Ver grafo global')}
 ${sel('depth',{1:'1 nível',2:'2 níveis',3:'3 níveis'},depth,'Profundidade')}
 ${sel('f:region',{'':'Todas as regiões',...titles(D.regions)},filters.region,'Região')}
 ${sel('f:theme',{'':'Todos os temas',...T},filters.theme,'Tema')}
 ${btn('hide',hideRejected?'Mostrar descartados':'Ocultar descartados')}
 ${btn('reset','Limpar')}</div>
 <div class="toolbar">${btn('plus','＋')}${btn('minus','−')}${btn('center','Centralizar seleção')}${btn('fit','Enquadrar')}</div>
 <div id="stage"><svg id="graph" aria-label="Grafo interativo"><g></g></svg></div>
 <div class="legend">${Object.entries(colors).map(([k,c])=>`<span style="color:${c}">● ${k}</span>`).join('')} · Traço contínuo para estrutura, tracejado para hipótese editorial</div><div id="info" class="panel"></div>`
}
let graphControl
function drawGraph(){
 const nodes=index(graphNodes()),edges=[]
 const edge=(a,b,n='')=>{if(a&&b)edges.push({a,b,n})}
 const chosen=E.filter(e=>(!filters.region||filters.region===e.region_id)&&(!filters.theme||e.categories.includes(filters.theme))&&(!hideRejected||vote(e.id)!=='rejected'))
 const allowed=new Set(chosen.map(e=>e.id))
 for(const e of chosen){
  edge(e.id,e.city_id||e.region_id);edge(e.id,e.parent_id)
  for(const t of e.categories)edge(e.id,t)
 }
 for(const c of D.cities)if(chosen.some(e=>e.city_id===c.id))edge(c.id,c.region_id)
 for(const r of D.regions)if(chosen.some(e=>e.region_id===r.id))edge(r.id,'CN')
 for(const g of groups())for(const k of g.members)if(allowed.has(k))edge(g.id,k)
 for(const it of D.itineraries)for(const item of it.items)if(allowed.has(item.experience_id))edge(it.id,item.experience_id)
 for(const r of D.relations)if([r.origin,r.target].every(k=>!X[k]||allowed.has(k)))edge(r.origin,r.target,r.note)
 const neighbors=k=>edges.filter(e=>e.a===k||e.b===k).map(e=>e.a===k?e.b:e.a)
 if(!chosen.length){$('#info').textContent='Nenhum resultado. Limpe os filtros.';graphControl=null;return}
 if(!neighbors(graphId).length)graphId=chosen[0].id
 const show=new Set([graphId])
 if(globalGraph)edges.forEach(e=>{show.add(e.a);show.add(e.b)})
 else for(let i=0;i<depth;i++)for(const k of [...show])neighbors(k).forEach(n=>show.add(n))
 const visible=edges.filter(e=>show.has(e.a)&&show.has(e.b))
 const svg=$('#graph'),group=$('#graph g'),w=svg.clientWidth,h=svg.clientHeight
 const ids=[...show], cols=Math.ceil(Math.sqrt(ids.length*0.75))
 const local=ids.length<=14
 let tx,ty,z
 const positions={}
 ids.forEach((k,i)=>{
  const angle=(i-1)*Math.PI*2/(ids.length-1)
  positions[k]=local?(i?[Math.cos(angle)*Math.max(235,ids.length*37),Math.sin(angle)*Math.max(165,ids.length*20)]:[0,0]):[(i%cols)*205+((Math.floor(i/cols)%2)*35),Math.floor(i/cols)*92]
 })
 const transform=()=>group.setAttribute('transform',`translate(${tx},${ty}) scale(${z})`)
 function fit(){
  const [xs,ys]=[0,1].map(i=>Object.values(positions).map(p=>p[i]))
  const width=Math.max(...xs)-Math.min(...xs),height=Math.max(...ys)-Math.min(...ys)
  z=Math.min(w/(width+210),h/(height+105),1.4)
  tx=w/2-(Math.min(...xs)+width/2)*z;ty=h/2-(Math.min(...ys)+height/2)*z;transform()
 }
 function zoom(f,x=w/2,y=h/2){
  const next=Math.max(.075,Math.min(4,z*f))
  tx=x-(x-tx)*next/z;ty=y-(y-ty)*next/z;z=next;transform()
 }
 function paint(){
  const near=neighbors(graphId)
  group.innerHTML=visible.map(({a,b,n})=>`<path d="M${positions[a]}L${positions[b]}" stroke="${[a,b].includes(graphId)?'#ceab72':'#455050'}" stroke-width="${[a,b].includes(graphId)?2:1}" ${n?'stroke-dasharray="6 5"':''}><title>${esc(n||'Estrutural')}</title></path>`).join('')+
  ids.map(k=>{
   const {label,type}=nodes[k],active=graphId===k
   return `<g data-node="${esc(k)}" transform="translate(${positions[k]})" opacity="${active||near.includes(k)?1:.52}"><title>${esc(label)}</title>
   <circle r="${active?14:9}" fill="${colors[type]}" stroke="${active?'#fff':'#101113'}" stroke-width="3"/>
   ${z>.48||active||near.includes(k)?`<text y="30" text-anchor="middle">${esc(label.length>24?label.slice(0,22)+'…':label)}</text>`:''}</g>`
  }).join('')
 }
 function info(){
  const n=nodes[graphId]
  $('#info').innerHTML=`<small>${n.type}</small><h3>${esc(n.label)}</h3><div class="row">${X[n.id]?link('ficha/'+n.id,'Abrir ficha ↗','primary'):''}${btn('local','Explorar a partir daqui',n.id)}</div><p>${[...new Set(neighbors(graphId))].map(k=>btn('local',esc(nodes[k].label),k,'chip')).join(' ')}</p>`
 }
 graphControl=action=>{
  if(action==='fit')fit()
  else if(action==='center'){z=1;tx=w/2-positions[graphId][0];ty=h/2-positions[graphId][1];transform()}
  else zoom(action==='plus'?1.35:1/1.35)
  paint()
 }
 let drag
 svg.onpointerdown=ev=>{const id=ev.target.closest('[data-node]')?.dataset.node;drag={id,x:ev.clientX,y:ev.clientY,pos:id?positions[id]:[tx,ty]};svg.setPointerCapture(ev.pointerId)}
 svg.onpointermove=ev=>{
  if(!drag)return
  const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y,[x,y]=drag.pos
  if(drag.id){positions[drag.id]=[x+dx/z,y+dy/z];paint()}
  else{tx=x+dx;ty=y+dy;transform()}
 }
 svg.onpointerup=ev=>{if(drag?.id){graphId=drag.id;paint();info()}drag=null}
 svg.onpointercancel=()=>drag=null
 svg.onwheel=ev=>{ev.preventDefault();const b=svg.getBoundingClientRect();zoom(ev.deltaY>0?.85:1.18,ev.clientX-b.left,ev.clientY-b.top);paint()}
 fit();paint();info()
}
function mapView(rows){
 const points=rows.filter(hasGeo), missing=rows.filter(e=>!hasGeo(e))
 $('#results').innerHTML=`<p>${points.length} referências WGS84 · ${missing.length} sem ponto compatível. O marcador pode representar parte de um conjunto.</p>
 <div id="map"></div><p id="mapstatus">Mapa de ruas online · toque em um grupo para ampliar.</p>
 <details><summary>Sem ponto compatível (${missing.length})</summary>${chips(missing.map(e=>e.id))}</details>${chips(points.map(e=>e.id))}`
 const pos=e=>[e.coordinates.latitude,e.coordinates.longitude]
 const m=mapInstance=L.map('map',{scrollWheelZoom:false,maxZoom:18}).setView([30,110],4)
 const layer=L.layerGroup().addTo(m)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19}).on('tileerror',()=>{$('#mapstatus')&&($('#mapstatus').textContent='Fundo cartográfico indisponível. Os pontos continuam navegáveis.')}).addTo(m)
 if(points.length)m.fitBounds(points.map(pos),{padding:[40,40],maxZoom:15})
 function markers(){
  layer.clearLayers()
  const clusters=[]
  for(const e of points){
   const pixel=m.latLngToLayerPoint(pos(e))
   const match=clusters.find(g=>g.pixel.distanceTo(pixel)<40)
   if(match)match.items.push(e)
   else clusters.push({pixel,items:[e]})
  }
  for(const {items} of clusters){
   const e=items[0], multi=items.length>1
   const marker=L.marker(pos(e),{title:multi?items.length+' pontos':e.name.pt,icon:L.divIcon({className:'pin '+e.region_id,iconSize:[32,32],html:multi?String(items.length):'●'})}).addTo(layer)
   marker.on('click',()=>{if(!multi)location.hash='ficha/'+e.id
    else if(m.getZoom()===18)marker.bindPopup(chips(items.map(x=>x.id))).openPopup()
    else m.setView(pos(e),Math.min(18,m.getZoom()+2))})
  }
 }
 m.on('zoomend',markers);markers()
}
