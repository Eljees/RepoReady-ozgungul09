function repoName(input) {
  const match = input.trim().match(/^(?:https:\/\/github\.com\/)?([a-z\d-]+)\/([\w.-]+)\/?$/i)
  if (!match || /^\.+$/.test(match[2].replace(/\.git$/i,'')) || /^\.git$/i.test(match[2]))
    throw Error('Enter a public GitHub link or owner/repository. Remove any branch or file path.')
  return match[1]+'/'+match[2].replace(/\.git$/i,'')
}

function inspect(files) {
  const checks = [
    ['Project overview', /^(?:docs\/|\.github\/)?readme(?:\.\w+)?$/i, 'Add README.md explaining what the project does and how to run it.'],
    ['License file', /^(license|licence|copying)(?:[.-].+)?$/i, 'Choose a license you understand and include its terms in LICENSE.'],
    ['Contribution guide', /^(?:docs\/|\.github\/)?contributing(?:\.\w+)?$/i, 'Add CONTRIBUTING.md with steps to set up and submit a change.'],
    ['Test files', /(^|\/)(__tests__|tests?|spec)\/|(^|\/)test_[^/]+$|[._](test|spec)\.\w+$/i, 'Add a test for the main feature, for example app.test.js.'],
    ['GitHub workflows', /^\.github\/workflows\/[^/]+\.ya?ml$/i, 'Consider running tests on each pull request using GitHub Actions.']
  ]
  const rows = checks.map(([label,pattern,tip])=>{
    const path = files.find(file=>pattern.test(file))
    return {label,ok:!!path,detail:path || tip}
  })
  const bad = files.find(path=>path.split('/').some(part=>/[<>:"\\|?*\x00-\x1f]|[ .]$|^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(part)))
  rows.push({label:'Windows filenames',ok:!bad,detail:bad?'Rename the incompatible path '+bad:'No common reserved names or forbidden characters found.'})
  return rows
}

async function scan(name) {
  const res = await fetch('https://api.github.com/repos/'+name+'/git/trees/HEAD?recursive=1',{signal:AbortSignal.timeout(20000)})
  if(res.status===404) throw Error('Repository unavailable. Check the spelling and make sure it is public.')
  if([403,429].includes(res.status)) throw Error('GitHub limited access. Try again later or use the sample.')
  if(!res.ok) throw Error('GitHub could not read this project. Check that it contains committed files.')
  const data=await res.json()
  if(data.truncated) throw Error('This project is too large for a complete scan. Try a smaller repository.')
  return inspect(data.tree.filter(item=>item.type==='blob').map(item=>item.path))
}
if(typeof module!=='undefined') module.exports={repoName,inspect,scan}
