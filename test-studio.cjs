const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict")
const HRA=require("./hra.js")
const ctx={HRA,matchMedia:()=>({matches:true}),document:{documentElement:{lang:"uk"}},location:{hostname:"localhost",search:""},URLSearchParams,console}
ctx.window=ctx
vm.createContext(ctx)
for(const file of ["teksty.js","slova.js","voice-lines.js","studio.js","merezha.js"]) vm.runInContext(fs.readFileSync(file,"utf8"),ctx)
assert.equal(Object.values(ctx.VOICE_LINES).filter(lines=>lines.length===5).length,26)
let games=0,turns=0,clips=0
for(const v of ["leo","anna"])for(const [k,lines] of Object.entries(ctx.VOICE_LINES))for(let i=0;i<lines.length;i++){
 assert(fs.statSync("zvuk/"+v+"/"+k+"_"+i+".mp3").size>1000)
 clips++
}
for(let count=4;count<=12;count++)for(let trial=0;trial<6;trial++){
 const state=HRA.nova("AAAAAA")
 state.set.meet=trial%2===0
 state.set.auto=trial%3===0
 state.set.reveal=trial%2===1
 state.host={id:"host",pid:"host"}
 for(let n=1;n<=count;n++)state.players.push({id:"p"+n,pid:"x"+n,n,name:"G"+n,on:true,alive:true})
 for(let step=0;step<300 && state.phase!=="over";step++){
  assert.equal(HRA.dali(state),"")
  turns++
  const v=HRA.vyd(state,"broadcast")
  if(v.phase!=="over"){
    assert(!v.log&&!v.me&&!v.res&&!v.act)
    assert(!v.players.some(p=>p.alive&&p.role))
  }
  for(const k of ctx.TXT.holos(state))if(typeof k==="string")assert(ctx.VOICE_LINES[k.replace(/^zasyn[123]$/,"sleep")],k)
  for(const p of state.players) {
    const move=HRA.mozhe(state,p)
    if(!move||!move.k.length) continue
    const target=move.k[0]
    HRA.dia(state,p.id,target,true)
    const restored=HRA.vyd(JSON.parse(JSON.stringify(state)),p.id)
    assert.equal(restored.me.role,p.role)
    assert.equal(restored.step,state.step)
    if(restored.act)assert.equal(restored.act.done,HRA.vyd(state,p.id).act.done)
  }
 }
 assert.equal(state.phase,"over")
 const end=HRA.vyd(state,"broadcast")
 assert.equal(end.kto.length,count)
 ctx.STUDIO.awards(end)
 games++
}
const listeners={},links=[],channels=[]
Object.assign(ctx,{setInterval:()=>1,clearInterval(){},setTimeout:()=>1,clearTimeout(){},addEventListener:(name,f)=>listeners[name]=f,removeEventListener:name=>delete listeners[name]})
const peer={on(){},connect(){const callbacks={};const channel={open:true,on:(k,f)=>callbacks[k]=f,send(data){this.last=data},close(){},callbacks};channels.push(channel);return channel}}
const client=new ctx.ZV.Klient(peer,"AAAAAA",()=>({pid:"same-session"}),{link:v=>links.push(v),msg(){}})
channels[0].callbacks.open()
channels[0].callbacks.data({t:"v"})
channels[0].callbacks.close()
listeners.online()
channels[1].callbacks.open()
assert.equal(channels[1].last.pid,"same-session")
channels[1].callbacks.data({t:"v"})
assert.deepEqual(links,[true,false,true])
client.close()
assert(!listeners.online)
console.log({games,turns,clips,reconnect:links})
