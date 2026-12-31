const panel = document.querySelector('[data-redactor]')
const find = s => panel.querySelector(s)
const canvas = find('canvas')
const ctx = canvas.getContext('2d')
const picker = find('input[type=file]')
const save = find('[data-save]')
const undo = find('[data-undo]')
const status = find('[role=status]')
const boxes = []
let source, drag, revision = 0, loading = false
const inputs = [...panel.querySelectorAll('input[type=number]')]

function redraw(preview) {
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(source,0,0)
  ctx.fillStyle = '#000'
  for (const box of boxes) ctx.fillRect(...box)
  if (preview) ctx.fillRect(...preview)
  undo.disabled = !boxes.length || loading
  save.disabled = undo.disabled || Boolean(drag)
  status.textContent = canvas.width+' × '+canvas.height+' px · '+panel.dataset.count+' '+boxes.length
}

function replace(image, sample = false) {
  source?.close?.()
  source = image
  loading = false
  drag = null
  boxes.length = 0
  canvas.width = image.width
  canvas.height = image.height
  inputs.forEach((el,i)=>{el.value=sample ? [300,156,470,57][i] : ''})
  redraw()
}

function example() {
  revision++
  picker.value = ''
  const demo = document.createElement('canvas')
  demo.width = 920
  demo.height = 360
  const c = demo.getContext('2d')
  c.fillStyle = '#fff'
  c.fillRect(0,0,920,360)
  c.fillStyle = '#312777'
  c.fillRect(0,0,920,88)
  c.fillStyle = '#fff'
  c.font = 'bold 32px system-ui'
  c.fillText('Union Parts Ltd.',42,56)
  c.font = '26px system-ui'
  c.fillText('INV-0427',710,54)
  for (const [i,[key,val]] of [['E-mail','billing@example.test'],['USD','$320.00']].entries()) {
    c.fillStyle = '#f4f3fc'
    c.fillRect(32,144+85*i,856,78)
    c.fillStyle = '#535276'
    c.fillText(key,55,192+85*i)
    c.font = 'bold 30px system-ui'
    c.fillStyle = '#191932'
    c.fillText(val,320,192+85*i)
  }
  replace(demo,true)
}

picker.addEventListener('change',async ()=>{
  const file = picker.files[0]
  if (!file) return
  const id = ++revision
  drag = null
  loading = true
  redraw()
  try {
    if (!['image/jpeg','image/png'].includes(file.type) || file.size>12000000) throw Error()
    const image = await createImageBitmap(file)
    if (id!==revision) {image.close(); return}
    if (image.width>8192 || image.height>8192 || image.width*image.height>16000000) {
      image.close()
      throw Error()
    }
    replace(image)
  } catch {
    if (id!==revision) return
    loading = false
    picker.value = ''
    redraw()
    status.textContent = panel.dataset.error
  }
})
function point(event) {
  const r = canvas.getBoundingClientRect()
  return [Math.min(canvas.width,Math.max(0,(event.clientX-r.left)*canvas.width/r.width)),
    Math.min(canvas.height,Math.max(0,(event.clientY-r.top)*canvas.height/r.height))]
}
function rectangle(event) {
  const [x,y] = point(event)
  const left = Math.floor(Math.min(x,drag.x)), top = Math.floor(Math.min(y,drag.y))
  return [left,top,Math.ceil(Math.max(x,drag.x))-left,Math.ceil(Math.max(y,drag.y))-top]
}
canvas.addEventListener('pointerdown',e=>{
  if (drag || loading || e.button!==0) return
  const [x,y]=point(e)
  canvas.setPointerCapture(e.pointerId)
  drag={x,y,id:e.pointerId}
  save.disabled = true
})
canvas.addEventListener('pointermove',e=>{
  if (drag?.id===e.pointerId) redraw(rectangle(e))
})
canvas.addEventListener('pointerup',e=>{
  if (drag?.id!==e.pointerId) return
  const box=rectangle(e)
  drag=null
  if (box[2]>1 && box[3]>1) boxes.push(box)
  redraw()
})
canvas.addEventListener('lostpointercapture',e=>{
  if (drag?.id===e.pointerId) {drag=null; redraw()}
})
find('[data-add]').onclick=()=>{
  if (loading) return
  const box=inputs.map(el=>el.valueAsNumber)
  if (box.some((x,i)=>!Number.isInteger(x)||x<(i<2?0:1)) ||
      box[0]+box[2]>canvas.width || box[1]+box[3]>canvas.height) {
    status.textContent=panel.dataset.outside
    return
  }
  boxes.push(box)
  redraw()
}
undo.onclick=()=>{ boxes.pop(); redraw() }
find('[data-example]').onclick=example
save.onclick=()=>{
  if (loading || drag || !boxes.length) return
  redraw()
  canvas.toBlob(blob=>{
    if (!blob) {status.textContent=panel.dataset.error;return}
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'redacted.png'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  },'image/png')
}
example()
canvas.hidden=false
panel.querySelectorAll('[data-interactive]').forEach(el=>{el.hidden=false})
