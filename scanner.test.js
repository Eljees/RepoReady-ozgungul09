const {test}=require('node:test')
const assert=require('node:assert/strict')
const {repoName,inspect,scan}=require('./scanner')
test('link parsing',()=>assert.equal(repoName('https://github.com/a/b.git/'),'a/b'))
test('reject unrelated URLs and traversal',()=>{
  for(const s of ['https://example.org/a/b','a/..','a/b/tree/main']) assert.throws(()=>repoName(s))
})
test('all six checks',()=>assert.ok(inspect(['README.md','LICENSE','docs/contributing.md','src/a.test.js','.github/workflows/test.yml']).every(r=>r.ok)))
test('Windows conflicts in nested folders',()=>{
  for(const s of ['a/con.txt','a:b/c','end.']) assert.equal(inspect([s]).at(-1).ok,false)
})
test('incomplete results are never scored',async t=>{
  t.mock.method(global,'fetch',async()=>Response.json({truncated:true}))
  await assert.rejects(scan('a/b'),/too large/)
})
test('the offline example passes four checks',()=>assert.equal(inspect(['README.md','LICENSE','tests/notes.js']).filter(r=>r.ok).length,4))
test('GitHub limits have a useful explanation',async t=>{
  t.mock.method(global,'fetch',async()=>new Response(null,{status:403}))
  await assert.rejects(scan('a/b'),/limited access/)
})
test('tree folders cannot masquerade as file matches',async t=>{
  t.mock.method(global,'fetch',async()=>Response.json({tree:[{type:'tree',path:'LICENSE'},{type:'blob',path:'docs/README.md'}]}))
  const rows=await scan('a/b')
  assert.equal(rows[0].ok,true)
  assert.equal(rows[1].ok,false)
})
