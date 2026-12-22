const $ = selector => document.querySelector(selector)
const guides = [
  ['New visitors need a starting point.', 'Create README.md at the top of the project.', 'Explain who it helps and include a working example.', 'Try the instructions from a fresh copy.'],
  ['A license tells others how they can reuse your work.', 'Check ownership and any existing license terms.', 'Choose a compatible license with the rights holders.', 'Save the complete terms in LICENSE at the top level.'],
  ['Clear instructions help someone make their first change.', 'Create CONTRIBUTING.md.', 'Document setup and the test command.', 'Explain how to propose a change and request review.'],
  ['Examples that run automatically help catch mistakes.', 'Choose one important feature.', 'Add a test under tests/ for a normal input and an error.', 'Run the test and document the command in your README.'],
  ['A workflow can check changes before they are merged.', 'Open Actions in the GitHub project.', 'Select a test workflow for your language and review permissions.', 'Set the test command, commit the file and verify the run.'],
  ['Some filenames prevent Windows users from opening a project.', 'Find the path shown above on a system that can open it.', 'Rename reserved names or forbidden characters and update references.', 'Commit the change and try a fresh checkout on Windows.']
]
let report
const tabs = [...document.querySelectorAll('.tabs button')]
function textElement(tag, text) {
  const element=document.createElement(tag)
  element.textContent=text
  return element
}
function render(mode='all') {
  const {rows}=report
  const filters={all:rows,todo:rows.filter(r=>!r.ok),ok:rows.filter(r=>r.ok)}
  tabs.forEach((tab,i)=>{
    const key=tab.dataset.mode
    tab.setAttribute('aria-pressed',String(key===mode))
    tab.textContent=['All checks','Needs work','Passed'][i]+' '+filters[key].length
  })
  $('#rows').replaceChildren()
  if(!filters[mode].length) $('#rows').append(textElement('p',mode==='todo'?'All checks passed.':'No checks passed yet. Review the suggestions under Needs work.'))
  for(const row of filters[mode]){
    const item=document.createElement('details')
    const head=document.createElement('summary')
    head.append(textElement('span',row.ok?'✓':'!'),textElement('b',row.label),textElement('small',row.ok?'Passed':'Review'))
    if(!row.ok) item.className='todo'
    const info=document.createElement('div')
    info.className='info'
    info.append(textElement('p',row.why),textElement('p',row.detail))
    if(!row.ok){
      const list=document.createElement('ol')
      row.steps.forEach(step=>list.append(textElement('li',step)))
      info.append(list)
    }
    item.append(head,info)
    $('#rows').append(item)
  }
}
function show(name,results,sample=false){
  const rows=results.map((r,i)=>({...r,why:guides[i][0],steps:guides[i].slice(1)})).sort((a,b)=>a.ok-b.ok)
  const count=rows.filter(r=>r.ok).length
  const score=Math.round(count/rows.length*100)
  report={name,rows,score,sample,date:new Date().toISOString()}
  $('#name').textContent=name
  $('#kind').textContent=sample?'Sample report':'GitHub report'
  $('#summary').textContent=count+' of '+rows.length+' checks passed'
  $('#next').textContent=count===rows.length?'Check the contents and run your tests.':'First up — '+rows[0].label+'.'
  $('#fix').hidden=count===rows.length
  $('#score').textContent=score
  $('#status').textContent=''
  $('#report').hidden=false
  const arc=$('#arc')
  arc.style.transition='none'
  arc.style.strokeDashoffset=100
  arc.getBoundingClientRect()
  arc.style.transition=''
  arc.style.strokeDashoffset=100-score
  render()
}
function demo(){
  $('input').value=''
  show('sample / pocket-notes',inspect(['README.md','LICENSE','tests/notes.js']),true)
}
$('#download').onclick=()=>{
  const {name,rows,score,sample,date}=report
  const lines=['# RepoReady '+(sample?'sample':'report')+' — '+name,date,'','Score '+score+'/100. Equal weight per check. Filename evidence only.','']
  for(const r of rows){
    lines.push('## '+r.label+' — '+(r.ok?'Passed':'Review'),r.why,'','    '+r.detail.replace(/[\r\n]/g,' '),'')
    if(!r.ok) r.steps.forEach((s,i)=>lines.push((i+1)+'. '+s))
    lines.push('')
  }
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown'}))
  link.download='RepoReady-'+name.replace(/[^\w.-]+/g,'-')+'.md'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
tabs.forEach(tab=>tab.onclick=()=>render(tab.dataset.mode))
$('#fix').onclick=()=>{
  render('todo')
  const first=$('details')
  first.open=true
  first.querySelector('summary').focus()
  first.scrollIntoView({block:'center'})
}
function theme(dark){
  document.documentElement.classList.toggle('dark',dark)
  $('#theme').textContent=dark?'☀':'☾'
  $('#theme').setAttribute('aria-pressed',String(dark))
  try{localStorage.setItem('theme',dark?'dark':'light')}catch{}
}
let preferred=matchMedia('(prefers-color-scheme: dark)').matches
try{if(localStorage.theme) preferred=localStorage.theme==='dark'}catch{}
theme(preferred)
$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('dark'))
$('#help').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
$('#sample').onclick=demo
$('form').onsubmit=async event=>{
  event.preventDefault()
  $('#report').hidden=true
  $('#status').textContent='Reading GitHub filenames…'
  $('#sample').disabled=$('form button').disabled=$('input').disabled=true
  try{
    const name=repoName($('input').value)
    show(name,await scan(name))
    $('#name').tabIndex=-1
    $('#name').focus()
  }catch(error){
    $('#status').textContent=error instanceof TypeError || error.name==='TimeoutError'?'Cannot reach GitHub. Check your connection or try the sample.':error.message
  }finally{
    $('#sample').disabled=$('form button').disabled=$('input').disabled=false
    if($('#report').hidden) $('input').focus()
  }
}
demo()
