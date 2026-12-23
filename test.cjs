const fs = require('node:fs')
const assert = require('node:assert/strict')
const test = require('node:test')
const html = fs.readFileSync(__dirname+'/index.html','utf8')
const engine = html.split('<script id="engine">')[1].split('</script>')[0]
const {clock,compile,exportPlan} = new Function(engine+';return {clock,compile,exportPlan}')()
const sample = require('./example.json')
const rows = compile(sample)
test('timing and continuity',()=>{
  assert.deepEqual(rows.map(r=>r.start),[0,3000,5000])
  assert.equal(rows.at(-1).end,9500)
  assert.ok(rows.every(r=>r.prompt.includes(sample.cast)&&r.prompt.includes('9:16')))
})
test('hour rollover',()=>assert.equal(clock(3600123),'01:00:00,123'))
test('silent shots keep their time in SRT',()=>{
  assert.match(exportPlan(sample,rows,'srt'),/2\n00:00:05,000 --> 00:00:09,500\nWater splashes/)
})
test('CSV quoting and formula protection',()=>{
  const csv=exportPlan(sample,compile({...sample,shots:'1 | =1+1 | Say "hey", then pause'}),'csv')
  assert.ok(csv.includes("'=1+1"))
  assert.ok(csv.includes('Say ""hey"", then pause'))
})
test('invalid inputs fail clearly',()=>{
  for(const shots of ['', '2 | wide', '0 | wide | run','601 | wide | run','1 | a | b | c | d'])
    assert.throws(()=>compile({...sample,shots}))
})
test('printable prompts include sound cues',()=>{
  assert.ok(exportPlan(sample,rows,'txt').includes('Sound: Paper crinkles'))
})
