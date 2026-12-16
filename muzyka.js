/* МАФІЯ ОНЛАЙН: музика. Усі мелодії написані для цієї гри, тому їх можна пускати в ефір */
(function () {
  "use strict";
  // L: довжина в секундах, після якої мелодія починається знову (хвіст відлунює поверх)
  var M = { vals: 140.87, nich: 66.21, sud: 41.74 }, me = { on: true, v: .5, t: null }, duh = 1, tykh = 1, A = {}, tm = 0, bulo = false;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  if (ls("mafia-muz") === "0") me.on = false; var g = parseFloat(ls("mafia-muz-v")); if (g >= 0 && g <= 1) me.v = g;
  function nove(k) { var a = new Audio(BAZA + "muz/" + k + ".mp3"); a.preload = "auto"; a.volume = 0; a.cil = 0; return a; }
  function pryhl() { // плавно ведемо гучність кожної доріжки до її цілі
    var je = false; Object.keys(A).forEach(function (k) { var T = A[k]; T.v += (T.cil - T.v) * .07; if (Math.abs(T.cil - T.v) < .004) T.v = T.cil; else je = true; T.L.forEach(function (a) { a.volume = Math.max(0, Math.min(1, T.v * me.v * duh * tykh)); }); if (!T.cil && !T.v) { T.L.forEach(function (a) { a.pause(); }); clearTimeout(T.kolo); delete A[k]; } }); if (!je && !Object.keys(A).length) { clearInterval(tm); tm = 0; }
  }
  function pusk(k) {
    var T = A[k]; if (T) { T.cil = 1; } else { T = A[k] = { L: [], v: 0, cil: 1 }; (function kolo() { if (A[k] !== T) return; var a = nove(k); T.L.push(a); if (T.L.length > 2) T.L.shift(); var p = a.play(); if (p) p.then(function () { bulo = true; T.kolo = setTimeout(kolo, Math.max(1000, (M[k] - a.currentTime) * 1000)); }, function () { delete A[k]; }); })(); }
    if (!tm) tm = setInterval(pryhl, 50);
  }
  // Головне: яка мелодія зараз потрібна (null: тиша)
  me.hrai = function (k, d) { me.t = k; if (d != null) duh = d; Object.keys(A).forEach(function (x) { if (x !== k) A[x].cil = 0; }); if (k && me.on) pusk(k); };
  me.akord = function (k) { if (!me.on) return; var a = nove(k); a.volume = me.v; var p = a.play(); if (p) p.catch(function () {}); };
  me.perem = function () { me.on = !me.on; ls("mafia-muz", me.on ? "1" : "0"); var t = me.t; if (me.on) me.hrai(t || "vals"); else { Object.keys(A).forEach(function (x) { A[x].cil = 0; }); } dispatchEvent(new Event("muzyka")); };
  me.huch = function (v) { me.v = v; ls("mafia-muz-v", v); dispatchEvent(new Event("muzyka")); if (!tm && Object.keys(A).length) tm = setInterval(pryhl, 50); };
  // Поки говорить голос гри, музика відступає
  me.prytykh = function (t) { tykh = t ? .3 : 1; if (!tm && Object.keys(A).length) tm = setInterval(pryhl, 50); };
  me.hraie = function () { return me.on && bulo && !!me.t; };
  // Браузер дозволяє звук лише після першого дотику
  function dotyk() { if (me.on && me.t && !A[me.t]) { pusk(me.t); setTimeout(function () { dispatchEvent(new Event("muzyka")); }, 400); } } ["pointerup", "keydown"].forEach(function (e) { addEventListener(e, dotyk, true); });
  window.MUZ = me;
})();
