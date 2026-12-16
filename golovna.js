/* МАФІЯ ОНЛАЙН: рухи головної сторінки. Завіса, місто, історія однієї ночі, картки ролей, ліхтарик */
window.GOLOVNA = function (home, T, Zv) {
  "use strict";
  var $ = function (s) { return home.querySelector(s); }, $$ = function (s) { return [].slice.call(home.querySelectorAll(s)); }, tykho = MIASTO.tykho(), miska = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var cv = $("canvas"), sc = new MIASTO.Scena(cv), nch = $(".nch"), zv = $(".zav"), mx = 0, my = 0, zap = 0; sc.shar = true; sc.n = .5; sc.start();
  // завіса відкривається раз за відвідини
  try { if (sessionStorage.getItem("mafia-zav")) zv.remove(); else { sessionStorage.setItem("mafia-zav", 1); setTimeout(function () { zv.remove(); }, 2600); } } catch (e) { setTimeout(function () { zv.remove(); }, 2600); }
  // ---- перемикач міста ----
  $$(".h-tem button").forEach(function (b) { b.addEventListener("click", function () { var k = b.dataset.k; if (k === TEMA.t) return; if (k === "foto" && !TEMA.foto) { $(".vygl").scrollIntoView({ behavior: tykho ? "auto" : "smooth" }); return; } var r = b.getBoundingClientRect(); if (k !== "foto") MIASTO.ob(k + "-v"); TEMA.kolom(k, r.left + r.width / 2, r.top + r.height / 2); }); b.addEventListener("pointerenter", function () { if (b.dataset.k !== "foto") MIASTO.ob(b.dataset.k + "-v"); }); });
  function temy() { $$(".h-tem button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.k === TEMA.t); }); } addEventListener("tema", temy); temy();
  home.classList.add("je");
  var stan = -1, hid = false;
  // ---- місто живе, поки його видно; від гортання воно темнішає ----
  new IntersectionObserver(function (e) { hid = !e[0].isIntersecting; if (!home.hidden && !hid) sc.start(); else sc.stop(); }).observe($(".svt"));
  addEventListener("pointermove", function (e) { if (home.hidden) return; mx = e.clientX; my = e.clientY; sc.px = mx / innerWidth * 2 - 1; sc.py = my / innerHeight * 2 - 1; }, { passive: true });
  // ---- історія ночі: гортання веде кадри ----
  var li = $$(".nch-t li"), cr = $$(".nch-p i"), kd = $$(".km figure"), K = li.length;
  function skrol() {
    if (home.hidden) return; var r = nch.getBoundingClientRect(), d = r.height - innerHeight, p = Math.max(0, Math.min(1, -r.top / d)), s = Math.min(K - 1, Math.floor(p * K)), h = Math.min(1, scrollY / innerHeight); sc.zsuv = tykho ? 0 : Math.min(1.2, h * .9); if (!sc.ruh && !tykho) sc.n = .5 + h * .5;
    cr.forEach(function (c, i) { c.style.setProperty("--p", Math.max(0, Math.min(1, p * K - i)).toFixed(3)); }); if (kd[s]) kd[s].style.setProperty("--z", (p * K - s).toFixed(3));
    if (r.top > innerHeight * .9) return; if (s === stan) return; var buv = stan; stan = s; nch.dataset.s = s;
    li.forEach(function (x, i) { x.classList.toggle("on", i === s); }); kd.forEach(function (x, i) { x.classList.toggle("bu", i === buv && i !== s); x.classList.toggle("on", i === s); var im = x.firstElementChild; if (im.dataset.src && i <= s + 2) { im.src = im.dataset.src; delete im.dataset.src; } });
  }
  addEventListener("scroll", skrol, { passive: true }); addEventListener("resize", skrol); skrol();
  // ---- поява секцій ----
  var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("vyd"); io.unobserve(x.target); } }); }, { threshold: .3 }); $$(".roli, .hst, .fnl, .lih, .kin").forEach(function (s) { io.observe(s); }); $$(".rl li").forEach(function (l, i) { l.style.setProperty("--i", i); });
  // ---- картки: нахил за мишкою й друге обличчя ----
  $$(".rl li").forEach(function (l) {
    var k = l.querySelector(".rk"), T0 = 0; k.addEventListener("click", function () { if (Date.now() - T0 < 350 && miska) return; k.classList.toggle("f"); k.setAttribute("aria-pressed", k.classList.contains("f")); Zv.play("deal"); });
    if (!miska) return; l.addEventListener("pointerenter", function () { T0 = Date.now(); k.classList.add("f"); }); l.addEventListener("pointerleave", function () { k.classList.remove("f", "ru"); k.style.setProperty("--ry", "0deg"); k.style.setProperty("--rx", "0deg"); });
    if (!tykho) l.addEventListener("pointermove", function (e) { if (Date.now() - T0 > 750) k.classList.add("ru"); var r = l.getBoundingClientRect(); k.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 24 + "deg"); k.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.width / 1.33) * 18 + "deg"); });
  });
  // ---- ліхтарик ----
  var lv = $(".lih-v"), lk = $(".lih-k"), zn = 0, ln = $(".lih-n"), kn = $$(".lih-b button"), chip = false;
  function sv(x, y) { var r = lk.getBoundingClientRect(); lk.style.setProperty("--x", x - r.left + "px"); lk.style.setProperty("--y", y - r.top + "px"); }
  lv.addEventListener("pointermove", function (e) { chip = true; sv(e.clientX, e.clientY); });
  lv.addEventListener("pointerdown", function (e) { chip = true; sv(e.clientX, e.clientY); });
  lv.addEventListener("scroll", function () { chip = true; var r = lk.getBoundingClientRect(); sv(innerWidth / 2, r.top + r.height * .62); }, { passive: true }); // на телефоні вулицю гортають, а промінь тримається посередині
  // поки ніхто не чіпає, промінь сам обшукує вулицю
  if (!tykho) (function blukai(t) { if (!chip && !home.hidden) { var r = lk.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) sv(innerWidth * (.5 + .34 * Math.sin(t / 2300)), r.top + r.height * (.55 + .2 * Math.sin(t / 1400))); } if (!chip) requestAnimationFrame(blukai); })(0);
  kn.forEach(function (b) {
    b.addEventListener("focus", function () { chip = true; var r = b.getBoundingClientRect(); sv(r.left + r.width / 2, r.top + r.height / 2); });
    b.addEventListener("click", function () { if (b.classList.contains("ok")) return; b.classList.add("ok"); b.disabled = true; zn++; ln.textContent = T.shN.replace("{n}", zn); ln.classList.remove("b"); void ln.offsetWidth; ln.classList.add("b"); if (zn === 3) { lk.classList.add("vse"); setTimeout(function () { var o = $(".lih-ok"); o.hidden = false; o.querySelector("button").focus({ preventScroll: true }); }, tykho ? 1 : 900); } });
  });
  return sc;
};
