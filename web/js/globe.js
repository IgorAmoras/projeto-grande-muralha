// Orthographic globe, with inverse projection for raster sampling and picking.
// A regional anchor is a cartographic label, never an experience location.
const anchors=/*ANCHORS*/{}
const regionCodes=['',...Object.keys(anchors)]
const rad=Math.PI/180
const globe={lon:105,lat:34,zoom:1,mask:null,flight:0,frame:0,hover:'',key:'',page:0}
const clampGlobe=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
function sphere(lon,lat){
 const a=lon*rad,b=lat*rad,s=Math.sin(b),c=Math.cos(b)
 return {
  project(lng,phi){
   const d=lng*rad-a,t=phi*rad,k=Math.cos(t)*Math.cos(d)
   return [Math.cos(t)*Math.sin(d),s*k-c*Math.sin(t),c*k+s*Math.sin(t)]
  },
  inverse(x,y){
   const z2=1-x*x-y*y
   if(z2<0)return null
   const z=Math.sqrt(z2)
   return [lon+Math.atan2(x,z*c+y*s)/rad,Math.asin(clampGlobe(z*s-y*c,-1,1))/rad]
  }
 }
}
function loadGlobe(){
 if(globe.mask||globe.loading)return
 const img=new Image()
 globe.loading=true
 img.onload=()=>{
  // Work in strips to avoid a second 134 MB RGBA copy on mobile.
  const strip=document.createElement('canvas'), w=img.width,h=img.height
  strip.width=w;strip.height=64
  const ctx=strip.getContext('2d',{willReadFrequently:true}), mask=new Uint8Array(w*h)
  for(let y=0;y<h;y+=64){
   ctx.drawImage(img,0,y,w,64,0,0,w,64)
   const bytes=ctx.getImageData(0,0,w,64).data
   for(let i=0;i<w*64;i++)mask[w*y+i]=bytes[i*4]
  }
  globe.mask=mask;globe.loading=false
  graphRenderNow?.()
 }
 img.onerror=()=>{globe.loading=false;toast('Cartografia indisponível. Abra o índice para continuar.')}
 img.src='data:image/png;base64,/*EARTH*/'
}
function globeCode(ll){
 if(!ll||!globe.mask)return ''
 const x=Math.floor((ll[0]+180)*8192/360)&8191
 const y=clampGlobe(Math.floor((90-ll[1])*4096/180),0,4095)
 return regionCodes[globe.mask[y*8192+x]>>2]
}
function globeGeometry(w,h){
 const base=Math.min(w*.445,h*.435)
 return {cx:w*.5,cy:h*.504,r:base*globe.zoom,base}
}
// Sample only the visible hemisphere. Reduce fill rate during gestures.
function paintEarth(ctx,w,h,selected,moving){
 const {cx,cy,r}=globeGeometry(w,h)
 const disk=globe.surface??=document.createElement('canvas')
 const density=Math.min(window.devicePixelRatio||1,1.6,Math.sqrt((moving?126000:1520000)/(w*h)))
 const W=Math.ceil(w*density),H=Math.ceil(h*density)
 if(disk.width!==W||disk.height!==H){disk.width=W;disk.height=H}
 const buf=disk.getContext('2d'),im=buf.createImageData(W,H),data=im.data
 const mask=globe.mask, sin=Math.sin(globe.lat*rad),cos=Math.cos(globe.lat*rad)
 const scale=8192/(2*Math.PI),offset=4096+globe.lon*8192/360
 const selectedIndex=regionCodes.indexOf(selected||'—'),hover=regionCodes.indexOf(globe.hover||'—')
 const palette=[[7,29,45],[32,71,77],[73,124,122],[249,192,111],
                [45,139,122],[109,190,152],[255,218,146],[195,132,61],[255,209,126],[85,175,136]]
 // Resolve colors before averaging subpixels along the coast.
 const inks=Array.from({length:256},(_,cell)=>{
  const idx=cell>>2
  return palette[idx===0?cell:cell%4===2?6:idx===selectedIndex?7+cell%4:idx===hover?9:4+cell%4]
 })
 const step=moving?0:Math.min(3,Math.round(900/(r*density)))
 for(let j=0;j<H;j++){
  const y=(j/density-cy)/r, s=1-y*y
  if(s<=0)continue
  const half=r*Math.sqrt(s)
  const start=Math.max(0,Math.ceil((cx-half)*density)),end=Math.min(W,(cx+half)*density)
  for(let i=start;i<end;i++){
   const x=(i/density-cx)/r,z=Math.sqrt(Math.max(0,s-x*x))
   const u=Math.floor(offset+Math.atan2(x,z*cos+y*sin)*scale)&8191
   const v=Math.min(4095,Math.max(0,Math.floor(2048-Math.asin(z*sin-y*cos)*scale)))
   const address=v*8192+u,cell=mask?.[address]||0,ink=inks[cell]
   let red=ink[0],green=ink[1],blue=ink[2]
   if(step&&mask&&v>step&&v<4095-step){
    const n=inks[mask[address-step*8192]],s=inks[mask[address+step*8192]]
    const e=inks[mask[address+step]],west=inks[mask[address-step]]
    red=(red+n[0]+s[0]+e[0]+west[0])*.2
    green=(green+n[1]+s[1]+e[1]+west[1])*.2
    blue=(blue+n[2]+s[2]+e[2]+west[2])*.2
   }
   const shade=.36+.73*z-.37*y-.29*x
   const rim=1-z,sky=rim*rim*rim
   const glint=cell>=4?1+.1*Math.cos(u*.012-v*.01)+.033*Math.sin(v*.021+u*.016):1
   const k=(j*W+i)*4,b=shade*glint
   data[k]=red*b+sky*49
   data[k+1]=green*b+sky*130
   data[k+2]=blue*b+sky*154
   data[k+3]=255
  }
 }
 buf.putImageData(im,0,0)
 const haze=ctx.createRadialGradient(cx,cy,r*.99,cx,cy,r*1.21)
 haze.addColorStop(0,'#68dcda90');haze.addColorStop(.16,'#3597a83b');haze.addColorStop(1,'#3597a800')
 ctx.fillStyle=haze;ctx.fillRect(0,0,w,h)
 ctx.drawImage(disk,0,0,W/density,H/density)
 ctx.save();ctx.translate(cx,cy)
 ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2)
 ctx.strokeStyle='#9cd9ceaa';ctx.lineWidth=1.2;ctx.stroke();ctx.clip()
 // Meridians and parallels, hidden on the far side.
 const projection=sphere(globe.lon,globe.lat)
 ctx.beginPath()
 const line=(lng,lat,dx,dy,n)=>{
  let pen=false
  for(let i=0;i<=n;i++){
   const [x,y,z]=projection.project(lng+i*dx,lat+i*dy)
   if(z>0)pen?ctx.lineTo(r*x,r*y):ctx.moveTo(r*x,r*y)
   pen=z>0
  }
 }
 for(let a=-180;a<180;a+=20)line(a,-90,0,2,90)
 for(let a=-80;a<=80;a+=20)line(-180,a,2,0,180)
 ctx.strokeStyle='rgba(172,231,217,.18)';ctx.lineWidth=.75;ctx.stroke()
 ctx.restore()
 if(globe.zoom<1.22){
  ctx.save();ctx.translate(cx,cy);ctx.strokeStyle='#dcb98357';ctx.lineWidth=.8
  ctx.beginPath();ctx.arc(0,0,r+13,0,Math.PI*2);ctx.stroke()
  for(let i=0;i<72;i++){
   ctx.rotate(Math.PI/36);ctx.beginPath()
   ctx.moveTo(0,r+13);ctx.lineTo(0,r+(i%6?16:21));ctx.stroke()
  }
  ctx.restore()
 }
}
function haltGlobe(){
 if(globe.flight)cancelAnimationFrame(globe.flight)
 if(globe.frame)cancelAnimationFrame(globe.frame)
 globe.flight=globe.frame=0
 clearTimeout(globe.rest)
}
function moveGlobe(lon,lat,zoom){
 haltGlobe()
 const start=performance.now(),a=globe.lon,b=globe.lat,z=globe.zoom
 const delta=((lon-a)%360+540)%360-180
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const tick=now=>{
  const t=reduced?1:Math.min(1,(now-start)/650)
  const mix=t*t*(3-2*t)
  globe.lon=a+delta*mix;globe.lat=b+(lat-b)*mix;globe.zoom=z+(zoom-z)*mix
  globe.flight=t===1?0:requestAnimationFrame(tick)
  graphRenderNow?.(t<1)
 }
 globe.flight=requestAnimationFrame(tick)
}
function aimAt(id,reset=false){
 const e=X[id],r=e?.region_id||C[id]?.region_id||id
 if(reset||id==='CN')return moveGlobe(105,34,1)
 if(hasGeo(e))return moveGlobe(e.coordinates.longitude,e.coordinates.latitude,4.8)
 if(anchors[r])return moveGlobe(...anchors[r],2.7)
}
function globeGestures(canvas,draw,pick,regions){
 const held=new Map()
 let dist=0,drag=false
 const pos=ev=>{
  const rect=canvas.getBoundingClientRect(),{cx,cy,r}=globeGeometry(rect.width,rect.height)
  return [(ev.clientX-rect.left-cx)/r,(ev.clientY-rect.top-cy)/r]
 }
 const regionAt=ev=>globeCode(sphere(globe.lon,globe.lat).inverse(...pos(ev)))
 function schedule(){
  clearTimeout(globe.rest)
  if(!globe.frame)globe.frame=requestAnimationFrame(()=>{globe.frame=0;draw(true)})
  globe.rest=setTimeout(()=>draw(false),110)
 }
 function zoom(factor){
  globe.zoom=clampGlobe(globe.zoom*factor,.73,10)
  schedule()
 }
 canvas.onwheel=ev=>{
  ev.preventDefault();haltGlobe()
  zoom(Math.exp(clampGlobe(-ev.deltaY*.0018,-.3,.3)))
 }
 canvas.onpointerdown=ev=>{
  haltGlobe();canvas.setPointerCapture(ev.pointerId)
  held.set(ev.pointerId,[ev.clientX,ev.clientY])
  drag=held.size>1;dist=0;globe.hover=''
 }
 canvas.onpointermove=ev=>{
  if(!held.has(ev.pointerId)){
   const r=regionAt(ev),next=regions.has(r)?r:''
   canvas.style.cursor=next?'pointer':'grab'
   canvas.title=R[next]?.name||'Arraste para girar'
   if(globe.hover!==next&&!globe.flight){globe.hover=next;draw(false)}
   return
  }
  const [x,y]=held.get(ev.pointerId)
  const dx=ev.clientX-x,dy=ev.clientY-y
  if(!drag&&Math.hypot(dx,dy)<5)return
  drag=true;held.set(ev.pointerId,[ev.clientX,ev.clientY])
  if(held.size>1){
   const [a,b]=held.values(),next=Math.hypot(a[0]-b[0],a[1]-b[1])
   if(dist>0)zoom(next/dist)
   dist=next;return
  }
  const {r}=globeGeometry(canvas.clientWidth,canvas.clientHeight)
  globe.lon=(globe.lon-dx/r/rad)%360
  globe.lat=clampGlobe(globe.lat+dy/r/rad,-86,86)
  schedule()
 }
 canvas.onpointerup=ev=>{
  held.delete(ev.pointerId)
  if(!drag){
   const id=regionAt(ev)
   if(regions.has(id))pick(id)
  }else if(!held.size)draw(false)
 }
 canvas.onpointercancel=()=>{held.clear();drag=false;draw(false)}
 canvas.onpointerleave=()=>{if(globe.hover){globe.hover='';draw(false)}}
 canvas.onkeydown=ev=>{
  const d=12/globe.zoom
  const key=ev.key
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0','f'].includes(key)){
   ev.preventDefault();haltGlobe()
   if(key==='0'||key==='f')return aimAt('CN')
   if(key==='+'||key==='=')return zoom(1.3)
   if(key==='-')return zoom(1/1.3)
   globe.lon+=key==='ArrowRight'?d:key==='ArrowLeft'?-d:0
   globe.lat=clampGlobe(globe.lat+(key==='ArrowUp'?d:key==='ArrowDown'?-d:0),-86,86)
   draw(false)
  }
 }
}
