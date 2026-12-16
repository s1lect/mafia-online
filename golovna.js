/* МАФІЯ ОНЛАЙН: рухи головної сторінки. Завіса, місто, історія однієї ночі, картки ролей, ліхтарик */
window.GOLOVNA = function (home, T, Zv) {
  "use strict";
  var $ = function (s) { return home.querySelector(s); }, $$ = function (s) { return [].slice.call(home.querySelectorAll(s)); }, tykho = MIASTO.tykho(), miska = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var cv = $("canvas"), sc = new MIASTO.Scena(cv), nch = $(".nch"), zv = $(".zav"), mx = 0, my = 0, zap = 0; sc.n = .5; sc.x = .7; sc.y = .3; sc.mis = false; sc.lx = innerWidth > 900 ? .7 : .5; sc.start();
  // завіса відкривається раз за відвідини
  try { if (sessionStorage.getItem("mafia-zav")) zv.remove(); else { sessionStorage.setItem("mafia-zav", 1); setTimeout(function () { zv.remove(); }, 2600); } } catch (e) { setTimeout(function () { zv.remove(); }, 2600); }
  home.classList.add("je");
  var stan = -1, hid = false;
  // ---- місто живе, поки його видно; від гортання воно темнішає ----
  new IntersectionObserver(function (e) { hid = !e[0].isIntersecting; if (!home.hidden && !hid) sc.start(); else sc.stop(); }).observe($(".svt"));
  addEventListener("pointermove", function (e) { if (home.hidden) return; mx = e.clientX; my = e.clientY; svitlo(); sc.px = mx / innerWidth * 2 - 1; sc.py = my / innerHeight * 2 - 1; }, { passive: true });
  // лампа: обличчя світліше, коли мишка ближче до нього
  var cho = $(".cho"), zs = 0; function svitlo() { if (zs || tykho) return; zs = 1; requestAnimationFrame(function () { zs = 0; var r = cho.getBoundingClientRect(), d = Math.hypot(mx - r.left - r.width * .52, my - r.top - r.height * .3) / innerWidth; cho.style.setProperty("--sv", (1.16 - Math.min(.42, d * .75)).toFixed(3)); }); }
  // ---- активність: витягнути картку з руки ----
  var kb = $(".h-krt"), RL = ["maf", "don", "cop", "doc", "cat", "civ"], ostr = ""; RL.concat("").forEach(function () {});
  kb.addEventListener("pointerenter", function () { RL.forEach(function (r) { new Image().src = BAZA + "img/karta/" + r + "-n.webp"; }); new Image().src = BAZA + "img/karta/spyna.webp"; }, { once: true });
  kb.addEventListener("click", tiahny);
  function tiahny() {
    var L = RL.filter(function (x) { return x !== ostr; }), r = ostr = L[HRA.rnd(L.length)], st = document.querySelector(".vyt"), k = kb.getBoundingClientRect(), d = document.createElement("div"); if (st) st.remove(); d.className = "vyt"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", T.roli[r][0]);
    d.innerHTML = '<div><div class="kkk"><span><img src="' + BAZA + 'img/karta/spyna.webp" alt=""><img src="' + BAZA + "img/karta/" + r + '-n.webp" alt=""></span></div><div class="op"><p style="margin:0 0 .4rem">' + T.vytS + "</p><h2>" + T.roli[r][0] + "</h2><p>" + T.roli[r][1] + '</p><div class="rw"><button class="btn" type="button" data-a="n">' + T.create + '</button><button class="btn tem" type="button" data-a="s">' + T.vytSh + '</button><button class="btn tem" type="button" data-a="z">' + T.close + "</button></div></div></div>";
    document.body.appendChild(d); var c = d.querySelector(".kkk").getBoundingClientRect(); d.style.setProperty("--dx", k.left + k.width / 2 - c.left - c.width / 2 + "px"); d.style.setProperty("--dy", k.top + k.height / 2 - c.top - c.height / 2 + "px"); Zv.play("deal");
    function zak() { d.remove(); removeEventListener("keydown", kl); kb.focus({ preventScroll: true }); } function kl(e) { if (e.key === "Escape") zak(); if (e.key === "Tab") { var B = [].slice.call(d.querySelectorAll("button")), i = B.indexOf(document.activeElement); e.preventDefault(); B[(i + (e.shiftKey ? -1 : 1) + B.length) % B.length].focus(); } } addEventListener("keydown", kl);
    d.addEventListener("click", function (e) { var a = e.target.dataset.a; if (a === "n") { zak(); $("[data-new]").click(); } else if (a === "s") { removeEventListener("keydown", kl); tiahny(); } else if (a === "z" || e.target === d) zak(); }); d.querySelector("[data-a=n]").focus({ preventScroll: true });
  }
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
  var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("vyd"); io.unobserve(x.target); } }); }, { threshold: .3 }); $$(".roli, .hst, .fnl, .lih, .kin, .bre").forEach(function (s) { io.observe(s); });
  // ---- ролі: список і одна картка з двома обличчями ----
  (function () {
    var rk = $(".rk"), im = rk.querySelectorAll("img"), B = $$(".rol li button"), pb = $(".rol-p button"), zt = 0;
    function lyt(n) { rk.classList.toggle("f", n); pb.textContent = n ? T.denP : T.nichP; rk.setAttribute("aria-label", pb.textContent); } function per() { lyt(!rk.classList.contains("f")); Zv.play("deal"); }
    rk.addEventListener("click", per); pb.addEventListener("click", per);
    function rol(b) { if (b.getAttribute("aria-pressed") === "true") return; B.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); var r = b.dataset.r, n = rk.classList.contains("f"); new Image().src = BAZA + "img/karta/" + r + "-n.webp"; clearTimeout(zt);
      // нове обличчя підставляємо зі зворотного боку, тому картка просто перевертається
      im[n ? 0 : 1].src = BAZA + "img/karta/" + r + (n ? "-d" : "-n") + ".webp"; lyt(!n); zt = setTimeout(function () { im[n ? 1 : 0].src = BAZA + "img/karta/" + r + (n ? "-n" : "-d") + ".webp"; }, tykho ? 1 : 620); }
    B.forEach(function (b) { b.addEventListener("click", function () { rol(b); }); if (miska) b.addEventListener("pointerenter", function () { clearTimeout(b.z); b.z = setTimeout(function () { rol(b); }, 140); }); b.addEventListener("pointerleave", function () { clearTimeout(b.z); }); });
    if (miska && !tykho) { rk.addEventListener("pointermove", function (e) { var r = rk.getBoundingClientRect(); rk.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 16 + "deg"); rk.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 12 + "deg"); }); rk.addEventListener("pointerleave", function () { rk.style.setProperty("--ry", "0deg"); rk.style.setProperty("--rx", "0deg"); }); }
  })();
  // ---- хто бреше: три справи на логіку ----
  (function () {
    var p = $(".pid3"), v = $(".bre-v"), n = 0;
    function sprava() { var S = T.br[n]; p.className = "pid3"; p.innerHTML = S.slice(0, 3).map(function (x, i) { return '<button type="button" data-i="' + i + '"><figure><img src="' + BAZA + "img/lytse/" + x[0] + '.webp" alt="" loading="lazy"></figure><span><b>' + x[1] + "</b><q>«" + x[2] + "»</q></span></button>"; }).join(""); v.innerHTML = "<p>" + T.brN.replace("{n}", n + 1) + "</p>"; }
    p.addEventListener("click", function (e) { var b = e.target.closest("button"), S = T.br[n]; if (!b || p.classList.contains("vid")) return; var i = +b.dataset.i, ok = i === S[3]; p.classList.add("vid"); [].forEach.call(p.children, function (x, j) { x.classList.add(j === S[3] ? "ta" : "ni"); }); var s = document.createElement("strong"); s.className = "sht"; s.textContent = T.brM; p.children[S[3]].firstChild.appendChild(s); Zv.play(ok ? "yes" : "no"); v.innerHTML = "<p>" + (ok ? T.brOk : T.brNo) + " " + S[4] + '</p><button class="btn sm" type="button">' + (n < 2 ? T.brD : T.brZ) + "</button>"; v.lastChild.onclick = function () { n = (n + 1) % 3; sprava(); p.firstChild.focus({ preventScroll: true }); }; });
    sprava();
  })();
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
