function results(){
 if(mapInstance){mapInstance.remove();mapInstance=null}
 const rows=matches()
 if(page==='mapa')mapView(rows)
 else $('#results').innerHTML=`<div class="heading"><span>${rows.length} fichas</span>${link('mapa','Ver no mapa ↗')}</div>`+cards(rows)
}
function render(top=false){
 if(mapInstance){mapInstance.remove();mapInstance=null}
 if(modal.open)modal.close()
 ;[page,arg]=location.hash.slice(1).split('/')
 if(!Object.hasOwn(nav,page)&&page!=='ficha')page='inicio'
 if(page==='ficha'&&!Object.hasOwn(X,arg))page='explorar'
 if(page==='regioes'&&!Object.hasOwn(R,arg))arg=''
 header()
 const pages={inicio:home,regioes:()=>arg?region(R[arg]):summit('Regiões')+regions(),ficha:()=>detail(X[arg]),grafo:graphPage,conselho:council,conjuntos:clusters,pesquisa:researchPage,roteiro:plan}
 main.innerHTML=pages[page]?pages[page]():summit(nav[page])+toolbar()+'<div id="results"></div>'
 if($('#results'))results()
 if(page==='grafo')drawGraph()
 if(top)scrollTo(0,0)
}
function go(path){if(location.hash==='#'+path)render(true);else location.hash=path}
window.addEventListener('hashchange',()=>render(true))
document.addEventListener('error',ev=>{
 if(ev.target.matches?.('.photo img')){
  const el=ev.target
  if(el.dataset.original&&el.getAttribute('src')!==el.dataset.original){
   el.src=el.dataset.original
   return
  }
  el.previousElementSibling.textContent='Foto indisponível'
  el.remove()
 }
},true)
document.addEventListener('click',ev=>{
 const button=ev.target.closest('[data-do]')
 if(!button)return
 ev.preventDefault()
 const {do:action,id}=button.dataset
 switch(action){
  case 'tv':state.tv=!state.tv;break
  case 'prev':case 'next':slide=(slide+(action==='next'?1:3))%4;break
  case 'reset':filters={};break
  case 'list':list=!list;break
  case 'plan':if(id in state.plan)delete state.plan[id];else state.plan[id]=null;break
  case 'person':state.person=id;break
  case 'removeVote':editVote(id,null);toast('Voto removido');break
  case 'export':return download('votes',{version:1,changes:Object.values(state.changes)})
  case 'import':return $('#votes').click()
  case 'exportPlan':return download('itinerario',{id:'plan-candidate',name:'Lista candidata',items:Object.entries(state.plan).map(([experience_id,day])=>({experience_id,day}))})
  case 'issue':researchFilter=id;break
  case 'delGroup':state.groups=state.groups.filter(g=>g.id!==id);break
  case 'regionMap':filters={region:id};return go('mapa')
  case 'regionResearch':return go('pesquisa/'+id)
  case 'pin':filters={q:id};return go('mapa')
  case 'theme':filters={theme:id,...(arg&&Object.hasOwn(R,arg)?{region:arg}:{})};return go('explorar')
  case 'local':graphId=id;globalGraph=false;depth=1;if(page!=='grafo'){filters={};hideRejected=false}return go('grafo')
  case 'global':globalGraph=!globalGraph;break
  case 'hide':hideRejected=!hideRejected;break
  case 'plus':case 'minus':case 'center':case 'fit':return graphControl?.(action)
  case 'zoom':{
   const [k,num]=id.split(':'),e=X[k],i=+num
   modal.innerHTML=btn('close','Fechar ×')+photo(e,i,true)+credit(e.images[i])+(e.images.length>1?btn('zoom','Próxima foto →',k+':'+((i+1)%e.images.length)):'')
   if(!modal.open)modal.showModal();return
  }
  case 'close':return modal.close()
 }
 save();render()
})
document.addEventListener('input',ev=>{
 if(ev.target.id==='search'){filters.q=ev.target.value;results()}
})
document.addEventListener('change',async ev=>{
 const el=ev.target
 if(el.id==='votes'){
  try{reconcile(JSON.parse(await el.files[0].text()));render();toast('Importação concluída')}
  catch(error){toast(error.message);el.value=''}
  return
 }
 if(!el.dataset.field)return
 const [key,id]=el.dataset.field.split(':'),v=el.value
 switch(key){
  case 'person':state.person=v;break
  case 'vote':editVote(id,v);toast(v?'Voto salvo neste navegador':'Voto removido');break
  case 'f':filters[id]=v;filters.more=$('#more')?.open;break
  case 'day':state.plan[id]=v?Number(v):null;break
  case 'council':councilFilter=v;break
  case 'focus':graphId=v;globalGraph=false;break
  case 'depth':depth=Number(v);globalGraph=false;break
  default:return
 }
 save();render()
})
document.addEventListener('submit',ev=>{
 ev.preventDefault()
 const form=ev.target,fd=new FormData(form)
 if(form.id==='ballot'){
  editVote(form.dataset.id,$('[data-field="choice"]').value,fd.get('reason'),fd.get('comment'));toast('Voto registrado')
 }
 if(form.id==='money'){
  const num=k=>fd.get(k)?Number(fd.get(k)):null
  const rates=[]
  for(const currency of ['HKD','CNY','MOP']){
   const brl=num(currency),day=fd.get('date'+currency)
   if(brl==null&&!day)continue
   if(!day||!(brl>0))return toast('Informe taxa positiva e data para '+currency)
   rates.push({currency,brl,date:day})
  }
  if(num('max')!=null&&num('min')>num('max'))return toast('Revise a faixa de orçamento.')
  state.rates=rates;state.budget={currency:'BRL',minimum:num('min'),maximum:num('max')};toast('Parâmetros salvos')
 }
 if(form.id==='group'){
  const members=Object.keys(state.plan)
  if(!members.length||!fd.get('name').trim())return toast('Escolha fichas no atlas e informe um nome.')
  state.groups.push({id:'custom-'+Date.now(),name:fd.get('name').trim(),kind:$('[data-field="kind"]').value,members})
 }
 save();render()
})
render()
