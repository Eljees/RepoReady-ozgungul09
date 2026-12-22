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
