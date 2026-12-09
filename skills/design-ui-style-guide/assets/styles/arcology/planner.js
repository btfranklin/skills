const days = ['Monday','Tuesday','Wednesday','Thursday','Friday']
const hours = ['09:00','10:00','11:00','13:00','14:00','15:00']
const activities = [
  ['Planning','','Sketches','Site walk','','Debrief'],
  ['Research','Studio visit','','Materials','Models',''],
  ['Drawing','','Review','','Lighting',''],
  ['Standup','Site walk','','Studio time','','Review'],
  ['Research','','Critique','Planning','','Archive']
]
const editor = document.querySelector('form')
const fields = editor.elements
const message = editor.querySelector('output')
const remove = document.querySelector('#remove')
let current, dirty = false

function render(slot) {
  const time = document.createElement('time')
  time.textContent = slot.hour
  slot.button.replaceChildren(time,slot.activity || '+')
  slot.button.classList.toggle('empty',!slot.activity)
  slot.button.setAttribute('aria-label',slot.day+' '+slot.hour+' '+(slot.activity || 'Add activity'))
}
function openSlot(slot,focus=true) {
  if (dirty && !confirm('Discard unsaved changes?')) return
  if (current) current.button.setAttribute('aria-pressed','false')
  current = slot
  slot.button.setAttribute('aria-pressed','true')
  document.querySelector('#slot').textContent = slot.day+' · '+slot.hour
  for (const name of ['activity','place','notes']) fields[name].value = slot[name]
  remove.disabled = !slot.activity
  dirty = false
  message.textContent = ''
  if (focus) fields.activity.focus()
}
days.forEach((day,i)=>{
  const column = document.createElement('section')
  column.className = 'day'
  const title = document.createElement('h3')
  title.textContent = day.slice(0,3)+' '+(7+i)
  column.append(title)
  hours.forEach((hour,j)=>{
    const button = document.createElement('button')
    const slot = {button,day,hour,activity:activities[i][j],place:'',notes:''}
    button.onclick = () => openSlot(slot)
    column.append(button)
    render(slot)
    if (i===1 && j===1) {
      slot.place = 'North courtyard'
      slot.notes = 'Compare the two finishes in morning light.'
      openSlot(slot,false)
    }
  })
  document.querySelector('.week').append(column)
})
editor.oninput = () => { dirty = true; message.textContent = '' }
editor.onsubmit = event => {
  event.preventDefault()
  Object.assign(current,Object.fromEntries(new FormData(editor)))
  render(current)
  dirty = false
  remove.disabled = false
  message.textContent = 'Saved'
}
remove.onclick = () => {
  if (!confirm('Clear this activity?')) return
  Object.assign(current,{activity:'',place:'',notes:''})
  dirty = false
  render(current)
  openSlot(current)
}
