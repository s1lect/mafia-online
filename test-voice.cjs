const fs = require("node:fs"), vm = require("node:vm"), assert = require("node:assert/strict")
const clips=[], events=[]
const clock = {state:"running",decodeAudioData:async b=>({duration:9,id:b}),createGain:()=>({gain:{},connect(){}}),createBufferSource:()=>({playbackRate:{},connect(){},start(){clips.push(this)}})}
const ctx={window:{}, document:{documentElement:{lang:"uk"}},HUCH:{g:()=>1},BAZA:"",MIASTO:{Zv:{ac:clock,k:{}}},setTimeout,clearTimeout,addEventListener(){},fetch:async file=>({ok:!file.includes("missing"),arrayBuffer:async()=>file})}
vm.runInNewContext(fs.readFileSync("zvuk.js","utf8"),ctx)
const z=ctx.window.ZVUK
const tick=()=>new Promise(r=>setImmediate(r))
async function test(){
 z.skazhy(["long",20,"second"],0,()=>events.push("one"))
 z.skazhy(["third"],0,()=>events.push("two"))
 await tick()
 assert.equal(clips.length,1)
 assert.equal(z.hovoryt(),true)
 clips[0].onended()
 assert.equal(clips.length,1)
 assert.equal(z.hovoryt(),true)
 await new Promise(r=>setTimeout(r,40))
 assert.equal(clips.length,2)
 assert.deepEqual(events,[])
 clips[1].onended()
 await tick()
 assert.deepEqual(events,["one"])
 assert.equal(clips.length,3)
 clips[2].onended()
 assert.deepEqual(events,["one","two"])
 assert.equal(z.hovoryt(),false)
 z.skazhy(["missing"],0,()=>events.push("missing"))
 await tick()
 assert.equal(events.at(-1),"missing")
 clock.state="suspended"
 z.skazhy(["silent"],0,()=>events.push("silent"))
 assert.equal(events.at(-1),"silent")
 let v=z.waitView({phase:"n-mafia",act:{t:"kill"},left:30000,players:[{talk:true}]})
 assert.equal(v.act,null)
 assert.equal(v.left,null)
 assert.equal(v.phase,"night")
 assert.equal(v.players[0].talk,false)
 const app=fs.readFileSync("app.js","utf8")
 let time=100,steps=0
 const s={phase:"n-mafia",step:4,set:{auto:true},timer:{end:30100,dur:30000},players:[{id:"a",on:true},{id:"b",on:true}]}
 let a={G:{s,hub:{}},$:()=>null,Date:{now:()=>time},TXT:{holos:()=>["long"],opovid:()=>({say:[]})},usim(){},zmina(){},HRA:{rnd:()=>0,hotovo:()=>false,dali:()=>steps++}}
 vm.runInNewContext(app.slice(app.indexOf("  var av ="),app.indexOf("  function vidkrT")),a)
 a.avto()
 a.av.wait.delete("a")
 time=10100
 a.avto()
 assert.equal(a.speaking(s),true)
 a.av.wait.delete("b")
 a.avto()
 assert.equal(a.speaking(s),false)
 assert.equal(s.timer.end,40100)
 assert.equal(steps,0)
 console.log("PASS queue, pause, missing, muted, hidden action, multiplayer acknowledgement, full timer")
}
test()
