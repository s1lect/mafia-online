/* МАФІЯ ОНЛАЙН: життя за круглим столом. Лампа, жетони, тіні від голосів, мапа для мафії, ліхтарик комісара, ліки, реакції й чат вибулих */
window.STILKA = function (A) {
  "use strict";
  var G = A.G, el = A.el, $ = A.$, me = {}, tykho = MIASTO.tykho(), ruch = null;
  function T() { return A.T(); } function sit() { return $(".sit"); } function p0(id) { return G.v.players.filter(function (p) { return p.id === id; })[0]; }
  function im(f, c) { return '<img src="' + BAZA + "img/" + f + '.webp" alt=""' + (c ? ' class="' + c + '"' : "") + ">"; }
  // ---------- Місця навколо столу ----------
  // Найбільші віконця, що вміщаються по колу й лишають вільною середину. Я завжди сиджу внизу
  me.mistsia = function (L, W, H, g, my, mk) {
    var n = L.length, b = null; if (n < 4 || W < 860 || H < 430) return null;
    for (var s = 0; s < 4; s++) { // s: скільки людей сидить збоку, t і z: угорі та внизу
      var r = n - 2 * s; if (r < 2) break; var z = Math.ceil(r / 2), t = r - z, w = Math.min(520, (W - g * (z - 1)) / z, 16 / 9 * (H - g * (1 + s)) / (2 + s), s ? W * .335 : 16 / 9 * H * .34); if (!b || w > b.w) b = { w: w, s: s, z: z, t: t };
    }
    if (!b || b.w < 168) return null; var w2 = b.w * mk, h = w2 * 9 / 16, o = [], kx = Math.min(W, b.z * w2 + (b.z - 1) * g + (b.s ? Math.max(0, W - b.z * w2) * .35 : W * .1)), riad = function (k, i, y) { var K = k < 2 ? 0 : (Math.min(kx, W) - w2) / (k - 1) , d = Math.min(K || 0, w2 * 1.45); return [W / 2 + (i - (k - 1) / 2) * d - w2 / 2, y, w2, h]; }, i, my0 = Math.floor((b.z - 1) / 2);
    for (i = my0; i >= 0; i--) o.push(riad(b.z, i, H - h)); for (i = 0; i < b.s; i++) o.push([0, H - h - (i + 1) * (H - h) / (b.s + 1), w2, h]); for (i = 0; i < b.t; i++) o.push(riad(b.t, i, 0)); for (i = 0; i < b.s; i++) o.push([W - w2, (i + 1) * (H - h) / (b.s + 1), w2, h]); for (i = b.z - 1; i > my0; i--) o.push(riad(b.z, i, H - h));
    var m = Math.max(0, L.indexOf(my)), R = {}; L.forEach(function (id, i) { R[id] = o[(i - m + n) % n]; }); return R;
  };
  // Хто говорить, той трохи ближче до світла
  me.blyzhche = function (pos, id, W, H) { var p = pos[id]; if (!p) return; var k = 1.2, w = p[2] * k, h = p[3] * k; pos[id] = [Math.max(0, Math.min(W - w, p[0] - (w - p[2]) / 2)), Math.max(0, Math.min(H - h, p[1] - (h - p[3]) / 2)), w, h]; };
  me.stil = function (on, W, H, zx, zy) {
    var s = sit(), k = $(".krug"); if (!on) { if (k) k.remove(); return; } if (!k) { k = el("div", "krug", '<div class="krg"><i></i></div><div class="lmp"><b></b></div>'); k.setAttribute("aria-hidden", "true"); s.insertBefore(k, s.firstChild); } k.style.cssText = "left:" + zx + "px;top:" + zy + "px;width:" + W + "px;height:" + H + "px"; me.lampa();
  };
  me.lampa = function () { // лампа повертається до того, хто має слово
    var l = $(".lmp"), v = G.v, k = $(".krug"); if (!l || !v) return; var id = (v.phase === "talk" || v.phase === "last") && v.speaker, t = id && G.tiles[id], b = l.firstChild; l.classList.toggle("na", !!t); if (!t || !t.pos) return; var r = [k.offsetLeft + k.offsetWidth / 2, k.offsetTop + k.offsetHeight / 2], dx = t.pos[0] + t.pos[2] / 2 - r[0], dy = t.pos[1] + t.pos[3] / 2 - r[1], a = Math.atan2(dy, dx) * 180 / Math.PI - 90;
    var o = me.kut == null ? a : me.kut; while (a - o > 180) a -= 360; while (a - o < -180) a += 360; me.kut = a; b.style.height = Math.hypot(dx, dy) + t.pos[3] * .35 + "px"; b.style.rotate = a + "deg";
  };
  // ---------- Таємне голосування: жетони котяться один за одним, тінь росте ----------
  me.rozkryttia = function (ev, pislia) {
    var s = sit(), V = ev.v || {}, L = Object.keys(V).filter(function (k) { return V[k] !== "0" && G.tiles[k] && G.tiles[V[k]]; }), C = {}, mx = 1, i = 0, ya = me.rk = {}; if (!L.length || tykho || !s) { pislia(); return 0; }
    HRA.peremishaty(L); L.sort(function (a, b) { return (V[a] === ev.out) - (V[b] === ev.out); }); G.hol = C; A.plytky(); L.forEach(function (k) { C[V[k]] = (C[V[k]] || 0) + 1; }); Object.keys(C).forEach(function (k) { mx = Math.max(mx, C[k]); C[k] = 0; }); var kr = Math.min(720, 5400 / L.length);
    function dali() {
      if (me.rk !== ya) return; if (i >= L.length) { setTimeout(function () { if (me.rk === ya) { G.hol = null; pislia(); } }, 900); return; }
      var k = L[i++], a = G.tiles[k], b = G.tiles[V[k]]; if (!a || !b || !a.pos || !b.pos) return dali(); var d = el("div", "zht", "<b>" + (a.p ? a.p.n : "") + "</b>"), x1 = a.pos[0] + a.pos[2] / 2, y1 = a.pos[1] + a.pos[3] * .7, x2 = b.pos[0] + b.pos[2] * (.3 + .4 * Math.random()), y2 = b.pos[1] + b.pos[3] * .62, r = Math.hypot(x2 - x1, y2 - y1); s.appendChild(d); a.classList.add("kyd");
      ZVUK.hrai("zheton", { v: .9, r: 1 + i / L.length * .25 }); d.animate([{ transform: "translate(" + x1 + "px," + y1 + "px) rotate(0)", opacity: 0 }, { opacity: 1, offset: .1 }, { transform: "translate(" + x2 + "px," + y2 + "px) rotate(" + Math.sign(x2 - x1 || 1) * r * 1.6 + "deg)", opacity: 1 }], { duration: Math.min(780, 320 + r * .6), easing: "cubic-bezier(.3,.6,.3,1)", fill: "both" }).onfinish = function () { C[V[k]]++; a.classList.remove("kyd"); tin(V[k], C[V[k]] / mx); A.plytky(); ZVUK.hrai("serce", { v: .25 + .6 * i / L.length, r: 1 + .3 * i / L.length }); setTimeout(function () { d.remove(); }, 260); };
      setTimeout(dali, kr);
    } dali(); return L.length * kr + 900;
  };
  function tin(id, k) { var t = G.tiles[id]; if (!t) return; var h = t.querySelector(".thn"); if (!h) { h = el("div", "thn"); t.appendChild(h); } void h.offsetWidth; h.style.setProperty("--k", k.toFixed(2)); clearTimeout(h.t); h.t = setTimeout(function () { h.style.setProperty("--k", 0); setTimeout(function () { h.remove(); }, 900); }, 7000); }
  // ---------- Річ у руці: жетон або ліки ----------
  function rich(v) {
    var a = v.act, r = $(".rich"), tr = a && !a.done && (a.t === "doc" ? "amp" : a.t === "vote" ? "zhe" : ""); if (a && a.k && !a.k.length) tr = ""; if (r && r.dataset.r !== tr) { r.remove(); r = null; } if (!tr || r) return; var t = T(), y = v.me && p0(v.me.id);
    r = el("div", "rich " + tr, (tr === "amp" ? '<svg viewBox="0 0 60 150" aria-hidden="true"><path d="M24 4h12l-2 22c10 5 14 13 14 24v84a12 12 0 0 1-12 12H24a12 12 0 0 1-12-12V50c0-11 4-19 14-24z" fill="rgba(235,250,255,.34)" stroke="#fff" stroke-width="3"/><path class="ry" d="M15 74h30v58a9 9 0 0 1-9 9H24a9 9 0 0 1-9-9z" fill="#7FE3C0"/><path d="M22 54v70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/></svg>' : '<div class="zht"><b>' + (y ? y.n : "") + "</b></div>")); r.title = tr === "amp" ? t.ampT : t.zhetT; r.dataset.r = tr; $(".stil").appendChild(r);
    r.addEventListener("pointerdown", function (e) {
      e.preventDefault(); r.setPointerCapture(e.pointerId); var x0 = e.clientX, y0 = e.clientY, nad = null; r.classList.add("tia"); ZVUK.hrai(tr === "amp" ? "sklo" : "klavisha", { v: .5 });
      function pid(e) { r.style.visibility = "hidden"; var q = document.elementFromPoint(e.clientX, e.clientY); r.style.visibility = ""; q = q && q.closest(".pl.can"); return q; }
      function ruh(e) { r.style.setProperty("--x", e.clientX - x0 + "px"); r.style.setProperty("--y", e.clientY - y0 + "px"); var q = pid(e); if (q !== nad) { if (nad) nad.classList.remove("nad"); nad = q; if (nad) nad.classList.add("nad"); } }
      function kin(e) { r.removeEventListener("pointermove", ruh); r.removeEventListener("pointerup", kin); r.removeEventListener("pointercancel", kin); r.classList.remove("tia"); if (nad) { nad.classList.remove("nad"); ZVUK.hrai(tr === "amp" ? "sklo" : "zheton", { v: .8 }); A.vybir(nad.dataset.id); r.remove(); } else { r.style.setProperty("--x", "0px"); r.style.setProperty("--y", "0px"); } }
      r.addEventListener("pointermove", ruh); r.addEventListener("pointerup", kin); r.addEventListener("pointercancel", kin);
    });
  }
  // ---------- Мафія: мапа міста й авто ----------
  var NS = { x: 800, y: 400 };
  function mapa(v) {
    var m = $(".mapa"), tak = v.phase === "n-mafia" && v.me && v.me.alive && v.act && v.act.t === "kill" && me.mapOn !== false; if (!tak) { if (m) m.remove(); return; } var L = v.players.filter(function (p) { return p.alive || p.role; }), n = L.length, V = Math.ceil(n / 2), xy = {};
    L.forEach(function (p, i) { var up = i < V, k = up ? V : n - V, j = up ? i : i - V; xy[p.id] = [90 + (k > 1 ? j * 620 / (k - 1) : 310), up ? 92 : 318]; });
    if (!m || m.dataset.s !== v.step + "") {
      if (m) m.remove(); m = el("div", "mapa"); m.dataset.s = v.step; var h = '<svg viewBox="0 0 800 400" aria-hidden="true"><g class="vul"><path d="M-10 205H810"/>' + L.map(function (p) { var q = xy[p.id]; return '<path d="M' + q[0] + " 205V" + q[1] + '"/>'; }).join("") + '<path d="M-10 30C180 60 300 10 470 34S700 50 810 20M-10 380c200-26 330 14 480-4s240-20 340 2" class="rk"/></g><path d="M-10 205H810" class="shtr"/></svg>'; m.innerHTML = h;
      L.forEach(function (p) { var q = xy[p.id], c = v.act.k.indexOf(p.id) >= 0, b = el(c ? "button" : "div", "bud" + (c ? "" : " svoi") + (p.alive ? "" : " tem"), '<svg viewBox="0 0 60 56" aria-hidden="true"><path d="M30 3 4 24v30h52V24z"/><path class="vk1" d="M14 30h12v12H14zM34 30h12v12H34z"/></svg><i>' + p.n + "</i><span></span>"); b.lastChild.textContent = p.name; b.style.left = q[0] / 8 + "%"; b.style.top = q[1] / 4 + "%"; b.dataset.b = p.id; if (c) { b.type = "button"; b.onclick = function () { A.klats(p.id); }; } m.appendChild(b); });
      $(".stil").appendChild(m); m.avt = {};
    }
    // авто кожного з мафії стоїть біля обраного будинку
    var C = {}; Object.keys(v.soft || {}).forEach(function (k) { C[k] = v.soft[k]; }); Object.keys(v.aim || {}).forEach(function (k) { if (!C[k]) C[k] = v.aim[k]; }); if (G.so && G.soS === v.step) C[v.me.id] = G.so; if (!C[v.me.id]) C[v.me.id] = null;
    Object.keys(C).forEach(function (k, i) {
      var a = m.avt[k]; if (!a) { a = m.avt[k] = el("div", "avt" + (k === v.me.id ? " ya" : ""), '<svg viewBox="0 0 90 44"><path d="M4 30c0-8 4-10 14-11 6-10 12-14 26-14s20 5 27 14c11 1 15 4 15 11v5H4z"/><path d="M26 18c4-6 8-8 15-8v9H25zM45 10c8 0 13 3 18 9H45z" class="sk"/><circle cx="22" cy="35" r="8"/><circle cx="68" cy="35" r="8"/><circle cx="22" cy="35" r="3" class="sk"/><circle cx="68" cy="35" r="3" class="sk"/></svg>'); a.q = [400 + i * 60 - 30, 205]; stav(a, a.q); m.appendChild(a); }
      var z = C[k] && xy[C[k]], q = z ? [z[0], z[1] < 205 ? z[1] + 62 : z[1] - 50] : a.q; if (q[0] === a.q[0] && q[1] === a.q[1]) return; var o = a.q; a.q = q; stav(a, q); if (k === v.me.id) ZVUK.hrai("avto", { v: .5 }); if (tykho) return; var f = function (x) { return { left: x[0] / 8 + "%", top: x[1] / 4 + "%" }; }; a.firstChild.style.transform = q[0] < o[0] ? "scaleX(-1)" : ""; a.animate([f(o), f([o[0], 205]), f([q[0], 205]), f(q)].map(function (x, j) { x.offset = [0, .2, .78, 1][j]; return x; }), { duration: 950, easing: "ease-in-out" });
    });
    [].forEach.call(m.querySelectorAll(".bud"), function (b) { var id = b.dataset.b; b.classList.toggle("so", G.so === id && G.soS === v.step); b.classList.toggle("ok", v.act.done === id); });
  }
  function stav(a, q) { a.style.left = q[0] / 8 + "%"; a.style.top = q[1] / 4 + "%"; }
  // ---------- Комісар: ліхтарик у темряві ----------
  function lupa(v) {
    var l = $(".likht"), tak = v.act && v.act.t === "cop"; if (!tak) { if (l) l.remove(); return; } if (!l) { l = el("div", "likht"); l.setAttribute("aria-hidden", "true"); sit().appendChild(l); me.svit($(".stil").clientWidth / 2, $(".stil").clientHeight * .45); } l.classList.toggle("ye", !!v.act.done);
    if (v.act.done && G.tiles[v.act.done] && G.tiles[v.act.done].pos) { var p = G.tiles[v.act.done].pos; me.svit(p[0] + p[2] / 2, p[1] + p[3] / 2); }
  }
  me.svit = function (x, y) { var l = $(".likht"); if (!l) return; l.style.setProperty("--mx", x + "px"); l.style.setProperty("--my", y + "px"); l.style.height = sit().scrollHeight + "px"; };
  document.addEventListener("pointermove", function (e) { var l = $(".likht"), s = sit(); if (!l || !s || l.classList.contains("ye")) return; var r = s.getBoundingClientRect(); me.svit(e.clientX - r.left, e.clientY - r.top + s.scrollTop); }, { passive: true });
  document.addEventListener("focusin", function (e) { var t = e.target.closest && e.target.closest(".pl"); if (t && t.pos && $(".likht")) me.svit(t.pos[0] + t.pos[2] / 2, t.pos[1] + t.pos[3] / 2); });
  // ---------- Ніч: віконця завмирають, бо камери сплячих не передаються ----------
  me.zamerzly = function (t, tak) {
    var f = t.querySelector(".fz"); if (!tak) { if (f) f.remove(); return; } if (f || !t.vid || !t.classList.contains("v")) return; var c = el("canvas", "fz"), v = t.vid; c.width = 384; c.height = 216; var w = v.videoWidth, h = v.videoHeight; if (!w || v.readyState < 2) return; var k = Math.max(384 / w, 216 / h); try { c.getContext("2d").drawImage(v, (384 - w * k) / 2, (216 - h * k) / 2, w * k, h * k); t.insertBefore(c, t.vid.nextSibling); } catch (e) {}
  };
  // ---------- Реакції ----------
  var RE = ['<circle cx="24" cy="24" r="20" fill="#F2D27A"/><path d="M10 18l11 4M38 18l-11 4" stroke="#1b1512" stroke-width="4" stroke-linecap="round"/><path d="M14 25h8M26 25h8" stroke="#1b1512" stroke-width="5" stroke-linecap="round"/><path d="M17 36h14" stroke="#1b1512" stroke-width="3.500" stroke-linecap="round"/>', '<circle cx="24" cy="24" r="20" fill="#F2D27A"/><path d="M11 21c2-4 7-4 9 0M28 21c2-4 7-4 9 0" stroke="#1b1512" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M12 28h24c0 8-5 12-12 12s-12-4-12-12z" fill="#1b1512"/>', '<path d="M14 30 8 20c-1-3 3-5 5-2l5 7-5-11c-1-4 4-5 5-2l5 10-3-12c0-4 5-4 6-1l3 12 1-7c1-4 6-3 5 1l-1 14c-1 9-8 14-14 12-3-1-5-5-6-9z" fill="#F0C9A4" stroke="#1b1512" stroke-width="2.500" stroke-linejoin="round"/><path d="M38 6l3-4M43 13l4-2M6 10 3 6" stroke="#F2D27A" stroke-width="3" stroke-linecap="round"/>', '<circle cx="24" cy="24" r="20" fill="#F2D27A"/><circle cx="16" cy="20" r="4.500" fill="#1b1512"/><circle cx="32" cy="20" r="4.500" fill="#1b1512"/><ellipse cx="24" cy="34" rx="5" ry="7" fill="#1b1512"/>', '<path d="M18 6h16c4 0 6 3 5 6l-3 14c0 3-2 4-5 4h-5l1 9c0 5-7 6-8 1l-3-10-6-5V9z" fill="#E0525A" stroke="#1b1512" stroke-width="2.500" stroke-linejoin="round"/>'];
  me.reaktsii = function (kn) {
    var o = $(".rkc"); if (o) { o.remove(); return; } o = el("div", "rkc", RE.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-label="' + T().reaL[i] + '" title="' + T().reaL[i] + '"><svg viewBox="0 0 48 48">' + x + "</svg></button>"; }).join("")); $(".kim").appendChild(o);
    o.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; o.remove(); if (Date.now() - (me.rt || 0) < 900) return; me.rt = Date.now(); A.send({ t: "re", e: +b.dataset.i }); }; setTimeout(function () { document.addEventListener("pointerdown", function z(e) { if (!o.contains(e.target)) { o.remove(); document.removeEventListener("pointerdown", z); } }); }, 0); o.firstChild.focus();
  };
  me.re = function (id, i) { var t = G.tiles[id], d = el("div", "rei", '<svg viewBox="0 0 48 48">' + RE[i] + "</svg>"); if (!t || !RE[i] || !t.pos) return; d.style.left = t.pos[0] + t.pos[2] * (.35 + Math.random() * .3) + "px"; d.style.top = t.pos[1] + t.pos[3] * .55 + "px"; sit().appendChild(d); setTimeout(function () { d.remove(); }, 2300); };
  // ---------- Чат тих, хто вибув ----------
  var CH = []; me.chat = function (m) { if (m) { CH.push(m); if (CH.length > 60) CH.shift(); me.nove = !$(".cht.vd"); } chat(G.v); }; me.chatStart = function () { CH = []; };
  function chat(v) {
    var c = $(".cht"), tak = v && v.ghost; if (!tak) { if (c) c.remove(); return; } if (!c) { c = el("section", "cht", '<button type="button" class="cht-o"></button><div class="cht-b"><p></p><ul aria-live="polite"></ul><form><span class="inp pole"></span><button class="btn sm" type="submit"></button></form></div>'); $(".stil").appendChild(c); window.POLE($(".pole", c), 160, function () { $("form", c).requestSubmit(); }); if (innerWidth > 1100) c.classList.add("vd"); $(".cht-o", c).onclick = function () { c.classList.toggle("vd"); me.nove = false; chat(G.v); }; $("form", c).onsubmit = function (e) { e.preventDefault(); var i = $(".pole", c), x = i.value.trim(); if (x) A.send({ t: "chat", x: x.slice(0, 160) }); i.value = ""; }; }
    var t = T(); $(".cht-o", c).textContent = t.chatT; $(".cht-o", c).classList.toggle("nov", !!me.nove); $("p", c).textContent = t.chatP; $(".pole", c).dataset.ph = t.chatI; $(".pole", c).setAttribute("aria-label", t.chatI); $("button[type=submit]", c).textContent = t.chatG; var u = $("ul", c); u.innerHTML = ""; CH.forEach(function (m) { var l = el("li"), b = el("b"); b.textContent = m.n; l.appendChild(b); l.appendChild(document.createTextNode(" " + m.x)); u.appendChild(l); }); u.scrollTop = 1e6;
  }
  // ---------- Серце під кінець часу ----------
  me.chas = function (s) { var v = G.v, tak = v && s > 0 && s <= 15 && (/^(vote|last)$/.test(v.phase) || (v.act && !v.act.done && /^n-/.test(v.phase))), k = $(".kim"); if (k) k.classList.toggle("ser", tak); if (!tak || me.os === s) return; me.os = s; var sh = 1 + (15 - s) / 40; ZVUK.hrai("serce", { v: .25 + (15 - s) / 25, r: sh }); if (s <= 7) setTimeout(function () { ZVUK.hrai("serce", { v: .5, r: sh }); }, 500); };
  // ---------- Усе разом ----------
  me.onov = function (v, st) {
    var nich = v.bach && /^n-/.test(v.phase) && !v.isHost && v.me && v.me.alive, s = $(".stil"), e = $(".shch"); if (nich && !e) { e = el("div", "shch", "<i></i><i></i>"); e.setAttribute("aria-hidden", "true"); s.appendChild(e); } if (!nich && e) e.remove();
    if (st.step !== v.step && v.phase !== "verdict" && v.phase !== "vote") { me.rk = null; G.hol = null; } if (v.phase === "lobby") CH = []; mapa(v); lupa(v); rich(v); chat(v); me.lampa();
  };
  return me;
};
