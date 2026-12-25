/* Атмосфера міста, звук і приватні інструменти */
window.STUDIO = (function () {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tr = (uk,en) => document.documentElement.lang === "en" ? en : uk;
  function read(key, fallback) { try { return localStorage.getItem("mf-"+key) || fallback; } catch { return fallback; } }
  function save(key,value) { try { localStorage.setItem("mf-"+key,value); } catch {} }
  const voices = {leo:"Леонід",anna:"Анна",uk:"Оригінал"};
  const styles = ["Класичний","Кінематографічний","Моторошний","Жартівливий","Мікс"];
  let voice = read("voice","leo"), style = +read("style","1");
  if (!Object.hasOwn(voices,voice)) voice="leo";
  if (!styles[style]) style=1;
  const recent = {};
  function phrase(key,preview=false) {
    const k=key.replace(/^zasyn[123]$/,"sleep"), lines=window.VOICE_LINES[k];
    if (!lines || voice==="uk") return {key:"uk/"+key};
    let i=0;
    if (lines.length>1) {
      const choices=style===4?[0,1,2,3,4]:style===0?[0,1]:[style+1,style+1,0,1];
      const pool=choices.filter(n=>n!==recent[k]);
      i=preview?choices[0]:pool[Math.floor(Math.random()*pool.length)];
      if (!preview) recent[k]=i;
    }
    return {key:voice+"/"+k+"_"+i,text:lines[i]};
  }
  function voicePanel(node) {
    if (document.documentElement.lang==="en") return;
    const d=document.createElement("section");
    d.className="voice-panel";
    d.innerHTML='<label>Голос гри<select class="inp">'+Object.keys(voices).map(k=>'<option value="'+k+'">'+voices[k]+'</option>').join("")+'</select></label><label>Подача<select class="inp">'+styles.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join("")+'</select></label>';
    const [a,b]=d.querySelectorAll("select");
    a.value=voice; b.value=style; b.disabled=voice==="uk";
    a.onchange=()=>{voice=a.value;save("voice",voice);b.disabled=voice==="uk"};
    b.onchange=()=>{style=+b.value;save("style",style)};
    if (!document.querySelector(".kim")) {
      const btn=document.createElement("button");
      btn.className="btn";btn.textContent="Прослухати";
      btn.onclick=()=>{ZVUK.movchy();ZVUK.skazhy(["zasyn1",450,"maf"],0,null,true)};
      d.append(btn);
    }
    node.lastElementChild.before(d);
  }

  // Одне полотно на екран. У прихованій вкладці промальовування зупиняється.
  function skyline(parent,mode) {
    if (!parent || parent.querySelector(".cityscape")) return;
    const c=document.createElement("canvas"), ctx=c.getContext("2d"), foto=mode==="night"||mode==="dawn";
    c.setAttribute("aria-hidden","true");
    if (foto) { // у грі ніч і ранок: ті самі кадри, що й на головній
      const s=document.createElement("div"), n=mode==="night"?2:3;
      s.className="cityscape scena sc-"+mode;s.setAttribute("aria-hidden","true");
      s.innerHTML='<img alt="" src="'+BAZA+'img/foto/hid-'+n+'-v.webp"><i class="dym"></i>';
      if(mode==="night")s.append(c);
      parent.prepend(s);
      if(mode==="dawn")return;
    } else { c.className="cityscape";parent.prepend(c) }
    const rnd=i=>Math.abs(Math.sin(i*78.233+19.14)*43758.5453)%1;
    // Місто малюємо один раз, щокадру рухається лише дощ
    let misto=null;
    function namaliuvaty(W,H){
        const o=document.createElement("canvas"),ctx=o.getContext("2d");o.width=W;o.height=H;
        const sky=ctx.createLinearGradient(0,0,0,H);
        sky.addColorStop(0,"#0c0a0b");sky.addColorStop(.6,"#3a1319");sky.addColorStop(1,"#6d2228");
        ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
        // три ряди будинків: далекі тонуть у тумані, ближні темніші
        for(let l=0;l<3;l++){
          let x=-20,i=1;
          while(x<W){
            const seed=200*l+i++, w=Math.round((34+44*rnd(seed))*(1+l*.35)), h=H*(.2+.3*rnd(seed+16)*(1-l*.16)-l*.045), top=H-h;
            ctx.fillStyle=["#3a171c","#200f13","#0e0a0b"][l];ctx.fillRect(x,top,w+1,h+1);
            if(seed%2)ctx.fillRect(x+w*.24,top-10-l*3,w*.5,12+l*3);
            if(seed%3===0)ctx.fillRect(x+w*.48,top-44,2,40);
            if(seed%5===0){ctx.beginPath();ctx.moveTo(x+w*.2,top);ctx.lineTo(x+w*.5,top-26);ctx.lineTo(x+w*.8,top);ctx.fill()}
            if(l){ctx.fillStyle=l===2?"#f2b56fbb":"#e9a06766";
              for(let a=x+8;a<x+w-7;a+=11)for(let b=top+14;b<H;b+=17)if(rnd(seed*523+Math.round(a-x)*9+Math.round(b-top))<.13)ctx.fillRect(a,b,3,5)}
            x+=w+(rnd(seed+5)<.3?6:0)
          }
          if(l<2){const f=ctx.createLinearGradient(0,H*.55,0,H);f.addColorStop(0,"#6d222800");f.addColorStop(1,l?"#2a0f1355":"#6d222866");ctx.fillStyle=f;ctx.fillRect(0,H*.55,W,H*.45)}
        }
        return o;
    }
    let frame,last=0,visible=true,start=performance.now();
    function paint(now) {
      if (!c.isConnected) {watch.disconnect();document.removeEventListener("visibilitychange",changed);return}
      if (!visible || document.hidden) return;
      if (!reduced.matches) frame=requestAnimationFrame(paint);
      if (last && now-last<42 && !reduced.matches) return;
      last=now;
      const W=Math.min(1680,Math.max(320,c.clientWidth)), H=Math.max(100,Math.round(W*c.clientHeight/Math.max(c.clientWidth,1)));
      if (c.width!==W||c.height!==H){c.width=W;c.height=H}
      const t=reduced.matches?5:(now-start)/1000;
      ctx.clearRect(0,0,W,H);
      if(!foto && (!misto || misto.width!==W || misto.height!==H)) misto=namaliuvaty(W,H);
      if(misto) ctx.drawImage(misto,0,0);
      {
        ctx.strokeStyle="#ffe9df33";ctx.lineWidth=1;ctx.beginPath();
        for(let i=0;i<W*.28;i++){
          const X=(rnd(i)*W+W-t*48%W)%W,Y=(rnd(i+13)*H+t*(370+rnd(i+86)*280))%H;
          ctx.moveTo(X,Y);ctx.lineTo(X-2,Y+13)
        }ctx.stroke();
      }
    }
    function update(){cancelAnimationFrame(frame);frame=requestAnimationFrame(paint)}
    const watch=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()});
    watch.observe(c);
    const changed=()=>{if (!c.isConnected)document.removeEventListener("visibilitychange",changed);else update()};
    document.addEventListener("visibilitychange",changed);update();
  }
  function intro(force=false) {
    if (document.querySelector(".opening")) return;
    if (!force) return;
    const box=document.createElement("dialog");
    box.className="opening";
    box.innerHTML='<i class="misiats"></i><img alt="" src="'+BAZA+'img/don-a.webp"><i class="dym"></i><div><p>'+tr("Молодіжний простір «Повір у себе»","Believe in Yourself youth space")+'</p><strong>'+tr("МАФІЯ","MAFIA")+'</strong></div><button>'+tr("Пропустити","Skip")+' ›</button>';
    document.body.append(box);box.showModal();skyline(box,"intro");
    const end=()=>{if(box.open)box.close();box.remove()};
    box.querySelector("button").onclick=end;box.oncancel=end;
    setTimeout(end,3800);
    if(force)fx("rain");
  }

  function fx(type){
    const ac=MIASTO.Zv.ac;
    if(!ac||ac.state!=="running"||!HUCH.g("efekt"))return;
    function sound(delay,duration,pan,hz,gain,tone=false){
      const when=ac.currentTime+delay,vol=ac.createGain(),p=ac.createStereoPanner(),f=ac.createBiquadFilter();
      p.pan.value=pan; f.type="lowpass";f.frequency.value=hz;
      const src=tone?ac.createOscillator():ac.createBufferSource();
      if(tone){src.frequency.value=hz;src.frequency.exponentialRampToValueAtTime(hz*.67,when+duration)}
      else {
        const n=ac.createBuffer(1,Math.ceil(ac.sampleRate*duration),ac.sampleRate),data=n.getChannelData(0);
        for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
        src.buffer=n;
      }
      vol.gain.setValueAtTime(.0001,when);vol.gain.exponentialRampToValueAtTime(gain,when+Math.min(duration*.23,.25));
      vol.gain.exponentialRampToValueAtTime(.0001,when+duration);
      src.connect(f).connect(vol).connect(p).connect(MIASTO.Zv.k.efekt);src.start(when);src.stop(when+duration)
    }
    if(type==="rain"||type==="sleep"){
      sound(0,4,-.35,5200,.065);sound(.12,4,.45,3800,.07);
      if(type==="sleep"){sound(.6,1,-.65,315,.095,true);for(let i=0;i<4;i++)sound(1+i*.48,.28,i*.35-.6,380,.32)}
    }
    if(type==="deal")for(let i=0;i<7;i++)sound(.09*i,.14,i*.24-.75,5700,.13);
    if(type==="vote")for(let i=0;i<6;i++){sound(i*.68,.12,i%2?.4:-.4,3200,.08);sound(i*.68,.62,0,94,.125,true)}
  }

  function preflight(form,media) {
    const box=document.createElement("details");box.className="checklist";
    box.innerHTML='<summary>'+tr("Перевірити пристрої та зв’язок","Test devices and connection")+'</summary><div><p></p><button type="button" class="mn">'+tr("Тест навушників","Test headphones")+'</button><button type="button" class="mn">'+tr("Перевірити затримку","Check latency")+'</button><output></output></div>';
    form.querySelector(".pre-stream").before(box);
    const [ears,network]=box.querySelectorAll("button"), out=box.querySelector("output");
    function report(){
      const m=media();
      box.querySelector("p").textContent=tr("Камера","Camera")+" "+(m?.cam?"✓":"—")+"  ·  "+tr("Мікрофон","Mic")+" "+(m?.mic?"✓":"—")+"  ·  "+tr("Скажіть кілька слів і перевірте індикатор під відео.","Speak and watch the meter below the video.");
    }
    box.ontoggle=report;
    ears.onclick=()=>{
      const ac=ZVUK.ac(); if(!ac)return;
      ac.resume();
      [-1,1].forEach((pan,i)=>{
        const osc=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner(),t=ac.currentTime+i*.85;
        osc.frequency.value=440+i*110;p.pan.value=pan;
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+.5);
        osc.connect(g).connect(p).connect(ac.destination);osc.start(t);osc.stop(t+.55);
      });
      out.textContent=tr("Спершу ліворуч, потім праворуч.","Left, then right.");
    };
    network.onclick=async()=>{
      network.disabled=true;out.textContent=tr("Вимірюємо…","Checking…");
      try{
        const values=[];
        for(let i=0;i<3;i++){
          const t=performance.now();
          const res=await fetch(BAZA+"robots.txt",{cache:"no-store",signal:AbortSignal.timeout(4000)});
          if(!res.ok)throw Error(); await res.text();values.push(Math.round(performance.now()-t))
        }
        out.textContent=tr("До сайту, мс · ","Site latency, ms · ")+values.join(" / ")+tr(". Відеозв’язок між гравцями може відрізнятися.",". Peer latency may differ.");
      }catch{out.textContent=tr("Сайт не відповів. Перевірте мережу.","No response. Check your connection.")}
      network.disabled=false;
    };
    return report;
  }
  function notes(G,modal,esc) {
    const id="mafia-notes-"+G.code;
    let state={};try {state=JSON.parse(sessionStorage.getItem(id)||"{}")}catch{}
    const title=tr("Мій блокнот","Private notes");
    const w=modal("<h2>"+title+"</h2><p>"+tr("Зберігається лише в цій вкладці до наступної роздачі.","Only in this tab until the next deal.")+'</p><div class="journal"></div>');
    const list=w.n.querySelector(".journal");
    G.v.players.forEach(p=>{
      const row=document.createElement("div"), name=p.n+". "+p.name;
      row.innerHTML="<b>"+esc(name)+"</b><select class='inp'></select><input class='inp' maxlength='220'>";
      const s=row.querySelector("select"),i=row.querySelector("input");
      s.setAttribute("aria-label",name);i.setAttribute("aria-label",name+" · "+title);
      [tr("Без позначки","Unknown"),tr("Підозрюю","Suspect"),tr("Довіряю","Trust"),tr("Перевірити","Check")].forEach((label,n)=>s.add(new Option(label,n)));
      i.placeholder=tr("Алібі, суперечності, голоси…","Alibi, conflicts, votes…");
      s.value=state[p.id]?.[0]||"0"; i.value=state[p.id]?.[1]||"";
      s.onchange=i.oninput=()=>{state[p.id]=[s.value,i.value];try{sessionStorage.setItem(id,JSON.stringify(state))}catch{}};
      list.append(row);
    });
    list.querySelector("select")?.focus({preventScroll:true});
    w.n.scrollTop=0;
  }
  const art={
    cop:"M10 3a7 7 0 1 0 .01 0M15 15l7 7",doc:"M1 12h6l3-9 4 18 3-9h6",
    don:"M4 8l4-5h8l4 5-8 13L4 8h16M9 8l3 13 3-13-3-5z",
    maf:"M2 14h20M5 14l2-10 5 2 5-2 2 10M6 11h12M8 18h8",
    cat:"M3 4l5 4h8l5-4-1 12-8 5-8-5zM7 12l2 1m6 0 2-1",
    adv:"M12 2v19M7 21h10M3 6h18M5 6l-4 9h8L5 6M19 6l-4 9h8l-4-9",
    zhur:"M2 7h5l2-3h6l2 3h5v13H2zM12 9a4 4 0 1 0 .01 0",
    man:"M3 12h18M12 3v18M12 5a7 7 0 1 0 .01 0",
    civ:"M2 11L12 3l10 8M5 10v11h14V10M10 21v-7h4v7"
  };
  function role(node,key){
    const face=node.querySelector(".portrait");node.dataset.role=key;
    face.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24" class="seal" aria-hidden="true"><path pathLength="100" d="'+art[key]+'"/></svg>');
  }
  function deal(root){
    if(reduced.matches)return;
    const board=root.querySelector(".sit");if(!board)return;
    const box=board.getBoundingClientRect();
    board.querySelectorAll(".pl:not(.hst0)").forEach((seat,i)=>{
      const p=seat.getBoundingClientRect();
      const card=document.createElement("i");card.className="flying-card";card.setAttribute("aria-hidden","true");root.append(card);
      const cx=box.x+box.width/2,cy=box.y+box.height/2;
      card.style.left=cx+"px";card.style.top=cy+"px";
      card.animate([{transform:"rotate("+((i-4)*5)+"deg)"},{transform:"translate("+((i%2?1:-1)*48)+"px,-12px) rotate("+(i*8)+"deg)",offset:.28},{transform:"translate("+(p.x+p.width/2-cx)+"px,"+(p.y+p.height/2-cy)+"px) rotateY(180deg) scale(.6)",opacity:0}],{duration:710,delay:i*38,fill:"both",easing:"ease-in-out"}).finished.then(()=>card.remove());
    });
  }
  // Фінал: картки сиплються на стіл один раз
  function doshch(n,w){
    if(reduced.matches)return;
    const b=document.createElement("div");b.className="doshch";b.setAttribute("aria-hidden","true");
    for(let i=0;i<26;i++){const c=document.createElement("i"),x=(i*37+11)%100,s=.45+(i*29%50)/90;c.className=i%3?"":"ks";c.style.cssText="left:"+x+"%;scale:"+s.toFixed(2);b.append(c);
      c.animate([{transform:"translateY(-20vh) rotate("+(i*47%360)+"deg) rotateX(0)"},{transform:"translateY(125vh) rotate("+(i*47%360+(i%2?260:-260))+"deg) rotateX("+(360+i*40)+"deg)"}],{duration:2300+(i*173%1500),delay:i*60,easing:"cubic-bezier(.3,.1,.7,1)",fill:"both"})}
    n.prepend(b);setTimeout(()=>b.remove(),5800);
  }
  function highlight(G,L){
    let best,level=9;
    for(const t of Object.values(G.tiles)){
      if(!t.p?.talk||!t.p.mic)continue;
      const l=L[t.p.peer]||0;if(l>level){best=t;level=l}
    }
    if(best)G.hotAt=Date.now();
    if(!best && Date.now()-G.hotAt<480)return;
    for(const t of Object.values(G.tiles))t.classList.toggle("hot-seat",t===best);
    if(!ZVUK.hovoryt() && !!best!==G.duck){G.duck=!!best;MUZ.prytykh(G.duck)}
  }
  function awards(v){
    const people=v.kto||[],logs=v.log||[], tally=logs.filter(x=>x.t==="tally");
    const points={},received={},trust=v.dum?.fans||{},aw=[];
    function best(score,eligible=()=>true){
      const top=people.filter(p=>eligible(p)&&score[p.id]>0).sort((a,b)=>score[b.id]-score[a.id]);
      return top.filter(p=>score[p.id]===score[top[0].id]).map(p=>p.name).join(", ");
    }
    function add(title,name){if(name)aw.push([title,name])}
    for(const round of tally){
      for(const [id,to] of Object.entries(round.v||{})){
        const target=people.find(p=>p.id===to);if(!target)continue;
        received[to]=(received[to]||0)+1;
        if(HRA.MAF[target.role]||target.role==="man")points[id]=(points[id]||0)+1;
      }
    }
    const town=p=>!HRA.MAF[p.role]&&p.role!=="man";
    add(tr("Вибір глядачів","Audience choice"),best(trust));
    add(tr("Найвлучніші голоси","Sharpest votes"),best(points,town));
    add(tr("Головний підозрюваний серед мирних","Most suspected civilian"),best(received,p=>p.role==="civ"));
    const actor=people.filter(p=>HRA.MAF[p.role]&&!received[p.id]);
    if(tally.length)add(tr("Майстер маскування","Master of disguise"),actor.map(p=>p.name).join(", "));
    if(logs.some(x=>x.t==="saved"))add(tr("Рятівник міста","City lifesaver"),people.find(p=>p.role==="doc")?.name);
    if(logs.some(x=>x.t==="cop"&&x.ok))add(tr("Детектив","Detective"),people.find(p=>p.role==="cop")?.name);
    const winners=people.filter(p=>v.winner==="town"?town(p):v.winner==="man"?p.role==="man":HRA.MAF[p.role]);
    const merit={};
    for(const p of winners)merit[p.id]=(v.players.find(x=>x.id===p.id)?.alive?1:0)+(town(p)?points[p.id]||0:tally.length&&!received[p.id]?1:0)+(trust[p.id]||0);
    const mvp=best(merit);
    if(mvp)aw.unshift([tr("Гравець партії","MVP"),mvp]);
    return {aw,tally};
  }
  function finale(n,v,title,esc){
    const {aw,tally}=awards(v);
    const summary=tr("Ночей","Nights")+" · "+v.night+"     "+tr("Голосувань","Ballots")+" · "+tally.length;
    const box=document.createElement("section");box.className="honours";
    box.innerHTML="<b>"+summary+"</b>"+aw.map(([k,x])=>"<p>"+k+" <strong>"+esc(x)+"</strong></p>").join("")+
      '<button type="button" class="btn">'+tr("Зберегти Stories","Save story")+' ↓</button>';
    n.firstElementChild.append(box);
    box.querySelector("button").onclick=()=>{
      const c=document.createElement("canvas");c.width=1080;c.height=1920;
      const a=c.getContext("2d"),g=a.createLinearGradient(0,0,900,1800);
      g.addColorStop(0,"#571f29");g.addColorStop(.6,"#110f0f");g.addColorStop(1,"#251711");
      a.fillStyle=g;a.fillRect(0,0,1080,1920);a.strokeStyle="#bc9564";a.lineWidth=3;a.strokeRect(48,48,984,1824);
      a.textAlign="center";
      function line(s,y,size,color="#f6eee2",serif=false){
        a.fillStyle=color;a.font="700 "+size+"px "+(serif?'"Noto Serif Display",serif':"Onest,Arial");
        a.fillText(s,540,y,904)
      }
      line(tr("МАФІЯ","MAFIA"),235,138,"#f6eee2",true);line(title,370,78,"#edc487",true);line(summary,452,37);
      const rows=aw.length?aw:v.kto.map(p=>[p.name,TXT[document.documentElement.lang].roli[p.role][0]]);
      // Fit ties as a group before positioning the next award.
      let size=60,groups,total;
      do {
        size-=2;
        a.font="700 "+size+"px Onest,Arial";
        groups=rows.map(([label,names])=>{
          const lines=[];
          for(const name of names.split(", ")){
            const i=lines.length-1;
            if(i>=0 && a.measureText(lines[i]+", "+name).width<=904) lines[i]+=", "+name;
            else lines.push(name);
          }
          return {label,lines};
        });
        total=groups.reduce((sum,g)=>sum+size*(1.38+1.15*g.lines.length),0);
      } while(total>1140 && size>16);
      const gap=Math.min(55,(1140-total)/groups.length);
      let y=540+(1140-total-gap*groups.length)/2;
      for(const group of groups){
        line(group.label,y,Math.min(38,size*.8),"#d8ac7d");
        y+=size*1.38;
        for(const name of group.lines){line(name,y,size);y+=size*1.15}
        y+=gap;
      }
      line("mafia-game.online",1730,42);line(tr("Створено молодіжним простором «Повір у себе»","Created by the “Believe in Yourself” youth space"),1800,31,"#edc487");
      const link=document.createElement("a");link.download="Mafia-story.png";link.href=c.toDataURL("image/png");link.click()
    };
  }
  return {intro,doshch,skyline,fx,voicePanel,phrase,preflight,notes,role,deal,highlight,finale,awards};
})();
