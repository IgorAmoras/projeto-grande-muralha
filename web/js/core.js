const $ = sel=>document.querySelector(sel)
const $$ = sel=>[...document.querySelectorAll(sel)]
const D = JSON.parse($('#data').textContent), E=D.experiences, trip=D.trip
const index=rows=>Object.fromEntries(rows.map(x=>[x.id,x]))
const X=index(E), R=index(D.regions), C=index(D.cities), T=D.taxonomy, research=index(D.logistics).research
const {members,scale}=D.council, people=Object.keys(members)
const nav={grafo:'Exploração',descoberta:'Descoberta',explorar:'Catálogo',regioes:'Regiões',mapa:'Mapa',conselho:'Conselho',roteiro:'Planejamento',conjuntos:'Conjuntos',pesquisa:'Pesquisa',inicio:'Editorial'}
const main=$('main'), modal=$('dialog'), storage='great-wall-v1-'+people.join('-')
const days=trip.start?Math.round((Date.parse(trip.end)-Date.parse(trip.start))/86400000)+1:30
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const date=s=>s?s.slice(0,10).split('-').reverse().join('/'):'A confirmar'
const opts=(o,value)=>Object.entries(o).map(([k,n])=>`<option value="${esc(k)}" ${k===String(value)?'selected':''}>${esc(n)}</option>`).join('')
const sel=(key,values,value,label)=>`<select aria-label="${esc(label||key)}" data-field="${esc(key)}">${opts(values,value)}</select>`
const btn=(action,text,id='',cls='')=>`<button type="button" class="${cls}" data-do="${action}" data-id="${esc(id)}">${text}</button>`
const link=(path,text,cls='')=>`<a class="${cls}" href="#${path}">${text}</a>`
const chips=ids=>ids.map(k=>X[k]?link('ficha/'+k,esc(X[k].name.pt),'chip'):'').join(' ')
const titles=rows=>Object.fromEntries(rows.map(o=>[o.id,o.name.pt||o.name]))
const mainRecords=E.filter(e=>!e.parent_id)
const avail={unverified:'A confirmar',unavailable:'Indisponível',confirmed:'Confirmada',seasonal:'Sazonal'}
const env={indoor:'Interno',outdoor:'Externo',mixed:'Misto',unknown:'Ambiente a verificar'}
const kind={geographic:'Geográfico',thematic:'Temático',logistical:'Logístico',historical:'Histórico',seasonal:'Sazonal'}
const foreignAccess={allowed:'Permitido a estrangeiros',restricted:'Acesso restrito / atenção',unknown:'Acesso a verificar'}
const flags={photo:'Sem foto',source:'Sem fonte externa',geo:'Sem ponto WGS84',cost:'Custo pendente',hours:'Horários pendentes',event:'Calendário pendente',foreign:'Acesso de estrangeiros',old:'Revisão necessária',duration:'Duração pendente'}
const hasGeo=e=>e?.coordinates?.system==='WGS84'&&e.coordinates.latitude!=null&&e.coordinates.longitude!=null
const ENTITY_PT={museum:'Museu',complex:'Complexo',architectural_complex:'Conjunto arquitetônico',event:'Evento',cultural_space:'Espaço cultural',district:'Bairro histórico',archaeological_site:'Sítio arqueológico',infrastructure:'Infraestrutura',industrial_site:'Sítio industrial',transport:'Transporte',memorial:'Memorial',natural_area:'Área natural',urban_district:'Distrito urbano',landscape:'Paisagem',historic_site:'Sítio histórico',temple:'Templo',park:'Parque',mountain:'Montanha',market:'Mercado',religious_site:'Local sagrado',monument:'Monumento',religious_complex:'Complexo religioso',historical_site:'Sítio histórico',historic_district:'Distrito histórico',viewpoint:'Mirante',cultural_complex:'Complexo cultural',reserve:'Reserva',library:'Biblioteca',observatory:'Observatório',architecture:'Arquitetura',garden:'Jardim',food:'Gastronomia',venue:'Casa de espetáculo',natural_landmark:'Marco natural',site:'Sítio',academy:'Academia',village:'Vila',gallery:'Galeria',cultural_district:'Distrito cultural',theater:'Teatro',urban_landscape:'Paisagem urbana',service:'Serviço',factory:'Fábrica',cave:'Caverna',geological_site:'Geossítio',waterfront:'Orla',island:'Ilha',trail:'Trilha',wildlife_park:'Parque de fauna',palace:'Palácio',transport_experience:'Experiência ferroviária/transporte',house:'Casa histórica',shrine:'Santuário',performance:'Apresentação',engineering_landmark:'Marco de engenharia',route:'Rota',geopark:'Geoparque',urban_park:'Parque urbano',archive:'Arquivo'}
const REL_FAMILY_META={
 geographic:{label:'Geográfica',color:'#6db5a0',dash:[],width:1.4,arrow:false,curve:0,desc:'Proximidade física ou pertencimento territorial'},
 thematic:{label:'Temática',color:'#7fa2c9',dash:[2,4],width:1.15,arrow:false,curve:0,desc:'Afinidade de tema cultural ou assunto'},
 historical:{label:'Histórica',color:'#d49b54',dash:[10,4,2,4],width:1.6,arrow:false,curve:0.08,desc:'Mesmo período histórico ou contexto dinástico'},
 logistical:{label:'Logística',color:'#d9865b',dash:[6,2],width:1.8,arrow:true,curve:0.06,desc:'Dependência operacional, acesso ou sequência de roteiro'},
 hierarchical:{label:'Hierárquica',color:'#f1ede4',dash:[],width:2.3,arrow:true,curve:0,desc:'Experiência principal e subexperiência / parte integrante'},
 editorial:{label:'Hipótese editorial',color:'#e0b464',dash:[7,5],width:1.6,arrow:false,curve:0.18,desc:'Complementaridade, alternativa ou hipótese editorial de viagem'}
}
const REL_KIND_LABELS={
 located_in:'Localizado em',belongs_to:'Pertence a',related_to:'Relacionado a',complements:'Complementa',
 overlaps_with:'Sobrepõe-se a',alternative_to:'Alternativa a',nearby:'Próximo a',accessible_from:'Acessível a partir de',
 same_historical_period:'Mesmo período histórico',same_theme:'Mesmo tema',part_of:'Parte de',
 depends_on:'Depende de',available_during:'Disponível durante'
}
function relFamily(relKind){
 if(relKind==='located_in'||relKind==='nearby'||relKind==='accessible_from')return 'geographic'
 if(relKind==='same_theme'||relKind==='thematic')return 'thematic'
 if(relKind==='same_historical_period'||relKind==='historical')return 'historical'
 if(relKind==='depends_on'||relKind==='logistical')return 'logistical'
 if(relKind==='part_of'||relKind==='belongs_to'||relKind==='hierarchical')return 'hierarchical'
 return 'editorial'
}
function issues(e){
 const v=e.visit
 return Object.entries({photo:!e.images.length,source:!e.sources.some(s=>s.url),geo:!hasGeo(e),cost:e.cost.minimum==null||e.cost.maximum==null,hours:!v.opening_hours,event:e.entity_type==='event'&&v.availability!=='confirmed',foreign:v.foreign_visitor_access==='unknown',old:!e.last_verified||Date.now()-Date.parse(e.last_verified)>90*86400000,duration:e.duration_hours.recommended==null}).filter(([,v])=>v).map(([k])=>k)
}
let timer
function toast(t){const el=$('#toast');if(el){el.textContent=t;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',5000)}}
function art(e){
 const n=Number(e.id.split('-')[1])||0
 return `<svg class="art" aria-hidden="true" viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice"><circle cx="${610+n%5*24}" cy="172" r="94" fill="#b74635"/>${Array.from({length:26},(_,i)=>{
 i*=2;let path='M-5 480 '
 for(let x=-5;x<=915;x+=18)path+=`L${x} ${(185+i*5+56*Math.sin(x/155+n+i/32)+37*Math.sin(x/71+1+i/27)+16*Math.sin(x/37+i/12)).toFixed(1)} `
 return `<path d="${path}L915 480Z" fill="${i<22?'#263336':'#192426'}" stroke="#c2ad8059" stroke-width=".85"/>`
 }).join('')}</svg>`
}
function thumbUrl(im,size=960){
 const originalUrl=im?.remote_url
 if(!originalUrl)return null
 if(originalUrl.startsWith('https://upload.wikimedia.org/wikipedia/commons/'))
  return originalUrl.replace('/commons/','/commons/thumb/')+'/'+size+'px-'+originalUrl.split('/').pop()
 return originalUrl
}
function photoSrc(e,i=0,size=960){
 const im=e?.images?.[i]
 if(!im)return null
 return D.media[im.id]||thumbUrl(im,size)
}
function photo(e,i=0,eager=false){
 const im=e.images[i], originalUrl=im?.remote_url, src=photoSrc(e,i,960)
 return `<div class="photo ${e.region_id}">${art(e)}<span>${im?'Foto online':'Foto pendente'}</span>${src?`<img ${eager?'fetchpriority="high"':'loading="lazy"'} data-original="${esc(originalUrl)}" alt="${esc(im.alt_pt)}" src="${esc(src)}">`:''}</div>`
}
function credit(im){return im?`<span class="credit">${esc(im.caption_pt)} · <a target="_blank" rel="noopener" href="${esc(im.source_url)}">${esc(im.author)}</a> · <a target="_blank" rel="noopener" href="${esc(im.license_url)}">${esc(im.license)}</a>${im.season?' · Estação/edição: '+esc(im.season):''}</span>`:''}
const imgCache=new Map()
function nodeImage(expId,onReady){
 const e=X[expId];if(!e||!e.images.length)return null
 const im=e.images[0], src=photoSrc(e,0,320)
 if(!src)return null
 const cached=imgCache.get(im.id)
 if(cached){return cached.status==='ok'?cached.img:null}
 if(typeof Image==='undefined')return null
 const entry={status:'loading',img:new Image()}
 entry.img.decoding='async'
 entry.img.onload=()=>{entry.status='ok';onReady?.()}
 entry.img.onerror=()=>{
  if(im.remote_url&&entry.img.src!==im.remote_url){entry.img.src=im.remote_url;return}
  entry.status='err'
 }
 imgCache.set(im.id,entry)
 entry.img.src=src
 return null
}
const summit=(title,subtitle='')=>`<div class="title"><small>长城计划 &nbsp; / &nbsp; Caderno de viagem</small><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>`
function haversineKm(a,b){
 if(!hasGeo(a)||!hasGeo(b))return null
 const Rk=6371, rad=x=>x*Math.PI/180
 const dLat=rad(b.coordinates.latitude-a.coordinates.latitude), dLon=rad(b.coordinates.longitude-a.coordinates.longitude)
 const h=Math.sin(dLat/2)**2+Math.cos(rad(a.coordinates.latitude))*Math.cos(rad(b.coordinates.latitude))*Math.sin(dLon/2)**2
 return 2*Rk*Math.asin(Math.sqrt(h))
}
