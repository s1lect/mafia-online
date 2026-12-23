/* МАФІЯ ОНЛАЙН: рух на головній. Чотири кутики з логотипа простору: складаються, розходяться й тримають у фокусі роль */
(function () {
  "use strict";
  var home = document.getElementById("home"), tykho = matchMedia("(prefers-reduced-motion: reduce)").matches, R = document.documentElement;
  var K = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 47V19A19 19 0 0 1 19 0H47V18H24A6 6 0 0 0 18 24V47Z"/></svg>';
  // Перехід: кутики збираються в логотип, екран змінюється, кутики розходяться
  window.PEREKHID = function (fn) {
    if (tykho || document.hidden) { fn(); return; } var d = document.createElement("div"); d.className = "pkh"; d.setAttribute("aria-hidden", "true"); d.innerHTML = "<i></i><b>" + K + K + K + K + "</b>"; document.body.appendChild(d);
    setTimeout(function () { try { fn(); } finally { d.classList.add("vd"); setTimeout(function () { d.remove(); }, 900); } }, 720);
  };
  if (!home || location.search.match(/[?&](r|bot|efir|hliad|nova)=/)) return;
  R.classList.add("js"); if (!tykho) { home.classList.add("start"); setTimeout(function () { home.classList.remove("start"); }, 2600); }
  // Ролі: кадр змінюється, коли читач доходить до наступної
  var kadr = home.querySelector(".r-k"), fig = [].slice.call(home.querySelectorAll(".r-k figure")), art = [].slice.call(home.querySelectorAll(".r-o")), zar = -1;
  function stan(i) { if (i === zar || i < 0) return; zar = i; fig.forEach(function (f, j) { f.classList.toggle("on", j === i); f.classList.toggle("buv", j < i); }); art.forEach(function (a, j) { a.classList.toggle("on", j === i); }); dispatchEvent(new CustomEvent("rolia", { detail: i })); if (!tykho && kadr.animate) kadr.querySelector(".kut").animate([{ transform: "scale(.86)" }, { transform: "scale(1)" }], { duration: 650, easing: "cubic-bezier(.2,.9,.2,1)" }); }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (L) { L.forEach(function (e) { if (e.isIntersecting) stan(art.indexOf(e.target)); }); }, { rootMargin: innerWidth < 761 ? "-62% 0px -30% 0px" : "-46% 0px -46% 0px" }); art.forEach(function (a) { io.observe(a); });
    var iv = new IntersectionObserver(function (L) { L.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vyd"); iv.unobserve(e.target); } }); }, { rootMargin: "0px 0px -18% 0px" }); [].forEach.call(home.querySelectorAll(".poj"), function (n) { iv.observe(n); });
  } else R.classList.remove("js");
  stan(0);
  if (tykho) return;

  // ---------- Рух від прокручування: усе рахуємо за один кадр, міняємо лише transform, opacity і clip-path ----------
  var af = home.querySelector(".af"), don = home.querySelector(".af-m"), afn = home.querySelector(".af-n"), hd = home.querySelector(".hd"), K4 = [].slice.call(home.querySelectorAll(".hd-k")), cut = [].slice.call(home.querySelectorAll(".hd-c svg")), tik = [].slice.call(home.querySelectorAll(".hd-p i")), fk = home.querySelector(".fk"), W = [].slice.call(home.querySelectorAll(".fk span")), kn = home.querySelector(".kn2"), kk = home.querySelector(".kn2 .kut"), M = {}, potr = 0;
  R.classList.add("ruh");
  function mir() { var y = scrollY, v = function (n) { return n.getBoundingClientRect().top + y; }; M = { h: innerHeight, w: innerWidth, hd: v(hd), hh: hd.offsetHeight, fk: v(fk), fh: fk.offsetHeight, kn: v(kn), st: home.querySelector(".hd-s").offsetHeight }; malyu(); }
  function o(x) { return x < 0 ? 0 : x > 1 ? 1 : x; } function pl(x) { x = o(x); return x * x * (3 - 2 * x); }
  function malyu() {
    potr = 0; if (home.hidden) return; var y = scrollY, h = M.h, w = M.w;
    // афіша відходить углиб
    if (y < h * 1.1) { var a = o(y / h); don.style.transform = "translate3d(0," + (a * h * .2).toFixed(1) + "px,0) scale(" + (1 + a * .1).toFixed(4) + ")"; don.style.opacity = (1 - a * .9).toFixed(3); afn.style.transform = "translate3d(0," + (-a * h * .08).toFixed(1) + "px,0)"; }
    // чотири кадри: кутики розкривають наступний просто посеред попереднього
    if (y > M.hd - h * 1.2 && y < M.hd + M.hh + h * .2) {
      var n = K4.length, q = (y - M.hd) / ((M.hh - M.st) / (n - .45)), kut = null;
      K4.forEach(function (k, i) {
        var v = i ? pl((q - i + .55) / .55) : 1, dali = i < n - 1 ? pl((q - i - .42) / .5) : 0, vyd = i ? o((q - i + .16) / .2) : o((y - M.hd + h * .5) / (h * .4)), na = v > 0 && (i === n - 1 || q < i + 1.02); k.style.visibility = na ? "visible" : "hidden"; if (!na) return;
        var ix = (1 - v) * 50, iy = (1 - v) * 50; k.style.clipPath = v < 1 ? "inset(" + iy.toFixed(2) + "% " + ix.toFixed(2) + "%)" : "none"; if (v > 0 && v < 1) kut = v;
        k.firstElementChild.style.transform = "scale(" + (1.22 - .22 * v + dali * .06).toFixed(4) + ")"; k.firstElementChild.style.opacity = (1 - dali * .55).toFixed(3);
        k.classList.toggle("vyd", vyd > .5 && dali < .35); });
      tik.forEach(function (t, i) { t.style.setProperty("--p", o(q - i + (i ? .3 : .5)).toFixed(3)); });
      cut.forEach(function (c, i) { if (kut === null) { c.style.opacity = 0; return; } var L = i === 0 || i === 3, V = i < 2, x = w / 2 * (1 - kut), yy = M.st / 2 * (1 - kut), s = c.clientWidth || 60; c.style.opacity = Math.min(1, kut * 8, (1 - kut) * 8).toFixed(2); c.style.transform = "translate3d(" + (L ? x : w - x - s).toFixed(1) + "px," + (V ? yy : M.st - yy - s).toFixed(1) + "px,0) rotate(" + i * 90 + "deg)"; });
    }
    // речення загоряється слово за словом
    if (y > M.fk - h && y < M.fk + M.fh) { var f = (y - M.fk + h * .62) / (M.fh * .62) * (W.length + 3); W.forEach(function (s, i) { s.style.opacity = (.14 + .86 * o((f - i) / 3)).toFixed(2); }); }
    // останній кадр: кутики сходяться навколо запитання
    if (y > M.kn - h) { var e = pl((y - M.kn + h) / h); kk.style.transform = "scale(" + (1.12 - .12 * e).toFixed(4) + ")"; kk.style.opacity = e.toFixed(2); }
  }
  function treba() { if (!potr) potr = requestAnimationFrame(malyu); } addEventListener("scroll", treba, { passive: true }); addEventListener("resize", mir); addEventListener("load", mir); if (document.fonts && document.fonts.ready) document.fonts.ready.then(mir); if (window.ResizeObserver) new ResizeObserver(mir).observe(home); mir();

  // ---------- Плавне прокручування коліщатком ----------
  if (matchMedia("(pointer: fine)").matches) (function () {
    var cil = 0, zar2 = 0, id = 0, cas = 0;
    function krok(t) { var d = Math.min(50, t - cas || 16); cas = t; zar2 += (cil - zar2) * (1 - Math.exp(-d / 115)); if (Math.abs(cil - zar2) < .5) { zar2 = cil; id = 0; scrollTo(0, cil); return; } scrollTo(0, zar2); id = requestAnimationFrame(krok); }
    addEventListener("wheel", function (e) {
      if (e.ctrlKey || e.defaultPrevented || home.hidden || document.querySelector(".vk") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; if (!e.deltaMode && (Math.abs(e.deltaY) < 50 || e.deltaY % 1)) { if (id) { cancelAnimationFrame(id); id = 0; } return; } e.preventDefault(); var max = R.scrollHeight - innerHeight, d = e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? innerHeight : 1);
      if (!id) { zar2 = cil = scrollY; cas = performance.now(); } cil = Math.max(0, Math.min(max, cil + d)); if (!id) id = requestAnimationFrame(krok);
    }, { passive: false });
    ["pointerdown", "keydown"].forEach(function (x) { addEventListener(x, function () { if (id) { cancelAnimationFrame(id); id = 0; } }, true); });
  })();
})();
