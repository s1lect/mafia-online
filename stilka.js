/* МАФІЯ ОНЛАЙН: сітка гравців, відкриття голосів, реакції й чат вибулих */
window.STILKA = function (A) {
  "use strict";
  var G = A.G, el = A.el, $ = A.$, me = {}, tykho = MIASTO.tykho();
  function T() { return A.T(); } function sit() { return $(".sit"); } function p0(id) { return G.v.players.filter(function (p) { return p.id === id; })[0]; }
  // ---------- Сітка: найбільші однакові віконця, що вміщаються. На телефоні вони заповнюють усю висоту, і весь стіл видно без гортання ----------
  me.sitka = function (L, W, H) {
    var tel = W < 700, g = tel ? 8 : 12, k = tel ? 2 / 3 : 3 / 4, n = L.length, b = { w: 0 }, c, o = {}; for (c = 1; c <= n; c++) { var r = Math.ceil(n / c), w = Math.min((W - g * (c - 1)) / c, (H - g * (r - 1)) / r / k, tel ? 1e4 : 620); if (w > b.w) b = { w: w, c: c, r: r }; }
    if (tel && b.w < (W - g) / 2) b = { w: (W - g) / 2, c: 2, r: Math.ceil(n / 2) }; var h = b.w * k; if (tel) h = Math.max(b.w * .46, Math.min(b.c > 1 ? b.w : h, (H - g * (b.r - 1)) / b.r)); var y0 = Math.max(0, (H - b.r * h - g * (b.r - 1)) / 2);
    L.forEach(function (id, i) { var q = Math.floor(i / b.c), z = q === b.r - 1 ? n - q * b.c : b.c, x0 = (W - z * b.w - (z - 1) * g) / 2; o[id] = [x0 + (i % b.c) * (b.w + g), y0 + q * (h + g), b.w, h]; }); return o;
  };
  // ---------- Таємне голосування: голоси відкриваються по одному ----------
  me.rozkryttia = function (ev, pislia) {
    var V = ev.v || {}, L = Object.keys(V).filter(function (k) { return V[k] !== "0" && G.tiles[V[k]]; }), C = {}, i = 0, ya = me.rk = {}; if (!L.length || tykho || !sit()) { pislia(); return 0; }
    HRA.peremishaty(L); L.sort(function (a, b) { return (V[a] === ev.out) - (V[b] === ev.out); }); G.hol = C; A.plytky(); var kr = Math.min(720, 5400 / L.length);
    (function dali() { if (me.rk !== ya) return; if (i >= L.length) { setTimeout(function () { if (me.rk === ya) { G.hol = null; pislia(); } }, 900); return; } var k = V[L[i++]]; C[k] = (C[k] || 0) + 1; A.plytky(); ZVUK.hrai("zheton", { v: .7 }); setTimeout(dali, kr); })(); return L.length * kr + 900;
  };
  // ---------- Ніч: віконця завмирають, бо камери сплячих не передаються ----------
  me.zamerzly = function (t, tak) {
    var f = t.querySelector(".fz"); if (!tak) { if (f) f.remove(); return; } if (f || !t.vid || !t.classList.contains("v")) return; var c = el("canvas", "fz"), v = t.vid; c.width = 384; c.height = 216; var w = v.videoWidth, h = v.videoHeight; if (!w || v.readyState < 2) return; var k = Math.max(384 / w, 216 / h); try { c.getContext("2d").drawImage(v, (384 - w * k) / 2, (216 - h * k) / 2, w * k, h * k); t.insertBefore(c, t.vid.nextSibling); } catch (e) {}
  };
  // ---------- Реакції ----------
  var RE = ['<circle cx="24" cy="24" r="20" fill="#efebe4"/><path d="M10 18l11 4M38 18l-11 4" stroke="#1b1512" stroke-width="4" stroke-linecap="round"/><path d="M14 25h8M26 25h8" stroke="#1b1512" stroke-width="5" stroke-linecap="round"/><path d="M17 36h14" stroke="#1b1512" stroke-width="3.500" stroke-linecap="round"/>', '<circle cx="24" cy="24" r="20" fill="#efebe4"/><path d="M11 21c2-4 7-4 9 0M28 21c2-4 7-4 9 0" stroke="#1b1512" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M12 28h24c0 8-5 12-12 12s-12-4-12-12z" fill="#1b1512"/>', '<path d="M14 30 8 20c-1-3 3-5 5-2l5 7-5-11c-1-4 4-5 5-2l5 10-3-12c0-4 5-4 6-1l3 12 1-7c1-4 6-3 5 1l-1 14c-1 9-8 14-14 12-3-1-5-5-6-9z" fill="#efebe4" stroke="#1b1512" stroke-width="2.500" stroke-linejoin="round"/><path d="M38 6l3-4M43 13l4-2M6 10 3 6" stroke="#efebe4" stroke-width="3" stroke-linecap="round"/>', '<circle cx="24" cy="24" r="20" fill="#efebe4"/><circle cx="16" cy="20" r="4.500" fill="#1b1512"/><circle cx="32" cy="20" r="4.500" fill="#1b1512"/><ellipse cx="24" cy="34" rx="5" ry="7" fill="#1b1512"/>', '<path d="M18 6h16c4 0 6 3 5 6l-3 14c0 3-2 4-5 4h-5l1 9c0 5-7 6-8 1l-3-10-6-5V9z" fill="#efebe4" stroke="#1b1512" stroke-width="2.500" stroke-linejoin="round"/>'];
  me.reaktsii = function (kn) {
    var o = $(".rkc"); if (o) { o.remove(); return; } o = el("div", "rkc", RE.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-label="' + T().reaL[i] + '" title="' + T().reaL[i] + '"><svg viewBox="0 0 48 48">' + x + "</svg></button>"; }).join("")); $(".kim").appendChild(o);
    o.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; o.remove(); if (Date.now() - (me.rt || 0) < 900) return; me.rt = Date.now(); A.send({ t: "re", e: +b.dataset.i }); }; setTimeout(function () { document.addEventListener("pointerdown", function z(e) { if (!o.contains(e.target)) { o.remove(); document.removeEventListener("pointerdown", z); } }); }, 0); o.firstChild.focus();
  };
  me.re = function (id, i) { var t = G.tiles[id], d = el("div", "rei", '<svg viewBox="0 0 48 48">' + RE[i] + "</svg>"); if (!t || !RE[i] || !t.pos) return; d.style.left = t.pos[0] + t.pos[2] * (.35 + Math.random() * .3) + "px"; d.style.top = t.pos[1] + t.pos[3] * .55 + "px"; sit().appendChild(d); setTimeout(function () { d.remove(); }, 2300); };
  // ---------- Чат тих, хто вибув ----------
  var CH = []; me.chat = function (m) { if (m) { CH.push(m); if (CH.length > 60) CH.shift(); me.nove = !$(".cht.vd"); } chat(G.v); }; me.chatStart = function () { CH = []; };
  function chat(v) {
    var c = $(".cht"), tak = v && v.ghost; if (!tak) { if (c) c.remove(); return; } if (!c) { c = el("section", "cht", '<button type="button" class="cht-o"></button><div class="cht-b"><p></p><ul aria-live="polite"></ul><form><span class="inp pole"></span><button class="mn" type="submit"></button></form></div>'); $(".stil").appendChild(c); window.POLE($(".pole", c), 160, function () { $("form", c).requestSubmit(); }); $(".cht-o", c).onclick = function () { c.classList.toggle("vd"); me.nove = false; chat(G.v); }; $("form", c).onsubmit = function (e) { e.preventDefault(); var i = $(".pole", c), x = i.value.trim(); if (x) A.send({ t: "chat", x: x.slice(0, 160) }); i.value = ""; }; }
    var t = T(); $(".cht-o", c).textContent = t.chatT; $(".cht-o", c).classList.toggle("nov", !!me.nove); $("p", c).textContent = t.chatP; $(".pole", c).dataset.ph = t.chatI; $(".pole", c).setAttribute("aria-label", t.chatI); $("button[type=submit]", c).textContent = t.chatG; var u = $("ul", c); u.innerHTML = ""; CH.forEach(function (m) { var l = el("li"), b = el("b"); b.textContent = m.n; l.appendChild(b); l.appendChild(document.createTextNode(" " + m.x)); u.appendChild(l); }); u.scrollTop = 1e6;
  }
  // ---------- Серце під кінець часу ----------
  me.chas = function (s) { var v = G.v, tak = v && s > 0 && s <= 15 && (/^(vote|last)$/.test(v.phase) || (v.act && !v.act.done && /^n-/.test(v.phase))), k = $(".kim"); if (k) k.classList.toggle("ser", tak); if (!tak || me.os === s) return; me.os = s; var sh = 1 + (15 - s) / 40; ZVUK.hrai("serce", { v: .25 + (15 - s) / 25, r: sh }); if (s <= 7) setTimeout(function () { ZVUK.hrai("serce", { v: .5, r: sh }); }, 500); };
  // ---------- Усе разом ----------
  me.onov = function (v, st) {
    if (st.step !== v.step && v.phase !== "verdict" && v.phase !== "vote") { me.rk = null; G.hol = null; } if (v.phase === "lobby") CH = []; chat(v);
  };
  return me;
};
