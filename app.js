/* МАФІЯ: екрани гри. Правила: hra.js, зв'язок: merezha.js, написи: teksty.js і slova.js, звуки: scena.js */
(function () {
  "use strict";
  var CFG = window.MAFIA || {}, q = new URLSearchParams(location.search), root = document.getElementById("app"), home = document.getElementById("home");
  var lang = document.documentElement.lang === "en" ? "en" : "uk", T = TXT[lang], f = TXT.f, Zv = MIASTO.Zv, demo = q.get("demo");
  var DON = '<img class="don" src="' + BAZA + 'img/don-a.webp" alt="" width="1200" height="926">';
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }
  function $(s, r) { return (r || root).querySelector(s); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function url(code, l) { return BAZA + ((l || lang) === "en" ? "en/" : "") + (code ? "?r=" + code : ""); }
  function toast(t) { var o = document.querySelector(".tst"); if (o) o.remove(); var n = el("div", "tst"); n.setAttribute("role", "status"); n.textContent = t; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 2800); }

  // ---------- Донат ----------
  function donat() {
    var l = (lang === "en" && CFG.donatEn) || CFG.donat;
    vikno('<h2>' + T.donT + "</h2><p>" + T.donP + "</p>" + (l ? '<div class="rw"><a class="btn ch" target="_blank" rel="noopener" href="' + esc(l) + '">' + T.donGo + "</a></div>" : "<p>" + T.donSoon + ' <a href="mailto:' + CFG.poshta + '">' + CFG.poshta + "</a></p>"));
  }
  function vikno(h, pislia) {
    var v = el("div", "vk"), d = el("div", "", '<button class="vk-x" type="button" data-x aria-label="' + T.close + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' + h + '<div class="rw vk-z"><button class="btn" type="button" data-x>' + T.close + "</button></div>"), p = document.activeElement; v.appendChild(d); d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); document.body.appendChild(v);
    function zak() { if (v.classList.contains("ide")) return; znyk(v, 260); document.removeEventListener("keydown", k); if (p && p.focus) p.focus(); if (pislia) pislia(); }
    function k(e) { if (e.key === "Escape") zak(); if (e.key === "Tab") { var L = [].slice.call(d.querySelectorAll("a,button,input,select")), i = L.indexOf(document.activeElement); e.preventDefault(); L[(i + (e.shiftKey ? -1 : 1) + L.length) % L.length].focus(); } }
    v.addEventListener("click", function (e) { if (e.target === v || e.target.closest("[data-x]")) zak(); }); document.addEventListener("keydown", k); (d.querySelector("a.btn,button,select") || d).focus({ preventScroll: true });
    // на телефоні вікно можна змахнути донизу
    var sy = null, dy = 0; d.addEventListener("touchstart", function (e) { sy = d.scrollTop <= 0 && !e.target.closest("input,select") ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    d.addEventListener("touchmove", function (e) { if (sy === null || innerWidth > 700) return; dy = Math.max(0, e.touches[0].clientY - sy); d.style.translate = "0 " + dy + "px"; }, { passive: true });
    d.addEventListener("touchend", function () { if (sy === null) return; if (dy > 110) zak(); else d.style.translate = ""; sy = null; }); return { n: d, zak: zak };
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-donat]")) donat(); if (e.target.closest("[data-zvuk]")) zvukVikno(); });
  // Гучність: чотири повзунки й «вимкнути все»
  function muzKn() { [].forEach.call(document.querySelectorAll("[data-zvuk]"), function (b) { b.classList.toggle("nema", HUCH.ni || !(HUCH.v.muz + HUCH.v.holos + HUCH.v.efekt)); }); } addEventListener("huchnist", muzKn);
  function huchH() { return '<div class="huch">' + [["muz", T.muz], ["holos", T.zHolos], ["efekt", T.zEfekt]].concat(HUCH.ios ? [] : [["hravci", T.zHravci]]).map(function (x) { return '<label><span>' + x[1] + '</span><output></output><input type="range" min="0" max="100" step="1" data-h="' + x[0] + '"></label>'; }).join("") + '<button class="btn" type="button" data-ni></button></div>'; }
  function huchP(n) {
    var L = [].slice.call(n.querySelectorAll("[data-h]")), b = n.querySelector("[data-ni]");
    function on() { L.forEach(function (i) { var v = HUCH.ni ? 0 : Math.round(HUCH.v[i.dataset.h] * 100); i.value = v; i.style.setProperty("--v", v + "%"); i.previousElementSibling.textContent = v ? v + "%" : T.vym; }); b.textContent = HUCH.ni ? T.zUv : T.zVym; b.setAttribute("aria-pressed", HUCH.ni); }
    L.forEach(function (i) { i.oninput = function () { HUCH.set(i.dataset.h, i.value / 100); on(); };
      i.onchange = function () { if (i.dataset.h === "efekt") ZVUK.hrai("dzvin", { v: .7 }); }; });
    b.onclick = function () { HUCH.vymk(); if (HUCH.ni) ZVUK.movchy(); on(); }; on();
  }
  function zvukVikno() { var w = vikno("<h2>" + T.zvuk + "</h2>" + huchH(), function () { if (!G || !G.v || G.v.phase === "lobby") ZVUK.movchy(); }); huchP(w.n); STUDIO.voicePanel(w.n); }
  function huchHr() { if (G) Object.keys(G.tiles || {}).forEach(function (k) { var t = G.tiles[k]; if (t.vid) t.vid.volume = Math.min(1, HUCH.g("hravci")); }); } addEventListener("huchnist", huchHr);
  // Плавно прибрати екран
  function znyk(n, ms) { if (!n || n.classList.contains("ide")) return; n.classList.add("ide"); setTimeout(function () { n.remove(); }, MIASTO.tykho() ? 0 : ms || 420); }
  // Яка музика пасує моменту. Коли люди говорять, вона замовкає
  function muzyka(f) { var N = f === "lobby" || f === "deal" ? ["tema", .4] : /^(sleep|night|n-)/.test(f) ? ["nich", .8] : f === "vote" ? ["nich", .55] : f === "over" ? ["tema", .35] : [null, 1]; if (G.mz !== N[0] + N[1]) { G.mz = N[0] + N[1]; MUZ.hrai(N[0], N[1]); } }

  // ---------- Головна ----------
  function peer(fn, err) { if (window.Peer) fn(); else skrypt("peerjs.min", fn, err); }
  function skrypt(s, fn, err) { var b = document.createElement("script"); b.src = BAZA + s + ".js?v=" + (document.documentElement.dataset.v || ""); b.onload = fn; if (err) b.onerror = err; document.body.appendChild(b); }
  function golovna() {
    var film = home.querySelector("[data-film]");
    if (film) film.onclick = function () { STUDIO.intro(true); };
    if (!location.search) { STUDIO.skyline(home.querySelector(".af-m"),"intro"); STUDIO.intro(); }
    if (q.get("efir") || q.get("hliad")) { home.hidden = true; peer(function () { skrypt("efir", function () { window.EFIR(root, lang); }); }); return; }
    if (q.get("bot")) { home.hidden = true; document.title = T.probT; var sb = document.createElement("script"); sb.src = BAZA + "boty.js?v=" + (document.documentElement.dataset.v || ""); sb.onload = probna; document.body.appendChild(sb); return; }
    [].forEach.call(home.querySelectorAll("[data-new]"), function (b) { b.onclick = function () { PEREKHID(function () { pered(ZV.kod(), true); }); }; });
    $(".how", home).onclick = function () {
      var en = lang === "en", title = en ? "How to play" : "Як грати";
      var steps = en ? [
        ["Gather your table", "Invite 4–12 players using the room link or six-character code. Test your camera and microphone."],
        ["Choose a host", "The host opens a private script and leads each round. Without a host, choose automatic play."],
        ["Keep your card secret", "Read your role and confirm. At night, follow your private prompt. Select a player and confirm your choice."],
        ["Find the mafia", "Discuss the night, nominate suspects and vote. The town wins by eliminating the mafia. The mafia wins at parity."]
      ] : [
        ["Зберіть компанію", "Створіть кімнату й запросіть 4–12 гравців за посиланням або шестизначним кодом. Перевірте камеру й мікрофон."],
        ["Оберіть ведучого", "Ведучий відкриває сценарій в окремому вікні та керує грою. Якщо всі хочуть грати, оберіть автоматичний режим."],
        ["Збережіть таємницю", "Прочитайте картку ролі й підтвердьте, що запам’ятали її. Уночі дочекайтеся своєї підказки. Щоб зробити хід, оберіть гравця й підтвердьте вибір."],
        ["Викрийте мафію", "Удень обговоріть підозри, висуньте кандидатів і проголосуйте. Місто перемагає, коли викриє всю мафію. Мафія виграє, коли зрівняється з містом за кількістю."]
      ];
      var w = vikno("<h2>" + title + '</h2><ol class="steps">' + steps.map(function (x) {
        return "<li><b>" + x[0] + "</b><p>" + x[1] + "</p></li>";
      }).join("") + '</ol><p class="broadcast">' + (en ? "Streaming? Turn on Stream mode before joining. Use the OBS link in More. Keep the host window off stream." : "Ведете стрім? Увімкніть режим стрімера перед входом. Для OBS ведучий знайде посилання в меню «Ще». Залиште вікно сценарію поза ефіром.") +
      '</p><div class="rw"><a class="btn ch" href="?bot=gravets&nav=1">' + (en ? "Try a round" : "Спробувати гру") + '</a><a class="btn" href="' + (en ? "rules/" : "pravyla/") + '">' + T.pravyla + "</a></div>");
      w.n.setAttribute("aria-label", title);
      w.n.className = "guide";
    };
    $(".practice", home).onclick = function () {
      var en = lang === "en";
      var modes = [
        ["gravets&nav=1", T.probG, en ? "Learn your role and vote with tips" : "Дізнайтеся свою роль і проголосуйте з підказками"],
        ["vedu", T.probV, en ? "Run a table of seven bots" : "Проведіть партію для семи ботів"],
        ["vedu&strim=1", en ? "Streamer" : "Стрімер", en ? "Rehearse with hidden roles" : "Відрепетируйте ефір із прихованими ролями"]
      ];
      var w = vikno("<h2>" + T.probT + "</h2>" + modes.map(function (m) {
        return '<a class="btn mode" href="?bot=' + m[0] + '"><b>' + m[1] + '</b><small>' + m[2] + '</small></a>';
      }).join(""));
      w.n.setAttribute("aria-label", T.probT);
    };
    var hf = $(".h-join", home), hk = window.POLE($(".kodp", home), 60, function () { hf.requestSubmit(); }); hk.addEventListener("input", function () { $(".h-err", home).textContent = ""; var m = /[?&]r=([a-z0-9]{6})/i.exec(hk.value); if (m) hk.value = m[1].toUpperCase(); hf.classList.toggle("hot", chyst(hk.value).length === 6); });
    hf.onsubmit = function (e) { e.preventDefault(); var x = hk.value.trim(), m = /[?&]r=([a-z0-9]+)/i.exec(x), c = chyst(m ? m[1] : x); if (c.length !== 6) { $(".h-err", home).textContent = T.badCode; hf.classList.remove("pom"); void hf.offsetWidth; hf.classList.add("pom"); hk.focus(); return; } PEREKHID(function () { pered(c, false); }); };
    lichy(); if (!q.get("r")) MUZ.hrai("tema", 1); muzKn(); if (q.get("nova")) { pered(ZV.kod(), true); return; }
    var r = chyst(q.get("r")); if (r.length === 6) {
      // стіл цієї кімнати збережено тут: отже, ведучий повернувся. Якщо він уже відкритий у сусідній вкладці, ця вкладка заходить як гравець
      var moia = !!staryi(r), L = navigator.locks; if (moia && L && L.query) L.query().then(function (x) { pered(r, !x.held.some(function (h) { return h.name === "mafia-" + r; })); }, function () { pered(r, true); }); else pered(r, moia);
    }
  }
  // Лічильник відвідувань без стеження: лише адреса сторінки, без cookie (вмикається в nalasht.js)
  function lichy() { if (!CFG.lichylnyk || LOKAL) return; new Image().src = "https://" + CFG.lichylnyk + ".goatcounter.com/count?p=" + encodeURIComponent(location.pathname) + "&r=" + encodeURIComponent(document.referrer ? new URL(document.referrer).origin : "") + "&rnd=" + Math.random().toString(36).slice(2); } var LOKAL = /^(localhost|127\.)/.test(location.hostname);
  function chyst(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12); }

  // ---------- Перед грою: ім'я, камера, мікрофон ----------
  var G = null; // усе про поточну кімнату
  function pered(code, vedu) {
    home.hidden = true; peer(function () {}); MUZ.hrai("tema", .55); document.title = T.t; try { history.replaceState(null, "", location.pathname + "?" + new URLSearchParams(Object.assign({ r: code }, demo ? { demo: demo } : {}, q.get("ps") ? { ps: q.get("ps") } : {}))); } catch (e) {}
    var im = ls("mafia-imia") || ""; if (demo) im = demo;
    var md = null, iv = 0; root.innerHTML = '<main class="pre"><div class="pre-k"><div class="vw kut"><video muted playsinline autoplay hidden></video><button class="btn" type="button" data-on>' + T.camOn + '</button><div class="riv" hidden><i></i></div></div><form class="c" novalidate><h1>' + T.pre + "</h1><p>" + (vedu ? T.preT : T.room + " <b data-code></b>. " + T.preT) + '</p><div class="fld">' + T.name + '<span class="inp pole" data-im data-ph="' + T.namePh + '" aria-label="' + T.name + '">' + esc(im) + '</span></div><div data-pr hidden class="c"><label class="fld">' + T.camera + '<select class="inp" name="v"></select></label><label class="fld">' + T.micro + '<select class="inp" name="a"></select></label></div><label class="pre-stream"><input type="checkbox" data-privacy> <span>' + T.stream + '<small>' + (lang === "en" ? "Hide the room code and roles" : "Приховати код кімнати й ролі") + '</small></span></label><p class="er" role="alert"></p><p class="zvk" role="status"><i></i><span>' + T.zv0 + '</span></p><div class="rw"><button class="btn ch" type="submit">' + (vedu ? T.enterHost : T.enterAs) + '</button><button class="btn" type="button" data-bk>' + T.back + '</button></div><p class="dr">' + T.ageNote + "</p></form></div></main>"; window.scrollTo(0, 0);
    var report = STUDIO.preflight($("form"), function () { return md; });
    var privacy = $("[data-privacy]");
    privacy.checked = ls("mafia-stream") === "1";
    function showCode() {
      if (!vedu) $("[data-code]").textContent = privacy.checked ? "••••••" : code;
    }
    showCode();
    privacy.onchange = function () { ls("mafia-stream", privacy.checked ? "1" : "0"); showCode(); };
    var vd = $("video"), er = $(".er"), fm = $("form"), bt = $("[data-on]"), nf = window.POLE($("[data-im]"), 20, function () { fm.requestSubmit(); }); ZV.perevirka().then(function (k) { var z = $(".zvk"); if (z) { z.className = "zvk z" + k; $("span", z).textContent = T["zv" + k]; } });
    function media() { if (!md) { md = new ZV.Media(); Zv.init(md.ac); } if (md.ac.state !== "running") md.ac.resume(); return md; }
    function pokaz() { report(); vd.hidden = !md.cam; bt.hidden = md.cam; $(".vw").classList.toggle("on", md.cam); if (md.cam) { vd.srcObject = new MediaStream([md.v]); vd.play().catch(function () {}); } if (md.mic && !iv) { $(".riv").hidden = false; try { var an = md.ac.createAnalyser(), b = new Uint8Array(256), src = null, st = null; an.fftSize = 512; iv = setInterval(function () { if (st !== md.a) { if (src) src.disconnect(); st = md.a; src = md.ac.createMediaStreamSource(new MediaStream([md.a])); src.connect(an); } an.getByteTimeDomainData(b); for (var m = 0, i = 0; i < 256; i++) m = Math.max(m, Math.abs(b[i] - 128)); var x = $(".riv i"); if (x) x.style.transform = "scaleX(" + Math.min(1, m / 70) + ")"; }, 60); } catch (e) {} } }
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
    G = { code: code, im: im, md: md, pid: pid, micOn: md.mic, streams: {}, tiles: {}, v: null, s: null, stream: $("[data-privacy]") ? $("[data-privacy]").checked : ls("mafia-stream") === "1", gucn: 1, son: "", tab: "gra" }; zhyttia();
    chekaty(T.connecting); md.onstate = stanKam;
    document.addEventListener("pointerdown", function () { if (md.ac.state !== "running") md.ac.resume(); }, true);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && md.ac.state !== "running") md.ac.resume(); });
    if (navigator.wakeLock) { var wl = function () { if (!document.hidden) navigator.wakeLock.request("screen").catch(function () {}); }; wl(); document.addEventListener("visibilitychange", wl); }
    window.addEventListener("beforeunload", function (e) { if (G && G.v && G.v.phase !== "lobby" && G.v.phase !== "over" && !G.vyhid) e.preventDefault(); });
    peer(function () {
    var pr = G.peer = new Peer("mp-" + ZV.id(10), ZV.opts()), je = false;
    pr.on("open", function () { if (je) return; je = true; ZV.trymaty(pr); G.mesh = new ZV.Mesh(pr, md, { stream: potik }); setInterval(rivni, 150); if (vedu) stil(staryi(code)); else zaity(); });
    pr.on("error", function (e) { if (!je && /network|server-error|socket/.test(e.type)) { chekaty(T.netErr); setTimeout(function () { if (!je) location.reload(); }, 5000); } });
    }, function () { chekaty(T.netErr); setTimeout(function () { location.reload(); }, 5000); });
    ls("mafia-ost", JSON.stringify({ c: code, t: Date.now() }));
  }
  // ---------- Пробна гра з ботами: усе відбувається в цьому браузері, без мережі ----------
  function probna() {
    var im = ls("mafia-imia") || T.probG, md = new ZV.Media(); Zv.init(md.ac); md.demo(im); md.cam = false; md.mic = true; md.onstate = stanKam;
    G = { code: "BOTY22", im: im, md: md, pid: "probna", micOn: true, streams: {}, tiles: {}, v: null, s: null, stream: q.get("strim") === "1", gucn: 1, son: "", tab: "gra", peer: { id: "ya" }, vyhid: 1 }; zhyttia();
    document.addEventListener("pointerdown", function () { if (md.ac.state !== "running") md.ac.resume(); }, true);
    G.bot = window.BOTY({ q: q, lang: lang, T: T, G: G, baza: BAZA, el: el, zmina: function () { if (G.s) zmina(); }, onov: function (v) { onov(v); }, stil: stil, ekran: kimEkran, karta: karta, root: root, pryim: pryim });
    G.mesh = { sync: function () {}, komu: function () {}, speak: function () {}, levels: function () { return G.bot.rivni(); }, close: function () {} }; setInterval(rivni, 150); G.bot.start();
  }
  // Відкриття голосів, реакції, чат вибулих: stilka.js
  var ST = null; function zhyttia() { ST = window.STILKA({ G: G, el: el, $: $, T: function () { return T; }, plytky: function () { plytky(); }, send: nadislaty }); }
  // Повідомлення столу: мережею, або одразу, якщо стіл у цьому браузері
  function nadislaty(m) { if (G.s && G.H) G.H.msg(G.myId, m); else if (G.kl) G.kl.send(m); }
  function staryi(code) { try { var o = JSON.parse(ls("mafia-stil-" + code)); return o && Date.now() - o.t < 432e5 ? o.s : null; } catch (e) { return null; } }
  function chekaty(t) { var c = $(".che"); if (!c) { c = el("div", "che", '<b class="nz">' + T.h1 + '</b><p role="status"></p><button class="btn" type="button">' + T.home + "</button>"); $("button", c).onclick = vyity; root.appendChild(c); } $("p", c).textContent = t; }
  function nechekaty() { var c = $(".che"); if (c) c.remove(); }
  function vyity() { closeScript(); if (G) G.vyhid = 1; if (!(G && G.bot)) ls("mafia-ost", null); if (G && G.bot) { location.href = BAZA + (q.get("z") === "admin" ? "admin/" : lang === "en" ? "en/" : ""); return; } try { sessionStorage.removeItem("mafia-tut"); } catch (e) {} location.href = location.pathname; }

  // --- я ведучий ---
  function stil(s, pereiniav) {
    if (G.kl) { G.kl.close(); G.kl = null; } var ya = G.s = s || HRA.nova(G.code), my = "h" + ZV.id(4);
    s = ya; var bv = s.host && s.host.pid; if (bv && bv !== G.pid && !s.set.auto) (s.kolysh = s.kolysh || []).push(bv); s.host = { id: my, pid: G.pid, name: G.im, peer: G.peer.id, cam: G.md.cam, mic: G.micOn, on: true }; s.players.forEach(function (p) { p.on = p.pid === G.pid; if (p.on) p.peer = G.peer.id; }); G.myId = my; G.ist = []; G.hli = {}; G.zast = null; mii();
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
        if (m.t === "dum" || m.t === "fan") {
          var hl = G.hli[id], candidate = HRA.g(s, String(m.id));
          if (hl && hl.r === "hl" && candidate && s.phase !== "over" && s.phase !== "lobby" && (candidate.alive || m.t === "fan")) {
            hl[m.t === "fan" ? "fan" : "d"] = candidate.id; hliad();
          }
          return;
        }
        var p = HRA.g(s, id), nt = Date.now();
        if (m.t === "re") { var ch = p ? { id: id } : id === s.host.id ? { id: id } : null; if (!ch || /^(n-|sleep|deal)/.test(s.phase) || !(m.e >= 0 && m.e < 5) || (G.rt = G.rt || {})[id] > nt - 800) return; G.rt[id] = nt; usim({ t: "re", id: id, e: m.e | 0 }); return; }
        if (!p) return; if (m.t === "chat") { if (p.alive || !s.set.ghosts || s.phase === "over" || s.phase === "lobby" || typeof m.x !== "string" || (G.ct = G.ct || {})[id] > nt - 500) return; G.ct[id] = nt; var pv = { t: "chat", n: p.name, x: m.x.replace(/\s+/g, " ").slice(0, 160) }; s.players.forEach(function (x) { if (!x.alive) { if (x.id === G.myId) pryim(pv); else G.hub.send(x.id, pv); } }); return; }
        if (m.t === "heard") {
          if (av.wait && m.step === av.krok && s.step === m.step) av.wait.delete(id);
          return;
        }
        if (speaking(s) && m.t === "pick") return;
        if (m.t === "kin") { // натиснули ще під час репліки: хід завершиться одразу після неї
          if (s.set.auto && (s.phase === "talk" || s.phase === "last") && (s.speaker || s.dead) === id) G.dosyt = s.step; return; }
        if (m.t === "ready" && s.phase === "lobby") { p.ready = !!m.ready; zmina(); return; }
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
  function dumka() {
    var votes = {n:0,c:{},fans:{}};
    Object.values(G.hli || {}).forEach(function(h) {
      if (h.r !== "hl") return;
      votes.n++;
      if (G.s.phase === "lobby") { h.fan = h.d = null; return; }
      if (h.d) votes.c[h.d] = (votes.c[h.d] || 0) + 1;
      if (h.fan) votes.fans[h.fan] = (votes.fans[h.fan] || 0) + 1;
    });
    return votes;
  }
  // ---------- Гра веде сама: голос, паузи й переходи ----------
  var av = { krok: -1, t: 0, min: 0, g: 0 };
  function speaking(s) {
    return s.set.auto && s.phase !== "lobby" && (av.krok !== s.step || !av.open);
  }
  function avto() {
    var s = G && G.s; if (!s || !s.set.auto || !G.hub || $(".che")) return; var nt = Date.now(), ph = s.phase; if (ph === "lobby") { av.krok = -1; av.open = true; G.voiceReady = s.step; return; }
    if (av.krok !== s.step) {
      av.krok = s.step; av.t = nt; av.g = 0;
      var L = TXT.holos(s), zt2 = /^(verdict|vote)$/.test(ph) && s.ev && s.ev.v && s.set.taiem ? vidkrT(s.ev.v) : 0;
      av.wait = new Set(s.players.filter(function (p) { return p.on && (!G.bot || p.id === G.myId); }).map(function (p) { return p.id; }));
      av.open = false; G.voiceReady = null;
      av.deadline = nt + zt2 + 14000 + L.reduce(function (ms, x) { return ms + (typeof x === "number" ? x : 9000); }, 0);
      av.min = zt2 + 1400 + L.reduce(function (ms, x) { return ms + (typeof x === "number" ? x : /^n\d/.test(x) || /^r_/.test(x) ? 900 : 3000); }, 0);
      if (/^n-/.test(ph)) av.min += 2500 + HRA.rnd(3500);
      if (ph === "sleep") av.min = Math.max(av.min, 7200);
      if (ph === "dawn") av.min = Math.max(av.min, 9000);
      if (ph === "verdict") av.min += 1500;
      usim({ t: "hl", step: s.step, k: L, z: zt2, s: { uk: TXT.opovid(s, "uk").say, en: TXT.opovid(s, "en").say } });
      return;
    }
    if (!av.open) {
      var waiting = s.players.some(function (p) { return p.on && av.wait.has(p.id); });
      if (waiting && nt < av.deadline) return;
      av.open = true; G.voiceReady = s.step;
      if (s.timer) s.timer.end = nt + s.timer.dur;
      zmina();
      return;
    }
    if (ph === "over") return; var d = nt - av.t, kin = s.timer && nt > s.timer.end, ok = true;
    if (ph === "deal") ok = s.players.every(function (p) { return p.seen || !p.on; }) || d > 45000; else if (/^(n-|vote)/.test(ph)) ok = HRA.hotovo(s) || kin; else if (ph === "talk" || ph === "last") { var w = HRA.g(s, ph === "last" ? s.dead : s.speaker); ok = kin || G.dosyt === s.step || (w && !w.on && d > 8000); if (G.dosyt === s.step) av.min = Math.min(av.min, 600); }
    if (!ok) { av.g = 0; return; } if (!av.g) av.g = nt; if (d > av.min && nt - av.g > (/^(n-|vote)/.test(ph) ? 1200 : 0)) { HRA.dali(s); zmina(); }
  }
  function vidkrT(V) { var n = Object.keys(V).filter(function (k) { return V[k] !== "0"; }).length; return n ? n * Math.min(720, 5400 / n) + 900 : 0; }
  // Повідомлення, що приходять від столу
  function pryim(m) {
    if (!m || !G) return; if (m.t === "re") ST.re(String(m.id), m.e | 0); else if (m.t === "chat") ST.chat({ n: String(m.n), x: String(m.x) }); else if (m.t === "zast") G.zast = { s: m.s, t: Date.now() };
    else if (m.t === "hl" && Array.isArray(m.k)) { MUZ.prytykh && MUZ.prytykh(true); ZVUK.kinets = function () { MUZ.prytykh && MUZ.prytykh(!!(G && G.duck)); }; ZVUK.skazhy(m.k.filter(function (x) { return typeof x === "number" ? x < 9000 : /^[a-z_0-9]{1,12}$/.test(x); }), m.z | 0, function () { if (m.step != null && G && (G.bot || !G.vyhid)) nadislaty({ t: "heard", step: m.step }); }); if (m.s && ZVUK.caption) m.s[lang] = [ZVUK.caption]; subt(m); }
  }
  // Слова голосу ще й написом: для тих, хто без звуку
  function subt(m) { var w = m.s && m.s[lang], o = $(".sbt"); if (!Array.isArray(w) || !w.length) return; setTimeout(function () { if (!o) { o = el("p", "sbt"); o.setAttribute("role", "status"); root.appendChild(o); } o.hidden = false; o.textContent = w.join(" ").slice(0, 400); o.style.animation = "none"; void o.offsetWidth; o.style.animation = ""; }, m.z | 0); }
  var zt = 0;
  function zmina() {
    if (zt) return; zt = setTimeout(function () {
      zt = 0; var s = G && G.s; if (!s) return; if (s.phase === "lobby") s.players.forEach(function (p, i) { p.n = i + 1; }); s.host.cam = G.md.cam; s.host.mic = G.micOn; s.players.forEach(function (p) { if (p.pid === G.pid) { p.cam = G.md.cam; p.mic = G.micOn; p.on = true; } });
      var ef = Object.keys(G.hli || {}).filter(function (k) { return G.hli[k].r === "ef"; }), dm = s.efir ? dumka() : null, vy = function (id) { var v = HRA.vyd(s, id); if (speaking(s)) ZVUK.waitView(v); if (ef.length) v.efir = ef.map(function (k) { return G.hli[k].peer; }); if (dm && s.phase === "over") v.dum = dm; return v; };
      s.players.forEach(function (p) { if (p.on && p.id !== G.myId) G.hub.send(p.id, { t: "v", v: vy(p.id) }); });
      Object.keys(G.hli || {}).forEach(function (k) { var h = G.hli[k]; if (h.r === "hl") { var mi = { hl: 1, phase: /^(n-|sleep)/.test(s.phase) ? "night" : s.phase, winner: s.phase === "over" ? s.winner : null, day: s.day, night: s.night, d: h.d || null, fan: h.fan || null, scores: dm, p: s.players.map(function (p) { return { id: p.id, n: p.n, name: p.name, alive: p.alive !== false, role: s.phase === "over" ? p.role : undefined }; }) }, j = JSON.stringify(mi); if (h.j === j) return; h.j = j; G.hub.send(k, { t: "v", v: mi }); } else { var v = vy(k); if (dm) v.dum = dm; v.kolir = s.efir && s.efir.kolir; v.scene = s.efir && s.efir.scene; G.hub.send(k, { t: "v", v: v }); } });
      if (G.bot && G.broadcast && s.efir) {
        var preview = vy("studio-preview");
        preview.scene = s.efir.scene; preview.kolir = s.efir.kolir;
        G.broadcast.postMessage(preview);
      }
      // заступник: перший, хто вибув, тримає копію столу на випадок, якщо цей браузер зникне
      var zs = s.set.ghosts && s.phase !== "lobby" && s.phase !== "over" && s.players.filter(function (p) { return !p.alive && p.on && p.role && p.pid !== G.pid; })[0]; if (zs) G.hub.send(zs.id, { t: "zast", s: s }); G.zs = zs ? zs.id : null;
      if (!G.bot) ls("mafia-stil-" + G.code, JSON.stringify({ t: Date.now(), s: s })); onov(vy(G.myId));
    }, 25);
  }
  function krok(fn) { var s = G.s; G.ist.push(JSON.stringify({ s: s })); if (G.ist.length > 40) G.ist.shift(); var e = fn(s); if (e) { toast(T["err_" + e]); G.ist.pop(); } zmina(); }
  function nazad() { var x = G.ist.pop(); if (!x) return; var z = JSON.parse(x).s, s = G.s, on = {}; s.players.forEach(function (p) { on[p.id] = p; }); Object.keys(s).forEach(function (k) { if (k !== "players" && k !== "host" && k !== "step" && k !== "tema") s[k] = z[k]; }); s.step++; z.players.forEach(function (p) { var o = on[p.id]; if (o) ["alive", "role", "out", "seen", "n"].forEach(function (k) { o[k] = p[k]; }); }); if (s.timer) s.timer.end = Date.now() + s.timer.dur; zmina(); }
  function peredaty(id, idu) { closeScript(); // інший гравець стає ведучим
    if (G.bot) { toast(T.probZ); return; }
    var s = G.s, p = HRA.g(s, id); if (!p || !p.on || (s.phase !== "lobby" && p.alive)) return; var z = JSON.parse(JSON.stringify(s)); if (s.phase === "lobby" && !s.set.auto) { z.players = z.players.filter(function (x) { return x.id !== id; }); z.players.push({ id: "p" + ZV.id(4), pid: G.pid, name: s.host.name, alive: true, peer: G.peer.id, on: false }); }
    G.hub.send(id, { t: "become", s: z }); var h = G.hub; G.hub = G.s = G.H = null; if (idu) return; if (G.zamok) { G.zamok(); G.zamok = null; } ls("mafia-stil-" + G.code, null); chekaty(T.connecting); setTimeout(function () { h.close(); setTimeout(zaity, 2500); }, 700);
  }
  // --- я гравець ---
  function zaity() {
    G.kl = new ZV.Klient(G.peer, G.code, function () { return { pid: G.pid, name: G.im, peer: G.peer.id, cam: G.md.cam, mic: G.micOn }; }, {
      link: function (ok) { clearTimeout(G.zt); if (ok) { if ($(".kim") && $(".che")) toast(lang==="en"?"Reconnected":"Зв’язок відновлено"); nechekaty(); if (!$(".kim")) kimEkran(); } else { chekaty(T.lost); if (G.zast && G.v && G.v.ghost) G.zt = setTimeout(zastupnyk, 15000); } },
      wait: function (n) { if ($(".kim")) chekaty(T.lost + (lang==="en"?" · Attempt ":" · Спроба ") + n); else chekaty(n > 1 ? f(T.waitRoom, { c: G.stream ? "••••••" : G.code }) : T.connecting); },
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
    root.innerHTML = '<main class="kim"><header class="up"><div class="ti"><h1></h1><span></span></div><span class="roster"></span><button class="shield" type="button" data-shield></button><span class="tm" hidden></span><button class="inv" type="button" data-inv title="' + T.invite + '">' + T.room + ' <span class="kd">' + G.code + '</span></button></header><section class="stil"><div class="sit"></div></section><nav class="dk"></nav></main>';
    G.tiles = {}; G.son = "";
    $("[data-shield]").onclick = function () {
      if (!G.v) return;
      if (!G.stream) return vykon("str");
      var w = vikno("<h2>" + T.stream + "</h2><p>" + (lang === "en" ? "Show the room code and private game details again?" : "Знову показувати код кімнати й таємні дані гри?") + '</p><button type="button" class="btn ch" data-reveal>' + (lang === "en" ? "Disable protection" : "Вимкнути захист") + "</button>");
      $("[data-reveal]", w.n).onclick = function () { w.zak(); vykon("str"); };
    }; $("[data-inv]").onclick = zaprosyty;
    if (!G.ro) { G.ro = 1; window.addEventListener("resize", function () { rozklad(); }); setInterval(function () { hodynnyk(); scriptTime(); }, 250); document.addEventListener("keydown", function (e) { if (e.repeat || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || document.querySelector(".vk,.shm,.fin,.dl") || !$(".kim") || e.target.closest("input,select,textarea,[contenteditable]")) return;
      if (e.code === "KeyM" && G.md.mic) { e.preventDefault(); $("[data-a=mic]").click(); return; }
      if (/^[0-9]$/.test(e.key) && G.v && G.v.act) { var nn = +e.key || 10, pp = G.v.players.filter(function (p) { return p.n === nn; })[0]; if (pp) { e.preventDefault(); klats(pp.id); } return; }
      if (e.code === "Space" && G.s && (document.activeElement === document.body || !document.activeElement) && !document.querySelector(".vk")) { e.preventDefault(); var b = $("[data-next]"); if (b && !b.disabled) b.click(); } }); }
    if (window.ResizeObserver) { if (G.rob) G.rob.disconnect(); G.rob = new ResizeObserver(function () { requestAnimationFrame(function () { rozklad(); }); }); G.rob.observe($(".sit")); }
    dok(); if (G.v) onov(G.v, 1);
  }
  function mova(l) { lang = l; T = TXT[l]; document.documentElement.lang = l; var pp = location.pathname.replace(/en\/(index\.html)?$/, "").replace(/index\.html$/, "") + (l === "en" ? "en/" : ""); try { history.replaceState(null, "", pp + location.search); } catch (e) {} document.title = T.t; var v = G.v; kimEkran(); if (v) onov(v, 1); }
  function zaprosyty() { if (G.bot) { toast(T.probZ); return; } var u = url(G.code), d = { title: T.t, text: T.shareTxt, url: u }; zapV(u, d); }
  // Запрошення: QR-код для телефона, великий код і посилання. На стрімі код не показуємо
  function zapV(u, d) {
    var kop = function () { return (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast(T.copied); }); };
    if (G.stream) { kop().catch(function () { toast(T.stream); }); return; }
    var w = vikno("<h2>" + T.invite + '</h2><div class="zap">' + QR.svg(u, T.invite) + '<div><p class="zap-k" aria-label="' + G.code + '">' + G.code.replace(/^(...)/, "$1 ") + "</p><p>" + T.nv.inP + '</p></div></div><input class="inp" readonly aria-label="' + T.invite + '" value="' + esc(u) + '"><div class="rw">' + (navigator.share && matchMedia("(pointer: coarse)").matches ? '<button class="btn ch" type="button" data-nad>' + T.nv.inS + '</button><button class="btn" type="button" data-kop>' : '<button class="btn ch" type="button" data-kop>') + T.nv.inC + "</button></div>"), i = w.n.querySelector("input");
    w.n.querySelector("[data-kop]").onclick = function () { kop().catch(function () { i.select(); }); }; var nd = w.n.querySelector("[data-nad]"); if (nd) nd.onclick = function () { navigator.share(d).catch(function () {}); };
  }
  function dok() {
    var d = $(".dk"); if (!d || !G) return; var v = G.v, k = function (c, a, i, t, p) { return '<button type="button" class="kn ' + c + '" data-a="' + a + '" title="' + t + '" aria-label="' + t + '"' + (p != null ? ' aria-pressed="' + p + '"' : "") + ">" + i + "</button>"; }, me = v && v.me;
    var mozhna = !v || v.isHost || (v.players.filter(function (p) { return me && p.id === me.id; })[0] || {}).talk; G.md.a.enabled = !!(G.micOn && mozhna);
    d.innerHTML = k(G.micOn ? (mozhna ? "" : "bl") : "of", "mic", G.micOn ? T.mic : T.micOff, T.mic, G.micOn) + k(G.md.cam ? "" : "of", "cam", G.md.cam ? T.cam : T.camOff, T.cam, G.md.cam) + (me && me.role ? k("", "role", T.role, T.role) : "") + (v && v.phase === "lobby" && me && !G.bot ? k("","ready",lang==="en"?"Ready":"Готовий",lang==="en"?"Ready":"Готовий",v.players.some(function(x){return x.id===me.id && x.ready;})) : "") + k("", "shche", T.shche, T.shche);
    var mic = $("[data-a=mic]", d);
    if (G.md.mic) { mic.title += " (M)"; mic.setAttribute("aria-keyshortcuts", "M"); }
    d.onclick = function (e) {
      var b = e.target.closest("[data-a]"), a = b && b.dataset.a; if (!a) return;
      if (a === "ready") nadislaty({t:"ready",ready:b.getAttribute("aria-pressed")!=="true"});
      if (a === "mic") { if (G.md.mic) { G.micOn = !G.micOn; stanKam(); } else G.md.on("audio").then(function (ok) { G.micOn = ok; stanKam(); if (!ok) toast(T.noCamDev); }); }
      if (a === "cam") { if (G.md.cam) { G.md.off("video"); stanKam(); } else (demo ? (G.md.demo(demo), Promise.resolve(true)) : G.md.on("video")).then(function (ok) { stanKam(); if (!ok) toast(T.noCam); }); }
      if (a === "shche") shche(); else vykon(a);
    };
  }
  // Решта кнопок живе під «Ще», щоб не заважати грі
  function shche() {
    var o = $(".shm"); if (o) { o.remove(); return; } var r = function (a, t, p) { return '<button type="button" data-a="' + a + '"' + (p != null ? ' aria-pressed="' + !!p + '"' : "") + "><span>" + t + "</span>" + (p != null ? "<em>" + (p ? T.uv : T.vym) + "</em>" : "") + "</button>"; }; o = el("div", "shm", (/^(talk|vote|verdict|dawn|last|over|lobby)$/.test(G.v ? G.v.phase : "") ? r("rea", T.rea) : "") + (G.v && G.v.me && !G.stream ? r("notes",lang==="en"?"Private notes":"Мій блокнот") : "") + r("inv", T.invite) + r("snd", T.zvuk) + (G.s ? r("efir", T.efB) : "") + r("set", T.settings) + (document.fullscreenEnabled ? r("ful", T.full1) : "") + r("mov", T.mova) + r("out", T.leave)); $(".kim").appendChild(o); $("button", o).focus();
    o.onclick = function (e) { var b = e.target.closest("[data-a]"); if (!b) return; var a = b.dataset.a; o.remove(); vykon(a); if (/^$/.test(a)) shche(); }; o.onkeydown = function (e) { if (e.key === "Escape") { o.remove(); $("[data-a=shche]").focus(); } };
    setTimeout(function () { document.addEventListener("pointerdown", function z(e) { if (o.contains(e.target)) return; document.removeEventListener("pointerdown", z); if (!e.target.closest("[data-a=shche]")) o.remove(); }); }, 0);
  }
  function vykon(a) {
      if (a === "rea") ST.reaktsii(); if (a === "inv") zaprosyty(); if (a === "mov") mova(lang === "en" ? "uk" : "en"); if (a === "efir") efirVikno();
      if (a === "notes" && !G.stream) STUDIO.notes(G,vikno,esc);
      if (a === "snd") zvukVikno(); if (a === "str") { G.stream = !G.stream; G.strOk = null; ls("mafia-stream", G.stream ? "1" : "0"); toast(T.stream + (G.stream ? " ✓" : " ✕")); onov(G.v, 1); }
      if (a === "ful") document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function () {});
      if (a === "role") karta(true); if (a === "set") prystroi(); if (a === "out") { var w = vikno("<h2>" + (G.s ? T.leaveHost : T.leaveQ) + '</h2><div class="rw"><button class="btn" type="button" data-go>' + T.leave + "</button></div>"); w.n.querySelector("[data-go]").onclick = function () { if (G.s && G.zs && !G.bot) peredaty(G.zs, true); if (G.kl) G.kl.send({ t: "bye" }); ls("mafia-stil-" + G.code, null); setTimeout(vyity, 600); }; }
  }
  // Посилання для трансляції й для глядачів
  function efirVikno() {
    var s = G.s; if (!s.efir) { s.efir = { ef: ZV.id(5), hl: ZV.id(5), kolir: "" }; zmina(); } var b = BAZA + (lang === "en" ? "en/" : "") + "?", ps = q.get("ps") ? "&ps=" + q.get("ps") : "", u1 = new URL(b + "efir=" + G.code + "." + s.efir.ef + ps, location.href).href, u2 = new URL(b + "hliad=" + G.code + "." + s.efir.hl + ps, location.href).href, n = dumka().n, ry = function (t, p, u, i) { return "<h3>" + t + "</h3><p>" + p + '</p><div class="ry"><input class="inp" readonly value="' + esc(u) + '" aria-label="' + t + '"><button class="btn sm" type="button" data-c="' + i + '">' + T.efC + "</button></div>"; };
    var en = lang === "en";
    if (G.bot && !G.broadcast) {
      G.broadcast = new BroadcastChannel("mafia-demo-"+s.efir.ef);
      G.broadcast.onmessage = function(e){if(e.data==="ready") zmina();};
    }
    var scenes = [["grid",en?"Table":"Увесь стіл"],["speaker",en?"Current speaker":"Промовець"],["intro",en?"Opening":"Заставка"],["break",en?"Break":"Перерва"]].concat(s.players.map(function(p){return [p.id,p.n+". "+p.name];}));
    var controls = '<label class="scene-select">'+(en?"Director · Scene":"Режисерський пульт · Сцена")+'<select class="inp" data-scene>'+scenes.map(function(x){return '<option value="'+esc(x[0])+'">'+esc(x[1])+'</option>';}).join("")+'</select></label>';
    var links = G.bot ? '<p>'+(en?"Local rehearsal · No live broadcast":"Локальна репетиція без виходу в ефір")+'</p>' : '<p>'+T.efP+'</p>'+ry(T.ef1,T.ef1p,u1,0)+ry(T.ef2,T.ef2p,u2,1);
    var w = vikno("<h2>" + T.efB + "</h2>" + controls + '<a class="btn" target="_blank" rel="noopener" href="'+esc(u1)+'">'+(en?"Open 16:9 preview":"Переглянути ефір 16:9")+'</a>' + links + '<label class="ry kl2"><span>' + T.efK + '</span><input type="color" value="' + (s.efir.kolir || "#b3202b") + '"></label><p>' + f(T.efN, { n: n }) + '</p><button class="btn" type="button" data-ze>' + T.efZ + "</button>");
    var sc = w.n.querySelector("[data-scene]");
    sc.value = s.efir.scene || "grid";
    sc.onchange = function(){ if (s.efir) {s.efir.scene=sc.value; zmina();} };
    w.n.addEventListener("click", function (e) { var c = e.target.dataset.c; if (c != null) { var u = [u1, u2][c]; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast(T.copied); }, function () { w.n.querySelectorAll("input")[c].select(); }); } if ("ze" in e.target.dataset) { if(G.broadcast){G.broadcast.postMessage(null);G.broadcast.close();G.broadcast=null;} s.efir = null; Object.keys(G.hli).forEach(function (k) { if (G.hli[k].r !== "k") { delete G.hli[k]; G.hub.kick(k); } }); zmina(); w.zak(); } }); w.n.querySelector("[type=color]").onchange = function () { s.efir.kolir = /^#[0-9a-f]{6}$/i.test(this.value) ? this.value : ""; zmina(); };
  }
  function prystroi() {
    G.md.devices().then(function (L) {
      var o = function (kd, t) { var z = t.getSettings ? t.getSettings().deviceId : ""; return L.filter(function (d) { return d.kind === kd && d.deviceId; }).map(function (d, i) { return '<option value="' + esc(d.deviceId) + '"' + (d.deviceId === z ? " selected" : "") + ">" + esc(d.label || i + 1) + "</option>"; }).join(""); };
      var w = vikno("<h2>" + T.settings + '</h2><label class="fld">' + T.camera + '<select class="inp" data-v>' + o("videoinput", G.md.v) + '</select></label><label class="fld">' + T.micro + '<select class="inp" data-m>' + o("audioinput", G.md.a) + '</select></label>' + huchH() + (matchMedia("(pointer: fine)").matches ? '<div class="klv"><b>' + T.nv.klT + "</b>" + T.nv.kl.map(function (x) { return "<span><kbd>" + x[0] + "</kbd>" + x[1] + "</span>"; }).join("") + "</div>" : "")); huchP(w.n);
      w.n.querySelector("[data-v]").onchange = function () { G.md.on("video", this.value).then(stanKam); }; w.n.querySelector("[data-m]").onchange = function () { G.md.on("audio", this.value).then(function () { G.micOn = true; stanKam(); }); };
    });
  }
  function potik(peer, s) { if (s) G.streams[peer] = s; else delete G.streams[peer]; if (G.v) plytky(); }

  // ---------- Плитки ----------
  function plytky() {
    var v = G.v, sit = $(".sit"); if (!v || !sit) return; var L = [], nichV = /^(night|sleep|n-)/.test(v.phase), my = v.isHost ? v.host.id : v.me && v.me.id, act = v.act, jem = {};
    if (v.host && !v.players.some(function (p) { return p.vede; })) L.push({ id: v.host.id, name: v.host.name, n: "", peer: v.host.peer, cam: v.host.cam, mic: v.host.mic, on: v.host.on, alive: true, talk: true, host: 1 });
    // доки голоси не відкрито, не видаємо, кого вигнали
    var taino = tajemno(v); L = L.concat(v.players.map(function (p) { return taino && v.ev.out === p.id ? Object.assign({}, p, { alive: true, role: v.isHost || v.ghost ? p.role : null }) : p; }));
    L.forEach(function (p) {
      jem[p.id] = 1; var t = G.tiles[p.id], ya = p.id === my || p.peer === G.peer.id;
      if (!t) { t = G.tiles[p.id] = el("div", "pl", '<b class="nom"></b><video playsinline autoplay></video><div class="ai"></div><div class="nm"><i></i><span></span><small></small></div>'); t.dataset.id = p.id; t.vid = $("video", t); t.vid.muted = true; t.vid.volume = Math.min(1, HUCH.g("hravci")); t.onclick = function () { klats(p.id); }; t.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klats(p.id); } }; sit.appendChild(t); }
      t.p = p; var s = ya ? G.md.stream : G.streams[p.peer];
      if (ya) { if (t.tr !== G.md.v) { t.tr = G.md.v; t.vid.srcObject = new MediaStream([G.md.v]); hrai(t.vid); } } else if (t.s !== s) { t.s = s; t.vid.srcObject = s || null; if (s) hrai(t.vid); }
      var m = ya || !s || !!G.bot || !p.talk || !p.mic || !!G.tysha; if (t.vid.muted !== m) { t.vid.muted = m; if (!m) hrai(t.vid); }
      var camOk = (ya ? G.md.cam : p.cam) && (ya || (s && p.on)), can = act && act.k.indexOf(p.id) >= 0 && !zakryto(act), so = act && (G.so === p.id && G.soS === v.step ? p.id : act.soft) === p.id && !(act.done && act.done === p.id), ok = act && act.done === p.id, vede = p.host || p.vede;
      var nv = t.classList.contains("nov"); t.className = "pl" + (nv ? " nov" : "") + (camOk ? " v" : "") + (ya ? " ya" : "") + (p.host ? " hst0" : "") + (p.alive ? "" : " dead") + (can ? " can" : act && !ok && !p.host ? " ne" : "") + (so && can ? " so" : "") + (ok ? " ok" : "") + (v.vyst && v.vyst.indexOf(p.id) >= 0 ? " vst" : "") + ((v.phase === "talk" || v.phase === "last") && v.speaker === p.id ? " slo" : "");
      ST.zamerzly(t, nichV && !v.isHost && !ya && !G.bot);
      if (can) { t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", T.confirm + ": " + p.name); } else { t.removeAttribute("tabindex"); t.removeAttribute("role"); t.removeAttribute("aria-label"); }
      // підпис: номер, ім'я, а праворуч стан або роль
      var r = p.role && !(G.stream && v.phase !== "over") && !(ya && v.phase !== "over" && p.alive) ? p.role : null, moi = p.host && p.name === T.host, mk = !(ya ? G.micOn : p.mic), st = [];
      if (v.phase==="lobby" && p.ready) st.push("✓"); if (!p.alive) st.push(T.vybuv); if (r) st.push(T.roli[r][0]); if (p.alive && !r) { if (!p.on) st.push(T.offline); else if (!camOk && (ya ? G.md.cam : p.cam)) st.push(T.connVid); else if (v.isHost && v.phase === "deal" && !p.host) { if (p.seen) st.push("✓"); } else if (v.phase === "vote" && v.aim && v.aim[p.id]) st.push("✓"); else if (mk) st.push(T.bezMic); } if (p.foul && p.alive) st.push(f(T.foulN, { n: p.foul }));
      txt($(".nom", t), p.host ? T.host : p.n); txt($(".nm i", t), p.n); txt($(".nm span", t), (moi ? "" : p.name) + (ya ? " (" + T.you + ")" : "") + (vede && !moi ? ", " + T.host.toLowerCase() : "")); txt($(".nm small", t), st.join(", "));
      // хто в кого цілиться, голоси
      var C = 0, I2 = [], kO = v.blok === p.id || (act && act.t === "cat" && act.done === p.id); if (v.aim) Object.keys(v.aim).forEach(function (k) { if (v.aim[k] === p.id) { C++; I2.push(imia(k)); } }); if (v.soft) Object.keys(v.soft).forEach(function (k) { if (v.soft[k] === p.id && k !== my) I2.push(imia(k) + "?"); }); if (kO) I2.push(T.roli.cat[0]);
      if (v.phase !== "vote") C = 0; if (G.hol) C = G.hol[p.id] || 0; else if (v.phase === "verdict" && v.ev && v.ev.c) C = v.ev.c[p.id] || 0;
      if (G.stream && /^(n-|night|sleep)/.test(v.phase)) I2 = [];
      var ai = (I2.length ? "<span>" + esc(I2.join(", ")) + "</span>" : "") + (C ? "<b>" + C + "</b>" : ""), A = $(".ai", t); if (A.dataset.h !== ai) { A.innerHTML = ai; A.dataset.h = ai; }
      var cf = $(".cf", t); if (so && can) { if (!cf) t.appendChild(el("div", "cf", T.sure2)); } else if (cf) cf.remove();
      var rz = $(".rz", t), R = !v.isHost && v.res && v.res.target === p.id ? v.res : null; if (rz && !R) rz.remove(); if (R && !rz) { t.appendChild(el("div", "rz" + (R.ok ? " tak" : ""), "<span>" + T["r_" + R.t + (R.ok ? 1 : 0)] + "</span>")); Zv.play(R.ok ? "yes" : "no"); }
    });
    // вільні місця
    var pust = v.phase === "lobby" ? Math.max(0, Math.min(HRA.MAX - v.players.length, Math.max(1, 4 - v.players.length))) : 0;
    for (var i = 0; i < 6; i++) { var k = "e" + i, e = G.tiles[k]; if (i < pust) { jem[k] = 1; if (!e) { e = G.tiles[k] = el("button", "pl emp", "<span>" + T.empty + "</span><u>" + T.invite + "</u>"); e.type = "button"; e.onclick = zaprosyty; sit.appendChild(e); } } }
    Object.keys(G.tiles).forEach(function (k) { if (!jem[k]) { if (G.tiles[k].vid) G.tiles[k].vid.srcObject = null; G.tiles[k].remove(); delete G.tiles[k]; } });
    G.por = L.map(function (p) { return p.id; }); for (i = 0; i < pust; i++) G.por.push("e" + i); rozklad();
  }
  function txt(n, t) { t = String(t); if (n.textContent !== t) n.textContent = t; }
  function tajemno(v) { return v.phase === "verdict" && v.ev && v.ev.v && v.set.taiem && G.vidkr !== v.step && !MIASTO.tykho(); }
  function imia(id) { var p = G.v.players.filter(function (x) { return x.id === id; })[0]; return p ? p.name : ""; }
  // Браузер не пускає звук до першого дотику: показуємо відео без звуку й просимо натиснути «OK»
  function hrai(v) {
    var p = v.play(); if (p && p.catch) p.catch(function (e) {
      if (e.name !== "NotAllowedError" || v.muted) return; v.muted = true; v.play().catch(function () {}); if (G.tysha) return; G.tysha = true;
      var b = el("div", "dii sn", "<span>" + T.soundAsk + '</span><button class="btn" type="button">OK</button>'); $(".stil").appendChild(b);
      document.addEventListener("click", function ok() { document.removeEventListener("click", ok, true); G.tysha = false; b.remove(); G.md.ac.resume(); plytky(); dija(); }, true); dija();
    });
  }
  // Рівна сітка: усі віконця однакові
  function rozklad() {
    var sit = $(".sit"); if (!sit || !G.por) return; var W = sit.clientWidth, H = sit.clientHeight; if (!W || !H) return; var P = ST.sitka(G.por, W, H);
    Object.keys(P).forEach(function (k) { var t = G.tiles[k], p = P[k]; if (!t) return; if (!t.pos) { t.style.setProperty("--seat", Math.max(0, G.por.indexOf(k))); t.classList.add("nov"); t.style.transition = "none"; requestAnimationFrame(function () { requestAnimationFrame(function () { t.style.transition = ""; }); }); } t.pos = p; t.style.transform = "translate(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px)"; t.style.width = p[2].toFixed(1) + "px"; t.style.height = p[3].toFixed(1) + "px"; t.style.setProperty("--w", p[2].toFixed(0) + "px"); });
  }
  function rivni() { if (!G || !G.v || !$(".sit")) return; var L = G.mesh.levels(); STUDIO.highlight(G,L); Object.keys(G.tiles).forEach(function (k) { var t = G.tiles[k]; if (t.p) var l = t.p.talk && t.p.mic ? L[t.p.peer] || 0 : 0; t.classList.toggle("hov", l > 9); if (l > 9 || t.riv) { t.riv = l > 9; t.style.setProperty("--lv", Math.min(1, l / 60).toFixed(2)); } }); }
  function zakryto(a) { return (a.t === "cop" || a.t === "don" || a.t === "zhur") && !!a.done; }
  function vybir(id, hard) { var v = G.v, a = v && v.act; if (!a || a.k.indexOf(id) < 0 || zakryto(a)) return; G.so = hard ? null : id; G.soS = v.step; nadislaty({ t: "pick", id: id, hard: !!hard, step: v.step }); plytky(); dija(); ST.onov(G.v, G.v); }
  function klats(id) {
    var v = G.v, a = v && v.act; if (!a || a.k.indexOf(id) < 0 || zakryto(a)) return; if (a.done === id) return;
    var tv = G.so === id && G.soS === v.step; Zv.play(tv ? "pick" : "aim"); vybir(id, tv);
  }

  // ---------- Оновлення екрана ----------
  function onov(v, znovu) {
    var st = G.v || {}; G.v = v; if (!$(".kim")) return; if (st.step !== v.step) G.so = null; G.end = v.left != null ? Date.now() + v.left : null; G.pik = G.end && v.left > 4000;
    if (G.mesh) { G.mesh.sync((v.host ? [v.host.peer] : []).concat(v.players.filter(function (p) { return p.on; }).map(function (p) { return p.peer; })).concat(v.efir || [])); var sl = v.phase === "talk" || v.phase === "last"; G.mesh.speak(v.isHost || !!(v.me && v.speaker === v.me.id && sl), false); G.mesh.komu(/^(night|sleep|n-)/.test(v.phase) && !v.isHost ? (v.host ? [v.host.peer] : []) : null); }
    if (v.efir) G.mesh.efir = v.efir; var nich = /^(night|sleep|n-)/.test(v.phase), kim = $(".kim"); kim.className = "kim" + (v.auto || (G.bot && !v.isHost) ? " sub" : "") + (nich ? " nich" : "") + (panelTreba(v) ? " ho" : "");
    var n2 = imia(v.speaker), ti = v.phase === "lobby" ? T.lobbyT : v.phase === "deal" ? T.deal : nich ? f(T.night, { n: v.night }) : v.phase === "dawn" ? T.morning : v.phase === "over" ? vyhr(v) : f(T.day, { n: v.day });
    var pi = v.phase === "lobby" ? (v.isHost || v.ker ? T.lobbyH : T.lobbyP) : v.phase === "talk" ? (v.speaker ? f(T.speaks, { n: n2 }) : T.freeTalk) : v.phase === "vote" ? (v.revote ? T.revote : T.vote) : v.phase === "verdict" ? T.verdict : v.phase === "last" ? T.last + ": " + imia(v.dead) : "";
    kim.dataset.phase = v.phase;
    if (st.phase !== v.phase && !MIASTO.tykho()) {
      $(".up .ti").animate([{opacity:0,translate:"0 10px"},{opacity:1,translate:"0 0"}],{duration:460,easing:"cubic-bezier(.2,.8,.2,1)"});
    }
    $(".up h1").textContent = ti; $(".up .ti span").textContent = pi; $(".kd").textContent = G.stream ? "••••••" : G.code;
    var shield = $(".shield"), count = $(".roster"), lobby = v.phase === "lobby";
    shield.setAttribute("aria-pressed", String(!!G.stream));
    shield.setAttribute("aria-label", T.stream);
    shield.title = T.stream;
    shield.textContent = (lang === "en" ? "Stream" : "Стрім") + (G.stream ? " ✓" : "");
    count.textContent = (lang === "en" ? (lobby ? "Online" : "Alive") : (lobby ? "На зв’язку" : "У грі")) + " " +
      v.players.filter(function (p) { return lobby ? p.on : p.alive; }).length + "/" + v.players.length;
    muzyka(v.phase); plytky(); dok(); dija(); if (panelTreba(v)) panel(); else { closeScript(); if ($(".pv")) $(".pv").remove(); } hodynnyk(); nichEkran(v, st, znovu); ST.onov(v, st); var ez = $(".efz"); if (v.efir && v.efir.length && !ez) $(".up").insertBefore(el("span", "efz", T.efT), $(".tm")); else if (ez && !(v.efir && v.efir.length)) ez.remove();
    if (st.step !== v.step || znovu) podii(v, st, znovu); klych(v);
  }
  // Удень кличемо: вібрація й позначка у вкладці. Уночі мовчимо, щоб не видати роль
  function klych(v) {
    var mii = v.me && ((v.act && !v.act.done && v.phase === "vote") || (v.speaker === v.me.id && v.phase === "talk") || (v.phase === "last" && v.dead === v.me.id));
    document.title = mii ? "● " + T.nv.vashH : G.bot ? T.probT : T.t; var kl = mii ? v.step : null; if (mii && G.kly !== kl && navigator.vibrate && !HUCH.ni && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate([70, 60, 70]); } catch (e) {} G.kly = kl;
  }
  function vyhr(v) { return v.winner === "town" ? T.winT : v.winner === "man" ? T.winMan : T.winM; }
  function panelTreba(v) { return v.isHost || (v.ker && G.s && v.phase === "lobby"); }
  function hodynnyk() { var t = $(".tm"); if (!t || !G) return;
    if (!G.end) { t.hidden = true; G.duration = 0; return; } var s = Math.max(0, Math.ceil((G.end - Date.now()) / 1000)); if (G.timerStep !== G.v.step || !G.duration || G.duration < s) {
      G.timerStep = G.v.step;
      G.duration = Math.max(1, s);
    }
    t.style.setProperty("--remaining", (100 * s / G.duration) + "%");
    t.hidden = false; t.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); t.classList.toggle("malo", s <= 5); ST.chas(s); if (!s && G.pik) { G.pik = false; Zv.play("time"); } }
  function dija() {
    var v = G.v, s = $(".stil"), o = $(".dii:not(.sn)"), h = ""; if (!s) return; var a = v.act;
    if (a) { var d = a.done; h = zakryto(a) ? "" : d === "0" ? T.abstained : d ? T.picked + ": " + esc(imia(d)) : T["a_" + a.t]; if (a.t === "kill" && d && v.aim && Object.keys(v.aim).some(function (x) { return v.aim[x] !== d; })) h = T.mafDiff; if (a.t === "vyst") h = T.yourTurn + ". " + (d ? T.picked + ": " + esc(imia(d)) : T.a_vyst) + kinKn(); if (a.t === "vote" && d !== "0") h += ' <button class="btn" type="button" data-ab>' + T.abstain + "</button>"; }
    else if (v.phase === "n-mafia" && v.me && v.me.alive) h = T.meet; else if (v.ghost && v.phase !== "over") { h = /^(n-|sleep)/.test(v.phase) ? f(T.watch, { n: v.night }) : T.ghost; } else if (v.phase === "talk" && v.me && v.speaker === v.me.id) { h = T.yourTurn + kinKn(); } else if (v.phase === "last" && v.me && v.dead === v.me.id && v.auto) { h = T.last + kinKn(); } else if (v.vyst && v.phase === "talk") { h = v.vyst.length ? f(T.vystN, { n: v.vyst.map(imia).map(esc).join(", ") }) : T.vystNo; }
    var sit = $(".sit"), vg = innerWidth > 900, ti = $(".up .ti"), pid = (h && !vg) || $(".dii.sn") ? "3.6rem" : "0"; if (sit.style.top !== pid) { sit.style.top = pid; rozklad(); } ti.classList.toggle("zd", !!h && vg); if (o && vg !== (o.parentNode === ti)) { o.remove(); o = null; } if (!h) { if (o) o.remove(); return; } if (!o) { o = el("div", "dii"); o.setAttribute("role", "status"); (vg ? ti : s).appendChild(o); } if (o.dataset.h !== h) { o.innerHTML = "<span>" + h + "</span>"; var b = $("button", o); if (b) { o.appendChild(b); b.onclick = function () { if ("kin" in b.dataset) { nadislaty({ t: "kin" }); b.disabled = true; } else nadislaty({ t: "pick", id: "0", hard: true, step: G.v.step }); }; } o.dataset.h = h; }
  }
  function kinKn() { return G.v.auto ? ' <button class="btn" type="button" data-kin>' + T.kinec + "</button>" : ""; }
  // Місто засинає: екран гасне, і під ним справді нічого не видно
  function nichEkran(v, st, znovu) {
    var sp = v.phase === "night" || v.phase === "sleep", str = G.stream && !sp && v.act && /^(kill|don|cop|doc|cat|adv|man|zhur)$/.test(v.act.t) && G.strOk !== v.step, tr = sp ? "son" : str ? "str" : "", sit = $(".sit"), ranok = (v.phase === "dawn" || v.phase === "over") && /^(n-|sleep|night)/.test(st.phase || "") && !znovu; if (!znovu && G.son === tr && !ranok) return; G.son = tr; clearTimeout(G.t1); clearTimeout(G.t2); var s = $(".son:not(.ide)");
    function ide() { var x = $(".son:not(.ide)"); sit.style.visibility = ""; if (x) { x.classList.add("ide"); setTimeout(function () { x.remove(); }, 700); } }
    if (!tr && !ranok) { if (s && !znovu) Zv.play("eyes"); ide(); return; }
    if (!s) { s = el("div", "son", DON + '<div class="tx"></div>'); if (v.isHost) { s.classList.add("u"); $(".stil").appendChild(s); } else root.appendChild(s); }
    var tx = $(".tx", s), slovo = function (h, p) { tx.innerHTML = "<h2>" + h + "</h2>" + (p ? "<p>" + p + "</p>" : ""); };
    if (ranok && s.querySelector(".cityscape")) s.querySelector(".cityscape").remove();
    STUDIO.skyline(s,ranok ? "dawn" : "night");
    if (ranok) { slovo(T.morning); Zv.play("wake"); G.t1 = setTimeout(ide, MIASTO.tykho() ? 900 : 3000); return; }
    G.t1 = setTimeout(function () { sit.style.visibility = "hidden"; }, str ? 0 : 700);
    if (str) { tx.innerHTML = "<h2>" + T.strN + '</h2><button class="btn ch" type="button">' + T.strB + "</button>"; $("button", tx).onclick = function () { G.strOk = G.v.step; onov(G.v); }; return; }
    if (v.phase === "sleep" && !znovu) { slovo(T.asleep, T.asleep2); Zv.play("sleep"); if (!v.isHost) G.t2 = setTimeout(function () { if (G.son) slovo(T.sleeping, T.sleepT); }, 8000); } else slovo(T.sleeping, T.sleepT);
  }
  function oholos(h, p, ms, victim) { var step = G.v.step; setTimeout(function () { if (!G.v || step !== G.v.step) return; var s = $(".stil"); if (!s) return; var o = $(".zvs"); if (o) o.remove(); var z = el("div", "zvs", "<div><h2>" + h + "</h2>" + (p ? "<p>" + p + "</p>" : "") + "</div>"); if (victim) {
      var player = G.v.players.find(function(x){return x.id===victim;});
      if(player) {
        var face = el("div","farewell");
        if(player.role && G.v.set.reveal && !G.stream) {
          var image = el("img"); image.src=BAZA+"img/foto/rol-"+player.role+".webp"; image.alt=""; face.append(image);
        } else face.textContent = "№ "+player.n;
        z.firstElementChild.prepend(face);
      }
    }
    z.setAttribute("role", "status"); s.appendChild(z); setTimeout(function () { z.remove(); }, 3800); }, ms || 0); }
  function podii(v, st, znovu) {
    if (!znovu && st.step !== v.step) {
      STUDIO.fx(v.phase);
      if (v.phase === "deal") {
        STUDIO.deal(root);
        try { sessionStorage.removeItem("mafia-notes-"+G.code); } catch (_) {}
      }
    }
    var dl = $(".dl"), fin = $(".fin"); if (dl && v.phase !== "deal") znyk(dl); if (fin && v.phase !== "over") znyk(fin); if (v.phase === "deal" && v.me && !v.me.seen && !dl && (!znovu || !st.phase)) karta(false); if (v.phase === "over") finish(v, znovu); if (znovu || st.phase === v.phase && v.phase !== "vote" && v.phase !== "talk") { if (tajemno(v)) { G.vidkr = v.step; plytky(); } return; }
    var r = function (id) { var p = v.players.filter(function (x) { return x.id === id; })[0]; return !G.stream && p && p.role && !p.alive && v.set.reveal ? f(T.wasRole, { r: T.roli[p.role][0] }) : ""; };
    if (v.phase === "deal") { ST.chatStart(); ZVUK.zavant(["zheton", "dzvin"]); }
    if (v.phase === "dawn" && v.ev) { if (v.ev.killed) { oholos(esc(v.ev.killed2 ? f(T.killed2, { n: imia(v.ev.killed), m: imia(v.ev.killed2) }) : f(T.killed, { n: imia(v.ev.killed) })), v.ev.killed2 ? "" : r(v.ev.killed), 3400, v.ev.killed); setTimeout(function () { ZVUK.hrai("dzvin", { v: .7 }); }, 3400); } else oholos(T.quiet, T.quietT, 3400); }
    var vk = /^(vote|verdict)$/.test(v.phase) && v.ev && v.ev.v && v.set.taiem;
    if (vk) { ST.rozkryttia(v.ev, function () { if (G.v && G.v.step === v.step) { G.vidkr = v.step; plytky(); pidsumok(); } }); } else if (v.phase === "vote" || v.phase === "verdict") pidsumok();
    function pidsumok() {
    if (v.phase === "vote") { oholos(v.revote ? T.revote : T.vote, v.revote ? v.revote.map(imia).map(esc).join(", ") : ""); Zv.play("vote"); }
    if (v.phase === "verdict" && v.ev) { if (v.ev.out) { oholos(T.outV + " " + esc(imia(v.ev.out)), r(v.ev.out), 0, v.ev.out); ZVUK.hrai("dzvin", { v: .7 }); } else oholos(v.ev.novo ? T.novo : T.noneV, v.ev.novo ? T.novoT : T.noneVT); } }
    if (v.phase === "talk" && v.me && v.speaker === v.me.id) Zv.play("eyes");
  }
  // Слово, що підіймається літера за літерою
  function litery(t) { var i = 0; return t.split(" ").map(function (w) { return '<span class="lt" aria-hidden="true">' + [].map.call(w, function (c) { return '<i style="--i:' + i++ + '">' + c + "</i>"; }).join("") + "</span>"; }).join(" "); }
  // ---------- Роль ----------
  function karta(znov) {
    var o = $(".dl"); if (o) o.remove(); var v = G.v, r = v.me.role, d = el("div", "dl"); d.tabIndex = -1; Zv.play("deal"); root.appendChild(d); d.setAttribute("role", "dialog"); d.setAttribute("aria-label", T.yourRole);
    function vidkr() {
      if (!T.roli[r]) { d.remove(); return; }
      var en = lang === "en";
      var team = HRA.MAF[r] ? (en ? "Mafia" : "За мафію") : r === "man" ? (en ? "Solo" : "Сам за себе") : (en ? "Town" : "За місто");
      d.innerHTML = '<section class="identity"><div class="portrait"><img src="' + BAZA + "img/foto/rol-" + r +
        '.webp" alt=""><span>' + team + '</span></div><div class="mission"><p>' + T.yourRole +
        '</p><h2 aria-label="' + T.roli[r][0] + '">' + litery(T.roli[r][0]) + '</h2><p class="op">' + T.roli[r][1] +
        '</p><button class="btn ch" type="button" data-ok>' + (znov ? T.close : T.gotIt) + "</button></div></section>";
      STUDIO.role(d,r);
      $("[data-ok]", d).onclick = function () {
        d.replaceChildren();
        if (znov) return znyk(d);
        d.appendChild(el("div", "chek", '<div aria-hidden="true"><i class="ks"></i><i class="ks"></i><i class="ks"></i></div><p role="status">' + T.waitOthers + "</p>"));
        nadislaty({ t: "seen" });
      };
      $("[data-ok]", d).focus({preventScroll:true});
    }
    if (G.stream) { d.innerHTML = "<h2>" + T.strR + '</h2><button class="btn ch" type="button">' + T.strB + "</button>"; $("button", d).onclick = vidkr; $("button", d).focus(); } else vidkr();
  }
  // ---------- Кінець партії ----------
  function finish(v, znovu) {
    var o = $(".fin"); if (o) o.remove(); setTimeout(function () {
      if (!G.v || G.v.phase !== "over" || $(".fin")) return; var m = v.winner === "town", L = (v.kto || []).map(function (k) { var p = v.players.filter(function (x) { return x.id === k.id; })[0] || {}, hr = v.winner === "man" ? k.role === "man" : v.winner === "mafia" ? HRA.MAF[k.role] : !HRA.MAF[k.role] && k.role !== "man"; return '<li class="' + (hr ? "" : "ds") + '"><i>' + (p.n || "") + "</i><b>" + esc(k.name) + (v.me && v.me.id === k.id ? " (" + T.you + ")" : "") + "</b><span>" + T.roli[k.role][0] + "</span></li>"; }).join(""), n = el("div", "fin", "<div><h2>" + vyhr(v) + "</h2><p>" + (m ? T.winTt : v.winner === "man" ? T.winManT : T.winMt) + dumZ(v) + '</p><div class="rw">' + (v.isHost || v.ker ? '<button class="btn ch" type="button" data-ag>' + T.again + "</button>" : '<button class="btn ch" type="button" data-hr>' + T.doHr + "</button>") + '<button class="btn" type="button" data-out>' + T.leave + '</button></div><p class="dr"><button type="button" data-st>' + T.story + "</button>" + (v.isHost || v.ker ? '<button type="button" data-hr>' + T.doHr + "</button>" : "") + (CFG.donat ? '<button type="button" data-donat>' + T.donate + "</button>" : "") + "</p></div><ol>" + L + "</ol>");
      STUDIO.finale(n,v,vyhr(v),esc);
      n.firstElementChild.appendChild(el("p", "credit", T.by));
      n.dataset.w = v.winner; $(".stil").appendChild(n); if (!znovu) STUDIO.doshch(n, v.winner); if (v.isHost || v.ker) $("[data-ag]", n).onclick = function () { krok(function (s) { return HRA.dali(s); }); }; $("[data-hr]", n).onclick = function () { n.remove(); }; $("[data-out]", n).onclick = function () { vykon("out"); }; $("[data-st]", n).onclick = istoriia; if (!znovu) MUZ.akord(m ? "misto" : "mafiia");
    }, znovu ? 0 : 400);
  }
  function dumZ(v) { var c = v.dum && v.dum.c, k = c && Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0]; return k ? ". " + esc(f(T.hlF, { x: imia(k) })) : ""; }
  function istoriia() { var v = G.v, h = (v.log || []).map(function (x) { var k = x.t === "night" ? T.l_night : x.t === "vote" ? T.l_vote : x.t === "saved" ? T.l_saved : x.t === "miss" ? T.l_miss : x.t === "cat" ? T.l_cat : x.t === "kick" ? T.l_kick : x.t === "man" ? T.l_man : x.t === "adv" ? T.l_adv : x.t === "zhur" ? T["l_zhur" + (x.ok ? 1 : 0)] : x.t === "cop" || x.t === "don" ? T["l_" + x.t + (x.ok ? 1 : 0)] : ""; return k ? "<li>" + esc(f(k, { n: x.n, d: x.d, x: imia(x.id) })) + "</li>" : ""; }).join(""); vikno("<h2>" + T.story + "</h2><ol>" + h + '</ol>' + (CFG.donat ? "<p>" + T.support + '</p><div class="rw"><button class="btn sm" type="button" data-donat>' + T.donate + "</button></div>" : "")); }

  // ---------- Панель ведучого ----------
  // Окреме вікно отримує лише поточний сценарій. У мережу його не надсилаємо.
  var prompter = null;
  function closeScript() {
    if (prompter && !prompter.closed) prompter.close();
    prompter = null;
  }
  window.addEventListener("pagehide", closeScript);
  function scriptDocument() {
    if (!prompter || prompter.closed) return null;
    try {
      return prompter.location.href === "about:blank" ? prompter.document : null;
    } catch (_) { return null; }
  }
  function openScript() {
    if (!G.s || G.s.set.auto) return;
    if (scriptDocument()) { prompter.focus(); return; }
    prompter = window.open("", "_blank", "popup,width=570,height=740,resizable=yes,scrollbars=yes");
    var doc = scriptDocument();
    if (!doc) {
      toast(lang === "en" ? "Allow pop-ups for the host script" : "Дозвольте спливні вікна для сценарію ведучого");
      return;
    }
    var css = doc.createElement("link");
    css.rel = "stylesheet";
    css.href = document.querySelector('link[rel="stylesheet"]').href;
    doc.head.appendChild(css);
    doc.body.className = "prompt-page";
    doc.body.innerHTML = '<main class="prompter"><header><b></b><time></time></header><article aria-live="polite"></article><footer><p></p><div><button class="btn" data-back></button><button class="btn ch" data-go></button></div></footer></main>';
    function press(selector) {
      var b = $(selector);
      if (G.s && !G.s.set.auto && b && !b.disabled) b.click();
    }
    doc.querySelector("[data-go]").onclick = function () { press("[data-next]"); };
    doc.querySelector("[data-back]").onclick = function () { press("[data-nz]"); };
    syncScript();
  }
  function syncScript() {
    var doc = scriptDocument();
    if (!doc) return;
    if (!G || !G.s || G.s.set.auto || !G.v || !panelTreba(G.v)) return closeScript();
    var en = lang === "en", v = G.v, s = G.s, o = TXT.opovid(s, lang);
    var page = doc.querySelector("article"), key = lang + "/" + s.step + "/" + s.phase + "/" + JSON.stringify(o);
    if (page.dataset.key !== key) {
      doc.documentElement.lang = lang;
      doc.title = en ? "Host script" : "Сценарій ведучого";
      doc.querySelector("header b").textContent = en ? "Private · Keep off stream" : "Лише для ведучого · Не виводьте в ефір";
      page.dataset.key = key;
      page.innerHTML = "<h1>" + esc($(".up h1").textContent) + "</h1><small>" + T.read + "</small>" +
        o.say.map(function (line) { return "<p>" + esc(line) + "</p>"; }).join("") +
        (o.hint ? "<aside><b>" + (en ? "Host note" : "Підказка для вас") + "</b>" + esc(o.hint) + "</aside>" : "");
      page.scrollTop = 0;
    }
    // Позначки оновлюються окремо, щоб не збивати місце читання.
    var privateList = page.querySelector("details");
    if (s.phase !== "lobby" && !privateList) {
      privateList = doc.createElement("details");
      privateList.innerHTML = "<summary>" + (en ? "Roles at the table" : "Ролі за столом") + "</summary><ul></ul>";
      page.appendChild(privateList);
    }
    if (privateList) {
      var rows = s.players.map(function (p) {
        var role = T.roli[p.role], label = role ? role[0] : "—";
        return '<li class="' + (p.alive ? "" : "out") + '"><span>' + esc(p.n) + ". " + esc(p.name) +
          '</span><b>' + esc(label) + '</b></li>';
      }).join("");
      var ul = privateList.querySelector("ul");
      if (ul.dataset.rows !== rows) { ul.innerHTML = rows; ul.dataset.rows = rows; }
    }
    var back = doc.querySelector("[data-back]"), next = doc.querySelector("[data-go]");
    back.textContent = T.back1;
    back.hidden = !$("[data-nz]");
    back.disabled = back.hidden || $("[data-nz]").disabled;
    next.textContent = $("[data-next]").textContent;
    next.disabled = $("[data-next]").disabled;
    var note = $(".pv .st").textContent;
    if (v.res && /^n-/.test(v.phase)) note = imia(v.res.target) + " · " + T["r_" + v.res.t + (v.res.ok ? 1 : 0)];
    var brief = page.querySelector(".brief");
    if (!brief) { brief=doc.createElement("section"); brief.className="brief";page.appendChild(brief); }
    var alive = s.players.filter(function(p){return p.alive;}).length;
    var info=[(en?"At table":"У грі")+" · "+alive+"/"+s.players.length];
    if(s.phase==="lobby") info.push((en?"Ready":"Готові")+" · "+s.players.filter(function(p){return p.ready;}).length+"/"+s.players.length);
    var lost=s.players.filter(function(p){return !p.on;}).map(function(p){return p.name;});
    if(lost.length)info.push((en?"Offline":"Без зв’язку")+" · "+lost.join(", "));
    if(/^n-/.test(s.phase)) {
      var choices=s.picks[s.phase]||{};
      Object.keys(choices).forEach(function(id){info.push(imia(id)+" → "+(choices[id]==="0"?T.abstained:imia(choices[id])));});
      var waiting=s.players.filter(function(p){var a=HRA.mozhe(s,p);return a&&a.k.length&&!choices[p.id]}).map(function(p){return p.name;});
      if(waiting.length)info.push((en?"Waiting for":"Очікуємо")+" · "+waiting.join(", "));
    }
    (s.log||[]).slice(-6).reverse().forEach(function(x){
      var labels={saved:en?"Saved":"Врятовано",night:en?"Night loss":"Нічне вибуття",vote:en?"Voted out":"Вигнання",heal:en?"Treatment":"Лікування",cop:T.roli.cop[0],don:T.roli.don[0],cat:T.roli.cat[0],man:T.roli.man[0],zhur:T.roli.zhur[0],adv:T.roli.adv[0],kick:T.vybuv,miss:T.quiet,tally:T.vote};
      if(labels[x.t])info.push("№ "+(x.n||x.d)+" · "+labels[x.t]+" "+(x.id?imia(x.id):x.c?Object.keys(x.c).map(function(id){return imia(id)+" × "+x.c[id]}).join(", "):""));
    });
    var report=info.join("\n");
    if(brief.textContent!==report)brief.textContent=report;
    doc.querySelector("footer p").textContent = note;
    scriptTime();
  }
  function scriptTime() {
    var doc = scriptDocument(), tm = $(".up .tm");
    if (doc && tm && doc.querySelector("time")) doc.querySelector("time").textContent = tm.hidden ? "" : tm.textContent;
  }
  function panel() {
    var v = G.v, s = G.s, p = $(".pv"), av1 = s.set.auto; if (v.ker) v.err = HRA.perevirRoli(s.players.length, HRA.roliHry(s)); if (!p) { p = el("aside", "pv", '<div class="tb" role="tablist"></div><div class="bd"></div><div class="ft"></div>'); $(".kim").insertBefore(p, $(".dk")); p.addEventListener("click", panKlik); p.addEventListener("change", panZmina); }
    var lob = v.phase === "lobby", tb = [["gra", T.tabGame], ["ppl", T.tabPlayers]].concat(lob ? [["set", T.tabSet]] : []); if (!lob && G.tab === "set") G.tab = "gra";
    $(".tb", p).innerHTML = tb.map(function (x) { return '<button type="button" role="tab" data-tab="' + x[0] + '" aria-selected="' + (G.tab === x[0]) + '">' + x[1] + "</button>"; }).join("");
    var h = "";
    if (G.tab === "gra" && lob) h = '<fieldset class="hto"><legend>' + T.hto + "</legend>" + [["0", T.tVedu, T.tVeduP], ["1", T.tAuto, T.tAutoP]].map(function (x) { return '<label><input type="radio" name="hto" data-hto="' + x[0] + '"' + ((x[0] === "1") === !!av1 ? " checked" : "") + "><span><b>" + x[1] + "</b>" + x[2] + "</span></label>"; }).join("") + "</fieldset>" + (av1 ? '<p class="pd2">' + T.pryh + "</p>" : "");
    if (G.tab === "gra" && !av1) {
      h += '<div class="director"><button class="btn" type="button" data-script>' +
        (lang === "en" ? "Host script" : "Сценарій ведучого") + ' <span aria-hidden="true">↗</span></button><p>' +
        (lang === "en" ? "Read from a separate window. Keep it off stream." : "Читайте репліки в окремому вікні. Залиште його поза ефіром.") + "</p></div>";
      h += '<button class="mn" type="button" data-obs>' + T.efB + "</button>";
    }
    if (G.tab === "ppl") h = '<ul class="li">' + v.players.map(function (x) { var r = x.role; return '<li><div class="' + (x.alive ? "" : "ds") + '"><b>' + x.n + ". " + esc(x.name) + "</b><small>" + (!x.on ? T.offline : r && !G.stream ? T.roli[r][0] : !x.cam ? T.off : "") + '</small></div><div class="ac">' + (lob ? x.id === G.myId ? "" : (x.on ? '<button class="mn" type="button" data-mk="' + x.id + '">' + T.mkHost + "</button>" : "") + '<button class="mn" type="button" data-ki="' + x.id + '">' + T.kickB + "</button>" + "" : x.alive && v.phase !== "over" ? (s.set.sport ? '<button class="mn" type="button" data-fo="' + x.id + '">' + T.foulB + (x.foul ? " " + x.foul : "") + "</button>" : "") + '<button class="mn" type="button" data-ob="' + x.id + '">' + T.outB + "</button>" : x.on && !x.vede && v.phase !== "over" ? '<button class="mn" type="button" data-mk="' + x.id + '">' + T.mkHost + "</button>" : "") + "</div></li>"; }).join("") + "</ul>" + (lob ? '<div class="rw"><button class="mn" type="button" data-rh>' + T.rndHost + '</button><button class="mn" type="button" data-lk>' + (s.locked ? T.unlock : T.lock) + "</button></div>" : "");
    if (G.tab === "set") { var R = HRA.roliHry(s), S = s.set, stp = function (k, t, n) { return '<div class="sr"><span>' + t + '</span><span class="stp"><button type="button" data-st="' + k + '" data-d="-1" aria-label="−">−</button><b>' + n + '</b><button type="button" data-st="' + k + '" data-d="1" aria-label="+">+</button></span></div>'; }, sw = function (k, t, on) { return '<label class="sr"><span>' + t + '</span><input type="checkbox" class="sw" data-sw="' + k + '"' + (on ? " checked" : "") + "></label>"; };
      h = sw("sport", T.s_sport, S.sport) + '<p class="pd2">' + T.sportP + "</p>" + (S.sport ? "" : "<h2>" + T.s_roles + "</h2>" + sw("pidb", S.roles ? T.s_auto : f(T.s_autoOn, { n: v.players.length }), !S.roles) + HRA.ROLI.map(function (k) { return stp(k, T.roli[k][0], R[k] || 0); }).join("")) + "<h2>" + T.s_rules + "</h2>" + sw("taiem", T.s_tajem, S.taiem) + sw("meet", T.s_meet, S.meet) + sw("reveal", T.s_reveal, S.reveal) + sw("talk", T.s_circle, S.talk === "circle") + sw("last", T.s_last, S.last) + sw("ghosts", T.s_ghosts, S.ghosts) + sw("noCam", T.s_nocam, S.noCam) + stp("tTalk", T.s_tTalk, S.tTalk) + stp("tNight", T.s_tNight, S.tNight) + stp("tVote", T.s_tVote, S.tVote); }
    var B = $(".bd", p), key = G.tab + h; if (B.dataset.k !== key) { var sc = B.dataset.t === G.tab ? B.scrollTop : 0; B.innerHTML = h; B.dataset.k = key; B.dataset.t = G.tab; B.scrollTop = sc; }
    // низ: головна кнопка
    var nc = lob && !s.set.noCam ? v.players.filter(function (x) { return !x.cam || !x.on; }).map(function (x) { return x.name; }) : [], stn = "", dis = false;
    if (lob) { if (v.err) { stn = T["err_" + v.err]; dis = true; } else if (nc.length) { stn = f(T.noCamPl, { n: nc.join(", ") }); dis = true; } }
    else if (v.phase === "deal") { var b = v.players.filter(function (x) { return x.seen; }).length; stn = f(T.seen, { a: b, b: v.players.length }); v.ready = b === v.players.length; }
    else if (/^n-|^vote/.test(v.phase)) { var kk = v.phase, w = s.players.filter(function (x) { var m = HRA.mozhe(s, x); return m && m.k.length && !(s.picks[kk] || {})[x.id]; }).map(function (x) { return x.name; }); stn = w.length ? f(T.waiting, { n: w.join(", ") }) : v.ready ? (s.picks[kk] && Object.keys(s.picks[kk]).length ? T.allDone : "") : T.mafDiff; if (G.stream && /^n-/.test(kk)) {
        if (w.length) stn = lang === "en" ? "Waiting for actions" : "Очікуємо на дії";
      } else if (v.res) stn = imia(v.res.target) + ": " + T["r_" + v.res.t + (v.res.ok ? 1 : 0)]; }
    var unready = lob && !G.bot ? v.players.filter(function(x){ return !x.ready; }) : [];
    if (!dis && unready.length) stn = (lang==="en"?"Not ready · ":"Ще не готові · ") + unready.map(function(x){return x.name}).join(", ");
    var pending = lob ? !!unready.length : v.phase === "deal" ? !v.ready : !!(w && w.length);
    if (!pending || G.confirmStep !== v.step) G.confirmStep = null;
    var confirmNext = pending && G.confirmStep === v.step;
    var x = '<p class="st" role="status">' + esc(stn) + '</p><button class="btn ch" type="button" data-next' + (confirmNext ? " data-confirmed" : pending ? " data-pending" : "") + (dis ? " disabled" : "") + ">" + (lob && !confirmNext ? T.start : v.phase === "over" ? T.again : confirmNext ? (lang === "en" ? "Continue without everyone?" : "Не всі готові. Далі?") : T.next) + "</button>" + (lob ? "" : '<div class="rw"><button class="mn" type="button" data-nz' + (G.ist.length ? "" : " disabled") + ">" + T.back1 + "</button>" + (v.phase === "talk" ? '<button class="mn" type="button" data-vg>' + T.toVote + '</button><button class="mn" type="button" data-vr>' + (v.speaker ? T.free : T.turn) + "</button>" : "") + (v.left != null ? '<button class="mn" type="button" data-pl>' + T.plus + "</button>" : "") + "</div>"), F = $(".ft", p); if (F.dataset.k !== x) { var fo = document.activeElement && F.contains(document.activeElement) && document.activeElement.hasAttribute("data-next"); F.innerHTML = x; F.dataset.k = x; if (fo) $("[data-next]", F).focus(); }
    syncScript();
  }
  function sure(b, fn) { if (b.dataset.y) return fn(); b.dataset.y = 1; var t = b.textContent; b.textContent = T.sure; setTimeout(function () { b.dataset.y = ""; b.textContent = t; }, 3000); }
  function panKlik(e) {
    var b = e.target.closest("button"), s = G.s; if (!b || !s) return; var d = b.dataset;
    if (d.tab) { G.tab = d.tab; panel(); } else if ("next" in d) { var n = Date.now(); if (n - (G.ost || 0) < 450) return; G.ost = n;
      var advance = function () { krok(function (state) { return HRA.dali(state); }); };
      if ("pending" in d) {
        G.confirmStep = s.step;
        panel();
        clearTimeout(G.confirmTimeout);
        G.confirmTimeout = setTimeout(function () {
          if (!G || G.confirmStep == null) return;
          G.confirmStep = null;
          if (G.s && $(".pv")) panel();
        }, 3500);
      } else {
        G.confirmStep = null;
        advance();
      }
    }
    else if ("nz" in d) nazad(); else if ("vg" in d) krok(function (s) { HRA.doHolosuvannia(s); }); else if ("vr" in d) krok(function (s) { HRA.vilno(s); }); else if ("pl" in d) { if (s.timer) { s.timer.end = Math.max(Date.now(), s.timer.end) + 30000; zmina(); } }
    else if ("script" in d) openScript(); else if ("obs" in d) efirVikno(); else if (d.fo) krok(function (s) { HRA.foul(s, d.fo, Date.now()); }); else if (d.mk) sure(b, function () { peredaty(d.mk); }); else if ("rh" in d) { var L = s.players.filter(function (p) { return p.on; }); if (L.length) sure(b, function () { peredaty(L[HRA.rnd(L.length)].id); }); } else if ("lk" in d) { s.locked = !s.locked; zmina(); }
    else if (d.ki) sure(b, function () { var p = HRA.g(s, d.ki); (s.banned = s.banned || []).push(p.pid); s.players = s.players.filter(function (x) { return x !== p; }); G.hub.kick(d.ki); zmina(); });
    else if (d.ob) sure(b, function () { krok(function (s) { HRA.vybuv(s, d.ob, "kick"); if (s.winner) { s.games++; s.phase = "over"; s.step++; s.timer = null; } }); });
    else if (d.st) { var S = s.set, k = d.st, z = +d.d; if (/^t/.test(k)) S[k] = Math.max(15, Math.min(180, S[k] + z * 15)); else { var R = Object.assign({}, HRA.roliHry(s)); R[k] = Math.max(0, Math.min(k === "maf" ? 4 : 1, (R[k] || 0) + z)); S.roles = R; } zmina(); }
  }
  function panZmina(e) { if (e.target.dataset.hto) { G.s.set.auto = e.target.dataset.hto === "1"; if (G.s.set.auto && G.s.players.length >= HRA.MAX) { G.s.set.auto = false; toast(T.full); } mii(); zmina(); return; } var k = e.target.dataset.sw, s = G.s, on = e.target.checked; if (!k) return; if (k === "sport") { s.set.sport = on; if (on) Object.assign(s.set, { meet: true, reveal: false, taiem: false, talk: "circle", last: true, tTalk: 60 }); else Object.assign(s.set, { reveal: true, taiem: true }); } else if (k === "pidb") s.set.roles = on ? null : Object.assign({}, HRA.roliHry(s)); else if (k === "talk") s.set.talk = on ? "circle" : "free"; else s.set[k] = on; zmina(); }

  window.__M = { G: function () { return G; } };
  golovna();
})();
