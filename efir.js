/* МАФІЯ ОНЛАЙН: вікно для трансляції (?efir=) і сторінка глядача (?hliad=). Ролей гравців сюди не надсилають */
window.EFIR = function (root, lang) {
  "use strict";
  var q = new URLSearchParams(location.search), gl = q.get("hliad"), x = (gl || q.get("efir") || "").split("."), code = (x[0] || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8), key = (x[1] || "").replace(/[^a-f0-9]/g, "").slice(0, 20), T = TXT[lang], f = TXT.f, v = null, S = {}, P = {}, mesh = null, kl = null, G = { v: null, tiles: P }, kin = 0, ost = "", tykho = MIASTO.tykho();
  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; } function $(s, r) { return (r || root).querySelector(s); } function txt(n, t) { if (n.textContent !== t) n.textContent = t; }
  function imia(id) { var p = v.players.filter(function (p) { return p.id === id; })[0]; return p ? p.name : ""; }
  function kolir(k) { if (!/^#[0-9a-f]{6}$/i.test(k || "")) return; var s = document.documentElement.style, sv = (parseInt(k.slice(1, 3), 16) * 299 + parseInt(k.slice(3, 5), 16) * 587 + parseInt(k.slice(5, 7), 16) * 114) / 1000; s.setProperty("--ch", k); s.setProperty("--chf", sv > 150 ? "#14100d" : "#fff"); }
  document.title = gl ? T.hlT : T.ef1; var m0 = document.createElement("meta"); m0.name = "robots"; m0.content = "noindex"; document.head.appendChild(m0);
  // ---------- Зв'язок ----------
  if (!gl && code === "BOTY22") {
    var channel=new BroadcastChannel("mafia-demo-"+key);
    mesh={sync:function(){},levels:function(){return {};}};
    channel.onmessage=function(e){
      if(!e.data){v=null;channel.close();stan(T.lost);return;}
      G.v=v=e.data;ef();
    };
    stan(T.connecting);channel.postMessage("ready");setInterval(rivni,160);
    return;
  }
  var pr = new Peer((gl ? "mg-" : "me-") + ZV.id(10), ZV.opts()), md = null, je = false;
  pr.on("open", function () {
    if (je) return; je = true; ZV.trymaty(pr); if (!gl) { md = new ZV.Media(); MIASTO.Zv.init(md.ac); mesh = new ZV.Mesh(pr, md, { stream: function (p, s) { if (s) S[p] = s; else delete S[p]; if (v) ef(); } }); setInterval(rivni, 160); }
    kl = new ZV.Klient(pr, code, function () { return { rol: gl ? "hl" : "ef", k: key, peer: pr.id, pid: pr.id }; }, { link: function (ok) { if (!ok) stan(T.lost); }, wait: function () { if (!v) stan(T.hlNo); }, no: function () { stan(T.hlNo); setTimeout(function () { location.reload(); }, 12000); }, msg: function (m) { if (m.t === "v") { v = m.v; G.v = v; if (gl) { if (v.d) ost = v.d; else if (ost && v.phase !== "lobby" && v.phase !== "over") kl.send({ t: "dum", id: ost }); if (v.phase === "lobby") ost = ""; hl(); } else ef(); } else if (m.t === "hl" && Array.isArray(m.k) && !gl) ZVUK.skazhy(m.k, m.z | 0); else if (m.t === "re" && !gl && P[m.id]) rei(m); } });
  });
  function stan(t) { var s = $(".ef-s"); if (!s) { root.innerHTML = '<div class="ef-s"><b class="nz">' + T.h1 + '</b><p role="status"></p></div>'; s = $(".ef-s"); P = G.tiles = {}; v = null; } txt($("p", s), t); } stan(T.connecting);
  // ---------- Глядач ----------
  function hl() {
    var w = $(".hl"); if (!w) { root.innerHTML = '<main class="hl wrap"><h1></h1><p class="hl-p"></p><div class="poll-switch"><button class="btn" data-vote="d"></button><button class="btn" data-vote="fan"></button></div><ul></ul><p class="hl-o" role="status"></p><a href="' + (lang === "en" ? BAZA + "en/" : BAZA) + '">mafia-game.online</a></main>'; w = $(".hl");
      w.dataset.mode="d";
      w.querySelectorAll("[data-vote]").forEach(function(btn){
        var fan=btn.dataset.vote==="fan";btn.textContent=lang==="en"?(fan?"Best speaker":"Find mafia"):(fan?"Найпереконливіший":"Хто мафія?");
        btn.onclick=function(){w.dataset.mode=btn.dataset.vote;hl();};
      });
      $("ul", w).onclick = function (e) { var b = e.target.closest("button"); if (b && !b.disabled) { v[w.dataset.mode] = b.dataset.i; kl.send({ t: w.dataset.mode==="fan"?"fan":"dum", id: b.dataset.i }); ZVUK.hrai("zheton", { v: .6 }); hl(); } }; }
    var fan=w.dataset.mode==="fan", chosen=v[w.dataset.mode], scores=(v.scores&&(fan?v.scores.fans:v.scores.c))||{};
    w.querySelectorAll("[data-vote]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.vote===w.dataset.mode));});
    var over = v.phase === "over", my = v.p.filter(function (p) { return p.id === chosen; })[0]; txt($("h1", w), over ? (v.winner === "town" ? T.winT : v.winner === "man" ? T.winMan : T.winM) : T.hlT); txt($(".hl-p", w), v.phase === "lobby" ? T.hlG : over ? "" : T.hlP);
    var h = v.p.map(function (p) { return '<li><button type="button" data-i="' + p.id + '"' + ((!fan && !p.alive) || over || v.phase === "lobby" ? " disabled" : "") + ' aria-pressed="' + (p.id === chosen) + '" class="' + (p.alive ? "" : "ds") + '"><i>' + p.n + '</i><span><b></b><small>' + (p.role ? T.roli[p.role][0]+" · " : "") + (scores[p.id]||0) + " ♥</small></span></button></li>"; }).join(""), u = $("ul", w); if (u.dataset.h !== h) { u.innerHTML = h; u.dataset.h = h; } v.p.forEach(function (p, i) { txt(u.children[i].querySelector("b"), p.name); });
    if(fan)txt($(".hl-p",w),lang==="en"?"Whose argument convinced you?":"Чиї аргументи вас переконали?");
    txt($(".hl-o", w), fan ? (my?"♥ "+my.name:"") : over ? (my ? (HRA.MAF[my.role] || my.role === "man" ? T.hlV : T.hlL) : "") : my ? f(T.hlOk, { n: my.name }) : "");
  }
  // ---------- Ефір ----------
  var ST = null;
  function ef() {
    if (!v) return; var w = $(".ef"); if (!w) { root.innerHTML = '<main class="ef"><div class="ef-n"><img class="don" src="' + BAZA + 'img/don-a.webp" alt=""><h2></h2></div><section class="sit"></section><aside><h1></h1><p class="ef-p"></p><span class="tm"></span><div class="ef-z"><p></p><b></b><i></i></div><div class="ef-c"></div></aside></main>'; w = $(".ef"); P = G.tiles = {}; if (!ST) ST = window.STILKA({ G: G, el: el, $: $, T: function () { return T; }, plytky: function () { ef(); }, send: function () {} }); addEventListener("resize", misce); }
    kolir(v.kolir); mesh.sync((v.host ? [v.host.peer] : []).concat(v.players.filter(function (p) { return p.on; }).map(function (p) { return p.peer; })));
    var tai = v.phase === "verdict" && v.ev && v.ev.v && v.set.taiem && G.vk !== v.step && !tykho && G.st != null;
    var nich = /^(night|sleep|n-)/.test(v.phase), je2 = {}, sit = $(".sit"); var curtain = v.scene==="intro" || v.scene==="break";
    w.classList.toggle("nc", nich || curtain);
    w.classList.toggle("interlude",curtain);
    if(nich||curtain)STUDIO.skyline($(".ef-n"),"night");
    txt($(".ef-n h2"), v.scene==="intro"?T.h1:v.scene==="break"?(lang==="en"?"Intermission":"Перерва"):T.sleeping); kin = v.left != null ? Date.now() + v.left : 0;
    txt($("h1"), v.phase === "lobby" ? T.lobbyT : nich ? f(T.night, { n: v.night }) : v.phase === "over" ? (v.winner === "town" ? T.winT : v.winner === "man" ? T.winMan : T.winM) : f(T.day, { n: v.day })); txt($(".ef-p"), v.phase === "talk" ? (v.speaker ? f(T.speaks, { n: imia(v.speaker) }) : T.freeTalk) : v.phase === "vote" ? T.vote : v.phase === "verdict" && v.ev && v.ev.out && !G.hol && !tai ? T.outV + " " + imia(v.ev.out) : v.phase === "dawn" && v.ev ? (v.ev.killed ? f(T.killed, { n: imia(v.ev.killed) }) : T.quiet) : v.phase === "last" ? T.last + ": " + imia(v.dead) : "");
    v.players.forEach(function (p) {
      if (tai && p.id === v.ev.out) p = Object.assign({}, p, { alive: true, role: null });
      je2[p.id] = 1; var t = P[p.id]; if (!t) { t = P[p.id] = el("div", "pl", '<b class="nom"></b><video playsinline autoplay></video><div class="ai"></div><div class="nm"><i></i><span></span><small></small></div>'); t.dataset.id = p.id; t.vid = $("video", t); sit.appendChild(t); }
      t.p = p; var s = S[p.peer]; if (t.s !== s) { t.s = s; t.vid.srcObject = s || null; } t.vid.muted = !p.talk || curtain || nich; if (s) { var pp = t.vid.play(); if (pp) pp.catch(function () { t.vid.muted = true; t.vid.play().catch(function () {}); }); }
      t.className = "pl" + (p.cam && s && p.on ? " v" : "") + (p.alive ? "" : " dead") + (v.speaker === p.id && /^(talk|last)$/.test(v.phase) ? " slo" : ""); txt($(".nm i", t), p.n + ""); txt($(".nom", t), p.n + ""); txt($(".nm small", t), [p.alive ? "" : T.vybuv, p.role ? T.roli[p.role][0] : "", p.alive && v.phase === "vote" && v.aim && v.aim[p.id] ? "✓" : ""].filter(Boolean).join(", ")); txt($(".nm span", t), p.name);
      var c = G.hol ? G.hol[p.id] : v.phase === "verdict" && v.ev && v.ev.c ? v.ev.c[p.id] : 0, A = $(".ai", t), h = c ? '<b>' + c + "</b>" : ""; if (A.innerHTML !== h) A.innerHTML = h;
    });
    Object.keys(P).forEach(function (k) { if (!je2[k]) { P[k].remove(); delete P[k]; } }); misce(); zal();
    if (G.st !== v.step) { var buv = G.st; G.st = v.step; if (buv != null && /^(vote|verdict)$/.test(v.phase) && v.ev && v.ev.v && v.set.taiem) ST.rozkryttia(v.ev, function () { G.vk = v && v.step; ef(); }); }
  }
  function misce() { var s = $(".sit"); if (!s || !v) return; var focus = v.scene==="speaker" ? v.speaker : v.scene;
    var ids=v.players.map(function(p){return p.id;});
    var solo=ids.includes(focus);
    s.closest(".ef").classList.toggle("solo",solo);
    ids.forEach(function(id){P[id].hidden=solo && id!==focus;});
    var m = solo ? {[focus]:[0,0,s.clientWidth,s.clientHeight]} : ST.sitka(ids,s.clientWidth,s.clientHeight); Object.keys(m).forEach(function (k) { var t = P[k], p = t.pos = m[k]; t.style.cssText += ";transform:translate(" + p[0] + "px," + p[1] + "px);width:" + p[2] + "px;height:" + p[3] + "px;--w:" + p[2] + "px"; }); }
  // Зал: скільки глядачів і на кого вони думають
  function zal() { var d = v.dum || { n: 0, c: {} }, z = $(".ef-z"), c = d.c || {}, k = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0], s = 0; Object.keys(c).forEach(function (x) { s += c[x]; }); z.hidden = !d.n; txt($("p", z), k ? T.zal : f(T.efN, { n: d.n })); txt($("b", z), k ? imia(k) : ""); $("i", z).style.setProperty("--p", k ? c[k] / s : 0); }
  function rivni() { if (!v || !$(".ef")) return; var L = mesh.levels(); STUDIO.highlight(G,L); Object.keys(P).forEach(function (k) { var t = P[k], l = t.p && t.p.talk ? L[t.p.peer] || 0 : 0; t.classList.toggle("hov", l > 9); }); var m = $(".tm"), s = Math.max(0, Math.ceil((kin - Date.now()) / 1000)); m.hidden = !kin; txt(m, Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2)); }
  function rei(m) { if (ST) ST.re(m.id, m.e | 0); }
};
