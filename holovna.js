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
  function stan(i) { if (i === zar || i < 0) return; zar = i; fig.forEach(function (f, j) { f.classList.toggle("on", j === i); f.classList.toggle("buv", j < i); }); art.forEach(function (a, j) { a.classList.toggle("on", j === i); }); if (!tykho && kadr.animate) kadr.querySelector(".kut").animate([{ transform: "scale(.86)" }, { transform: "scale(1)" }], { duration: 650, easing: "cubic-bezier(.2,.9,.2,1)" }); }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (L) { L.forEach(function (e) { if (e.isIntersecting) stan(art.indexOf(e.target)); }); }, { rootMargin: innerWidth < 761 ? "-62% 0px -30% 0px" : "-46% 0px -46% 0px" }); art.forEach(function (a) { io.observe(a); });
    var iv = new IntersectionObserver(function (L) { L.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vyd"); iv.unobserve(e.target); } }); }, { rootMargin: "0px 0px -18% 0px" }); [].forEach.call(home.querySelectorAll(".poj"), function (n) { iv.observe(n); });
  } else R.classList.remove("js");
  stan(0);
})();
