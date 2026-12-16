/* МАФІЯ ОНЛАЙН: вибір оформлення й свого фото. Та сама панель стоїть на головній і відкривається в кімнаті */
window.VYHLIAD = function (n, T, o) {
  "use strict"; o = o || {};
  var lang = document.documentElement.lang === "en" ? "en" : "uk", tykho = MIASTO.tykho(), im = lang === "en" ? ["Olivia", "Nick", "Sofia", "Max", "Lisa", "Tim"] : ["Оля", "Назар", "Софія", "Максим", "Ліза", "Тимур"];
  var KART = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 5 5"/></svg>';
  n.classList.add("vg"); n.innerHTML = '<div class="vg-p"><canvas aria-hidden="true"></canvas><div class="vg-s" aria-hidden="true">' + im.map(function (x, i) { return '<div class="pl" style="--w:150px"><div class="vg-l">' + MIASTO.liudyna(i) + '</div><div class="nm"><i>' + (i + 1) + "</i><span>" + x + "</span></div></div>"; }).join("") + '</div><p class="vg-h" hidden>' + T.vDrag + '</p></div><div class="vg-t" role="group" aria-label="' + T.vyh + '">' + TEMA.KL.map(function (k) { return '<button type="button" data-k="' + k + '"><canvas aria-hidden="true"></canvas><span>' + TEMA.T[k][lang] + "</span></button>"; }).join("") + '<button type="button" data-k="foto"><span class="vg-i">' + KART + "</span><span>" + T.vFoto + '</span></button></div><div class="vg-f"><input type="file" accept="image/*" class="sr-o" tabindex="-1" aria-hidden="true"><p class="vg-n"></p><div class="vg-c"><label class="vg-d"><span>' + T.vDim + '</span><input type="range" min="0" max="80" data-dim></label><label class="vg-m"><span>' + T.vMirka + '</span><input type="range" min="50" max="100" data-mir></label></div><div class="rw"><button class="btn sm" type="button" data-nove></button><button class="btn tem sm" type="button" data-shab>' + T.vShab + '</button><button class="btn tem sm" type="button" data-pryb>' + T.vPryb + '</button></div><p class="er" role="alert"></p></div>';
  var $ = function (s) { return n.querySelector(s); }, cv = $(".vg-p canvas"), sc = new MIASTO.Scena(cv), fi = $("[type=file]"), er = $(".er"), kn = [].slice.call(n.querySelectorAll(".vg-t button")), mini = [];
  sc.vul = true; sc.h = .66; sc.x = .5; sc.y = .22; sc.n = .5; sc.vikna = .7; sc.mis = false; sc.kit = 9;
  kn.forEach(function (b) { var c = b.querySelector("canvas"); if (!c) return; var s = new MIASTO.Scena(c); s.tema = b.dataset.k; s.x = .68; s.y = .42; s.n = .78; s.vikna = .6; s.h = .75; s.kit = 9; mini.push(s); });
  function maliui() { mini.forEach(function (s) { s.kadr(); }); sc.kadr(); }
  function stan() {
    var f = TEMA.t === "foto"; kn.forEach(function (b) { var ob = b.dataset.k === TEMA.t; b.setAttribute("aria-pressed", ob); }); var i = $(".vg-i"); if (TEMA.foto) { i.style.backgroundImage = "url(" + TEMA.foto.im.src + ")"; i.classList.add("je"); } else { i.style.backgroundImage = ""; i.classList.remove("je"); }
    $(".vg-p").classList.toggle("f", f); $(".vg-h").hidden = !f; $(".vg-d").hidden = !f; $("[data-pryb]").hidden = !TEMA.foto; $("[data-nove]").textContent = TEMA.foto ? T.vInshe : T.vNove; $(".vg-n").textContent = T.vFormat; if (f) $("[data-dim]").value = TEMA.foto.dim * 100; $("[data-mir]").value = TEMA.rozmir * 100; n.style.setProperty("--mir", TEMA.rozmir); requestAnimationFrame(function () { sc.kadr(); });
  }
  function nove(file) { er.textContent = ""; TEMA.vziaty(file).then(function (r) { if (r.mal) er.textContent = T.vMale; if (o.zmina) o.zmina("foto"); }, function () { er.textContent = T.vErr; }); }
  n.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !n.contains(b)) return; var k = b.dataset.k;
    if (k === "foto" && !TEMA.foto || "nove" in b.dataset) { fi.click(); return; }
    if (k) { if (k === TEMA.t) return; var r = b.getBoundingClientRect(); er.textContent = ""; if (o.kimnata) TEMA.vstan(k); else TEMA.kolom(k, r.left + r.width / 2, r.top + r.height / 2); if (o.zmina) o.zmina(k); }
    if ("pryb" in b.dataset) { TEMA.pryb(); if (o.zmina) o.zmina("stare"); } if ("shab" in b.dataset) TEMA.shablon(T.vSh);
  });
  fi.addEventListener("change", function () { if (fi.files[0]) nove(fi.files[0]); fi.value = ""; });
  $("[data-dim]").addEventListener("input", function () { TEMA.foto.dim = this.value / 100; TEMA.zber(); dispatchEvent(new Event("tema")); });
  $("[data-mir]").addEventListener("input", function () { TEMA.mirka(this.value / 100); });
  // фото можна кинути просто сюди
  n.addEventListener("dragover", function (e) { e.preventDefault(); n.classList.add("ki"); }); n.addEventListener("dragleave", function (e) { if (!n.contains(e.relatedTarget)) n.classList.remove("ki"); }); n.addEventListener("drop", function (e) { e.preventDefault(); n.classList.remove("ki"); var f = e.dataTransfer.files[0]; if (f) nove(f); });
  // перетягнути фото в кадрі
  var p0 = null, vp = $(".vg-p"); vp.addEventListener("pointerdown", function (e) { if (TEMA.t !== "foto") return; p0 = [e.clientX, e.clientY, TEMA.foto.fx, TEMA.foto.fy]; vp.setPointerCapture(e.pointerId); e.preventDefault(); });
  vp.addEventListener("pointermove", function (e) { if (!p0) return; var r = vp.getBoundingClientRect(), F = TEMA.foto, k = Math.max(r.width / F.im.naturalWidth, r.height / F.im.naturalHeight), dx = F.im.naturalWidth * k - r.width, dy = F.im.naturalHeight * k - r.height, c = function (v) { return Math.max(0, Math.min(1, v)); }; if (dx > 2) F.fx = c(p0[2] - (e.clientX - p0[0]) / dx); if (dy > 2) F.fy = c(p0[3] - (e.clientY - p0[1]) / dy); sc.kadr(); });
  ["pointerup", "pointercancel"].forEach(function (x) { vp.addEventListener(x, function () { if (p0) { p0 = null; TEMA.zber(); dispatchEvent(new Event("tema")); } }); });
  function naTemu() { if (!n.isConnected) { removeEventListener("tema", naTemu); return; } stan(); }
  addEventListener("tema", naTemu); stan(); requestAnimationFrame(maliui); addEventListener("resize", function () { if (n.isConnected) maliui(); });
  var io = new IntersectionObserver(function (e) { if (!n.isConnected) { sc.stop(); io.disconnect(); } else if (e[0].isIntersecting) { maliui(); sc.start(); } else sc.stop(); }); io.observe(vp);
  return { stop: function () { sc.stop(); io.disconnect(); removeEventListener("tema", naTemu); } };
};
