/* МАФІЯ ОНЛАЙН: оформлення. Кожне задає кольори міста на полотні; кольори сторінки лежать у style.css ([data-tema]) */
(function () {
  "use strict";
  // sky: верх, середина, низ; у кожному [день, вечір, ніч]. C: три ряди будинків
  // pol: місто не потрібне, тло малює scena.js (лампа, зелене сукно, газетний папір)
  var T = {
    klasyka: { uk: "Класика", en: "Classic", pol: "lampa", dah: "", opad: "", sky: [["#1A1714", "#0D0B0A", "#050404"], ["#1A1714", "#0D0B0A", "#050404"], ["#0B0908", "#070606", "#030303"]], C: [["#222222", "#222222", "#111111"], ["#1A1A1A", "#1A1A1A", "#0C0C0C"], ["#111111", "#111111", "#060606"]], w: ["#EFE4CF", "#EFE4CF", "#B3202B"], off: "#555555", hlo: "#EFE4CF", sil: "#020202", lamp: "#F3DDB0", kap: ["#2A2725", "#B3202B"], vogn: "#B3202B", mis: "#FFE9B8", pl: "#D9A860", sun: "#FFE08A", khm: ["#777777", "#555555", "#222222"], avto: ["#888888", "#888888", "#888888"] },
    kazyno: { uk: "Казино", en: "Casino", pol: "sukno", dah: "", opad: "", sky: [["#1C7A57", "#14573F", "#072218"], ["#14573F", "#0D4230", "#051A12"], ["#0D4230", "#082A1F", "#030F0B"]], C: [["#222222", "#222222", "#111111"], ["#1A1A1A", "#1A1A1A", "#0C0C0C"], ["#111111", "#111111", "#060606"]], w: ["#F2D27A", "#FFF3CF", "#D9303E"], off: "#3E7E66", hlo: "#F2D27A", sil: "#020D09", lamp: "#FFE9A8", kap: ["#8E1B2B", "#F2D27A"], vogn: "#D9303E", mis: "#FFE9B8", pl: "#D9A860", sun: "#FFE08A", khm: ["#777777", "#555555", "#222222"], avto: ["#888888", "#888888", "#888888"] },
    gazeta: { uk: "Газета", en: "Newspaper", pol: "papir", dah: "", opad: "", sky: [["#EFE8D6", "#E2D9C3", "#2A2622"], ["#E8DFCA", "#D9CFB6", "#221F1B"], ["#DDD3BB", "#CBBFA3", "#171512"]], C: [["#222222", "#222222", "#111111"], ["#1A1A1A", "#1A1A1A", "#0C0C0C"], ["#111111", "#111111", "#060606"]], w: ["#1E1B18", "#1E1B18", "#A51E22"], off: "#8B8271", hlo: "#EFE8D6", sil: "#14110E", lamp: "#FFF6DC", kap: ["#1E1B18", "#A51E22"], vogn: "#A51E22", mis: "#FFE9B8", pl: "#D9A860", sun: "#FFE08A", khm: ["#777777", "#555555", "#222222"], avto: ["#888888", "#888888", "#888888"] },
    stare: { uk: "Старе місто", en: "Old town", dah: "deko", opad: "promeni", sky: [["#8E3428", "#5A1030", "#120309"], ["#BF5A35", "#B32D32", "#3D0A1E"], ["#F2BB74", "#F5A13D", "#7A1830"]], C: [["#AC5238", "#8E2338", "#3A0B1D"], ["#82362F", "#5C1229", "#260613"], ["#541A28", "#33081A", "#130308"]], w: ["#FFC65A", "#FFE3A3", "#F0764F"], off: "#D98A72", mis: "#FFE9B8", pl: "#D9A860", hlo: "#F5B83D", sun: "#FFE08A", khm: ["#FFF3D6", "#E8743B", "#4A0F24"], sil: "#0E0306", avto: ["#F5B83D", "#7FC7B2", "#F0524F"], lamp: "#FFC65A", kap: ["#8E1B36", "#F5B83D"], vogn: "#F0524F" },
    nuar: { uk: "Нуар", en: "Noir", dah: "plask", opad: "doshch", sky: [["#5F636A", "#4A4C52", "#08080A"], ["#7F838B", "#7C7F86", "#1D1F23"], ["#C3C6CB", "#B4B7BC", "#3C3F46"]], C: [["#74777E", "#5B5E65", "#24262B"], ["#53565D", "#36383E", "#141518"], ["#3D3F45", "#1B1C20", "#060607"]], w: ["#F4F4F0", "#F4F4F0", "#F23A3F"], off: "#777B83", mis: "#FFFFFF", pl: "#BFC2C7", hlo: "#FFFFFF", sun: "#FFFFFF", khm: ["#FFFFFF", "#A3A6AC", "#33363C"], sil: "#020203", avto: ["#D8DADD", "#F23A3F", "#8B8E95"], lamp: "#FFFFFF", kap: ["#4A4D54", "#F23A3F"], vogn: "#F23A3F" },
    neon: { uk: "Неон", en: "Neon", dah: "neon", opad: "doshch", sky: [["#3B4BD8", "#1B1060", "#03040C"], ["#8A6BFF", "#7A1FA0", "#0C1038"], ["#FFB0E0", "#FF4FA3", "#3A1272"]], C: [["#6A63E0", "#4A1F8F", "#1A1458"], ["#3C3AA8", "#2A1268", "#0E0D36"], ["#22227A", "#140A40", "#05061A"]], w: ["#5CF2FF", "#FF4FA3", "#FFE94A"], off: "#5C5CC8", mis: "#E9FBFF", pl: "#9FD6EE", hlo: "#5CF2FF", sun: "#FFB45C", khm: ["#FFFFFF", "#C04BD0", "#2B1A72"], sil: "#020310", avto: ["#FF4FA3", "#5CF2FF", "#FFE94A"], lamp: "#5CF2FF", kap: ["#6B2BD9", "#FF4FA3"], vogn: "#FF4FA3" },
    zyma: { uk: "Зима", en: "Winter", dah: "skhyl", opad: "snih", sky: [["#2F6F9E", "#2A4C86", "#071523"], ["#5796BC", "#8E7FB8", "#12365A"], ["#CFE7F3", "#FFC3A0", "#2E6A93"]], C: [["#6FA3C0", "#6C76AE", "#2A5778"], ["#42789B", "#3E4B85", "#163A58"], ["#2F5D7E", "#1D2C58", "#0A2036"]], w: ["#FFD166", "#FFE7A8", "#FF9A6B"], off: "#86AFC9", mis: "#FFFBEA", pl: "#D6DCC8", hlo: "#BFE9FF", sun: "#FFE08A", khm: ["#FFFFFF", "#F3D3DC", "#2C587C"], sil: "#06131F", avto: ["#FF6B6B", "#FFD166", "#A8E6CF"], lamp: "#FFD98A", kap: ["#C53B4B", "#FFFFFF"], vogn: "#FF6B6B" },
    vechir: { uk: "Літній вечір", en: "Summer evening", dah: "misto", opad: "", sky: [["#2B3FD6", "#33249A", "#060925"], ["#6C7DF2", "#B2459A", "#131E6B"], ["#A9B6FF", "#FF8870", "#22339F"]], C: [["#5366F0", "#8A3A9E", "#16217A"], ["#2434B8", "#4B2488", "#0D1557"], ["#141F78", "#1F1258", "#060A30"]], w: ["#FFC93C", "#DAF767", "#FF8870"], off: "#8496FF", mis: "#F6FFD2", pl: "#CFE08A", hlo: "#DAF767", sun: "#FFC93C", khm: ["#FFFFFF", "#FFB59E", "#2A3AA8"], sil: "#04061C", avto: ["#FF5C8A", "#DAF767", "#FFC93C"], lamp: "#FFC93C", kap: ["#4A5BE8", "#FF5C8A"], vogn: "#FF5C8A" }
  };
  T.foto = Object.assign({}, T.vechir, { uk: "Своє фото", en: "Your photo", foto: true, mis: "#FFF9E8", pl: "#CFC9B8", hlo: "#FFFFFF" });
  Object.keys(T).forEach(function (k) { T[k].k = k; });
  window.BAZA = new URL(document.documentElement.dataset.b || "./", String(location.href || "http://x/").split(/[?#]/)[0]).href; // корінь сайту
  var KL = ["klasyka", "kazyno", "gazeta", "stare", "nuar", "neon", "zyma", "vechir"], R = document.documentElement, me = { T: T, KL: KL, t: "klasyka", foto: null, rozmir: 1, svoia: false };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  me.P = function () { return T[me.t]; };

  // ---------- Кольори зі свого фото ----------
  function hsl(h, s, l) { s /= 100; l /= 100; var k = function (n) { return (n + h / 30) % 12; }, a = s * Math.min(l, 1 - l), f = function (n) { return ("0" + Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))).toString(16)).slice(-2); }; return "#" + f(0) + f(8) + f(4); }
  function vidtinok(im) { // найпомітніший колір малюнка
    var c = document.createElement("canvas"), g = c.getContext("2d"), K = [], i; c.width = c.height = 40; g.drawImage(im, 0, 0, 40, 40); var d = g.getImageData(0, 0, 40, 40).data; for (i = 0; i < 24; i++) K.push(0);
    var suma = 0; for (i = 0; i < d.length; i += 4) { var r = d[i] / 255, e = d[i + 1] / 255, b = d[i + 2] / 255, M = Math.max(r, e, b), m = Math.min(r, e, b), D = M - m; if (D < .12 || M < .18) continue; var h = M === r ? ((e - b) / D + 6) % 6 : M === e ? (b - r) / D + 2 : (r - e) / D + 4; K[Math.floor(h * 4) % 24] += D * D * M; suma += D * D * M; }
    if (suma < 4) return null; return K.indexOf(Math.max.apply(0, K)) * 15 + 7;
  }
  function farby(h) { var s = h == null ? 0 : 1; h = h == null ? 230 : h; return { "--deep": hsl(h, 38 * s + 4, 7), "--night": hsl(h, 34 * s + 4, 12), "--cobalt": hsl(h, 48 * s + 4, 27), "--ink": hsl(h, 45 * s + 4, 11), "--sun": hsl(48, 100, 66), "--mint": hsl(160, 52, 74), "--pink": hsl(345, 92, 69), "--lime": hsl(h, 92 * s, s ? 76 : 95), "--coral": hsl(16, 90, 71), "--pap": "#ffffff", "--chalk": hsl(h, 30 * s, 95), "--lin": hsl(h, 28 * s, 88), "--mute": hsl(h, 22 * s + 4, 34), "--sil": hsl(h, 40 * s, 4), "--tile": hsl(h, 38 * s, 20), "--kno": hsl(h, 36 * s, 26), "--knh": hsl(h, 45 * s, 42), "--rim": hsl(h, 60 * s, 78) }; }

  // ---------- Сховище фото: лише у браузері цієї людини ----------
  function db() { return new Promise(function (ok, ni) { var r = indexedDB.open("mafia-online", 1); r.onupgradeneeded = function () { r.result.createObjectStore("f"); }; r.onsuccess = function () { ok(r.result); }; r.onerror = ni; }); }
  function zapys(v) { return db().then(function (d) { return new Promise(function (ok, ni) { var x = d.transaction("f", "readwrite"); if (v) x.objectStore("f").put(v, 1); else x.objectStore("f").delete(1); x.oncomplete = ok; x.onerror = ni; }); }).catch(function () {}); }
  function chyt() { return db().then(function (d) { return new Promise(function (ok, ni) { var r = d.transaction("f").objectStore("f").get(1); r.onsuccess = function () { ok(r.result); }; r.onerror = ni; }); }); }
  function kartynka(blob) { return new Promise(function (ok, ni) { var u = URL.createObjectURL(blob), i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { URL.revokeObjectURL(u); ni(new Error("img")); }; i.src = u; }); }
  // Будь-яке фото стає не більшим за 2560 пікселів, щоб гра не гальмувала
  me.vziaty = function (file) {
    if (!file || !/^image\//.test(file.type) || file.size > 25e6) return Promise.reject(new Error("img"));
    return kartynka(file).then(function (im) {
      var k = Math.min(1, 2560 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); var g = c.getContext("2d"); g.fillStyle = "#111"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); var mal = im.naturalWidth < 1280;
      return new Promise(function (ok) { c.toBlob(ok, "image/jpeg", .88); }).then(function (b) { return kartynka(b).then(function (i2) { me.foto = { im: i2, b: b, fx: .5, fy: .5, dim: .35, h: vidtinok(i2) }; me.zber(); if (!me.tsil) { me.rozmir = .8; ls("mafia-rozmir", .8); } me.vstan("foto"); return { mal: mal }; }); });
    });
  };
  me.zber = function () { var f = me.foto; clearTimeout(me.zb); me.zb = setTimeout(function () { zapys(f && { b: f.b, fx: f.fx, fy: f.fy, dim: f.dim, h: f.h }); }, 300); };
  me.pryb = function () { me.foto = null; zapys(null); me.vstan("klasyka"); };
  me.mirka = function (v) { me.rozmir = v; me.tsil = 1; ls("mafia-rozmir", v); spov(); };
  function spov() { dispatchEvent(new Event("tema")); }

  // ---------- Перемикання ----------
  // tymch: вигляд обрав ведучий, у себе його не запам'ятовуємо
  me.vstan = function (k, tymch) {
    if (!T[k] || k === "foto" && !me.foto) k = "klasyka"; me.t = k; R.dataset.tema = k; R.removeAttribute("style");
    if (k === "foto") { var F = farby(me.foto.h); Object.keys(F).forEach(function (n) { R.style.setProperty(n, F[n]); }); T.foto.kap = [F["--knh"], F["--sun"]]; }
    if (!tymch) { me.svoia = true; ls("mafia-tema2", k); } var m = document.querySelector("meta[name=theme-color]"); if (m) m.content = getComputedStyle(R).getPropertyValue("--deep").trim() || "#000"; spov();
  };
  // Новий вигляд розходиться колом від місця дотику
  me.kolom = function (k, x, y) {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { me.vstan(k); return; }
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); R.classList.add("kolo");
    var v = document.startViewTransition(function () { me.vstan(k); }); v.ready.then(function () { R.animate({ clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] }, { duration: 850, easing: "cubic-bezier(.5,0,.2,1)", pseudoElement: "::view-transition-new(root)" }); }).catch(function () {}); v.finished.then(function () { R.classList.remove("kolo"); }, function () { R.classList.remove("kolo"); });
  };
  var z = ls("mafia-tema2"), q = new URLSearchParams(location.search).get("vyhliad"); if (q && T[q]) z = q; me.svoia = !!ls("mafia-tema2"); var rz = +ls("mafia-rozmir"); if (rz >= .5 && rz <= 1) { me.rozmir = rz; me.tsil = 1; }
  if (z && z !== "foto" && T[z]) { me.t = z; } R.dataset.tema = me.t;
  me.hotovo = chyt().then(function (o) { if (!o || !o.b) return; return kartynka(o.b).then(function (i) { me.foto = { im: i, b: o.b, fx: o.fx, fy: o.fy, dim: o.dim, h: o.h }; if (z === "foto") me.vstan("foto"); else spov(); }); }).catch(function () {});

  // ---------- Шаблон фону для тих, хто малює його сам ----------
  me.shablon = function (t) {
    var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = 1920; c.height = 1080; g.fillStyle = "#1A060D"; g.fillRect(0, 0, 1920, 1080); g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1; for (var x = 0; x <= 1920; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); } for (var y = 0; y <= 1080; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
    var B = function (x, y, w, h, f, s, n, r) { g.fillStyle = f; g.fillRect(x, y, w, h); g.setLineDash([18, 12]); g.strokeStyle = s; g.lineWidth = 4; g.strokeRect(x, y, w, h); g.setLineDash([]); g.fillStyle = "#fff"; g.font = "700 " + (r || 34) + "px Onest, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, x + w / 2, y + h / 2); };
    B(240, 150, 1440, 780, "rgba(240,82,79,.22)", "#F0524F", t[0], 44); B(30, 30, 1860, 90, "rgba(245,184,61,.2)", "#F5B83D", t[1]); B(540, 960, 840, 90, "rgba(245,184,61,.2)", "#F5B83D", t[2]); B(30, 150, 180, 900, "rgba(127,199,178,.24)", "#7FC7B2", ""); B(1710, 150, 180, 900, "rgba(127,199,178,.24)", "#7FC7B2", "");
    [120, 1800].forEach(function (x) { g.save(); g.translate(x, 600); g.rotate(-Math.PI / 2); g.fillStyle = "#fff"; g.font = "700 34px Onest, Arial, sans-serif"; g.fillText(t[3], 0, 0); g.restore(); });
    c.toBlob(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "mafia-fon-1920x1080.png"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); });
  };
  window.TEMA = me;
})();
