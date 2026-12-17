/* МАФІЯ: звуки гри. Їх створює сам браузер */
window.BAZA = new URL(document.documentElement.dataset.b || "./", String(location.href).split(/[?#]/)[0]).href; // корінь сайту
(function () {
  "use strict";
  var tykho = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches; };
  var Zv = { ac: null, g: null, v: .6 };
  Zv.init = function (ac) { if (Zv.g) return; Zv.ac = ac; Zv.g = ac.createGain(); Zv.g.gain.value = Zv.v; Zv.g.connect(ac.destination); };
  Zv.vol = function (v) { Zv.v = v; if (Zv.g) Zv.g.gain.value = v; };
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
  Zv.play = function (k) { if (Zv.ac && Zv.v > 0 && Zv.ac.state === "running") try { G[k](); } catch (e) {} };

  window.MIASTO = { Zv: Zv, tykho: tykho };
})();
