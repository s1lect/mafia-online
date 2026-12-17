/* МАФІЯ: звуки гри. Їх створює сам браузер */
window.BAZA = new URL(document.documentElement.dataset.b || "./", String(location.href).split(/[?#]/)[0]).href; // корінь сайту
(function () {
  "use strict";
  var tykho = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches; };
  // Гучність: у кожного звуку свій повзунок (0…1), пам'ятається в браузері
  var H = window.HUCH = { v: { muz: .4, holos: .55, efekt: .45, hravci: 1 }, ni: false, ios: /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1) }, KL = "mafia-huch";
  try { var z = JSON.parse(localStorage.getItem(KL) || "null"); if (z) { Object.keys(H.v).forEach(function (k) { if (z[k] >= 0 && z[k] <= 1) H.v[k] = +z[k]; }); H.ni = !!z.ni; } } catch (e) {}
  // вухо чує нерівномірно, тому повзунок переводимо у квадрат: половина повзунка й звучить як половина
  H.g = function (k) { return H.ni ? 0 : H.v[k] * H.v[k] * (k === "holos" ? 1.5 : 1); };
  function onov() { try { localStorage.setItem(KL, JSON.stringify(Object.assign({ ni: H.ni }, H.v))); } catch (e) {} ["muz", "holos", "efekt"].forEach(function (k) { if (Zv.k[k]) Zv.k[k].gain.setTargetAtTime(H.g(k), Zv.ac.currentTime, .06); }); dispatchEvent(new Event("huchnist")); }
  H.set = function (k, v) { H.v[k] = Math.max(0, Math.min(1, v)); if (v > 0) H.ni = false; onov(); }; H.vymk = function (t) { H.ni = t == null ? !H.ni : t; onov(); };
  var Zv = { ac: null, g: null, k: {} };
  Zv.init = function (ac) { if (Zv.g) return; Zv.ac = ac; ["muz", "holos", "efekt"].forEach(function (k) { var g = Zv.k[k] = ac.createGain(); g.gain.value = H.g(k); g.connect(ac.destination); }); Zv.g = Zv.k.efekt; };
  function n(f, t, d, v, type, f2) { var a = Zv.ac, o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t; o.type = type || "sine"; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d); g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + Math.min(.03, d / 4)); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g); g.connect(Zv.g); o.start(s); o.stop(s + d + .05); }
  var G = {
    sleep: function () { [392, 330, 262, 196].forEach(function (f, i) { n(f, i * .55, 2.6, .14); n(f / 2, i * .55, 3, .08, "triangle"); }); n(98, 2.2, 4, .16); },
    wake: function () { [262, 330, 392, 523, 659].forEach(function (f, i) { n(f, i * .2, 1.6, .12); n(f * 2, i * .2 + .04, 1, .035); }); },
    eyes: function () { n(180, 0, .7, .1, "sine", 420); n(523, .35, .9, .05); },
    deal: function () { n(900, 0, .12, .05, "triangle", 300); n(330, .12, .9, .1); n(415, .2, .9, .08); },
    aim: function () { n(520, 0, .09, .07, "triangle"); }, pick: function () { n(440, 0, .12, .1, "triangle"); n(660, .09, .3, .1, "triangle"); },
    yes: function () { [523, 659, 784].forEach(function (f, i) { n(f, i * .1, .7, .12); }); }, no: function () { n(330, 0, .3, .12, "triangle"); n(233, .2, .7, .12, "triangle"); },
    cat: function () { n(620, 0, .5, .09, "triangle", 880); n(880, .42, .55, .08, "triangle", 430); for (var i = 0; i < 14; i++) n(58, .9 + i * .07, .06, .16, "triangle"); },
    kill: function () { n(140, 0, 1.4, .4, "sine", 38); n(311, .5, 2.2, .07); n(370, .5, 2.2, .06); n(220, .5, 2.6, .08); }, vote: function () { n(196, 0, .5, .14); n(294, .14, .9, .12); },
    win: function () { [392, 523, 659, 784, 1047].forEach(function (f, i) { n(f, i * .14, 1.2, .12); n(f / 2, i * .14, 1.2, .06, "triangle"); }); }, mwin: function () { [220, 262, 311, 440].forEach(function (f, i) { n(f, i * .28, 2, .13, "triangle"); }); n(55, 0, 3.4, .25); }, time: function () { n(784, 0, .16, .09); n(784, .24, .16, .09); }, join: function () { n(440, 0, .14, .06); n(587, .1, .25, .06); }
  };
  Zv.play = function (k) { if (Zv.ac && H.g("efekt") > 0 && Zv.ac.state === "running") try { G[k](); } catch (e) {} };

  window.MIASTO = { Zv: Zv, tykho: tykho };
})();
