const el = selector => document.querySelector(selector)
function show(name, results, sample=false) {
  el('#kind').textContent=sample?'SAMPLE REPORT':'GITHUB REPORT'
  el('h2').textContent=name
  el('#score').textContent=results.filter(row=>row.ok).length+' / '+results.length
  el('#rows').replaceChildren()
  for(const row of results.sort((a,b)=>a.ok-b.ok)){
    const item=document.createElement('article')
    item.innerHTML='<span></span><div><b></b><p></p></div>'
    item.querySelector('span').textContent=row.ok?'✓':'!'
    if(!row.ok) item.querySelector('span').className='warn'
    item.querySelector('b').textContent=row.label
    item.querySelector('p').textContent=row.detail
    el('#rows').append(item)
  }
  el('section').hidden=false
}
function demo(){
  el('input').value=''
  el('#status').textContent=''
  show('sample / pocket-notes',inspect(['README.md','LICENSE','tests/notes.js']),true)
}
el('#sample').onclick=demo
el('form').onsubmit=async event=>{
  event.preventDefault()
  el('section').hidden=true
  el('#status').textContent='Reading GitHub filenames…'
  el('#sample').disabled=el('form button').disabled=el('input').disabled=true
  try{
    const name=repoName(el('input').value)
    show(name,await scan(name))
    el('#status').textContent=''
  }catch(error){
    el('#status').textContent=error instanceof TypeError || error.name==='TimeoutError'?'Cannot reach GitHub. Check your connection or try the sample.':error.message
  }finally{
    el('#sample').disabled=el('form button').disabled=el('input').disabled=false
  }
}
demo()
