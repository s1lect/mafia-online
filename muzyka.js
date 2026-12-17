/* МАФІЯ ОНЛАЙН: музика. Усі мелодії написано для цієї гри, тому їх можна пускати в ефір */
(function () {
  "use strict";
  // Довжина в секундах, після якої мелодія починається знову (хвіст відлунює поверх)
  var M = { tema: 173.7, nich: 64 }, Zv = MIASTO.Zv, me = { t: null, d: 1 }, A = {}, tykh = 1, fon = 1;
  function je() { return HUCH.g("muz") > 0; }
  function ac() { var a = ZVUK.ac(); if (a && !a.muzs) { a.muzs = 1; a.addEventListener("statechange", function () { if (a.state === "running") onov(); }); } return a; }
  function kanal(k) { // одна копія мелодії: <audio> → свій регулятор → повзунок «Музика»
    var a = new Audio(BAZA + "muz/" + k + ".mp3"); a.preload = "auto"; var s = Zv.ac.createMediaElementSource(a); return { a: a, s: s };
  }
  function vedy(T, v, t) { var g = T.g.gain, n = Zv.ac.currentTime; g.cancelScheduledValues(n); g.setTargetAtTime(v, n, t); }
  function pusk(k) {
    var T = A[k]; if (!T) { T = A[k] = { g: Zv.ac.createGain(), L: [] }; T.g.gain.value = 0; T.g.connect(Zv.k.muz); (function kolo() { if (A[k] !== T) return; var c = kanal(k); c.s.connect(T.g); T.L.push(c); if (T.L.length > 2) T.L.shift().s.disconnect(); var p = c.a.play(); if (p) p.then(function () { T.kolo = setTimeout(kolo, Math.max(1000, (M[k] - c.a.currentTime) * 1000)); }, function () { if (A[k] === T) delete A[k]; }); })(); }
    clearTimeout(T.kin); T.kin = 0; vedy(T, me.d * tykh * fon, 1.1);
  }
  function styk(k) { var T = A[k]; if (!T || T.kin) return; vedy(T, 0, .7); T.kin = setTimeout(function () { clearTimeout(T.kolo); T.L.forEach(function (c) { c.a.pause(); c.s.disconnect(); }); T.g.disconnect(); if (A[k] === T) delete A[k]; }, 3600); }
  function onov() { var a = ac(); if (!a || a.state !== "running") return; Object.keys(A).forEach(function (x) { if (x !== me.t || !je()) styk(x); }); if (me.t && je()) pusk(me.t); }
  // Головне: яка мелодія зараз потрібна (null: тиша)
  me.hrai = function (k, d) { me.t = k; if (d != null) me.d = d; onov(); };
  me.akord = function (k) { var a = ac(); if (!a || a.state !== "running" || !je()) return; var c = kanal(k); c.s.connect(Zv.k.muz); var p = c.a.play(); if (p) p.catch(function () {}); };
  // Поки говорить голос гри, музика відступає
  me.prytykh = function (t) { tykh = t ? .3 : 1; onov(); };
  // Пішли на іншу вкладку: поза грою музика замовкає
  document.addEventListener("visibilitychange", function () { var h = document.getElementById("home"); fon = document.hidden && h && !h.hidden ? 0 : 1; onov(); });
  addEventListener("huchnist", onov);
  window.MUZ = me;
})();
