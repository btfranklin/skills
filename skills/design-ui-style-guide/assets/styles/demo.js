// Keep sample edits in this page until reload.
const issues = [
  ['Export loses filters', 'In review', 'N. Shah', '10:42'],
  ['Calendar offset', 'Open', 'L. Chen', '10:15'],
  ['Search index delay', 'In progress', 'M. Ortiz', '09:54'],
  ['Missing file preview', 'Open', 'E. Park', '09:31'],
  ['Duplicate reminders', 'In review', 'L. Chen', '09:02'],
  ['Sync retry limit', 'Open', 'N. Shah', '08:48'],
  ['Import blank rows', 'Open', 'E. Park', '08:37'],
  ['Keyboard focus', 'In progress', 'L. Chen', '08:21'],
  ['Session timeout', 'Open', 'N. Shah', '08:10'],
  ['Print margins', 'In review', 'M. Ortiz', '07:56'],
  ['Sort by owner', 'In progress', 'E. Park', '07:41'],
  ['Archive permissions', 'Open', 'Unassigned', '07:28']
].map(([title,status,owner,time], index) => ({
  id:248-index, title, status, owner, time, priority:'Normal', due:'', description:''
}))
Object.assign(issues[2], {priority:'High',due:'2026-12-12',
  description:'New files take several minutes to appear in search results.'})

const find = selector => document.querySelector(selector)
const form = find('form')
const fields = form.elements
const tabs = document.querySelectorAll('nav button')
let selected = issues[2]
let dirty = false

function render() {
  const query = find('#search').value.toLowerCase().trim()
  const filtered = issues.filter(issue =>
    (!find('#status').value || issue.status === find('#status').value) &&
    (!find('#owner').value || issue.owner === find('#owner').value) &&
    (issue.id + ' ' + issue.title).toLowerCase().includes(query))
  const sort = find('#sort').value
  if (sort !== 'Updated') filtered.sort((a,b) => a[sort].localeCompare(b[sort]))
  const body = find('tbody')
  body.replaceChildren()
  find('#empty').hidden = filtered.length > 0
  for (const issue of filtered) {
    const row = body.insertRow()
    row.setAttribute('aria-selected', issue === selected)
    row.insertCell().textContent = issue.id
    const button = document.createElement('button')
    button.textContent = issue.title
    row.insertCell().append(button)
    for (const value of [issue.status,issue.owner,issue.time]) row.insertCell().textContent = value
    row.onclick = () => edit(issue)
  }
  tabs.forEach(tab => tab.setAttribute('aria-pressed',tab.value === find('#owner').value))
}

function edit(issue, initial=false) {
  if (dirty && !confirm('Discard unsaved changes?')) return
  selected = issue
  dirty = false
  form.reset()
  find('output').textContent = ''
  find('#title').hidden = !!issue
  fields.summary.disabled = !!issue
  find('h1').textContent = issue ? issue.title : 'New issue'
  find('#save').textContent = issue ? 'Save changes' : 'Create issue'
  if (issue) {
    for (const key of ['status','owner','priority','due','description']) fields[key].value = issue[key]
  }
  render()
  if (initial) return
  if (issue) find('h1').focus()
  else fields.summary.focus()
}

for (const filter of document.querySelectorAll('.bar input,.bar select')) filter.oninput = render
tabs.forEach(tab => tab.onclick = () => {
  find('#owner').value = tab.value
  render()
})
find('#new').onclick = () => edit(null)
form.oninput = () => {
  dirty = true
  find('output').textContent = ''
}
form.onsubmit = event => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  const issue = selected || {id:Math.max(...issues.map(item => item.id))+1,title:data.summary.trim()}
  if (selected) issues.splice(issues.indexOf(issue),1)
  Object.assign(issue,data,{time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false})})
  issues.unshift(issue)
  dirty = false
  edit(issue)
  find('output').textContent = 'Saved in this demo'
}
edit(selected,true)
