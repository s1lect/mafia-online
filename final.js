/* МАФІЯ ОНЛАЙН: після партії. Газета, афіша, титри, ключова мить і альбом. Фото лишаються у вашому браузері */
window.FINAL = (function () {
  "use strict";
  var me = {}, f = TXT.f, tykho = MIASTO.tykho();
  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function en() { return document.documentElement.lang === "en"; } function T() { return TXT[en() ? "en" : "uk"]; }
  function mn(n, L) { if (en()) return n === 1 ? L[0] : L[1]; var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? L[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? L[1] : L[2]; }
  function zerno(s) { for (var h = 7, i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  // ---------- Альбом у браузері ----------
  me.partii = function () { try { return JSON.parse(localStorage.getItem("mafia-albom")) || []; } catch (e) { return []; } };
  me.SP = [["spyna", 0], ["s2", 3], ["s3", 8], ["s4", 15]];
  me.spyna = function () { var k = null; try { k = localStorage.getItem("mafia-spyna"); } catch (e) {} var n = me.partii().length; return me.SP.some(function (x) { return x[0] === k && n >= x[1]; }) ? k : "spyna"; };
  function zapys(v, z) {
    if (!v.kto || !v.me) return; var r = (v.kto.filter(function (p) { return p.id === v.me.id; })[0] || {}).role; if (!r) return; var key = zerno(v.kto.map(function (p) { return p.id + p.role; }).join() + (v.log || []).length), L = me.partii(); if (L.some(function (x) { return x.k === key; })) return;
    L.unshift({ k: key, d: Date.now(), z: z, r: r, w: peremih(v, r), n: v.kto.length, c: v.winner }); try { localStorage.setItem("mafia-albom", JSON.stringify(L.slice(0, 60))); } catch (e) {}
  }
  function peremih(v, r) { return v.winner === "man" ? r === "man" : v.winner === "mafia" ? !!HRA.MAF[r] : !HRA.MAF[r] && r !== "man"; }
  // ---------- Що сталося за партію ----------
  function im(v, id) { var p = (v.kto || []).filter(function (x) { return x.id === id; })[0]; return p ? p.name : "?"; } function rl(v, id) { var p = (v.kto || []).filter(function (x) { return x.id === id; })[0]; return p ? p.role : null; }
  function myt(v) { var L = (v.log || []).filter(function (x) { return x.t === "vote" || x.t === "night" || x.t === "man"; }); return L[L.length - 1] || null; }
  me.nazva = function (v) { var L = T().nazvy[v.winner] || T().nazvy.town; return L[zerno((v.kto || []).map(function (p) { return p.id; }).join() + (v.log || []).length) % L.length]; };
  function rozpovid(v) {
    var t = T(), L = v.log || [], o = [], n = (v.kto || []).length, one = function (k, fn) { return L.filter(function (x) { return x.t === k && (!fn || fn(x)); }); }; o.push(f(t.g1, { d: v.day, dn: mn(v.day, t.dni), n: n, nn: mn(n, t.hrav) }));
    var a = one("night").concat(one("man")).sort(function (x, y) { return x.n - y.n; })[0]; if (a) o.push(f(t.g2, { x: im(v, a.id) })); var s = one("saved")[0]; if (s) o.push(f(t.g3, { x: im(v, s.id), n: s.n })); var c = one("cop", function (x) { return x.ok; })[0]; if (c) o.push(f(t.g4, { x: im(v, c.id) }));
    if (one("cat", function (x) { return HRA.MAF[rl(v, x.id)]; }).length && one("miss").length) o.push(t.g9); var p = one("vote", function (x) { return !HRA.MAF[rl(v, x.id)] && rl(v, x.id) !== "man"; }).map(function (x) { return im(v, x.id); }); if (p.length) o.push(f(t.g5, { x: p.join(", ") }));
    var m = myt(v); if (m && m.t === "vote" && v.winner === "town") o.push(f(t.g6, { d: m.d, x: im(v, m.id) })); o.push(f(t.g7, { x: (v.kto || []).filter(function (x) { return HRA.MAF[x.role] || x.role === "man"; }).map(function (x) { return x.name; }).join(", ") })); return o;
  }
  // Знімки ключових митей із віконця гравця: вісім кадрів поспіль
  me.znimok = function (G, id, k) { var t = G.tiles[id]; if (!t || !t.vid) return; var F = G.foto = G.foto || {}, L = F[k + id] = [], i = 0, v = t.vid; (function kr() { if (i++ >= 8) return; if (v.videoWidth && t.classList.contains("v")) { var c = el("canvas"); c.width = 480; c.height = 270; var s = Math.max(480 / v.videoWidth, 270 / v.videoHeight); try { c.getContext("2d").drawImage(v, (480 - v.videoWidth * s) / 2, (270 - v.videoHeight * s) / 2, v.videoWidth * s, v.videoHeight * s); L.push(c); } catch (e) {} } setTimeout(kr, 130); })(); };
  function ozhyvy(cv, L) { var x = cv.getContext("2d"), i = 0, d = 1; cv.width = 960; cv.height = 540; function m() { x.filter = "grayscale(1) contrast(1.15)"; x.drawImage(L[i], 0, 0, 960, 540); } m(); if (tykho || L.length < 2) return; var h = setInterval(function () { if (!cv.isConnected) return clearInterval(h); i += d; if (i >= L.length - 1 || i <= 0) d = -d; i = Math.max(0, Math.min(L.length - 1, i)); m(); }, 150); }
  function shar(c, h) { var p = document.activeElement, o = el("div", "fnk " + c, h); o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); document.body.appendChild(o); function zak() { o.remove(); removeEventListener("keydown", k); if (p && p.focus) p.focus(); } function k(e) { if (e.key === "Escape") zak(); if (e.key === "Tab") { var L = [].slice.call(o.querySelectorAll("button")), i = L.indexOf(document.activeElement); e.preventDefault(); if (L.length) L[(i + (e.shiftKey ? -1 : 1) + L.length) % L.length].focus(); } } addEventListener("keydown", k); o.addEventListener("click", function (e) { if (e.target === o || e.target.closest("[data-z]")) zak(); }); o.zak = zak; var b = o.querySelector("button"); if (b) b.focus({ preventScroll: true }); return o; }
  // ---------- Газета ----------
  me.hazeta = function (G) {
    var v = G.v, t = T(), m = myt(v), H = t.gh[v.winner] || t.gh.town, z = H[zerno(me.nazva(v)) % H.length], L = m && G.foto && (G.foto["o" + m.id]) || [], d = new Date().toLocaleDateString(en() ? "en-GB" : "uk-UA", { day: "numeric", month: "long", year: "numeric" }), R = rozpovid(v);
    var o = shar("gzt", '<article class="gz"><header><span>' + esc(d) + "</span><b>" + t.gazN + "</b><span>" + t.gazC + "</span></header><h2>" + esc(z) + '</h2><div class="gz-t"><figure>' + (L.length ? "<canvas></canvas>" : '<img src="' + BAZA + "img/moment/" + (v.winner === "town" ? "misto" : "mafiia2") + '.webp" alt="">') + "<figcaption>" + (m ? esc(f(m.t === "vote" ? t.m_vote : t.m_night, { d: m.d, n: m.n, x: im(v, m.id) })) : "") + '</figcaption></figure><div class="gz-s">' + R.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + '</div></div><ul>' + (v.kto || []).map(function (p) { var x = v.players.filter(function (y) { return y.id === p.id; })[0]; return '<li class="' + (x && x.alive ? "" : "ds") + '"><img src="' + BAZA + "img/karta/" + p.role + '-n.webp" alt=""><span><b>' + esc(p.name) + "</b>" + T().roli[p.role][0] + "</span></li>"; }).join("") + '</ul><button class="btn" type="button" data-z>' + t.close + "</button></article>"); if (L.length) ozhyvy(o.querySelector("canvas"), L); ZVUK.hrai("papir");
  };
  // ---------- Титри ----------
  me.tytry = function (G) {
    var v = G.v, t = T(), o = shar("ttr", '<img src="' + BAZA + 'img/moment/stsena.webp" alt=""><div class="tt"><h2>' + esc(me.nazva(v)) + "</h2><p>" + t.tytG + "</p><dl>" + (v.kto || []).map(function (p) { return "<dt>" + esc(p.name) + "</dt><dd>" + t.roli[p.role][0] + "</dd>"; }).join("") + "</dl><p>" + t.tytM + "</p><p>" + t.tytP + "</p><h2>" + t.tytK + '</h2></div><button class="btn tem sm" type="button" data-z>' + t.close + "</button>"); MUZ.hrai("vals", .9); if (!tykho) o.querySelector(".tt").addEventListener("animationend", function () { setTimeout(o.zak, 2600); });
  };
  // ---------- Афіша: картинка 1080×1920 ----------
  function obraz(s) { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = BAZA + s; }); }
  function krytyi(x, i, X, Y, W, H, fy) { var s = Math.max(W / i.width, H / i.height), w = i.width * s, h = i.height * s; x.drawImage(i, X + (W - w) / 2, Y + (H - h) * (fy == null ? .5 : fy), w, h); }
  function riadky(x, t, W) { var o = [], r = ""; t.split(" ").forEach(function (w) { if (x.measureText(r + " " + w).width > W && r) { o.push(r); r = w; } else r = r ? r + " " + w : w; }); o.push(r); return o; }
  me.maliui = function (v) {
    var t = T(), r = v.me && (v.kto.filter(function (p) { return p.id === v.me.id; })[0] || {}), my = r && r.role, dz = "Prata, Georgia, serif", bd = "Onest, Arial, sans-serif";
    return Promise.all([obraz("img/rich/" + (v.winner === "town" ? "myska" : "odyn") + ".webp"), my ? obraz("img/karta/" + my + "-n.webp") : obraz("img/rich/kapeliukh.webp"), document.fonts.load("80px Prata", "Мафія"), document.fonts.load("600 40px Onest", "Мафія")]).then(function (I) {
      var c = el("canvas"), x = c.getContext("2d"); c.width = 1080; c.height = 1920; krytyi(x, I[0], 0, 0, 1080, 1920, .2); var g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, "rgba(7,6,6,.88)"); g.addColorStop(.35, "rgba(7,6,6,.25)"); g.addColorStop(.55, "rgba(7,6,6,.55)"); g.addColorStop(.8, "rgba(7,6,6,.96)"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
      x.textAlign = "center"; x.fillStyle = "#EFE4CF"; x.font = "112px " + dz; var L = riadky(x, me.nazva(v), 940); L.forEach(function (s, i) { x.fillText(s, 540, 230 + i * 122); }); var y = 230 + L.length * 122;
      if (my) { x.save(); x.translate(540, y + 430); x.rotate(-.05); x.shadowColor = "rgba(0,0,0,.8)"; x.shadowBlur = 60; x.shadowOffsetY = 30; var w = 570, h = 760; x.drawImage(I[1], -w / 2, -h / 2, w, h); x.restore(); y += 880; x.fillStyle = "#EFE4CF"; x.font = "78px " + dz; x.fillText(t.roli[my][0], 540, y + 70); x.font = "600 46px " + bd; x.fillStyle = peremih(v, my) ? "#F2D27A" : "#E0525A"; x.fillText(peremih(v, my) ? t.afW : t.afL, 540, y + 148); y += 148; } else { x.drawImage(I[1], 290, y + 120, 500, 500 * I[1].height / I[1].width); y += 760; }
      x.fillStyle = "#EFE4CF"; x.font = "500 38px " + bd; riadky(x, v.kto.length + " " + mn(v.kto.length, t.hrav) + ", " + v.day + " " + mn(v.day, t.dni) + ". " + (v.winner === "man" ? t.winMan : v.winner === "town" ? t.winT : t.winM), 900).forEach(function (s, i) { x.fillText(s, 540, y + 80 + i * 52); });
      x.font = "700 46px " + bd; x.fillStyle = "#fff"; x.fillText("mafia-game.online", 540, 1800); x.font = "500 30px " + bd; x.fillStyle = "#C9BBA0"; x.fillText(t.by + ". " + t.by2, 540, 1852); return c;
    });
  };
  me.afisha = function (G) {
    var t = T(); me.maliui(G.v).then(function (c) { c.toBlob(function (b) {
      var u = URL.createObjectURL(b), o = shar("afs", '<div><img src="' + u + '" alt="' + t.afi + '"><div class="rw"><button class="btn" type="button" data-s>' + t.zberehty + '</button><button class="btn tem" type="button" data-p hidden>' + t.podil + '</button><button class="btn tem" type="button" data-z>' + t.close + "</button></div></div>"); ZVUK.hrai("kartka"); var F = new File([b], "mafia-afisha.png", { type: "image/png" }), p = o.querySelector("[data-p]"); if (navigator.canShare && navigator.canShare({ files: [F] })) { p.hidden = false; p.onclick = function () { navigator.share({ files: [F], text: "mafia-game.online" }).catch(function () {}); }; } o.querySelector("[data-s]").onclick = function () { var a = el("a"); a.href = u; a.download = "mafia-afisha.png"; a.click(); };
    }, "image/png"); });
  };
  // ---------- Альбом ----------
  me.albom = function (vuz) {
    var L = me.partii(), t = T(), w = L.filter(function (x) { return x.w; }).length, sp = me.spyna(); vuz.innerHTML = "<p>" + t.alP + "</p>" + (L.length ? "<p><b>" + f(t.alZ, { n: L.length, w: w }) + '</b></p><ul class="alb">' + L.slice(0, 12).map(function (x) { return '<li class="' + (x.w ? "w" : "") + '"><img src="' + BAZA + "img/karta/" + x.r + '-n.webp" alt=""><b>' + esc(x.z) + "</b><span>" + t.roli[x.r][0] + ". " + (x.w ? t.afW : t.afL) + "</span><time>" + new Date(x.d).toLocaleDateString(en() ? "en-GB" : "uk-UA", { day: "numeric", month: "short" }) + "</time></li>"; }).join("") + "</ul>" : '<p class="aln"><b>' + t.alN + "</b></p>") + "<h3>" + t.alS + '</h3><ul class="spn">' + me.SP.map(function (x, i) { var v = L.length >= x[1]; return '<li><button type="button" data-k="' + x[0] + '"' + (v ? "" : " disabled") + ' aria-pressed="' + (sp === x[0]) + '"><img src="' + BAZA + "img/karta/" + x[0] + '.webp" alt=""><b>' + t.spN[i] + "</b><span>" + (v ? (sp === x[0] ? t.alO : t.alB) : f(t.alV, { n: x[1] })) + "</span></button></li>"; }).join("") + "</ul>";
    vuz.onclick = function (e) { var b = e.target.closest("[data-k]"); if (!b || b.disabled) return; try { localStorage.setItem("mafia-spyna", b.dataset.k); } catch (x) {} ZVUK.hrai("kartka"); me.albom(vuz); };
  };
  me.kinets = function (G) { zapys(G.v, me.nazva(G.v)); };
  return me;
})();
