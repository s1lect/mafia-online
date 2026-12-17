/* МАФІЯ: екрани гри. Правила: hra.js, зв'язок: merezha.js, написи: teksty.js, місто й звуки: scena.js */
(function () {
  "use strict";
  var CFG = window.MAFIA || {}, q = new URLSearchParams(location.search), root = document.getElementById("app"), home = document.getElementById("home");
  var lang = document.documentElement.lang === "en" ? "en" : "uk", T = TXT[lang], f = TXT.f, Zv = MIASTO.Zv, demo = q.get("demo");
  var I = {}, P = { mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>', mico: '<path d="M9 5a3 3 0 0 1 6 0v6M15 14.500a3 3 0 0 1-6-2.500V9M5 11a7 7 0 0 0 11.500 5.400M19 11a7 7 0 0 1-.6 2.800M12 18v4M3 3l18 18"/>', cam: '<rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 11 7-4v10l-7-4"/>', camo: '<path d="M10 6h2a3 3 0 0 1 3 3v2l7-4v10l-3-1.700M15 15a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3M3 3l18 18"/>', card: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 8c2 2.500 4 3.500 4 5.500a2 2 0 0 1-4 .5 2 2 0 0 1-4-.5C8 11.500 10 10.500 12 8zM12 14v3"/>', vol: '<path d="M11 5 6 9H3v6h3l5 4zM15.500 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13"/>', volo: '<path d="M11 5 6 9H3v6h3l5 4zM16 9l6 6M22 9l-6 6"/>', eye: '<path d="M3 3l18 18M10.600 6.100A10 10 0 0 1 22 12a14 14 0 0 1-2.500 3.300M6.600 6.600A14 14 0 0 0 2 12c2 4 5.500 6.500 10 6.500a10 10 0 0 0 5-1.300M9.900 9.900a3 3 0 0 0 4.200 4.200"/>', exp: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>', muz: '<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>', gear: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="14" cy="18" r="2"/>', pal: '<path d="M12 3a9 9 0 1 0 0 18c1.700 0 2.200-1.200 1.600-2.400-.7-1.500.3-3.100 2-3.100H18a3 3 0 0 0 3-3C21 7 17 3 12 3z"/><circle cx="7.500" cy="11.500" r="1"/><circle cx="11" cy="7.500" r="1"/><circle cx="15.500" cy="8.500" r="1"/>', out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', link: '<path d="M10 13a5 5 0 0 0 7.500.5l3-3a5 5 0 0 0-7-7l-1.700 1.700M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700"/>', heart: '<path fill="currentColor" d="M12 21C5 16 2 12.500 2 8.500A5.500 5.500 0 0 1 12 5.500a5.500 5.500 0 0 1 10 3c0 4-3 7.500-10 12.500z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', ok: '<path d="M4 12.500 9.500 18 20 6.500" stroke-width="3.500"/>', no: '<path d="M5 5l14 14M19 5 5 19" stroke-width="3.500"/>', bil: '<circle cx="5" cy="12" r="1.500" fill="currentColor"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/><circle cx="19" cy="12" r="1.500" fill="currentColor"/>', smih: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 3 7 3 8 0M9 9.500v.1M15 9.500v.1"/>', stil: '<ellipse cx="12" cy="12" rx="5.500" ry="3.500"/><path d="M12 4v1M12 19v1M3 12h1M20 12h1M5.500 6l.8.8M18.500 6l-.8.8M5.500 18l.8-.8M18.500 18l-.8-.8"/>', efir: '<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>', film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>' };
  Object.keys(P).forEach(function (k) { I[k] = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + "</svg>"; });
  var LOGO = '<img class="zn" src="' + BAZA + 'img/znak.webp" alt="">';
  function spyna() { return '<img src="' + BAZA + "img/karta/" + FINAL.spyna() + '.webp" alt="">'; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }
  function $(s, r) { return (r || root).querySelector(s); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function url(code, l) { return BAZA + ((l || lang) === "en" ? "en/" : "") + (code ? "?r=" + code : ""); }
  function toast(t) { var o = document.querySelector(".tst"); if (o) o.remove(); var n = el("div", "tst"); n.setAttribute("role", "status"); n.textContent = t; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 2800); }
  function art(r) { return MIASTO.emblema(r); }
  // Великі кадри ночі: вантажимо заздалегідь, щоб з'являлися миттю
  var KADR = { zasynaie: 1, mafiia: 1, don: 1, komisar: 1, likar: 1, zhyvi: 1, vtrata: 1, holos: 1, vyhnannia: 1, misto: 1, mafiia2: 1 }, zavant = 0;
  function kadry() { if (zavant) return; zavant = 1; Object.keys(KADR).forEach(function (k) { new Image().src = BAZA + "img/moment/" + k + ".webp"; }); }
  function spalakh(k, ms) { var s = $(".stil"); if (!s) return; var o = $(".kdr"); if (o) o.remove(); var d = el("div", "kdr", '<img src="' + BAZA + "img/moment/" + k + '.webp" alt="">'); d.style.setProperty("--ms", ms + "ms"); d.setAttribute("aria-hidden", "true"); s.appendChild(d); setTimeout(function () { d.remove(); }, ms); }
  function farby(r) { var a = MIASTO.ART[r] || MIASTO.ART.civ; return "--c1:" + a[0] + ";--c2:" + (r === "cop" ? "#fff" : "var(--ink)"); }

  // ---------- Донат ----------
  function donat() {
    var l = (lang === "en" && CFG.donatEn) || CFG.donat;
    var w = vikno('<h2>' + T.donT + "</h2><p>" + T.donP + "</p>" + (l ? '<div class="rw"><a class="btn" target="_blank" rel="noopener" href="' + esc(l) + '">' + I.heart + T.donGo + "</a></div>" : "<p>" + T.donSoon + ' <a href="mailto:' + CFG.poshta + '">' + CFG.poshta + "</a></p>")); var s = el("div", "srd"); s.setAttribute("aria-hidden", "true"); for (var i = 0; i < 12; i++) s.innerHTML += '<i style="left:' + (4 + i * 8) + "%;--d:" + (i * 37 % 100) / 25 + "s;--z:" + (.7 + (i * 53 % 10) / 10) + '">' + I.heart + "</i>"; w.n.parentNode.insertBefore(s, w.n);
  }
  function vikno(h, pislia) {
    var v = el("div", "vk"), d = el("div", "", h + '<div class="rw"><button class="btn tem sm" type="button" data-x>' + T.close + "</button></div>"), p = document.activeElement; v.appendChild(d); d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); document.body.appendChild(v);
    function zak() { v.remove(); document.removeEventListener("keydown", k); if (p && p.focus) p.focus(); if (pislia) pislia(); }
    function k(e) { if (e.key === "Escape") zak(); if (e.key === "Tab") { var L = [].slice.call(d.querySelectorAll("a,button,input,select")), i = L.indexOf(document.activeElement); e.preventDefault(); L[(i + (e.shiftKey ? -1 : 1) + L.length) % L.length].focus(); } }
    v.addEventListener("click", function (e) { if (e.target === v || e.target.closest("[data-x]")) zak(); }); document.addEventListener("keydown", k); (d.querySelector("a.btn,button,select") || d).focus(); return { n: d, zak: zak };
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-donat]")) donat(); if (e.target.closest("[data-muz]")) MUZ.perem(); });
  function muzKn() { var b = document.querySelector("[data-muz]"); if (b) { b.classList.toggle("hr", MUZ.hraie()); b.classList.toggle("ni", !MUZ.on); b.setAttribute("aria-pressed", MUZ.on); } } addEventListener("muzyka", muzKn);
  // Яка музика пасує моменту. Коли люди говорять, вона замовкає
  function muzyka(f) { if (f === "over" && G.mz === "kin") return; var N = f === "lobby" || f === "deal" ? ["vals", .4] : /^(sleep|night|n-)/.test(f) ? ["nich", .8] : f === "vote" ? ["sud", .7] : f === "over" ? ["vals", .35] : [null, 1]; if (G.mz !== N[0] + N[1]) { G.mz = N[0] + N[1]; MUZ.hrai(N[0], N[1]); } }

  // ---------- Головна ----------
  var hScena = null;
  function skrypt(s, fn) { var b = document.createElement("script"); b.src = BAZA + s + ".js?v=" + (document.documentElement.dataset.v || ""); b.onload = fn; document.body.appendChild(b); }
  function golovna() {
    if (q.get("efir") || q.get("hliad")) { home.hidden = true; skrypt("efir", function () { window.EFIR(root, lang); }); return; }
    if (q.get("bot")) { home.hidden = true; document.title = T.probT; var sb = document.createElement("script"); sb.src = BAZA + "boty.js?v=" + (document.documentElement.dataset.v || ""); sb.onload = probna; document.body.appendChild(sb); return; }
    hScena = window.__K = KLUB(home, T, { nova: function () { pered(ZV.kod(), true); }, vhid: function (c) { pered(c, false); } }); lichy(); if (!q.get("r")) MUZ.hrai("vals", 1); muzKn(); if (q.get("nova")) { pered(ZV.kod(), true); return; }
    VYHLIAD(home.querySelector(".vygl .vyh"), T);
    var r = chyst(q.get("r")); if (r.length === 6) {
      // стіл цієї кімнати збережено тут: отже, ведучий повернувся. Якщо він уже відкритий у сусідній вкладці, ця вкладка заходить як гравець
      var moia = !!staryi(r), L = navigator.locks, tut = null; try { tut = sessionStorage.getItem("mafia-tut"); } catch (e) {} if (!moia && !demo && tut !== r) { KLUB.lyst(r, T, function () { pered(r, false); }); return; } if (moia && L && L.query) L.query().then(function (x) { pered(r, !x.held.some(function (h) { return h.name === "mafia-" + r; })); }, function () { pered(r, true); }); else pered(r, moia);
    }
  }
  // Лічильник відвідувань без стеження: лише адреса сторінки, без cookie (вмикається в nalasht.js)
  function lichy() { if (!CFG.lichylnyk || LOKAL) return; new Image().src = "https://" + CFG.lichylnyk + ".goatcounter.com/count?p=" + encodeURIComponent(location.pathname) + "&r=" + encodeURIComponent(document.referrer ? new URL(document.referrer).origin : "") + "&rnd=" + Math.random().toString(36).slice(2); } var LOKAL = /^(localhost|127\.)/.test(location.hostname);
  function chyst(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12); }

  // ---------- Перед грою: ім'я, камера, мікрофон ----------
  var G = null, G0 = null; // усе про поточну кімнату; місто на екрані «Перед грою»
  function pered(code, vedu) {
    home.hidden = true; MUZ.hrai("vals", .55); if (hScena) hScena.stop(); document.title = T.t; try { history.replaceState(null, "", location.pathname + "?" + new URLSearchParams(Object.assign({ r: code }, demo ? { demo: demo } : {}, q.get("ps") ? { ps: q.get("ps") } : {}))); } catch (e) {}
    var im = ls("mafia-imia") || ""; if (demo) im = demo;
    var md = null, iv = 0; root.innerHTML = '<main class="pre"><canvas aria-hidden="true"></canvas><div class="pre-k"><div class="dom"><img class="kt" src="' + BAZA + 'img/rich/kit.webp" alt=""><div class="vw"><video muted playsinline autoplay hidden></video><button class="btn" type="button" data-on>' + I.cam + T.camOn + '</button><div class="riv" hidden><i></i></div></div><span class="pid1"></span></div><form class="c" novalidate><h1>' + T.pre + "</h1><p>" + (vedu ? T.preT : T.room + " <b>" + code + "</b>. " + T.preT) + '</p><div class="fld">' + T.name + '<span class="inp pole" data-im data-ph="' + T.namePh + '" aria-label="' + T.name + '">' + esc(im) + '</span></div><div data-pr hidden class="c"><label class="fld">' + T.camera + '<select class="inp" name="v"></select></label><label class="fld">' + T.micro + '<select class="inp" name="a"></select></label></div><p class="er" role="alert"></p><p class="zvk" role="status"><i></i><span>' + T.zv0 + '</span></p><button class="btn" type="submit">' + (vedu ? T.enterHost : T.enterAs) + '</button><button class="btn tem sm" type="button" data-bk>' + T.back + '</button><p class="dr">' + T.ageNote + "</p></form></div></main>"; window.scrollTo(0, 0);
    var ps = new MIASTO.Scena($("canvas")); ps.mis = false; ps.h = .62; ps.x = .5; ps.y = .5; ps.n = .5; ps.vikna = .7; ps.kit = 9; ps.start(); G0 = ps;
    var vd = $("video"), er = $(".er"), fm = $("form"), bt = $("[data-on]"), nf = window.POLE($("[data-im]"), 20, function () { fm.requestSubmit(); }); ZV.perevirka().then(function (k) { var z = $(".zvk"); if (z) { z.className = "zvk z" + k; $("span", z).textContent = T["zv" + k]; } });
    function media() { if (!md) { md = new ZV.Media(); Zv.init(md.ac); } if (md.ac.state !== "running") md.ac.resume(); return md; }
    function pokaz() { vd.hidden = !md.cam; bt.hidden = md.cam; $(".vw").classList.toggle("on", md.cam); if (md.cam) { vd.srcObject = new MediaStream([md.v]); vd.play().catch(function () {}); } if (md.mic && !iv) { $(".riv").hidden = false; try { var an = md.ac.createAnalyser(), b = new Uint8Array(256), src = null, st = null; an.fftSize = 512; iv = setInterval(function () { if (st !== md.a) { if (src) src.disconnect(); st = md.a; src = md.ac.createMediaStreamSource(new MediaStream([md.a])); src.connect(an); } an.getByteTimeDomainData(b); for (var m = 0, i = 0; i < 256; i++) m = Math.max(m, Math.abs(b[i] - 128)); var x = $(".riv i"); if (x) x.style.transform = "scaleX(" + Math.min(1, m / 70) + ")"; }, 60); } catch (e) {} } }
    function spysok() { return md.devices().then(function (L) { [["videoinput", "v", md.v], ["audioinput", "a", md.a]].forEach(function (x) { var s = fm[x[1]], z = x[2].getSettings ? x[2].getSettings().deviceId : ""; s.innerHTML = ""; L.filter(function (d) { return d.kind === x[0] && d.deviceId; }).forEach(function (d, i) { var o = el("option"); o.value = d.deviceId; o.textContent = d.label || i + 1; o.selected = d.deviceId === z; s.appendChild(o); }); s.parentNode.hidden = s.options.length < 2; }); $("[data-pr]").hidden = false; }); }
    function uvimk() {
      media(); er.textContent = ""; if (demo) { md.demo(demo); pokaz(); return Promise.resolve(true); } bt.disabled = true;
      return md.on("audio").then(function () { return md.on("video"); }).then(function (ok) { bt.disabled = false; pokaz(); if (!ok) er.textContent = /NotAllowed|Security/.test(md.err) ? T.noCam : T.noCamDev; return spysok().then(function () { return ok; }); });
    }
    bt.addEventListener("click", uvimk);
    fm.v.addEventListener("change", function () { md.on("video", fm.v.value).then(pokaz); }); fm.a.addEventListener("change", function () { md.on("audio", fm.a.value); });
    $("[data-bk]").addEventListener("click", function () { if (md) md.stop(); clearInterval(iv); location.href = location.pathname; });
    fm.addEventListener("submit", function (e) {
      e.preventDefault(); var im = nf.value.trim().replace(/\s+/g, " ").slice(0, 20); if (!im) { er.textContent = T.needName; nf.focus(); return; } ls("mafia-imia", im);
      var z = md && md.cam ? Promise.resolve(true) : uvimk(); z.then(function () { media(); clearInterval(iv); kimnata(code, vedu, im, md); });
    });
    if (!im) nf.focus();
    var buv = null; try { buv = sessionStorage.getItem("mafia-tut"); } catch (e) {}
    if (im && (demo && q.get("auto") || buv === code)) { if (demo) fm.requestSubmit(); else uvimk().then(function (ok) { if (ok && fm.isConnected) fm.requestSubmit(); }); }
    // якщо дозвіл уже є, показуємо камеру без зайвого клацання
    else if (!demo && navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: "camera" }).then(function (p) { if (p.state === "granted" && !(md && md.cam) && bt.isConnected) uvimk(); }).catch(function () {});
  }

  // ---------- Кімната ----------
  function kimnata(code, vedu, im, md) {
    var pid = sessionStorage.getItem("mafia-pid"); if (!pid) { pid = ZV.id(12); try { sessionStorage.setItem("mafia-pid", pid); } catch (e) {} }
    try { sessionStorage.setItem("mafia-tut", code); } catch (e) {}
    G = { code: code, im: im, md: md, pid: pid, micOn: md.mic, streams: {}, tiles: {}, v: null, s: null, stream: ls("mafia-stream") === "1", gucn: 1, son: "", tab: "gra", kruh: ls("mafia-kruh") !== "0" }; zhyttia();
    if (G0) { G0.stop(); G0 = null; } chekaty(T.connecting); md.onstate = stanKam;
    document.addEventListener("pointerdown", function () { if (md.ac.state !== "running") md.ac.resume(); }, true);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && md.ac.state !== "running") md.ac.resume(); });
    if (navigator.wakeLock) { var wl = function () { if (!document.hidden) navigator.wakeLock.request("screen").catch(function () {}); }; wl(); document.addEventListener("visibilitychange", wl); }
    window.addEventListener("beforeunload", function (e) { if (G && G.v && G.v.phase !== "lobby" && G.v.phase !== "over" && !G.vyhid) e.preventDefault(); });
    var pr = G.peer = new Peer("mp-" + ZV.id(10), ZV.opts()), je = false;
    pr.on("open", function () { if (je) return; je = true; ZV.trymaty(pr); G.mesh = new ZV.Mesh(pr, md, { stream: potik }); setInterval(rivni, 150); if (vedu) stil(staryi(code)); else zaity(); });
    pr.on("error", function (e) { if (!je && /network|server-error|socket/.test(e.type)) { chekaty(T.netErr); setTimeout(function () { if (!je) location.reload(); }, 5000); } });
  }
  // ---------- Пробна гра з ботами: усе відбувається в цьому браузері, без мережі ----------
  function probna() {
    var im = ls("mafia-imia") || T.probG, md = new ZV.Media(); Zv.init(md.ac); md.demo(im); md.mic = true; md.onstate = stanKam;
    G = { code: "BOTY22", im: im, md: md, pid: "probna", micOn: true, streams: {}, tiles: {}, v: null, s: null, stream: q.get("strim") === "1", gucn: 1, son: "", tab: "gra", peer: { id: "ya" }, vyhid: 1, kruh: ls("mafia-kruh") !== "0" }; zhyttia();
    document.addEventListener("pointerdown", function () { if (md.ac.state !== "running") md.ac.resume(); }, true);
    G.bot = window.BOTY({ q: q, lang: lang, T: T, G: G, baza: BAZA, el: el, zmina: function () { if (G.s) zmina(); }, onov: function (v) { onov(v); }, stil: stil, ekran: kimEkran, lapky: lapky, karta: karta, root: root, pryim: pryim });
    G.mesh = { sync: function () {}, komu: function () {}, speak: function () {}, levels: function () { return G.bot.rivni(); }, close: function () {} }; setInterval(rivni, 150); G.bot.start();
  }
  // Круглий стіл, лампа, мапа, жетони: stilka.js
  var ST = null; function zhyttia() { ST = window.STILKA({ G: G, el: el, $: $, T: function () { return T; }, klats: klats, vybir: function (id) { vybir(id, true); }, plytky: function () { plytky(); }, send: nadislaty }); }
  // Повідомлення столу: мережею, або одразу, якщо стіл у цьому браузері
  function nadislaty(m) { if (G.s && G.H) G.H.msg(G.myId, m); else if (G.kl) G.kl.send(m); }
  function staryi(code) { try { var o = JSON.parse(ls("mafia-stil-" + code)); return o && Date.now() - o.t < 432e5 ? o.s : null; } catch (e) { return null; } }
  function chekaty(t) { var c = $(".che"); if (!c) { c = el("div", "che", '<span class="lg">' + LOGO + '</span><p role="status"></p><button class="btn tem sm" type="button">' + T.home + "</button>"); $("button", c).onclick = vyity; root.appendChild(c); } $("p", c).textContent = t; }
  function nechekaty() { var c = $(".che"); if (c) c.remove(); }
  function vyity() { if (G) G.vyhid = 1; if (G && G.bot) { location.href = BAZA + (q.get("z") === "admin" ? "admin/" : lang === "en" ? "en/" : ""); return; } try { sessionStorage.removeItem("mafia-tut"); } catch (e) {} location.href = location.pathname; }

  // --- я ведучий ---
  function stil(s, pereiniav) {
    if (G.kl) { G.kl.close(); G.kl = null; } var ya = G.s = s || HRA.nova(G.code), my = "h" + ZV.id(4);
    s = ya; if (!s.tema || G.vlas) s.tema = TEMA.t === "foto" ? null : TEMA.t; var bv = s.host && s.host.pid; if (bv && bv !== G.pid && !s.set.auto) (s.kolysh = s.kolysh || []).push(bv); s.host = { id: my, pid: G.pid, name: G.im, peer: G.peer.id, cam: G.md.cam, mic: G.micOn, on: true }; s.players.forEach(function (p) { p.on = p.pid === G.pid; if (p.on) p.peer = G.peer.id; }); G.myId = my; G.ist = []; G.hli = {}; G.zast = null; mii();
    var H = { why: "", taken: function (ms) {
        if (ms < 9000 || G.pytaie) return false; var hb = G.hub; G.pytaie = 1; // адреса зайнята: або це ми самі щойно зникли, або партію вже веде інша людина
        ZV.zhyvyi(G.peer, G.code).then(function (z) { G.pytaie = 0; if (!z || G.hub !== hb) return; hb.close(); G.hub = G.s = G.H = null; ls("mafia-stil-" + G.code, null); if (ms > 60000 && !bv) { chekaty(T.taken); return; } zaity(); }); return false; }, err: function () { if ($(".che")) chekaty(T.netErr); },
      open: function () { nechekaty(); zmina(); },
      hello: function (m, c) {
        if (m.rol === "ef" || m.rol === "hl") { // вікно ефіру або глядач: ролей не отримують ніколи
          if (!s.efir || m.k !== s.efir[m.rol]) { H.why = "full"; return null; } var kl = Object.keys(G.hli), ki = kl.filter(function (x) { return G.hli[x].r === m.rol; }).length; if (ki >= (m.rol === "ef" ? 2 : 150)) { H.why = "full"; return null; }
          var ni = (m.rol === "ef" ? "e" : "v") + ZV.id(5); G.hli[ni] = { r: m.rol, peer: c.peer }; return ni;
        }
        if (typeof m.pid !== "string" || typeof m.peer !== "string" || !/^[\w-]{4,60}$/.test(m.peer)) return null;
        var n = String(m.name || "").replace(/\s+/g, " ").trim().slice(0, 20) || "?", p = s.players.filter(function (x) { return x.pid === m.pid; })[0];
        if (!p) {
          if (s.banned && s.banned.indexOf(m.pid) >= 0) { H.why = "kick"; return null; } if ((s.kolysh || []).indexOf(m.pid) >= 0 && s.phase !== "lobby") { var ks = "k" + ZV.id(4); G.hli[ks] = { r: "k", peer: c.peer }; return ks; } if (s.phase !== "lobby" || s.locked) { H.why = "locked"; return null; } if (s.players.length >= HRA.MAX) { H.why = "full"; return null; }
          var b = n, i = 2; while (s.host.name === n || s.players.some(function (x) { return x.name === n; })) n = b + " " + i++;
          p = { id: "p" + ZV.id(4), pid: m.pid, name: n, alive: true }; s.players.push(p); Zv.play("join");
        }
        p.peer = m.peer; p.cam = !!m.cam; p.mic = !!m.mic; p.on = true; p.off = 0; return p.id;
      },
      msg: function (id, m) {
        if (m.t === "dum") { var hl = G.hli[id]; if (hl && hl.r === "hl" && HRA.g(s, String(m.id))) { hl.d = String(m.id); hliad(); } return; }
        var p = HRA.g(s, id), nt = Date.now();
        if (m.t === "re") { var ch = p ? { id: id } : id === s.host.id ? { id: id } : null; if (!ch || /^(n-|sleep|deal)/.test(s.phase) || !(m.e >= 0 && m.e < 5) || (G.rt = G.rt || {})[id] > nt - 800) return; G.rt[id] = nt; usim({ t: "re", id: id, e: m.e | 0 }); return; }
        if (!p) return; if (m.t === "chat") { if (p.alive || !s.set.ghosts || s.phase === "over" || s.phase === "lobby" || typeof m.x !== "string" || (G.ct = G.ct || {})[id] > nt - 500) return; G.ct[id] = nt; var pv = { t: "chat", n: p.name, x: m.x.replace(/\s+/g, " ").slice(0, 160) }; s.players.forEach(function (x) { if (!x.alive) { if (x.id === G.myId) pryim(pv); else G.hub.send(x.id, pv); } }); return; }
        if (m.t === "kin") { if (s.set.auto && (s.phase === "talk" || s.phase === "last") && (s.speaker || s.dead) === id) G.dosyt = s.step; return; }
        if (m.t === "st") { p.cam = !!m.cam; p.mic = !!m.mic; } else if (m.t === "pick" && m.step === s.step) { if (!HRA.dia(s, id, String(m.id), !!m.hard)) return; } else if (m.t === "seen" && s.phase === "deal") p.seen = true; else if (m.t === "bye") { if (s.phase === "lobby") s.players = s.players.filter(function (x) { return x !== p; }); else p.on = false; } else return;
        zmina();
      },
      gone: function (id) { if (G.hli[id]) { delete G.hli[id]; hliad(); return; } var p = HRA.g(s, id); if (p) { p.on = false; p.off = Date.now(); zmina(); setTimeout(function () { if (s.phase === "lobby" && !p.on && s.players.indexOf(p) >= 0 && G.s === s) { s.players.splice(s.players.indexOf(p), 1); zmina(); } }, 15000); } },
      change: function () { zmina(); }
    };
    if (navigator.locks && !G.zamok && !G.bot) navigator.locks.request("mafia-" + G.code, function () { return new Promise(function (r) { G.zamok = r; }); });
    G.H = H; if (pereiniav) { G.v = null; toast(f(T.zasOk, { n: G.im })); } if (!G.avt) G.avt = setInterval(avto, 300); kimEkran(); chekaty(T.connecting); if (G.bot) { G.hub = G.bot.hub(H); H.open(); return; } G.hub = new ZV.Hub(G.code, H);
  }
  // Коли гра веде сама, той, хто відкрив кімнату, теж сидить за столом
  function mii() {
    var s = G.s, p = s.players.filter(function (x) { return x.pid === G.pid; })[0];
    if (s.set.auto) { if (!p) { p = { id: "p" + ZV.id(4), pid: G.pid, name: G.im, alive: true }; s.players.unshift(p); } p.peer = G.peer.id; p.on = true; p.cam = G.md.cam; p.mic = G.micOn; G.myId = p.id; }
    else { if (p && s.phase === "lobby") s.players.splice(s.players.indexOf(p), 1); G.myId = s.host.id; }
  }
  function usim(m) { Object.keys(G.hub.conns || {}).forEach(function (k) { var h = G.hli[k]; if (h && h.r === "hl") return; G.hub.send(k, m); }); pryim(m); }
  // Глядачі: рахуємо думку залу не частіше ніж раз на секунду
  var ht = 0; function hliad() { if (!ht) ht = setTimeout(function () { ht = 0; if (G.s) zmina(); }, 1000); }
  function dumka() { var o = {}, n = 0; Object.keys(G.hli || {}).forEach(function (k) { var h = G.hli[k]; if (h.r !== "hl") return; n++; if (h.d) o[h.d] = (o[h.d] || 0) + 1; }); return { n: n, c: o }; }
  // ---------- Гра веде сама: голос, паузи й переходи ----------
  var av = { krok: -1, t: 0, min: 0, g: 0 };
  function avto() {
    var s = G && G.s; if (!s || !s.set.auto || !G.hub || $(".che")) return; var nt = Date.now(), ph = s.phase; if (ph === "lobby") { av.krok = -1; return; }
    if (av.krok !== s.step) { av.krok = s.step; av.t = nt; av.g = 0; var L = TXT.holos(s), zt2 = /^(verdict|vote)$/.test(ph) && s.ev && s.ev.v && s.set.taiem ? vidkrT(s.ev.v) : 0; usim({ t: "hl", k: L, z: zt2, s: { uk: TXT.opovid(s, "uk").say, en: TXT.opovid(s, "en").say } }); av.min = zt2 + 1400 + L.reduce(function (a, x) { return a + (typeof x === "number" ? x : /^n\d/.test(x) || /^r_/.test(x) ? 900 : 3000); }, 0); if (/^n-/.test(ph)) av.min += 2500 + HRA.rnd(3500); if (ph === "sleep") av.min = Math.max(av.min, 7200); if (ph === "dawn") av.min = Math.max(av.min, 9000); if (ph === "verdict") av.min += 1500; return; }
    if (ph === "over") return; var d = nt - av.t, kin = s.timer && nt > s.timer.end, ok = true;
    if (ph === "deal") ok = s.players.every(function (p) { return p.seen || !p.on; }) || d > 45000; else if (/^(n-|vote)/.test(ph)) ok = HRA.hotovo(s) || kin; else if (ph === "talk" || ph === "last") { var w = HRA.g(s, ph === "last" ? s.dead : s.speaker); ok = kin || G.dosyt === s.step || (w && !w.on && d > 8000); if (G.dosyt === s.step) av.min = Math.min(av.min, 600); }
    if (!ok) { av.g = 0; return; } if (!av.g) av.g = nt; if (d > av.min && nt - av.g > (/^(n-|vote)/.test(ph) ? 1200 : 0)) { HRA.dali(s); zmina(); }
  }
  function vidkrT(V) { var n = Object.keys(V).filter(function (k) { return V[k] !== "0"; }).length; return n ? n * Math.min(720, 5400 / n) + 900 : 0; }
  // Повідомлення, що приходять від столу
  function pryim(m) {
    if (!m || !G) return; if (m.t === "re") ST.re(String(m.id), m.e | 0); else if (m.t === "chat") ST.chat({ n: String(m.n), x: String(m.x) }); else if (m.t === "zast") G.zast = { s: m.s, t: Date.now() };
    else if (m.t === "hl" && Array.isArray(m.k)) { MUZ.prytykh && MUZ.prytykh(true); ZVUK.kinets = function () { MUZ.prytykh && MUZ.prytykh(false); }; ZVUK.skazhy(m.k.filter(function (x) { return typeof x === "number" ? x < 9000 : /^[a-z_0-9]{1,12}$/.test(x); }), m.z | 0); subt(m); }
  }
  // Слова голосу ще й написом: для тих, хто без звуку
  function subt(m) { var w = m.s && m.s[lang], o = $(".sbt"); if (!Array.isArray(w) || !w.length) return; setTimeout(function () { if (!o) { o = el("p", "sbt"); o.setAttribute("role", "status"); root.appendChild(o); } o.hidden = false; o.textContent = w.join(" ").slice(0, 400); o.style.animation = "none"; void o.offsetWidth; o.style.animation = ""; }, m.z | 0); }
  var zt = 0;
  function zmina() {
    if (zt) return; zt = setTimeout(function () {
      zt = 0; var s = G && G.s; if (!s) return; if (s.phase === "lobby") s.players.forEach(function (p, i) { p.n = i + 1; }); s.host.cam = G.md.cam; s.host.mic = G.micOn; s.players.forEach(function (p) { if (p.pid === G.pid) { p.cam = G.md.cam; p.mic = G.micOn; p.on = true; } });
      var ef = Object.keys(G.hli || {}).filter(function (k) { return G.hli[k].r === "ef"; }), dm = s.efir ? dumka() : null, vy = function (id) { var v = HRA.vyd(s, id); if (ef.length) v.efir = ef.map(function (k) { return G.hli[k].peer; }); if (dm && s.phase === "over") v.dum = dm; return v; };
      s.players.forEach(function (p) { if (p.on && p.id !== G.myId) G.hub.send(p.id, { t: "v", v: vy(p.id) }); });
      Object.keys(G.hli || {}).forEach(function (k) { var h = G.hli[k]; if (h.r === "hl") { var mi = { hl: 1, phase: /^(n-|sleep)/.test(s.phase) ? "night" : s.phase, winner: s.phase === "over" ? s.winner : null, day: s.day, night: s.night, d: h.d || null, p: s.players.map(function (p) { return { id: p.id, n: p.n, name: p.name, alive: p.alive !== false, role: s.phase === "over" ? p.role : undefined }; }) }, j = JSON.stringify(mi); if (h.j === j) return; h.j = j; G.hub.send(k, { t: "v", v: mi }); } else { var v = vy(k); if (dm) v.dum = dm; v.kolir = s.efir && s.efir.kolir; G.hub.send(k, { t: "v", v: v }); } });
      // заступник: перший, хто вибув, тримає копію столу на випадок, якщо цей браузер зникне
      var zs = s.set.ghosts && s.phase !== "lobby" && s.phase !== "over" && s.players.filter(function (p) { return !p.alive && p.on && p.role && p.pid !== G.pid; })[0]; if (zs) G.hub.send(zs.id, { t: "zast", s: s }); G.zs = zs ? zs.id : null;
      if (!G.bot) ls("mafia-stil-" + G.code, JSON.stringify({ t: Date.now(), s: s })); onov(vy(G.myId));
    }, 25);
  }
  function krok(fn) { var s = G.s; G.ist.push(JSON.stringify({ s: s })); if (G.ist.length > 40) G.ist.shift(); var e = fn(s); if (e) { toast(T["err_" + e]); G.ist.pop(); } zmina(); }
  function nazad() { var x = G.ist.pop(); if (!x) return; var z = JSON.parse(x).s, s = G.s, on = {}; s.players.forEach(function (p) { on[p.id] = p; }); Object.keys(s).forEach(function (k) { if (k !== "players" && k !== "host" && k !== "step" && k !== "tema") s[k] = z[k]; }); s.step++; z.players.forEach(function (p) { var o = on[p.id]; if (o) ["alive", "role", "out", "seen", "n"].forEach(function (k) { o[k] = p[k]; }); }); if (s.timer) s.timer.end = Date.now() + s.timer.dur; zmina(); }
  function peredaty(id, idu) { // інший гравець стає ведучим
    if (G.bot) { toast(T.probZ); return; }
    var s = G.s, p = HRA.g(s, id); if (!p || !p.on || (s.phase !== "lobby" && p.alive)) return; var z = JSON.parse(JSON.stringify(s)); if (s.phase === "lobby" && !s.set.auto) { z.players = z.players.filter(function (x) { return x.id !== id; }); z.players.push({ id: "p" + ZV.id(4), pid: G.pid, name: s.host.name, alive: true, peer: G.peer.id, on: false }); }
    G.hub.send(id, { t: "become", s: z }); var h = G.hub; G.hub = G.s = G.H = null; if (idu) return; if (G.zamok) { G.zamok(); G.zamok = null; } ls("mafia-stil-" + G.code, null); chekaty(T.connecting); setTimeout(function () { h.close(); setTimeout(zaity, 2500); }, 700);
  }
  // --- я гравець ---
  function zaity() {
    G.kl = new ZV.Klient(G.peer, G.code, function () { return { pid: G.pid, name: G.im, peer: G.peer.id, cam: G.md.cam, mic: G.micOn }; }, {
      link: function (ok) { clearTimeout(G.zt); if (ok) { nechekaty(); if (!$(".kim")) kimEkran(); } else { chekaty(T.lost); if (G.zast && G.v && G.v.ghost) G.zt = setTimeout(zastupnyk, 15000); } },
      wait: function (n) { if (!$(".kim")) chekaty(n > 1 ? f(T.waitRoom, { c: G.code }) : T.connecting); },
      no: function (w) { try { sessionStorage.removeItem("mafia-tut"); } catch (e) {} chekaty(T[w] || T.full); G.vyhid = 1; if (G.mesh) G.mesh.close(); },
      msg: function (m) { if (m.t === "v") { if (G.v && G.v.phase !== "lobby" && m.v.phase !== "lobby" && !m.v.me && !G.kazav) { G.kazav = 1; toast(T.hliadach); } onov(m.v); } else if (m.t === "become") { chekaty(T.connecting); toast(T.host + "!"); setTimeout(function () { stil(m.s); }, 1200); } else pryim(m); }
    });
  }
  // Ведучий зник: той, хто вже вибув і бачив усі карти, може довести партію
  function zastupnyk() {
    if (!G.zast || G.s || !$(".che") || $(".che .zas")) return; var d = el("div", "zas", "<h2>" + T.zasT + "</h2><p>" + T.zasP + '</p><button class="btn" type="button">' + T.zasB + "</button>"); $(".che").insertBefore(d, $(".che > button")); var go = function () { if (!d.isConnected) return; d.remove(); var z = G.zast.s; G.zast = null; if (z.timer) z.timer.end = Date.now() + z.timer.dur; stil(z, 1); }; $("button", d).onclick = go; if (G.zast.s.set.auto) setTimeout(go, 6000);
  }
  function stanKam() { if (!G) return; if (G.s) zmina(); else if (G.kl) G.kl.send({ t: "st", cam: G.md.cam, mic: G.micOn }); if (G.v) { plytky(); dok(); } }

  // ---------- Екран кімнати ----------
  function kimEkran() {
    root.innerHTML = '<main class="kim"><canvas class="fon" aria-hidden="true"></canvas><header class="up"><span class="lg">' + LOGO + '</span><div class="ti"><h1></h1><span></span></div><span class="tm" hidden></span><button class="kn" type="button" data-inv>' + I.link + '<span class="kd">' + G.code + '</span></button><button class="kn" type="button" data-lang>' + (lang === "en" ? "УКР" : "EN") + '</button></header><section class="stil"><div class="sit"></div></section><nav class="dk"></nav></main>';
    G.fs = new MIASTO.Scena($(".fon")); G.fs.vul = true; G.fs.mis = false; G.fs.h = .6; G.fs.x = .5; G.fs.y = .3; G.fs.n = .5; G.fs.vikna = .55; G.tlo = ""; G.tiles = {}; G.son = ""; $("[data-inv]").onclick = zaprosyty; $("[data-lang]").onclick = function () { mova(lang === "en" ? "uk" : "en"); };
    if (!G.ro) { G.ro = 1; window.addEventListener("resize", function () { rozklad(); }); setInterval(hodynnyk, 250); document.addEventListener("keydown", function (e) { if (e.code === "Space" && G.s && (document.activeElement === document.body || !document.activeElement) && !document.querySelector(".vk")) { e.preventDefault(); var b = $("[data-next]"); if (b && !b.disabled) b.click(); } }); }
    if (window.ResizeObserver) { if (G.rob) G.rob.disconnect(); G.rob = new ResizeObserver(function () { requestAnimationFrame(function () { rozklad(); if (G.fs) G.fs.kadr(); }); }); G.rob.observe($(".sit")); }
    if (!G.zv && !MIASTO.tykho()) { G.zv = 1; var zz = el("div", "zav", "<i></i><i></i>"); zz.setAttribute("aria-hidden", "true"); root.appendChild(zz); setTimeout(function () { zz.remove(); }, 2600); }
    dok(); if (G.v) onov(G.v, 1);
  }
  function mova(l) { lang = l; T = TXT[l]; document.documentElement.lang = l; var pp = location.pathname.replace(/en\/(index\.html)?$/, "").replace(/index\.html$/, "") + (l === "en" ? "en/" : ""); try { history.replaceState(null, "", pp + location.search); } catch (e) {} document.title = T.t; var v = G.v; kimEkran(); if (v) onov(v, 1); }
  function zaprosyty() { if (G.bot) { toast(T.probZ); return; } var u = url(G.code), d = { title: T.t, text: T.shareTxt, url: u }; if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share(d).catch(function () {}); else (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast(T.copied); }, function () { vikno("<h2>" + T.invite + '</h2><input class="inp" readonly value="' + u + '">'); }); }
  function dok() {
    var d = $(".dk"); if (!d || !G) return; var v = G.v, k = function (c, a, i, t, p) { return '<button type="button" class="kn ' + c + '" data-a="' + a + '" title="' + t + '" aria-label="' + t + '"' + (p != null ? ' aria-pressed="' + p + '"' : "") + ">" + i + "</button>"; }, me = v && v.me;
    var mozhna = !v || v.isHost || (v.players.filter(function (p) { return me && p.id === me.id; })[0] || {}).talk; G.md.a.enabled = !!(G.micOn && mozhna);
    var kr = /^(talk|vote|verdict|dawn|last|over|lobby)$/.test(v ? v.phase : "");
    d.innerHTML = k(G.micOn ? (mozhna ? "" : "bl") : "of", "mic", G.micOn ? I.mic : I.mico, T.mic, G.micOn) + k(G.md.cam ? "" : "of", "cam", G.md.cam ? I.cam : I.camo, T.cam, G.md.cam) + (me && me.role ? '<button type="button" class="kn on" data-a="role">' + I.card + "<span>" + T.role + "</span></button>" : "") + (kr ? k("", "rea", I.smih, T.rea) : "") + '<button type="button" class="kn" data-a="shche" aria-haspopup="true">' + I.bil + "<span>" + T.shche + "</span></button>";
    d.onclick = function (e) {
      var b = e.target.closest("[data-a]"), a = b && b.dataset.a; if (!a) return;
      if (a === "mic") { if (G.md.mic) { G.micOn = !G.micOn; stanKam(); } else G.md.on("audio").then(function (ok) { G.micOn = ok; stanKam(); if (!ok) toast(T.noCamDev); }); }
      if (a === "cam") { if (G.md.cam) { G.md.off("video"); stanKam(); } else (demo ? (G.md.demo(demo), Promise.resolve(true)) : G.md.on("video")).then(function (ok) { stanKam(); if (!ok) toast(T.noCam); }); }
      if (a === "rea") ST.reaktsii(); if (a === "shche") shche(); else vykon(a);
    };
  }
  // Решта кнопок живе під «Ще», щоб не заважати грі
  function shche() {
    var o = $(".shm"); if (o) { o.remove(); return; } var r = function (a, i, t, p) { return '<button type="button" data-a="' + a + '"' + (p != null ? ' aria-pressed="' + !!p + '"' : "") + ">" + i + "<span>" + t + "</span>" + (p != null ? '<em class="' + (p ? "on" : "") + '"></em>' : "") + "</button>"; }, st = ls("mafia-zerno") === "1"; o = el("div", "shm", r("kruh", I.stil, T.stilK, G.kruh) + r("snd", Zv.v ? I.vol : I.volo, T.sound, Zv.v > 0) + r("muz", I.muz, T.muz, MUZ.on) + r("vyh", I.pal, T.vyh) + (G.s && !G.bot ? r("efir", I.efir, T.efB) : "") + r("str", I.eye, T.stream, G.stream) + r("zerno", I.film, T.zerno, st) + r("set", I.gear, T.settings) + (document.fullscreenEnabled ? r("ful", I.exp, T.full1) : "") + r("out", I.out, T.leave)); $(".kim").appendChild(o); $("button", o).focus();
    o.onclick = function (e) { var b = e.target.closest("[data-a]"); if (!b) return; var a = b.dataset.a; o.remove(); vykon(a); if (/^(kruh|snd|muz|zerno)$/.test(a)) shche(); }; o.onkeydown = function (e) { if (e.key === "Escape") { o.remove(); $("[data-a=shche]").focus(); } };
    setTimeout(function () { document.addEventListener("pointerdown", function z(e) { if (o.contains(e.target)) return; document.removeEventListener("pointerdown", z); if (!e.target.closest("[data-a=shche]")) o.remove(); }); }, 0);
  }
  function plivka() { document.body.classList.toggle("zern", ls("mafia-zerno") === "1"); } plivka();
  function vykon(a) {
      if (a === "kruh") { G.kruh = !G.kruh; ls("mafia-kruh", G.kruh ? "1" : "0"); rozklad(); linii(); } if (a === "zerno") { ls("mafia-zerno", ls("mafia-zerno") === "1" ? "0" : "1"); plivka(); } if (a === "efir") efirVikno();
      if (a === "muz") { MUZ.perem(); dok(); } if (a === "snd") { Zv.vol(Zv.v ? 0 : .6); if (!Zv.v) ZVUK.movchy(); dok(); } if (a === "str") { G.stream = !G.stream; ls("mafia-stream", G.stream ? "1" : "0"); toast(T.stream + (G.stream ? " ✓" : " ✕")); onov(G.v, 1); }
      if (a === "ful") document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function () {});
      if (a === "role") karta(true); if (a === "set") prystroi(); if (a === "vyh") vyhliad(); if (a === "out") { var w = vikno("<h2>" + (G.s ? T.leaveHost : T.leaveQ) + '</h2><div class="rw"><button class="btn" type="button" data-go>' + T.leave + "</button></div>"); w.n.querySelector("[data-go]").onclick = function () { if (G.s && G.zs && !G.bot) peredaty(G.zs, true); if (G.kl) G.kl.send({ t: "bye" }); ls("mafia-stil-" + G.code, null); setTimeout(vyity, 600); }; }
  }
  // Посилання для трансляції й для глядачів
  function efirVikno() {
    var s = G.s; if (!s.efir) { s.efir = { ef: ZV.id(5), hl: ZV.id(5), kolir: "" }; zmina(); } var b = BAZA + (lang === "en" ? "en/" : "") + "?", ps = q.get("ps") ? "&ps=" + q.get("ps") : "", u1 = new URL(b + "efir=" + G.code + "." + s.efir.ef + ps, location.href).href, u2 = new URL(b + "hliad=" + G.code + "." + s.efir.hl + ps, location.href).href, n = dumka().n, ry = function (t, p, u, i) { return "<h3>" + t + "</h3><p>" + p + '</p><div class="ry"><input class="inp" readonly value="' + esc(u) + '" aria-label="' + t + '"><button class="btn sm" type="button" data-c="' + i + '">' + T.efC + "</button></div>"; };
    var w = vikno("<h2>" + T.efB + "</h2><p>" + T.efP + "</p>" + ry(T.ef1, T.ef1p, u1, 0) + ry(T.ef2, T.ef2p, u2, 1) + '<label class="ry kl2"><span>' + T.efK + '</span><input type="color" value="' + (s.efir.kolir || "#b3202b") + '"></label><p>' + f(T.efN, { n: n }) + '</p><button class="btn tem sm" type="button" data-ze>' + T.efZ + "</button>");
    w.n.addEventListener("click", function (e) { var c = e.target.dataset.c; if (c != null) { var u = [u1, u2][c]; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast(T.copied); }, function () { w.n.querySelectorAll("input")[c].select(); }); } if ("ze" in e.target.dataset) { s.efir = null; Object.keys(G.hli).forEach(function (k) { if (G.hli[k].r !== "k") { delete G.hli[k]; G.hub.kick(k); } }); zmina(); w.zak(); } }); w.n.querySelector("[type=color]").onchange = function () { s.efir.kolir = /^#[0-9a-f]{6}$/i.test(this.value) ? this.value : ""; zmina(); };
  }
  function prystroi() {
    G.md.devices().then(function (L) {
      var o = function (kd, t) { var z = t.getSettings ? t.getSettings().deviceId : ""; return L.filter(function (d) { return d.kind === kd && d.deviceId; }).map(function (d, i) { return '<option value="' + esc(d.deviceId) + '"' + (d.deviceId === z ? " selected" : "") + ">" + esc(d.label || i + 1) + "</option>"; }).join(""); };
      var w = vikno("<h2>" + T.settings + '</h2><label class="fld">' + T.camera + '<select class="inp" data-v>' + o("videoinput", G.md.v) + '</select></label><label class="fld">' + T.micro + '<select class="inp" data-m>' + o("audioinput", G.md.a) + '</select></label><label class="fld">' + T.sound + '<input type="range" min="0" max="100" value="' + Zv.v * 100 + '"></label><label class="fld">' + T.muz + '<input type="range" min="0" max="100" data-mz value="' + MUZ.v * 100 + '"></label>'); w.n.querySelector("[data-mz]").oninput = function () { MUZ.huch(this.value / 100); };
      w.n.querySelector("[data-v]").onchange = function () { G.md.on("video", this.value).then(stanKam); }; w.n.querySelector("[data-m]").onchange = function () { G.md.on("audio", this.value).then(function () { G.micOn = true; stanKam(); }); }; w.n.querySelector("[type=range]").oninput = function () { Zv.vol(this.value / 100); dok(); };
    });
  }
  // Вигляд: ведучий міняє місто для всіх, гравець лише в себе
  function vyhliad() { var pn, w = vikno("<h2>" + T.vyh + "</h2><p>" + (G.s ? T.vHost : T.vGrav) + '</p><div class="vyh"></div>', function () { pn.stop(); }); w.n.classList.add("shyr"); pn = VYHLIAD($(".vyh", w.n), T, { kimnata: 1, zmina: function (k) { G.vlas = 1; if (G.s && k !== "foto") { G.s.tema = k; zmina(); } } }); }
  addEventListener("tema", function () { if (hScena && !home.hidden) hScena.kadr(); if (G0) G0.kadr(); if (!G) return; if (G.fs) { G.fs.kadr(); G.ms !== TEMA.rozmir && (G.ms = TEMA.rozmir, rozklad(), linii()); } if (G.son && G.sc) G.sc.kadr(); });
  function potik(peer, s) { if (s) G.streams[peer] = s; else delete G.streams[peer]; if (G.v) plytky(); }

  // ---------- Плитки ----------
  var FON = ["#2B3FD6", "#7A4BD6", "#C2446B", "#1F8A70", "#B5622E", "#3B6FB5"];
  function plytky() {
    var znak0 = !G.plb; G.plb = 1; var v = G.v, sit = $(".sit"); if (!v || !sit) return; var L = [], nichV = /^(night|sleep|n-)/.test(v.phase), my = v.isHost ? v.host.id : v.me && v.me.id, act = v.act, jem = {};
    if (v.host && !v.players.some(function (p) { return p.vede; })) L.push({ id: v.host.id, name: v.host.name, n: "★", peer: v.host.peer, cam: v.host.cam, mic: v.host.mic, on: v.host.on, alive: true, talk: true, host: 1 });
    // доки голоси не відкрито, не видаємо, кого вигнали
    var taino = tajemno(v); L = L.concat(v.players.map(function (p) { return taino && v.ev.out === p.id ? Object.assign({}, p, { alive: true, role: v.isHost || v.ghost ? p.role : null }) : p; }));
    L.forEach(function (p) {
      jem[p.id] = 1; var t = G.tiles[p.id], ya = p.id === my || p.peer === G.peer.id;
      if (!t) { t = G.tiles[p.id] = el("div", "pl", '<div class="av"><img alt=""><small></small></div><video playsinline autoplay></video><div class="ai"></div><div class="rmk"></div><div class="nm"><i></i><span></span><em hidden></em></div>'); t.dataset.id = p.id; t.vid = $("video", t); t.vid.muted = true; t.onclick = function () { klats(p.id); }; t.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klats(p.id); } }; sit.appendChild(t); if (!MIASTO.tykho()) t.animate([{ opacity: 0, filter: "brightness(4)" }, { opacity: 1, filter: "brightness(1)", offset: .3 }, { opacity: .35, filter: "brightness(.5)", offset: .45 }, { opacity: 1, filter: "brightness(1)" }], { duration: 750, easing: "ease-out" }); t.style.setProperty("--fon", FON[(parseInt(p.id.slice(1, 5), 16) || 0) % 6]); }
      t.p = p; var s = ya ? G.md.stream : G.streams[p.peer];
      if (ya) { if (t.tr !== G.md.v) { t.tr = G.md.v; t.vid.srcObject = new MediaStream([G.md.v]); hrai(t.vid); } } else if (t.s !== s) { t.s = s; t.vid.srcObject = s || null; if (s) hrai(t.vid); }
      var m = ya || !s || !!G.bot || !p.talk || !p.mic || !!G.tysha; if (t.vid.muted !== m) { t.vid.muted = m; if (!m) hrai(t.vid); }
      var camOk = (ya ? G.md.cam : p.cam) && (ya || (s && p.on)), can = act && act.k.indexOf(p.id) >= 0 && !zakryto(act), so = act && (G.so === p.id && G.soS === v.step ? p.id : act.soft) === p.id && !(act.done && act.done === p.id), ok = act && act.done === p.id;
      t.className = "pl" + (camOk ? " v" : "") + (ya ? " ya" : "") + (p.host ? " hst0" : "") + (p.alive ? "" : " dead") + (can ? " can" : act && !ok && !p.host ? " ne" : "") + (so && can ? " so" : "") + (ok ? " ok" : "");
      ST.zamerzly(t, nichV && !v.isHost && !ya && !G.bot);
      if (can) { t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", T.confirm + ": " + p.name); } else { t.removeAttribute("tabindex"); t.removeAttribute("role"); t.removeAttribute("aria-label"); }
      if (!camOk && !t.lyt) { t.lyt = 1; $(".av img", t).src = BAZA + "img/lytse/" + ((parseInt(p.id.slice(1, 5), 16) || 0) % 12 + 1) + ".webp"; } $(".av small", t).textContent = !p.on ? T.offline : !(ya ? G.md.cam : p.cam) ? T.off : !camOk ? T.connVid : "";
      $(".nm i", t).textContent = p.n; $(".nm span", t).textContent = (p.host && p.name === T.host ? "" : p.name) + (ya ? " (" + T.you + ")" : p.host || p.vede ? (p.host && p.name === T.host ? "" : ". ") + T.host : ""); var mc = $(".nm em", t), mo = !(ya ? G.micOn : p.mic); mc.hidden = !mo; if (mo && !mc.innerHTML) mc.innerHTML = I.mico;
      // роль
      var r = p.role && !(G.stream && p.alive && v.phase !== "over") && !(ya && v.phase !== "over" && p.alive) ? p.role : null, rb = $(".rb", t); if (!r && rb) rb.remove(); if (r && (!rb || rb.dataset.r !== r + lang)) { if (rb) rb.remove(); rb = el("div", "rb", art(r) + "<span>" + T.roli[r][0] + "</span>"); rb.dataset.r = r + lang; rb.style.cssText = farby(r); t.appendChild(rb); }
      var kz = $(".kz", t), kt = v.isHost && v.phase === "deal" && !p.host; if (kz && !kt) kz.remove(); if (kt && !kz) { kz = el("div", "kz", "<i>" + spyna() + "</i><em>" + I.ok + "</em>"); kz.style.setProperty("--n", p.n); t.appendChild(kz); } if (kt) kz.classList.toggle("ok", !!p.seen);
      var kp = $(".kap", t); if (p.alive && kp) kp.remove(); if (!p.alive && !kp) t.appendChild(el("img", "kap")).src = BAZA + "img/rich/kapeliukh.webp";
      // тріщина на тому, хто вибув
      var tr = $(".tr", t); if (p.alive && tr) tr.remove(); if (!p.alive && !tr) t.appendChild(el("div", "tr", '<svg class="tr" viewBox="0 0 160 90" preserveAspectRatio="none"><path pathLength="100" d="M92 0 81 22 94 34 74 52 86 63 70 90M81 22 52 14 30 20M94 34l28 4 38-12M74 52 44 50 22 64 0 61M86 63l30 10 22 17"/></svg>'));
      // хто в кого цілиться, голоси
      var ai = "", C = 0; var zg = v.phase === "vote" && v.aim && v.aim[p.id], ze = $(".zgl", t); if (ze && !zg) ze.remove(); if (zg && !ze) { t.appendChild(el("div", "zgl zht", "<b>" + p.n + "</b>")); if (!znak0) ZVUK.hrai("zheton", { v: .5 }); }
      var fl = $(".fol", t); if (fl && !p.foul) fl.remove(); if (p.foul && p.alive) { if (!fl) { fl = el("div", "fol"); t.appendChild(fl); } if (fl.childNodes.length !== p.foul) { fl.innerHTML = "<i></i>".repeat(p.foul); fl.title = f(T.foulN, { n: p.foul }); } }
      t.classList.toggle("vst", !!(v.vyst && v.vyst.indexOf(p.id) >= 0));
      if (v.aim) { Object.keys(v.aim).forEach(function (k) { if (v.aim[k] === p.id) { C++; ai += "<span>" + esc(imia(k)) + "</span>"; } }); } if (v.soft) Object.keys(v.soft).forEach(function (k) { if (v.soft[k] === p.id && k !== my) ai += '<span class="so">' + esc(imia(k)) + "</span>"; });
      if (v.phase === "vote" && C) ai = '<span class="ct">' + C + "</span>" + ai; if (G.hol) ai = G.hol[p.id] ? '<span class="ct">' + G.hol[p.id] + "</span>" : ""; else if ((v.phase === "verdict") && v.ev && v.ev.c && v.ev.c[p.id]) ai = '<span class="ct">' + v.ev.c[p.id] + "</span>"; var A = $(".ai", t); if (A.dataset.h !== ai) { A.innerHTML = ai; A.dataset.h = ai; }
      // слід кігтів: до кого прийшла Кішка (бачать вона сама й ведучий)
      var kg = $(".kg", t), kO = v.blok === p.id || (act && act.t === "cat" && act.done === p.id); if (kg && !kO) kg.remove(); if (kO && !kg) t.appendChild(el("div", "kg", '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path pathLength="1" d="M36 6C32 22 28 38 18 54"/><path pathLength="1" d="M52 4C49 24 44 42 34 57"/><path pathLength="1" d="M68 6C66 24 61 40 52 54"/></svg>'));
      var cf = $(".cf", t); if (so && can) { if (!cf) t.appendChild(el("div", "cf", T.sure2)); } else if (cf) cf.remove();
      var rz = $(".rz", t), R = !v.isHost && v.res && v.res.target === p.id ? v.res : null; if (rz && !R) rz.remove(); if (R && !rz) { t.appendChild(el("div", "rz" + (R.ok ? "" : " no"), (R.ok ? I.ok : I.no) + "<span>" + T["r_" + R.t + (R.ok ? 1 : 0)] + "</span>")); Zv.play(R.ok ? "yes" : "no"); }
    });
    // вільні місця
    var pust = v.phase === "lobby" ? Math.max(0, Math.min(HRA.MAX - v.players.length, Math.max(1, 5 - v.players.length))) : 0;
    for (var i = 0; i < 6; i++) { var k = "e" + i, e = G.tiles[k]; if (i < pust) { jem[k] = 1; if (!e) { e = G.tiles[k] = el("button", "pl emp", I.user + "<span>" + T.empty + "</span>"); e.type = "button"; e.title = T.invite; e.onclick = zaprosyty; sit.appendChild(e); } } }
    Object.keys(G.tiles).forEach(function (k) { if (!jem[k]) { if (G.tiles[k].vid) G.tiles[k].vid.srcObject = null; G.tiles[k].remove(); delete G.tiles[k]; } });
    G.por = L.map(function (p) { return p.id; }); for (i = 0; i < pust; i++) G.por.push("e" + i); rozklad(); linii();
  }
  function tajemno(v) { return v.phase === "verdict" && v.ev && v.ev.v && v.set.taiem && G.vidkr !== v.step && !MIASTO.tykho(); }
  // Лінії: хто в кого цілиться вночі й хто за кого голосує вдень
  function linii() {
    var v = G.v, sit = $(".sit"), s = $(".lin2"); if (!sit) return; var M = {}, add = function (o, so) { Object.keys(o || {}).forEach(function (k) { if (o[k] !== "0" && o[k] !== "1") M[k] = [o[k], so]; }); }; if (v.phase === "vote" && v.set.taiem && v.isHost && G.stream) return s && s.remove(); add(v.aim); add(v.soft, 1);
    if (!s) { if (!Object.keys(M).length) return; s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "lin2"); s.setAttribute("aria-hidden", "true"); sit.appendChild(s); } s.style.height = sit.scrollHeight + "px"; var je = {};
    Object.keys(M).forEach(function (k) {
      var a = G.tiles[k], b = G.tiles[M[k][0]]; if (!a || !b || !a.pos || !b.pos) return; var id = k + ">" + M[k][0] + (M[k][1] ? "s" : ""), A = a.pos, B = b.pos, x1 = A[0] + A[2] / 2, y1 = A[1] + A[3] * .84, x2 = B[0] + B[2] / 2, y2 = B[1] + B[3] * .76, dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, q = Math.min(90, d * .22), cx = (x1 + x2) / 2 - dy / d * q, cy = (y1 + y2) / 2 + dx / d * q, p = s.querySelector('[data-k="' + id + '"]'); je[id] = 1;
      if (!p) { p = document.createElementNS("http://www.w3.org/2000/svg", "g"); p.dataset.k = id; p.setAttribute("class", M[k][1] ? "so" : ""); p.innerHTML = '<path pathLength="1"/><circle r="7"/>'; s.appendChild(p); }
      p.firstChild.setAttribute("d", "M" + x1 + " " + y1 + "Q" + cx + " " + cy + " " + x2 + " " + y2); p.lastChild.setAttribute("cx", x2); p.lastChild.setAttribute("cy", y2);
    });
    [].slice.call(s.children).forEach(function (p) { if (!je[p.dataset.k]) p.remove(); });
  }
  // Удар: кімната здригається, віконце спалахує
  function udar(id) { if (MIASTO.tykho()) return; var s = $(".stil"), t = G.tiles[id]; if (s) s.animate([0, -9, 8, -6, 5, -2, 0].map(function (x) { return { transform: "translate(" + x + "px," + -x / 2 + "px)" }; }), { duration: 480 }); if (t) { var f = el("div", "spl2"); t.appendChild(f); setTimeout(function () { f.remove(); }, 900); } }
  // Кішка пробігає екраном того, кого зупинила
  function lapky() { var s = $(".stil"), o = $(".lpk"); if (o) o.remove(); if (!s) return; var d = el("div", "lpk"), h = ""; for (var i = 0; i < 9; i++) h += '<i style="--i:' + i + ";left:" + (4 + i * 11) + "%;top:" + (74 - i * 6.5 + (i % 2 ? 9 : 0)) + '%"><svg viewBox="0 0 40 40"><path d="M20 19c7 0 12 6 11 11s-7 5-11 5-10 0-11-5 4-11 11-11z"/><ellipse cx="7" cy="17" rx="4" ry="5.500"/><ellipse cx="15.500" cy="9" rx="4" ry="6"/><ellipse cx="24.500" cy="9" rx="4" ry="6"/><ellipse cx="33" cy="17" rx="4" ry="5.500"/></svg></i>'; d.innerHTML = h + '<b><img src="' + BAZA + 'img/rich/kit2.webp" alt=""></b>'; d.setAttribute("aria-hidden", "true"); s.appendChild(d); setTimeout(function () { d.remove(); }, 3600); Zv.play("cat"); }
  function imia(id) { var p = G.v.players.filter(function (x) { return x.id === id; })[0]; return p ? p.name : ""; }
  // Браузер не пускає звук до першого дотику: показуємо відео без звуку й просимо натиснути «OK»
  function hrai(v) {
    var p = v.play(); if (p && p.catch) p.catch(function (e) {
      if (e.name !== "NotAllowedError" || v.muted) return; v.muted = true; v.play().catch(function () {}); if (G.tysha) return; G.tysha = true;
      var b = el("div", "dii sn", "<span>" + T.soundAsk + '</span><button class="btn" type="button">OK</button>'); b.style.setProperty("--k", "var(--sun)"); $(".stil").appendChild(b);
      document.addEventListener("click", function ok() { document.removeEventListener("click", ok, true); G.tysha = false; b.remove(); G.md.ac.resume(); plytky(); dija(); }, true); dija();
    });
  }
  // Найбільші можливі вікна 16:9. Хто має слово, отримує велике вікно
  function sitka(n, W, H, g) { var b = { w: 0 }; for (var c = 1; c <= n; c++) { var r = Math.ceil(n / c), w = Math.min((W - g * (c - 1)) / c, ((H - g * (r - 1)) / r) * 16 / 9); if (w > b.w) b = { w: w, c: c, r: r }; } return b; }
  function rozklad() {
    var sit = $(".sit"); if (!sit || !G.por) return; var mk = TEMA.rozmir, kr = null, W0 = sit.clientWidth, H0 = sit.clientHeight; if (W0 < 700) mk = Math.max(mk, .9); var W = W0 * mk, H = H0 * mk, zx = (W0 - W) / 2, zy = (H0 - H) / 2, g = W < 700 ? 6 : 10, L = G.por.slice(), v = G.v, vel = null; if (!W || !H) return;
    var slo = v && (v.phase === "talk" || v.phase === "last") && v.speaker && G.tiles[v.speaker], mi = v && (v.isHost ? (v.host && G.tiles[v.host.id] ? v.host.id : (v.players.filter(function (p) { return p.vede; })[0] || {}).id) : v.me && v.me.id);
    if (G.kruh && (kr = ST.mistsia(L, W0, H0, g, mi, mk))) { if (slo) ST.blyzhche(kr, v.speaker, W0, H0); zx = zy = 0; }
    Object.keys(G.tiles).forEach(function (k) { G.tiles[k].classList.toggle("slo", !!slo && k === v.speaker); });
    if (slo && !kr && L.length > 3) { vel = v.speaker; L.splice(L.indexOf(vel), 1); }
    var pos = {}, put = function (A, x0, y0, w, h) { var b = sitka(A.length, w, h, g), min = W < 700 ? (W - g) / 2 : 0; if (b.w < min) { b.c = 2; b.w = min; b.r = Math.ceil(A.length / 2); } var th = b.w * 9 / 16, top = y0 + Math.max(0, (h - b.r * th - g * (b.r - 1)) / 2); A.forEach(function (k, i) { var r = Math.floor(i / b.c), nr = r === b.r - 1 ? A.length - r * b.c : b.c, x = x0 + (w - nr * b.w - (nr - 1) * g) / 2 + (i % b.c) * (b.w + g); pos[k] = [x, top + r * (th + g), b.w, th]; }); };
    if (kr) pos = kr; else if (vel) { if (W > H * 1.15) { var best = 0, bw = 0; for (var k = .45; k < .8; k += .02) { var big = Math.min(W * k, H * 16 / 9), s = sitka(L.length, W - big - g, H, g).w, sc = big + s * 1.7; if (sc > best) { best = sc; bw = big; } } pos[vel] = [0, (H - bw * 9 / 16) / 2, bw, bw * 9 / 16]; put(L, bw + g, 0, W - bw - g, H); } else { var bh = W * 9 / 16; pos[vel] = [0, 0, W, bh]; put(L, 0, bh + g, W, Math.max(60, H - bh - g)); } } else put(L, 0, 0, W, H);
    Object.keys(pos).forEach(function (k) { var t = G.tiles[k], p = pos[k]; if (!t) return; p[0] += zx; p[1] += zy; var o = t.pos; t.pos = p; if (o && !MIASTO.tykho() && (Math.abs(o[0] - p[0]) + Math.abs(o[1] - p[1]) + Math.abs(o[2] - p[2]) > 2)) t.animate([{ transform: "translate(" + o[0] + "px," + o[1] + "px) scale(" + o[2] / p[2] + ")" }, { transform: "translate(" + p[0] + "px," + p[1] + "px) scale(1)" }], { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
      t.style.transform = "translate(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px)"; t.style.width = p[2].toFixed(1) + "px"; t.style.height = p[3].toFixed(1) + "px"; t.style.setProperty("--w", p[2].toFixed(0) + "px"); });
    ST.stil(!!kr, W0, H0, 0, 0);
  }
  function rivni() { if (!G || !G.v || !$(".sit")) return; var L = G.mesh.levels(); Object.keys(G.tiles).forEach(function (k) { var t = G.tiles[k]; if (t.p) var l = t.p.talk && t.p.mic ? L[t.p.peer] || 0 : 0; t.classList.toggle("hov", l > 9); if (l > 9) t.style.setProperty("--l", Math.min(1, l / 60).toFixed(2)); }); }
  function zakryto(a) { return (a.t === "cop" || a.t === "don" || a.t === "zhur") && !!a.done; }
  function vybir(id, hard) { var v = G.v, a = v && v.act; if (!a || a.k.indexOf(id) < 0 || zakryto(a)) return; G.so = hard ? null : id; G.soS = v.step; nadislaty({ t: "pick", id: id, hard: !!hard, step: v.step }); plytky(); dija(); ST.onov(G.v, G.v); }
  function klats(id) {
    var v = G.v, a = v && v.act; if (!a || a.k.indexOf(id) < 0 || zakryto(a)) return; if (a.done === id) return;
    var tv = G.so === id && G.soS === v.step; Zv.play(tv ? (a.t === "cat" ? "cat" : "pick") : "aim"); vybir(id, tv);
  }

  // ---------- Оновлення екрана ----------
  function onov(v, znovu) {
    var st = G.v || {}; G.v = v; if (!v.isHost && v.tema && !G.vlas && TEMA.t !== "foto" && TEMA.KL.indexOf(v.tema) >= 0 && TEMA.t !== v.tema) TEMA.vstan(v.tema, 1); if (!$(".kim")) return; if (st.step !== v.step) G.so = null; G.end = v.left != null ? Date.now() + v.left : null; G.pik = G.end && v.left > 4000;
    if (G.mesh) { G.mesh.sync((v.host ? [v.host.peer] : []).concat(v.players.filter(function (p) { return p.on; }).map(function (p) { return p.peer; })).concat(v.efir || [])); var sl = v.phase === "talk" || v.phase === "last"; G.mesh.speak(v.isHost || !!(v.me && v.speaker === v.me.id && sl), sl && !!v.speaker && !G.kruh); G.mesh.komu(/^(night|sleep|n-)/.test(v.phase) && !v.isHost ? (v.host ? [v.host.peer] : []) : null); }
    if (v.efir) G.mesh.efir = v.efir; var nich = /^(night|sleep|n-)/.test(v.phase), kim = $(".kim"); kim.className = "kim" + (nich ? " nich" : "") + (panelTreba(v) ? " ho" : "") + (/^n-/.test(v.phase) ? " r-" + v.phase.slice(2) : ""); misto(nich ? 1 : v.phase === "lobby" ? .5 : v.phase === "over" ? (v.winner === "town" ? 0 : 1) : v.phase === "deal" || v.phase === "vote" || v.phase === "verdict" ? .5 : .12);
    var n2 = imia(v.speaker), ti = v.phase === "lobby" ? T.lobbyT : v.phase === "deal" ? T.deal : nich ? f(T.night, { n: v.night }) : v.phase === "dawn" ? T.morning : v.phase === "over" ? vyhr(v) : f(T.day, { n: v.day });
    var pi = v.phase === "lobby" ? (v.isHost || v.ker ? T.lobbyH : T.lobbyP) : v.phase === "talk" ? (v.speaker ? f(T.speaks, { n: n2 }) : T.freeTalk) : v.phase === "vote" ? (v.revote ? T.revote : T.vote) : v.phase === "verdict" ? T.verdict : v.phase === "last" ? T.last + ": " + imia(v.dead) : "";
    $(".up h1").textContent = ti; $(".up .ti span").textContent = pi; $(".kd").classList.toggle("sch", G.stream);
    muzyka(v.phase); plytky(); dok(); dija(); G.fs.vikna = v.phase === "lobby" ? .6 : .05 + .6 * v.players.filter(function (p) { return p.alive; }).length / Math.max(1, v.players.length); if (panelTreba(v)) panel(); else if ($(".pv")) $(".pv").remove(); hodynnyk(); nichEkran(v, st, znovu); ST.onov(v, st); var ez = $(".efz"); if (v.efir && v.efir.length && !ez) $(".up").insertBefore(el("span", "efz", T.efT), $(".tm")); else if (ez && !(v.efir && v.efir.length)) ez.remove();
    if (st.step !== v.step || znovu) podii(v, st, znovu);
  }
  function vyhr(v) { return v.winner === "town" ? T.winT : v.winner === "man" ? T.winMan : T.winM; }
  function panelTreba(v) { return v.isHost || (v.ker && G.s && v.phase === "lobby"); }
  // Місто за вікнами гравців: рухається лише тоді, коли змінюється час доби, щоб не заважати відео
  function misto(n) { if (!G.fs || G.tlo === n) return; var buv = G.tlo; G.tlo = n; if (buv === "") { G.fs.n = n; G.fs.kadr(); return; } G.fs.do(n, n === 1 ? .2 : .55, 1500); G.fs.start(); clearTimeout(G.tf); G.tf = setTimeout(function () { G.fs.stop(); G.fs.kadr(); }, 1700); }
  function hodynnyk() { var t = $(".tm"); if (!t || !G) return; if (!G.end) { t.hidden = true; return; } var s = Math.max(0, Math.ceil((G.end - Date.now()) / 1000)); t.style.setProperty("--p", Math.max(0, Math.min(100, (G.end - Date.now()) / (G.v.dur || 1) * 100)).toFixed(1) + "%"); t.hidden = false; t.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); t.classList.toggle("malo", s <= 5); ST.chas(s); if (!s && G.pik) { G.pik = false; Zv.play("time"); } }
  function dija() {
    var v = G.v, s = $(".stil"), o = $(".dii:not(.sn)"), h = "", k = "var(--pink)"; if (!s) return; var a = v.act;
    if (a) { var d = a.done; h = zakryto(a) ? "" : d === "0" ? T.abstained : d ? T.picked + ": " + esc(imia(d)) : T["a_" + a.t]; k = { kill: "var(--pink)", don: "var(--sun)", cop: "var(--lime)", doc: "var(--mint)", cat: "var(--cat)", adv: "var(--pink)", man: "var(--pink)", zhur: "var(--mint)", vyst: "var(--sun)", blok: "var(--cat)", vote: "var(--sun)" }[a.t]; if (a.t === "kill" && d && v.aim && Object.keys(v.aim).some(function (x) { return v.aim[x] !== d; })) h = T.mafDiff; if (a.t === "kill" && !d && innerWidth > 700) h += ' <button class="btn" type="button" data-mp>' + T.mapB + "</button>"; if (a.t === "cop" && !d) h = T.lupT; if (a.t === "vyst") h = T.yourTurn + ". " + (d ? T.picked + ": " + esc(imia(d)) : T.a_vyst) + kinKn(); if (a.t === "vote" && d !== "0") h += ' <button class="btn" type="button" data-ab>' + T.abstain + "</button>"; }
    else if (v.phase === "n-mafia" && v.me && v.me.alive) h = T.meet; else if (v.ghost && v.phase !== "over") { h = /^(n-|sleep)/.test(v.phase) ? f(T.watch, { n: v.night }) : T.ghost; k = "var(--mint)"; } else if (v.phase === "talk" && v.me && v.speaker === v.me.id) { h = T.yourTurn + kinKn(); k = "var(--lime)"; } else if (v.phase === "last" && v.me && v.dead === v.me.id && v.auto) { h = T.last + kinKn(); k = "var(--lime)"; } else if (v.vyst && v.phase === "talk") { h = v.vyst.length ? f(T.vystN, { n: v.vyst.map(imia).map(esc).join(", ") }) : T.vystNo; k = "var(--sun)"; }
    var sit = $(".sit"), pid = h || $(".dii.sn") ? "3.5rem" : "0"; if (sit.style.top !== pid) { sit.style.top = pid; rozklad(); } if (!h) { if (o) o.remove(); return; } if (!o) { o = el("div", "dii"); o.setAttribute("role", "status"); s.appendChild(o); } if (o.dataset.h !== h) { o.innerHTML = "<span>" + h + "</span>"; var b = $("button", o); if (b) { o.appendChild(b); b.onclick = function () { if ("mp" in b.dataset) { ST.mapOn = ST.mapOn === false; ST.onov(G.v, G.v); } else if ("kin" in b.dataset) { nadislaty({ t: "kin" }); b.disabled = true; } else nadislaty({ t: "pick", id: "0", hard: true, step: G.v.step }); }; } o.dataset.h = h; } o.style.setProperty("--k", k);
  }
  function kinKn() { return G.v.auto ? ' <button class="btn" type="button" data-kin>' + T.kinec + "</button>" : ""; }
  function litery(t) { var i = 0; return t.split(" ").map(function (w) { return '<span style="--i:' + i++ * 3 + '">' + w + "</span>"; }).join(" "); }
  // Місто засинає: екран заплющується, і під ним справді нічого не видно
  function nichEkran(v, st, znovu) {
    var sp = v.phase === "night" || v.phase === "sleep", str = G.stream && !sp && v.act && /^(kill|don|cop|doc|cat|adv|man|zhur)$/.test(v.act.t) && G.strOk !== v.step, tr = sp ? "son" : str ? "str" : "", sit = $(".sit"); if (!znovu && G.son === tr && !(v.phase === "dawn" && /^n-/.test(st.phase || ""))) return; var buv = G.son; G.son = tr; var s = $(".son"); if (s && !$(".tx", s)) { s.remove(); s = null; }
    if (tr) {
      if (!s) { s = el("div", "son", '<div class="pov v"></div><div class="pov n"></div><canvas></canvas><div class="tx"></div>'); if (v.isHost) { s.classList.add("u"); $(".stil").appendChild(s); } else root.appendChild(s); G.sc = new MIASTO.Scena($("canvas", s)); G.sc.x = .5; G.sc.y = .2; G.sc.n = .12; G.sc.vikna = .9; }
      clearTimeout(G.t1); clearTimeout(G.t2); s.classList.remove("zak"); G.sc.start(); var tx = $(".tx", s);
      if (str) { tx.innerHTML = "<h2>" + litery(T.strN) + '</h2><button class="btn" type="button">' + T.strB + "</button>"; G.sc.n = 1; $("button", tx).onclick = function () { G.strOk = G.v.step; onov(G.v); }; sit.style.visibility = "hidden"; return; }
      if (v.phase === "sleep" && !znovu) { tx.innerHTML = "<h2>" + litery(T.asleep) + "</h2><p>" + T.asleep2 + "</p>"; G.sc.n = .12; G.sc.vikna = .9; G.sc.do(1, .12, 6500); Zv.play("sleep"); s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MIASTO.tykho() ? 1 : 900, fill: "backwards" }); G.t1 = setTimeout(function () { sit.style.visibility = "hidden"; }, 900); if (!v.isHost) G.t2 = setTimeout(function () { if (G.son) tx.innerHTML = "<h2>" + litery(T.sleeping) + "</h2><p>" + T.sleepT + "</p>"; }, 8000); }
      else { sit.style.visibility = "hidden"; G.sc.n = 1; G.sc.vikna = .1; tx.innerHTML = "<h2>" + litery(T.sleeping) + "</h2><p>" + T.sleepT + "</p>"; if (buv !== "son" && !znovu) { s.classList.add("zak"); void s.offsetWidth; s.style.setProperty("--pt", "1s"); requestAnimationFrame(function () { s.classList.remove("zak"); }); } }
    } else if (s || (v.phase === "dawn" && /^n-/.test(st.phase || "") && !znovu)) {
      if (!s) { s = el("div", "son", '<div class="pov v"></div><div class="pov n"></div><canvas></canvas><div class="tx"></div>'); if (v.isHost) { s.classList.add("u"); $(".stil").appendChild(s); } else root.appendChild(s); G.sc = new MIASTO.Scena($("canvas", s)); G.sc.x = .5; G.sc.y = .2; G.sc.n = 1; G.sc.vikna = .1; G.sc.start(); }
      clearTimeout(G.t1); clearTimeout(G.t2); var ranok = v.phase === "dawn" || v.phase === "over", kin = function (ms) { G.t1 = setTimeout(function () { sit.style.visibility = ""; s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).onfinish = function () { if (!G.son) { G.sc.stop(); s.remove(); } }; }, MIASTO.tykho() ? 60 : ms); };
      if (ranok && !znovu) { $(".tx", s).innerHTML = "<h2>" + litery(T.morning) + "</h2>"; G.sc.do(0, .5, 2800); Zv.play("wake"); kin(3300); } // світанок
      else { s.style.setProperty("--pt", ".45s"); s.classList.add("zak"); Zv.play("eyes"); setTimeout(function () { if (G.son || !$("canvas", s)) return; sit.style.visibility = ""; $("canvas", s).remove(); $(".tx", s).remove(); s.style.background = "none"; s.style.pointerEvents = "none"; s.style.setProperty("--pt", "1.1s"); s.classList.remove("zak"); G.sc.stop(); setTimeout(function () { s.remove(); }, 1200); }, MIASTO.tykho() ? 30 : 480); } // очі розплющуються
    } else sit.style.visibility = "";
  }
  function oholos(h, p, k, ms, kd) { setTimeout(function () { var s = $(".stil"); if (!s) return; if (kd) spalakh(kd, 4000); var o = $(".zvs"); if (o) o.remove(); var z = el("div", "zvs", "<div" + (kd ? ' class="kn3"' : "") + "><h2>" + h + "</h2>" + (p ? "<p>" + p + "</p>" : "") + "</div>"); z.firstChild.style.setProperty("--k", k); z.setAttribute("role", "status"); s.appendChild(z); setTimeout(function () { z.remove(); }, 4000); }, ms || 0); }
  function podii(v, st, znovu) {
    var dl = $(".dl"), fin = $(".fin"); if (dl && v.phase !== "deal") dl.remove(); if ($(".prom") && v.phase !== "over") $(".prom").remove(); if (fin && v.phase !== "over") { fin.remove(); $(".sit").style.bottom = ""; rozklad(); } if (v.phase === "deal" && v.me && !znovu) karta(false); if (v.phase === "over") finish(v, znovu); if (znovu || st.phase === v.phase && v.phase !== "vote" && v.phase !== "talk") { if (tajemno(v)) { G.vidkr = v.step; plytky(); } return; }
    var r = function (id) { var p = v.players.filter(function (x) { return x.id === id; })[0]; return p && p.role && !p.alive && v.set.reveal ? f(T.wasRole, { r: T.roli[p.role][0] }) : ""; };
    var pk = !v.isHost && !G.stream && v.act && { kill: "mafiia", don: "don", cop: "komisar", doc: "likar", adv: "oblychchia", man: "vtrata", zhur: "kompaniia" }[v.act.t]; if (pk && G.v.me && !znovu) ZVUK.hrai("kroky", { v: .5 }); if (pk) spalakh(pk, 2300);
    if (v.phase === "deal") { kadry(); G.foto = {}; ST.chatStart(); ZVUK.zavant(["zheton", "serce", "dzvin", "shtamp", "kroky", "dveri"]); } if (v.phase === "sleep") ZVUK.hrai("zachyn", { v: .5 });
    if (v.act && v.act.t === "blok") setTimeout(lapky, 700);
    if (v.phase === "dawn" && v.ev) { if (v.ev.killed) { oholos(esc(v.ev.killed2 ? f(T.killed2, { n: imia(v.ev.killed), m: imia(v.ev.killed2) }) : f(T.killed, { n: imia(v.ev.killed) })), v.ev.killed2 ? "" : r(v.ev.killed), "var(--pink)", 3700, "vtrata"); setTimeout(function () { ZVUK.hrai("dzvin", { v: .8 }); Zv.play("kill"); udar(v.ev.killed); if (v.ev.killed2) udar(v.ev.killed2); FINAL.znimok(G, v.ev.killed, "o"); if (v.ev.killed2) FINAL.znimok(G, v.ev.killed2, "o"); }, 3700); } else oholos(T.quiet, T.quietT, "var(--mint)", 3700, "zhyvi"); }
    var vk = /^(vote|verdict)$/.test(v.phase) && v.ev && v.ev.v && v.set.taiem;
    if (vk) { $(".kim").classList.add("vidk"); ST.rozkryttia(v.ev, function () { $(".kim").classList.remove("vidk"); if (G.v && G.v.step === v.step) { G.vidkr = v.step; plytky(); pidsumok(); } }); } else if (v.phase === "vote" || v.phase === "verdict") pidsumok();
    function pidsumok() {
    if (v.phase === "vote") { oholos(v.revote ? T.revote : T.vote, v.revote ? v.revote.map(imia).map(esc).join(", ") : "", "var(--sun)", 0, "holos"); Zv.play("vote"); }
    if (v.phase === "verdict" && v.ev) { if (v.ev.out) { oholos(T.outV + " " + esc(imia(v.ev.out)), r(v.ev.out), "var(--coral)", 0, "vyhnannia"); Zv.play("kill"); ZVUK.hrai("shtamp", { v: .9 }); udar(v.ev.out); FINAL.znimok(G, v.ev.out, "o"); } else oholos(v.ev.novo ? T.novo : T.noneV, v.ev.novo ? T.novoT : T.noneVT, "var(--mint)", 0, "holos"); } }
    if (v.phase === "talk" && v.me && v.speaker === v.me.id) Zv.play("eyes");
  }
  // ---------- Картка ролі ----------
  function karta(znov) {
    var o = $(".dl"); if (o) o.remove(); var v = G.v, r = v.me.role, hold = znov || G.stream, d = el("div", "dl", "<h2>" + T.yourRole + '</h2><button type="button" class="krt" aria-label="' + T.hold + '"><span><span class="a">' + spyna() + '</span><span class="b" style="' + farby(r) + '">' + '<img src="' + BAZA + "img/karta/" + r + '-n.webp" alt=""><span class="pdp"><b>' + T.roli[r][0] + "</b><em>" + T.roli[r][1] + '</em></span></span></span></button><p>' + T.hold + '</p><button class="btn" type="button" data-ok' + (znov ? "" : " disabled") + ">" + (znov ? T.close : T.gotIt) + "</button>");
    var k = $(".krt", d), b = $("[data-ok]", d); Zv.play("deal");
    var mel = null; function on() { if (!k.classList.contains("on")) ZVUK.hrai("kartka", { v: .6 }); k.classList.add("on"); b.disabled = false; d.style.setProperty("--rl", (MIASTO.ART[r] || ["#fff"])[0]); d.classList.add("sv"); if (!mel && MUZ.on) { mel = new Audio(BAZA + "muz/r_" + r + ".mp3"); mel.volume = Math.min(1, MUZ.v * 1.2); mel.play().catch(function () {}); } }
    k.addEventListener("pointermove", function (e) { var q = k.getBoundingClientRect(); k.style.setProperty("--nx", ((e.clientX - q.left) / q.width - .5).toFixed(3)); k.style.setProperty("--ny", ((e.clientY - q.top) / q.height - .5).toFixed(3)); }); function off() { k.classList.remove("on"); }
    k.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { k.addEventListener(n, off); }); k.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") on(); }); k.addEventListener("keyup", off); k.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    b.onclick = function () { if (!znov) { nadislaty({ t: "seen" }); d.innerHTML = "<h2>" + T.waitOthers + "</h2>"; } else d.remove(); }; root.appendChild(d);
  }
  // ---------- Кінець партії ----------
  function finish(v, znovu) {
    var o = $(".fin"); if (o) o.remove(); setTimeout(function () {
      if (!G.v || G.v.phase !== "over" || $(".fin")) return; var m = v.winner === "town", n = el("div", "fin", "<h2>" + vyhr(v) + "</h2><p>" + (m ? T.winTt : v.winner === "man" ? T.winManT : T.winMt) + dumZ(v) + '</p><div class="rw">' + (v.isHost || v.ker ? '<button class="btn" type="button" data-ag>' + T.again + "</button>" : "") + '<button class="btn" type="button" data-gz>' + T.gaz + '</button><button class="btn" type="button" data-af>' + T.afi + '</button><button class="btn" type="button" data-tt>' + T.tyt + '</button><button class="btn" type="button" data-st>' + T.story + '</button><button class="btn" type="button" data-donat>' + I.heart + T.donate + "</button></div>"); n.style.setProperty("--k", m ? "var(--lime)" : "var(--pink)"); if (!$(".prom")) { var pr = el("div", "prom", '<img src="' + BAZA + "img/moment/" + (m ? "misto" : "mafiia2") + '.webp" alt="">'); $(".stil").insertBefore(pr, $(".sit")); } $(".stil").appendChild(n); if (innerHeight > 560) { $(".sit").style.bottom = n.offsetHeight + 18 + "px"; rozklad(); }
      FINAL.kinets(G); $("[data-gz]", n).onclick = function () { FINAL.hazeta(G); }; $("[data-af]", n).onclick = function () { FINAL.afisha(G); }; $("[data-tt]", n).onclick = function () { FINAL.tytry(G); };
      if (v.isHost || v.ker) $("[data-ag]", n).onclick = function () { krok(function (s) { return HRA.dali(s); }); }; $("[data-st]", n).onclick = istoriia; if (znovu) return; MUZ.akord(m ? "misto" : "mafiia");
      if (!MIASTO.tykho()) { var c = el("div", "kf"), F = m ? ["var(--lime)", "var(--sun)", "var(--mint)", "#fff"] : ["var(--pink)", "var(--coral)", "var(--sun)", "#fff"]; for (var i = 0; i < 90; i++) { var x = el("i"); x.style.cssText = "left:" + Math.random() * 100 + "%;background:" + F[i % 4] + ";animation-delay:" + Math.random() * 1.6 + "s;--x:" + (Math.random() * 30 - 15) + "vw;--r:" + (Math.random() * 1400 - 700) + "deg"; c.appendChild(x); } root.appendChild(c); setTimeout(function () { c.remove(); }, 5600); }
    }, znovu ? 0 : 400);
  }
  function dumZ(v) { var c = v.dum && v.dum.c, k = c && Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0]; return k ? ". " + esc(f(T.hlF, { x: imia(k) })) : ""; }
  function istoriia() { var v = G.v, h = (v.log || []).map(function (x) { var k = x.t === "night" ? T.l_night : x.t === "vote" ? T.l_vote : x.t === "saved" ? T.l_saved : x.t === "miss" ? T.l_miss : x.t === "cat" ? T.l_cat : x.t === "kick" ? T.l_kick : x.t === "man" ? T.l_man : x.t === "adv" ? T.l_adv : x.t === "zhur" ? T["l_zhur" + (x.ok ? 1 : 0)] : x.t === "cop" || x.t === "don" ? T["l_" + x.t + (x.ok ? 1 : 0)] : ""; return k ? "<li>" + esc(f(k, { n: x.n, d: x.d, x: imia(x.id) })) + "</li>" : ""; }).join(""); vikno("<h2>" + T.story + "</h2><ol>" + h + '</ol><p>' + T.support + '</p><div class="rw"><button class="btn sm" type="button" data-donat>' + I.heart + T.donate + "</button></div>"); }

  // ---------- Панель ведучого ----------
  function panel() {
    var v = G.v, s = G.s, p = $(".pv"), av1 = s.set.auto; if (v.ker) v.err = HRA.perevirRoli(s.players.length, HRA.roliHry(s)); if (!p) { p = el("aside", "pv", '<div class="tb" role="tablist"></div><div class="bd"></div><div class="ft"></div>'); $(".kim").insertBefore(p, $(".dk")); p.addEventListener("click", panKlik); p.addEventListener("change", panZmina); }
    var lob = v.phase === "lobby", tb = [["gra", T.tabGame], ["ppl", T.tabPlayers]].concat(lob ? [["set", T.tabSet]] : []); if (!lob && G.tab === "set") G.tab = "gra";
    $(".tb", p).innerHTML = tb.map(function (x) { return '<button type="button" role="tab" data-tab="' + x[0] + '" aria-selected="' + (G.tab === x[0]) + '">' + x[1] + "</button>"; }).join("");
    var h = "", o = TXT.opovid(s, lang);
    if (G.tab === "gra" && lob) h = '<fieldset class="hto"><legend>' + T.hto + "</legend>" + [["0", T.tVedu, T.tVeduP], ["1", T.tAuto, T.tAutoP]].map(function (x) { return '<label><input type="radio" name="hto" data-hto="' + x[0] + '"' + ((x[0] === "1") === !!av1 ? " checked" : "") + "><span><b>" + x[1] + "</b>" + x[2] + "</span></label>"; }).join("") + "</fieldset>" + (av1 ? '<p class="pd2">' + T.pryh + "</p>" : "");
    if (G.tab === "gra" && !(lob && av1)) h += '<div class="chy"><small>' + T.read + "</small>" + o.say.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + (o.hint ? '<p class="pd">' + esc(o.hint) + "</p>" : "") + (lob || !TXT.holos(s).length ? "" : '<button class="mn" type="button" data-hls>' + I.vol + T.holT + "</button>") + "</div>";
    if (G.tab === "ppl") h = '<ul class="li">' + v.players.map(function (x) { var r = x.role; return '<li><span style="' + (r ? farby(r) : "") + '">' + (r && !G.stream ? art(r) : I.user) + '</span><div class="' + (x.alive ? "" : "ds") + '"><b>' + x.n + ". " + esc(x.name) + "</b><small>" + (!x.on ? T.offline : !x.cam ? T.off : r && !G.stream ? T.roli[r][0] : "") + '</small></div><div class="ac">' + (lob ? x.id === G.myId ? "" : (x.on ? '<button class="mn" type="button" data-mk="' + x.id + '">' + T.mkHost + "</button>" : "") + '<button class="mn" type="button" data-ki="' + x.id + '">' + T.kickB + "</button>" + "" : x.alive && v.phase !== "over" ? (s.set.sport ? '<button class="mn" type="button" data-fo="' + x.id + '">' + T.foulB + (x.foul ? " " + x.foul : "") + "</button>" : "") + '<button class="mn" type="button" data-ob="' + x.id + '">' + T.outB + "</button>" : x.on && !x.vede && v.phase !== "over" ? '<button class="mn" type="button" data-mk="' + x.id + '">' + T.mkHost + "</button>" : "") + "</div></li>"; }).join("") + "</ul>" + (lob ? '<div class="rw" style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.9rem"><button class="mn" style="background:var(--chalk)" type="button" data-rh>' + T.rndHost + '</button><button class="mn" style="background:var(--chalk)" type="button" data-lk>' + (s.locked ? T.unlock : T.lock) + "</button></div>" : "");
    if (G.tab === "set") { var R = HRA.roliHry(s), S = s.set, stp = function (k, t, n) { return '<div class="sr"><span>' + t + '</span><span class="stp"><button type="button" data-st="' + k + '" data-d="-1" aria-label="−">−</button><b>' + n + '</b><button type="button" data-st="' + k + '" data-d="1" aria-label="+">+</button></span></div>'; }, sw = function (k, t, on) { return '<label class="sr"><span>' + t + '</span><input type="checkbox" class="sw" data-sw="' + k + '"' + (on ? " checked" : "") + "></label>"; };
      h = sw("sport", T.s_sport, S.sport) + '<p class="pd2">' + T.sportP + "</p>" + (S.sport ? "" : "<h2>" + T.s_roles + "</h2>" + sw("pidb", S.roles ? T.s_auto : f(T.s_autoOn, { n: v.players.length }), !S.roles) + HRA.ROLI.map(function (k) { return stp(k, T.roli[k][0], R[k] || 0); }).join("")) + "<h2>" + T.s_rules + "</h2>" + sw("taiem", T.s_tajem, S.taiem) + sw("meet", T.s_meet, S.meet) + sw("reveal", T.s_reveal, S.reveal) + sw("talk", T.s_circle, S.talk === "circle") + sw("last", T.s_last, S.last) + sw("ghosts", T.s_ghosts, S.ghosts) + sw("noCam", T.s_nocam, S.noCam) + stp("tTalk", T.s_tTalk, S.tTalk) + stp("tNight", T.s_tNight, S.tNight) + stp("tVote", T.s_tVote, S.tVote); }
    var B = $(".bd", p), key = G.tab + h; if (B.dataset.k !== key) { var sc = B.dataset.t === G.tab ? B.scrollTop : 0; B.innerHTML = h; B.dataset.k = key; B.dataset.t = G.tab; B.scrollTop = sc; }
    // низ: головна кнопка
    var nc = lob && !s.set.noCam ? v.players.filter(function (x) { return !x.cam || !x.on; }).map(function (x) { return x.name; }) : [], stn = "", dis = false;
    if (lob) { if (v.err) { stn = T["err_" + v.err]; dis = true; } else if (nc.length) { stn = f(T.noCamPl, { n: nc.join(", ") }); dis = true; } }
    else if (v.phase === "deal") { var b = v.players.filter(function (x) { return x.seen; }).length; stn = f(T.seen, { a: b, b: v.players.length }); v.ready = b === v.players.length; }
    else if (/^n-|^vote/.test(v.phase)) { var kk = v.phase, w = s.players.filter(function (x) { var m = HRA.mozhe(s, x); return m && m.k.length && !(s.picks[kk] || {})[x.id]; }).map(function (x) { return x.name; }); stn = w.length ? f(T.waiting, { n: w.join(", ") }) : v.ready ? (s.picks[kk] && Object.keys(s.picks[kk]).length ? T.allDone : "") : T.mafDiff; if (v.res) stn = esc(imia(v.res.target)) + ": " + T["r_" + v.res.t + (v.res.ok ? 1 : 0)]; }
    var x = '<p class="st" role="status">' + esc(stn) + '</p><button class="btn' + (v.ready && !dis ? " gt" : "") + '" type="button" data-next' + (dis ? " disabled" : "") + ">" + (lob ? T.start : v.phase === "over" ? T.again : T.next) + "</button>" + (lob ? "" : '<div class="rw"><button class="mn" type="button" data-nz' + (G.ist.length ? "" : " disabled") + ">" + T.back1 + "</button>" + (v.phase === "talk" ? '<button class="mn" type="button" data-vg>' + T.toVote + '</button><button class="mn" type="button" data-vr>' + (v.speaker ? T.free : T.turn) + "</button>" : "") + (v.left != null ? '<button class="mn" type="button" data-pl>' + T.plus + "</button>" : "") + "</div>"), F = $(".ft", p); if (F.dataset.k !== x) { var fo = document.activeElement && F.contains(document.activeElement) && document.activeElement.hasAttribute("data-next"); F.innerHTML = x; F.dataset.k = x; if (fo) $("[data-next]", F).focus(); }
  }
  function sure(b, fn) { if (b.dataset.y) return fn(); b.dataset.y = 1; var t = b.textContent; b.textContent = T.sure; setTimeout(function () { b.dataset.y = ""; b.textContent = t; }, 3000); }
  function panKlik(e) {
    var b = e.target.closest("button"), s = G.s; if (!b || !s) return; var d = b.dataset;
    if (d.tab) { G.tab = d.tab; panel(); } else if ("next" in d) { var n = Date.now(); if (n - (G.ost || 0) < 450) return; G.ost = n; krok(function (s) { return HRA.dali(s); }); }
    else if ("nz" in d) nazad(); else if ("vg" in d) krok(function (s) { HRA.doHolosuvannia(s); }); else if ("vr" in d) krok(function (s) { HRA.vilno(s); }); else if ("pl" in d) { if (s.timer) { s.timer.end = Math.max(Date.now(), s.timer.end) + 30000; zmina(); } }
    else if ("hls" in d) usim({ t: "hl", k: TXT.holos(s) }); else if (d.fo) krok(function (s) { HRA.foul(s, d.fo, Date.now()); }); else if (d.mk) sure(b, function () { peredaty(d.mk); }); else if ("rh" in d) { var L = s.players.filter(function (p) { return p.on; }); if (L.length) sure(b, function () { peredaty(L[HRA.rnd(L.length)].id); }); } else if ("lk" in d) { s.locked = !s.locked; zmina(); }
    else if (d.ki) sure(b, function () { var p = HRA.g(s, d.ki); (s.banned = s.banned || []).push(p.pid); s.players = s.players.filter(function (x) { return x !== p; }); G.hub.kick(d.ki); zmina(); });
    else if (d.ob) sure(b, function () { krok(function (s) { HRA.vybuv(s, d.ob, "kick"); if (s.winner) { s.games++; s.phase = "over"; s.step++; s.timer = null; } }); });
    else if (d.st) { var S = s.set, k = d.st, z = +d.d; if (/^t/.test(k)) S[k] = Math.max(15, Math.min(180, S[k] + z * 15)); else { var R = Object.assign({}, HRA.roliHry(s)); R[k] = Math.max(0, Math.min(k === "maf" ? 4 : 1, (R[k] || 0) + z)); S.roles = R; } zmina(); }
  }
  function panZmina(e) { if (e.target.dataset.hto) { G.s.set.auto = e.target.dataset.hto === "1"; if (G.s.set.auto && G.s.players.length >= HRA.MAX) { G.s.set.auto = false; toast(T.full); } mii(); zmina(); return; } var k = e.target.dataset.sw, s = G.s, on = e.target.checked; if (!k) return; if (k === "sport") { s.set.sport = on; if (on) Object.assign(s.set, { meet: true, reveal: false, taiem: false, talk: "circle", last: true, tTalk: 60 }); else Object.assign(s.set, { reveal: true, taiem: true }); } else if (k === "pidb") s.set.roles = on ? null : Object.assign({}, HRA.roliHry(s)); else if (k === "talk") s.set.talk = on ? "circle" : "free"; else s.set[k] = on; zmina(); }

  window.__M = { G: function () { return G; } };
  golovna();
})();
