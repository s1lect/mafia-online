/* МАФІЯ ОНЛАЙН: пробна гра з ботами. Ті самі правила (hra.js) і ті самі екрани, лише гравці несправжні */
window.BOTY = function (A) {
  "use strict";
  var q = A.q, T = A.T, G = A.G, en = A.lang === "en", vedu = q.get("bot") !== "gravets", n = Math.max(4, Math.min(12, +q.get("n") || 7)), shv = q.get("sh") === "2" ? .4 : 1, rol = q.get("rol") || "", pauza = false, s = null, my = "pffff0000", vh = "hb", plan = {}, krok = -1, t0 = 0, gov = {}, me = {};
  if (!vedu) n = Math.min(n, 11); if (!/^(civ|maf|don|cop|doc|cat|adv|man|zhur)$/.test(rol)) rol = ""; var nav = q.get("nav") === "1" ? {} : null; if (nav) { vedu = false; rol = "maf"; n = 5; shv = .7; }
  // гравці: [номер, ім'я українською, ім'я англійською]
  var LY = HRA.peremishaty([[1, "Марта", "Martha"], [2, "Оля", "Olivia"], [3, "Степан", "Steven"], [4, "Соломія", "Sally"], [5, "Тарас", "Terry"], [6, "Ганна", "Hannah"], [7, "Левко", "Leo"], [8, "Мія", "Mia"], [9, "Данило", "Daniel"], [10, "Іра", "Iris"], [11, "Роксолана", "Roxy"], [12, "Богдан", "Ben"]]), B = [];
  function vyp(L) { return L[HRA.rnd(L.length)]; } function g(id) { return HRA.g(s, id); }
  // ---------- Що роблять боти ----------
  var nik = {}, zah = null; // кого комісар уже перевірив
  function bot(p) { return p.id !== my || vedu; }
  function tsil(p, m) {
    var L = m.k; if (m.t === "kill") { var v = null; s.players.forEach(function (x) { if (x !== p && x.alive && HRA.MAF[x.role]) v = v || (s.picks["n-mafia"] || {})[x.id] || s.soft[x.id]; }); if (v && L.indexOf(v) >= 0) return v; }
    if (m.t === "cat" && zah) L = L.filter(function (i) { return i !== zah; });
    if (m.t === "cop") { var Z = L.filter(function (i) { return !nik[i]; }); if (Z.length) L = Z; var r = vyp(L); nik[r] = HRA.MAF[g(r).role] ? "m" : "c"; return r; }
    if (m.t === "vote") { var zn = p.role === "cop" ? L.filter(function (i) { return nik[i] === "m"; })[0] : null; if (zn) return zn; if (HRA.MAF[p.role]) L = L.filter(function (i) { return !HRA.MAF[g(i).role]; }) .concat(L.length ? [] : m.k); plan.pid = plan.pid && L.indexOf(plan.pid) >= 0 ? plan.pid : null; return Math.random() < .6 && plan.pid ? plan.pid : plan.pid = vyp(L.length ? L : m.k); }
    return vyp(L);
  }
  function hid(p) { var m = HRA.mozhe(s, p); return m && m.k.length ? m : null; }
  function khid(teper) { // одна спроба кожного бота; повертає, чи щось змінилося
    var z = false, t = (Date.now() - t0) * 1; s.players.forEach(function (p, i) {
      if (!bot(p)) return; var P = plan[p.id] = plan[p.id] || { t: (900 + Math.random() * 3800) * shv }; if (s.phase === "deal") { if (!p.seen && (teper || t > P.t)) p.seen = z = true; return; }
      var m = hid(p); if (!m) return; if (m.t === "vyst" && ((s.vyst || {})[p.id] || Math.random() < .97)) return; var k = s.phase === "vote" ? "vote" : s.phase, o = (s.picks[k] || {})[p.id];
      if (m.t === "kill" && o) { var my0 = g(my), lead = my0 && !vedu && HRA.MAF[my0.role] ? s.picks["n-mafia"][my] : null; if (lead && lead !== o) { HRA.dia(s, p.id, lead, true); z = true; } return; } if (o) return;
      if (!P.c && (teper || t > P.t)) { P.c = tsil(p, m); if (HRA.dia(s, p.id, P.c, false)) z = true; } if (P.c && (teper || t > P.t + 900 * shv)) { if (m.k.indexOf(P.c) < 0) P.c = vyp(m.k); if (HRA.dia(s, p.id, P.c, true)) z = true; }
    }); return z;
  }
  var spokenStep = -1;
  function narrated() { return !vedu && s.phase !== "lobby" && TXT.holos(s).length && spokenStep !== s.step; }
  function onovyty() {
    if (vedu) { G.s = s; A.zmina(); return; }
    var v = HRA.vyd(s, my);
    A.onov(narrated() ? ZVUK.waitView(v) : v);
  }
  function dali() { var e = HRA.dali(s); if (s.phase === "deal") { rolia(); nik = {}; } return e; }
  // видати людині обрану роль
  function rolia() { if (vedu || !rol) return; var p = g(my), x = s.players.filter(function (y) { return y.role === rol; })[0]; if (x && x !== p) { x.role = p.role; p.role = rol; } }
  // ---------- Бот-ведучий ----------
  function chas() { var f = s.phase, u = { lobby: 2800, deal: 900, sleep: 7500, dawn: 8200, verdict: 5200, last: 5000, talk: 4600, vote: 1500 }[f] || 2200; if (f === "verdict") u += Object.keys((s.ev || {}).v || {}).length * 600 / shv; return u * (f === "sleep" || f === "dawn" ? Math.max(shv, .75) : shv); }
  // Навчання: коротка порада на кожному кроці
  function navch() { var f = s.phase, x = f === "n-mafia" ? "act" : f, o = A.root.querySelector(".nvc"), ost = (f === "sleep" && s.night > 1) || f === "over"; if (ost && !nav.kin) x = "kin"; if (o && nav[x] !== 1) o.remove(); if (!T.nav[x] || nav[x] || nav.kin) return; nav[x] = 1; o = A.el("aside", "nvc", "<p>" + T.nav[x] + "</p>" + (x === "kin" ? '<div class="rw"><a class="btn sm ch" href="' + A.baza + (en ? "en/" : "") + '?nova=1">' + T.navK + '</a><button class="btn sm" type="button">' + T.navD + "</button></div>" : "")); o.setAttribute("role", "status"); A.root.appendChild(o); var b = o.querySelector("button"); if (b) { pauza = true; b.onclick = function () { pauza = false; o.remove(); }; } }
  var got = 0;
  function tik() {
    if (!s || pauza) { gov = {}; return; } if (s.step !== krok) { krok = s.step; t0 = Date.now(); plan = {}; got = 0; if (!vedu) { var z0 = /^(vote|verdict)$/.test(s.phase) && s.ev && s.ev.v && s.set.taiem ? Math.min(6300, Object.keys(s.ev.v).length * 720 + 900) : 0, k0 = s.step; setTimeout(function () { if (s.step === k0) tytry(); }, z0); A.pryim({ t: "hl", k: TXT.holos(s), z: /^(vote|verdict)$/.test(s.phase) && s.ev && s.ev.v && s.set.taiem ? Math.min(6300, Object.keys(s.ev.v).length * 720 + 900) : 0 }); } if (nav && !narrated()) navch(); else if (nav) A.root.querySelector(".nvc")?.remove(); }
    if (vedu && s.set.auto && s.phase !== "lobby" && G.voiceReady !== s.step) return;
    if (narrated()) {
      gov = {};
      if (ZVUK.hovoryt()) return;
      spokenStep = s.step; if (nav) navch();
      if (s.timer) s.timer.end = Date.now() + s.timer.dur;
      onovyty();
    }
    var T0 = Date.now() - t0, z = khid(false); gov = {};
    var gl = s.phase === "talk" ? (s.speaker ? [s.speaker] : [HRA.zhyvi(s)[Math.floor(Date.now() / 2600) % HRA.zhyvi(s).length].id]) : s.phase === "last" ? [s.dead] : s.phase === "lobby" || s.phase === "over" ? [s.players[Math.floor(Date.now() / 2200) % s.players.length].id] : []; gl.forEach(function (i) { var p = g(i); if (p && bot(p)) gov[p.peer] = 14 + Math.random() * 44; });
    if (!vedu && s.phase !== "over") {
      var ok = s.phase === "deal" ? s.players.every(function (p) { return p.seen; }) : (/^n-|^vote/.test(s.phase)) ? HRA.hotovo(s) : !(s.speaker === my && (s.phase === "talk" || s.phase === "last"));
      if (!ok && s.timer && Date.now() > s.timer.end) ok = true; if (ok && !got) got = Date.now(); if (!ok) got = 0;
      if (got && Date.now() - got > (/^(deal|vote|n-)/.test(s.phase) ? chas() : 0) && T0 > chas()) { dali(); z = true; }
    } if (z) onovyty();
  }
  // слова ведучого читає бот: показуємо їх написом
  function tytry() { var o = A.root.querySelector(".sbt"), w = ZVUK.caption || TXT.opovid(s, A.lang).say.join(" "); if (!o) { o = A.el("p", "sbt"); o.setAttribute("role", "status"); A.root.appendChild(o); } if (s.phase === "deal" || s.phase === "over") w = ""; o.hidden = !w; if (o.textContent === w) return; o.textContent = w; o.style.animation = "none"; void o.offsetWidth; o.style.animation = ""; }
  // ---------- Перейти до потрібного екрана ----------
  function dovesty(um, pered) { ZVUK.movchy(); for (var i = 0; i < 4000; i++) { if (um()) return true; plan = {}; if (pered) pered(); s.players.forEach(function (p) { if (s.phase === "deal") p.seen = true; var m = hid(p); if (m && !(s.picks[s.phase === "vote" ? "vote" : s.phase] || {})[p.id]) HRA.dia(s, p.id, tsil(p, m), true); }); dali(); } return false; }
  function ekran(k) {
    var ya = vedu ? null : my, nova = function () { if (s.phase !== "lobby") { s.phase = "over"; dali(); } s.set.meet = false; };
    if (k === "lobby") { nova(); s.step++; onovyty(); krok = -1; return; } nova();
    var f = function (x) { return function () { return s.phase === x; }; }, zh = function () { return vedu || g(my).alive; };
    if (!vedu) { var R = { mafiia: "maf", don: "don", komisar: "cop", likar: "doc", kishka: "cat", advokat: "adv", maniiak: "man", zhurnalist: "zhur" }[k]; if (R) rol = R; if (k === "blok" && !/^(cop|doc|maf|don)$/.test(rol)) rol = "cop"; }
    var r = HRA.nabir(s.players.length), tr = { don: "don", likar: "doc", kishka: "cat", blok: "cat", advokat: "adv", maniiak: "man", zhurnalist: "zhur" }[k] || (rol && rol !== "civ" ? rol : ""); if (tr && !r[tr] || rol && rol !== "civ" && !r[rol]) { if (tr) r[tr] = 1; if (rol && rol !== "civ") r[rol] = 1; if (k === "don" && s.players.length < 7) r.maf = 0; if (!HRA.perevirRoli(s.players.length, r)) s.set.roles = r; }
    zah = { mafiia: 1, don: 1, komisar: 1, likar: 1, advokat: 1, maniiak: 1, zhurnalist: 1 }[k] && !vedu ? my : null;
    if (k === "karta") dovesty(f("deal")); if (k === "son") dovesty(f("sleep")); if (k === "mafiia") dovesty(f("n-mafia")); if (k === "don") dovesty(f("n-don")); if (k === "komisar") dovesty(f("n-cop")); if (k === "likar") dovesty(f("n-doc")); if (k === "kishka") dovesty(f("n-cat")); if (k === "advokat") dovesty(f("n-adv")); if (k === "maniiak") dovesty(f("n-man")); if (k === "zhurnalist") dovesty(f("n-zhur"));
    if (k === "blok") { dovesty(f("n-cat")); var c = HRA.zRolliu(s, "cat"), h = vedu ? HRA.zRolliu(s, "cop") : g(my); if (c && h) { HRA.dia(s, c.id, h.id, true); dovesty(f(HRA.MAF[h.role] && h.role !== "don" ? "n-mafia" : "n-" + h.role)); } }
    if (k === "zhyvi") dovesty(function () { return s.phase === "dawn" && s.ev && !s.ev.killed && zh(); }); if (k === "vtrata") dovesty(function () { return s.phase === "dawn" && s.ev && s.ev.killed && zh() && !s.winner; });
    if (k === "slovo") dovesty(f("last")); if (k === "rozmova") dovesty(function () { return s.phase === "talk" && zh(); }); if (k === "holos") dovesty(function () { return s.phase === "vote" && zh(); }); if (k === "vyrok") dovesty(function () { return s.phase === "verdict" && s.ev.out && zh() && !s.winner; });
    if (k === "misto") dovesty(function () { return s.phase === "over" && s.winner === "town"; }); if (k === "mafiia2") dovesty(function () { return s.phase === "over" && s.winner === "mafia"; });
    zah = null; G.so = null; G.ist = []; plan = {}; krok = -1; s.step += 1; G.v = { phase: /^(zhyvi|vtrata)$/.test(k) ? "n-doc" : "deal", step: -1 }; var o = A.root.querySelectorAll(".dl,.fin,.zvs,.son"); [].forEach.call(o, function (x) { x.remove(); }); G.son = /^(zhyvi|vtrata)$/.test(k) ? "son" : ""; var st = A.root.querySelector(".sit"); if (st) { st.style.visibility = ""; } if (k === "karta") G.v.phase = "lobby"; if (k === "vyrok") { G.v.phase = "vote"; } onovyty();
  }
  // ---------- Пульт ----------
  function pult() {
    var d = A.el("aside", "plt", '<button type="button" class="plt-o" aria-expanded="false">' + T.probO + '</button><div hidden><b>' + T.probT + '</b><div class="rw"><button class="btn sm ch" type="button" data-b="d">' + T.probD + '</button><button class="btn sm" type="button" data-b="p">' + T.probP + '</button></div><label>' + T.probE + '<select class="inp"><option value="">…</option>' + Object.keys(T.ekr).filter(function (k) { return vedu ? k !== "karta" : true; }).map(function (k) { return '<option value="' + k + '">' + T.ekr[k] + "</option>"; }).join("") + '</select></label><button class="btn sm" type="button" data-b="x">' + T.probX + "</button></div>");
    document.body.appendChild(d); var v = d.lastChild, o = d.firstChild; o.onclick = function () { v.hidden = !v.hidden; o.textContent = v.hidden ? T.probO : T.probS; o.setAttribute("aria-expanded", !v.hidden); };
    d.addEventListener("click", function (e) { var b = e.target.dataset.b; if (b === "d") { if (narrated() || (vedu && s.set.auto)) return; if (vedu) { khid(true); khid(true); } else { khid(true); khid(true); dali(); } onovyty(); if (vedu) setTimeout(function () { var x = A.root.querySelector("[data-next]"); if (x && !x.disabled) x.click(); }, 120); } if (b === "p") { pauza = !pauza; if (s.timer) { if (pauza) s.zal = s.timer.end - Date.now(); else s.timer.end = Date.now() + (s.zal || 0); } e.target.textContent = pauza ? T.probH : T.probP; t0 = Date.now(); } if (b === "x") location.href = A.baza + (q.get("z") === "admin" ? "admin/" : en ? "en/" : ""); });
    d.querySelector("select").onchange = function () { if (this.value) ekran(this.value); this.value = ""; this.blur(); };
  }
  me.rivni = function () { return gov; };
  me.hub = function (H) { s = G.s; s.players.forEach(function (p) { p.cam = false; p.on = p.mic = p.ready = true; }); return { send: function () {}, kick: function (i) {}, close: function () {} }; };
  me.start = function () {
    var z = HRA.nova("BOTY22"); z.set.ghosts = true; if (nav) { z.set.meet = false; z.set.talk = "free"; z.set.last = false; } if (shv < 1) { z.set.tTalk = 30; z.set.tNight = 20; z.set.tVote = 20; }
    var k = vedu ? n : n; for (var i = 0; i < k; i++) { var L = LY[i], b = { peer: "bot-" + i }; B.push(b); z.players.push({ id: "p" + ("000" + (i * 4099 + 17).toString(16)).slice(-4) + "00" + i, pid: "b" + i, name: L[en ? 2 : 1], alive: true, peer: b.peer, on: true, cam: false, mic: true }); }
    var ja = { peer: "ya0" }; B.push(ja); z.set.noCam = true;
    if (vedu) A.stil(z); else { s = z; s.players.splice(Math.min(1, k), 0, { id: my, pid: G.pid, name: G.im, alive: true, peer: "ya", on: true, cam: false, mic: true }); if (s.players.length > HRA.MAX) s.players.pop(); s.players.forEach(function (p, i) { p.n = i + 1; }); var hb = { peer: "bot-h" }; B.push(hb); s.host = { id: vh, name: T.probV, peer: "bot-h", cam: false, mic: true, on: true }; if (rol && rol !== "civ" && !HRA.nabir(s.players.length)[rol]) { var r = HRA.nabir(s.players.length); r[rol] = 1; if (rol === "don") r.maf = 0; if (!HRA.perevirRoli(s.players.length, r)) s.set.roles = r; }
      G.kl = { close: function () {}, send: function (m) { var p = g(my); if (m.t === "st") { p.cam = m.cam; p.mic = m.mic; } else if (m.t === "pick" && m.step === s.step) { if (!HRA.dia(s, my, String(m.id), !!m.hard)) return; } else if (m.t === "seen") p.seen = true; else if (m.t === "re" || m.t === "chat") { A.pryim(m.t === "re" ? { t: "re", id: my, e: m.e } : { t: "chat", n: p.name, x: m.x }); return; } else return; onovyty(); } }; A.ekran(); onovyty(); }
    pult(); setInterval(tik, 250); var ek = q.get("ek"); if (ek) setTimeout(function () { ekran(ek); }, 1900);
  };
  return me;
};
