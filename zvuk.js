/* МАФІЯ ОНЛАЙН: записані звуки (сірник, двері, кроки…) і голос ведучого. Усі файли в zvuk/ створено для цієї гри */
(function () {
  "use strict";
  var Zv = MIASTO.Zv, B = {}, me = {}, cherha = [], zaraz = null, tm = 0, AC = window.AudioContext || window.webkitAudioContext;
  function ac() { if (!Zv.ac && AC) Zv.init(new AC()); return Zv.ac; }
  // Будити звук можна лише після дотику людини
  function dotyk() { var a = ac(); if (a && a.state === "suspended") a.resume().catch(function () {}); } ["pointerdown", "pointerup", "keydown"].forEach(function (e) { addEventListener(e, dotyk, true); });
  function bufer(k) { return B[k] = B[k] || fetch(BAZA + "zvuk/" + k + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { return ac().decodeAudioData(b); }).catch(function () { B[k] = null; return null; }); }
  me.ac = ac;
  me.zavant = function (L) { if (ac()) L.forEach(bufer); };
  // o: v гучність, r швидкість, kolo повтор. Повертає { stop }
  me.hrai = function (k, o) {
    o = o || {}; var kn = o.h ? "holos" : "efekt", h = { stop: function (d) { h.kin = 1; if (!h.s) return; var a = Zv.ac; h.g.gain.cancelScheduledValues(a.currentTime); h.g.gain.setTargetAtTime(0, a.currentTime, (d || .2) / 3); try { h.s.stop(a.currentTime + (d || .2) + .1); } catch (e) {} }, vol: function (v) { if (h.g) h.g.gain.setTargetAtTime(v, Zv.ac.currentTime, .3); } };
    if (!ac() || !HUCH.g(kn) || Zv.ac.state !== "running") { h.ni = 1; return h; }
    bufer(k).then(function (b) { if (!b || h.kin) return; var a = Zv.ac, s = h.s = a.createBufferSource(), g = h.g = a.createGain(); s.buffer = b; s.loop = !!o.kolo; s.playbackRate.value = o.r || 1; g.gain.value = o.v == null ? .8 : o.v; s.connect(g); if (o.p && a.createStereoPanner) { var pn = a.createStereoPanner(); pn.pan.value = o.p; g.connect(pn); pn.connect(Zv.k[kn]); } else g.connect(Zv.k[kn]); s.start(); if (o.kin) s.onended = o.kin; });
    return h;
  };
  // ---------- Голос ведучого ----------
  function dali() {
    zaraz = null; clearTimeout(tm); if (!cherha.length) { if (me.kinets) me.kinets(); return; } var x = cherha.shift(); if (typeof x === "number") { tm = setTimeout(dali, x); return; }
    var m = document.documentElement.lang === "en" ? "en" : "uk"; zaraz = me.hrai(m + "/" + x, { v: 1, h: 1, kin: dali }); if (zaraz.ni) { zaraz = null; cherha = []; if (me.kinets) me.kinets(); return; } bufer(m + "/" + x).then(function (b) { if (!b) dali(); });
  }
  me.skazhy = function (L, zatr) { me.movchy(); cherha = (zatr ? [zatr] : []).concat(L); var m = document.documentElement.lang === "en" ? "en" : "uk"; if (ac()) L.forEach(function (x) { if (typeof x === "string") bufer(m + "/" + x); }); dali(); };
  me.movchy = function () { cherha = []; clearTimeout(tm); if (zaraz) { if (zaraz.s) zaraz.s.onended = null; zaraz.stop(.1); zaraz = null; } };
  me.hovoryt = function () { return !!(zaraz || cherha.length); };
  window.ZVUK = me;
})();
/* Поле для короткого тексту без <input>: деякі розширення браузера чіпляють до input своє віконце, і вся сторінка зависає */
window.POLE = function (n, max, enter) {
  "use strict"; try { n.contentEditable = "plaintext-only"; } catch (e) {} if (!n.isContentEditable) n.contentEditable = "true"; n.setAttribute("role", "textbox"); n.setAttribute("spellcheck", "false"); if (!n.hasAttribute("tabindex")) n.tabIndex = 0;
  Object.defineProperty(n, "value", { get: function () { return (n.textContent || "").replace(/\s+/g, " "); }, set: function (v) { n.textContent = v; } });
  n.addEventListener("beforeinput", function (e) { if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") { e.preventDefault(); if (enter) enter(); } else if (e.data && !e.isComposing && n.value.length - String(getSelection()).length + e.data.length > max) e.preventDefault(); });
  n.addEventListener("paste", function (e) { e.preventDefault(); var t = (e.clipboardData.getData("text") || "").replace(/\s+/g, " ").slice(0, Math.max(0, max - n.value.length + String(getSelection()).length)), s = getSelection(); if (!s.rangeCount) return; var r = s.getRangeAt(0); r.deleteContents(); r.insertNode(document.createTextNode(t)); r.collapse(false); n.normalize(); n.dispatchEvent(new Event("input", { bubbles: true })); });
  n.addEventListener("input", function () { if (!n.textContent.trim() && n.textContent !== " ") n.textContent = ""; if (n.value.length > max + 20) n.value = n.value.slice(0, max); }); return n;
};
