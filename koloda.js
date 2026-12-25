/* МАФІЯ ОНЛАЙН: інтерактив на головній. Ліхтарик, колода ролей, склад столу, панель розділів */
(function () {
  "use strict";
  const home = document.getElementById("home");
  if (!home || location.search.match(/[?&](r|bot|efir|hliad|nova)=/)) return;
  const lang = document.documentElement.lang === "en" ? "en" : "uk", T = TXT[lang], N = T.nv;
  const tykho = matchMedia("(prefers-reduced-motion: reduce)").matches, $ = s => home.querySelector(s), $$ = s => [...home.querySelectorAll(s)];
  const GL = "cubic-bezier(.17,.84,.26,1)", foto = r => BAZA + "img/foto/rol-" + r + ".webp";

  // ---------- Перехід до розділу ----------
  home.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const n = document.getElementById(a.getAttribute("href").slice(1)); if (!n) return; e.preventDefault();
    n.scrollIntoView({ behavior: tykho ? "auto" : "smooth", block: "start" }); n.tabIndex = -1; n.focus({ preventScroll: true });
  });
  // ---------- Шеренга ролей: на комп'ютері розсувається вибрана, на телефоні картки гортають пальцем ----------
  const SH = $$(".sh-k"), shyr = matchMedia("(min-width: 761px)");
  function rolia(i, focus) {
    SH.forEach((k, j) => { const on = i === j, b = k.querySelector("button"); k.classList.toggle("on", on); if (on && shyr.matches) k.querySelector("img").sizes = "660px"; b.setAttribute("aria-expanded", String(on || !shyr.matches)); });
    if (focus) SH[i].querySelector("button").focus({ preventScroll: true });
  }
  SH.forEach((k, i) => {
    let t = 0;
    k.addEventListener("click", () => rolia(i));
    k.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && shyr.matches) t = setTimeout(() => rolia(i), 130); });
    k.addEventListener("pointerleave", () => clearTimeout(t));
    k.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && shyr.matches) { e.preventDefault(); rolia((i + d + SH.length) % SH.length, true); } });
  });
  shyr.addEventListener("change", () => rolia(0)); rolia(0);

  // ---------- Стіл: ніч, ранок, день і голосування йдуть по колу, доки читач не вибере сам ----------
  const ek = $(".ek"), P = $$(".ek-p"), fb = $$(".fk-k button"), fs = $(".fk-s"); let faza = 0, sam = true, vydno = false, tf = 0, th = [];
  function pokazhy(i) {
    faza = i; th.forEach(clearTimeout); th = []; ek.dataset.f = i; fb.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); fs.textContent = N.st[i][1];
    P.forEach((p, j) => { const zn = j === 3 && i > 0; p.classList.toggle("vy", zn); p.classList.toggle("ho", i === 2 && j === 0); p.querySelector("b").textContent = ""; p.querySelector("small").textContent = zn ? N.stR[0] : ""; });
    if (i === 3) { const kin = () => { P[1].classList.add("vy"); P[1].querySelector("small").textContent = N.stR[1]; };
      const V = [1, 5, 1, 0, 1, 1]; if (tykho) { P[1].querySelector("b").textContent = 4; kin(); } else { const C = {}; V.forEach((g, k) => th.push(setTimeout(() => { C[g] = (C[g] || 0) + 1; const b = P[g].querySelector("b"); b.textContent = C[g]; b.animate([{ transform: "scale(1.7)" }, { transform: "none" }], { duration: 320, easing: GL }); }, 450 + k * 430))); th.push(setTimeout(kin, 3500)); } }
  }
  function kolo() { clearTimeout(tf); if (sam && vydno && !tykho) tf = setTimeout(() => { pokazhy((faza + 1) % 4); kolo(); }, faza === 3 ? 6400 : 4200); }
  fb.forEach((b, i) => { b.onclick = () => { sam = false; clearTimeout(tf); pokazhy(i); }; });
  if (window.IntersectionObserver) new IntersectionObserver(L => { vydno = L[L.length - 1].isIntersecting; kolo(); }, { threshold: .4 }).observe(ek);

  // ---------- Останній кадр: ліхтарик шукає мафію в темряві ----------
  const kn = $(".kn2");
  if (!tykho) {
    let x = .5, y = .45, cx = .5, cy = .45, ruka = 0, id = 0, bach = false;
    const kr = t => { id = 0; if (!bach || document.hidden) return; if (t - ruka > 2600) { x = .5 + Math.sin(t / 2300) * .4; y = .42 + Math.sin(t / 1500) * .1; } cx += (x - cx) * .07; cy += (y - cy) * .07; kn.style.setProperty("--x", (cx * 100).toFixed(2) + "%"); kn.style.setProperty("--y", (cy * 100).toFixed(2) + "%"); id = requestAnimationFrame(kr); };
    kn.addEventListener("pointermove", e => { const b = kn.getBoundingClientRect(); x = (e.clientX - b.left) / b.width; y = (e.clientY - b.top) / b.height; ruka = performance.now(); }, { passive: true });
    if (window.IntersectionObserver) new IntersectionObserver(L => { bach = L[L.length - 1].isIntersecting; if (bach && !id) id = requestAnimationFrame(kr); }).observe(kn);
    document.addEventListener("visibilitychange", () => { if (bach && !document.hidden && !id) id = requestAnimationFrame(kr); });
  }

  // ---------- Верхня панель: на телефоні з'являється, коли гортають угору ----------
  const bar = $(".bar"); let y0 = scrollY, pot = 0;
  function panel() {
    pot = 0; const y = scrollY, d = y - y0, dali = y > innerHeight * .92;
    if (Math.abs(d) > 6 || !dali) { const on = dali && (innerWidth > 760 || d < 0); bar.classList.toggle("on", on); bar.inert = !on; y0 = y; }
    bar.style.setProperty("--p", (y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4));
  }
  addEventListener("scroll", () => { if (!pot) pot = requestAnimationFrame(panel); }, { passive: true }); panel();
  const L4 = $$(".bar nav a"), S4 = L4.map(a => document.getElementById(a.getAttribute("href").slice(1)));
  if (window.IntersectionObserver) { const io = new IntersectionObserver(L => L.forEach(e => L4[S4.indexOf(e.target)].classList.toggle("tut", e.isIntersecting)), { rootMargin: "-45% 0px -54% 0px" }); S4.forEach(s => io.observe(s)); }

  // ---------- Ліхтарик: світло йде за мишкою, чоловік ледь відступає ----------
  const af = $(".af");
  if (!tykho && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const sv = $(".af-s"), don = $(".don"); let tx = 0, ty = 0, x = 0, y = 0, id = 0, cas = 0;
    const krok = t => { const k = 1 - Math.exp(-Math.min(50, t - cas) / 90); cas = t; x += (tx - x) * k; y += (ty - y) * k;
      sv.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"; don.style.setProperty("--px", ((.5 - x / innerWidth) * 22).toFixed(2) + "px"); don.style.setProperty("--py", ((.5 - y / innerHeight) * 12).toFixed(2) + "px");
      id = Math.abs(tx - x) + Math.abs(ty - y) > .4 ? requestAnimationFrame(krok) : 0; };
    af.addEventListener("pointermove", e => { const b = af.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; if (!af.classList.contains("lh")) { x = tx; y = ty; af.classList.add("lh"); } if (!id) { cas = performance.now(); id = requestAnimationFrame(krok); } }, { passive: true });
    af.addEventListener("pointerleave", () => af.classList.remove("lh"));
  }

  // ---------- Остання кімната: якщо вкладку закрили випадково ----------
  try { const z = JSON.parse(localStorage.getItem("mafia-ost") || "null"), a = $(".ost"); if (z && /^[A-Z0-9]{6}$/.test(z.c) && Date.now() - z.t < 108e5) { a.href = "?r=" + z.c; a.textContent = N.ost.replace("{c}", localStorage.getItem("mafia-stream") === "1" ? "••••••" : z.c); a.hidden = false; } } catch (e) {}

  // ---------- Візьміть картку: підняти, пауза, перевернути ----------
  const st = $(".kol-s"), rz = $(".kol-r"), K = $$(".kol-k"), RO = ["maf", "don", "cop", "doc", "cat", "man", "adv", "zhur", "civ"]; let zain = false, bulo = "", nast = "", cal = 0;
  const vyb = () => { do nast = RO[Math.floor(Math.random() * RO.length)]; while (nast === bulo); new Image().src = foto(nast); };
  if (window.IntersectionObserver) new IntersectionObserver((L, io) => { if (L[0].isIntersecting) { io.disconnect(); st.classList.add("rozd"); vyb(); } }, { threshold: .35 }).observe(st); else { st.classList.add("rozd"); vyb(); }
  function vziaty(k) {
    if (zain) return; zain = true; if (!nast) vyb(); const r = nast, q = T.ro[r]; bulo = r; MIASTO.Zv.play("deal");
    rz.innerHTML = '<div class="kol-c b-' + q[0] + '"><div class="kol-i"><i class="ks kol-z"></i><div class="kol-f"><img src="' + foto(r) + '" alt=""></div></div></div><div class="kol-o" role="status"><p>' + T.vytS + "</p><h3>" + T.roli[r][0] + '</h3><p class="r-h">' + q[1] + '</p><p class="r-b">' + T.bik[q[0]] + '</p><div class="rw"><button class="btn" type="button">' + T.vytSh + '</button><a class="btn ch" href="?bot=gravets&nav=1">' + T.sprob + "</a></div></div>";
    const a = k.getBoundingClientRect(), kut = +k.style.getPropertyValue("--i") * 5; rz.hidden = false; st.classList.add("vz"); k.classList.add("moia");
    const c = rz.querySelector(".kol-c"), i = rz.querySelector(".kol-i"), o = rz.querySelector(".kol-o"), b = c.getBoundingClientRect(), nazad = o.querySelector("button");
    const kin = () => { o.classList.add("vyd"); nazad.focus({ preventScroll: true }); };
    const vs = st.getBoundingClientRect(); if (vs.top < 50 || vs.bottom > innerHeight + 8) st.scrollIntoView({ behavior: tykho ? "auto" : "smooth", block: "center" });
    const zv = "translate(" + (a.left + a.width / 2 - b.left - b.width / 2) + "px," + (a.top + a.height / 2 - b.top - b.height / 2) + "px) scale(" + k.offsetWidth / b.width + ") rotate(" + kut + "deg)";
    if (tykho) kin(); else {
      c.animate([{ transform: zv }, { transform: "none" }], { duration: 640, easing: GL });
      i.animate([{ transform: "rotateY(180deg)", offset: 0 }, { transform: "rotateY(180deg)", offset: .62, easing: "cubic-bezier(.6,0,.2,1)" }, { transform: "none", offset: 1 }], { duration: 1560 });
      setTimeout(() => { st.classList.add("sp"); MIASTO.Zv.play(q[0] === "c" ? "yes" : "no"); }, 1240); setTimeout(kin, 1330);
    }
    nazad.onclick = () => { // картка повертається в колоду, колода розкладається знову
      nazad.disabled = true; o.classList.remove("vyd"); st.classList.remove("sp"); vyb();
      const vse = () => { rz.hidden = true; rz.innerHTML = ""; k.classList.remove("moia"); st.classList.remove("vz", "rozd"); void st.offsetWidth; st.classList.add("rozd"); zain = false; K[4].focus({ preventScroll: true }); };
      if (tykho) return vse();
      i.animate([{ transform: "none" }, { transform: "rotateY(-180deg)" }], { duration: 380, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" });
      c.animate([{ transform: "none" }, { transform: zv.replace(/rotate\(.*/, "rotate(0deg)"), opacity: 1 }], { duration: 460, delay: 120, easing: "cubic-bezier(.6,0,.8,.3)", fill: "forwards" }).finished.then(vse, vse);
    };
  }
  K.forEach(k => { k.onclick = () => vziaty(k); });

  // ---------- Скільки вас: картки розходяться за столом ----------
  const pv = $("#sk-r"), sg = $(".sk-g"), sn = $(".sk-n output"), ss = $(".sk-n span"), sr = $(".sk-r"); let n0 = 8;
  function nabir(n) { const q = HRA.nabir(n), L = []; ["don", "maf", "cop", "doc", "cat"].forEach(r => { for (let i = 0; i < q[r]; i++) L.push(r + "-" + i); }); for (let i = 0; L.length < n; i++) L.push("civ-" + i); return L; }
  function sklad() {
    const n = +pv.value; pv.style.setProperty("--v", (n - 4) / 8 * 100 + "%"); if (n === n0) return; const L = nabir(n), q = HRA.nabir(n), m = q.maf + q.don, E = {}, D = {}; [...sg.children].forEach(x => { if (x.dataset.k) { E[x.dataset.k] = x; D[x.dataset.k] = [x.offsetLeft, x.offsetTop, x.offsetWidth]; } });
    sn.textContent = n; ss.textContent = n < 5 ? N.skG4 : N.skG; sr.textContent = N.skR.replace("{m}", m).replace("{c}", n - m); pv.setAttribute("aria-valuetext", n + " " + ss.textContent);
    if (!tykho) sn.animate([{ transform: "translateY(" + (n > n0 ? .35 : -.35) + "em)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: GL });
    n0 = n; Object.keys(E).forEach(k => { if (L.indexOf(k) < 0) E[k].remove(); });
    let nov = 0; L.forEach(k => { let x = E[k]; const r = k.split("-")[0]; if (!x) { x = document.createElement("li"); x.dataset.k = k; x.className = "b-" + T.ro[r][0]; x.innerHTML = '<img src="' + BAZA + "img/foto/rol-" + r + '-s.webp" alt=""><span>' + T.roli[r][0] + "</span>"; } sg.append(x); });
    if (tykho) return; [...sg.children].forEach(x => { const d = D[x.dataset.k]; if (!d) { x.animate([{ transform: "translate(-3rem,4rem) rotate(-14deg) scale(.7)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, delay: nov++ * 50, easing: GL, fill: "backwards" }); return; } const dx = d[0] - x.offsetLeft, dy = d[1] - x.offsetTop; if (dx || dy) x.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 460, easing: GL }); });
  }
  pv.oninput = sklad; sklad();
})();
