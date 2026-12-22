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
    bufer(k).then(function (b) { if (!b || h.kin) return; var a = Zv.ac, s = h.s = a.createBufferSource(), g = h.g = a.createGain(); s.buffer = b; s.loop = !!o.kolo; s.playbackRate.value = o.r || 1; g.gain.value = o.v == null ? .8 : o.v; s.connect(g); if (o.p && a.createStereoPanner) { var pn = a.createStereoPanner(); pn.pan.value = o.p; g.connect(pn); pn.connect(Zv.k[kn]); } else g.connect(Zv.k[kn]); if (o.kin) s.onended = o.kin; s.start(); if (o.started) o.started(b.duration); });
    return h;
  };
  // ---------- Голос ведучого ----------
  // Голос. Кожна репліка має власне завершення, включно з паузами.
  var generation = 0, busy = false;
  function dali() {
    var token = ++generation;
    clearTimeout(tm);
    zaraz = null;
    if (!cherha.length) {
      busy = false;
      if (me.kinets) me.kinets();
      return;
    }
    var x = cherha.shift();
    if (typeof x === "function") { x(); dali(); return; }
    if (typeof x === "number") { tm = setTimeout(dali, x); return; }
    function next() { if (token === generation) dali(); }
    // Відсутній файл, зупинений AudioContext або зависле завантаження.
    tm = setTimeout(function () {
      if (token !== generation) return;
      if (zaraz) zaraz.stop(.1);
      next();
    }, 12000);
    zaraz = me.hrai(x, { v: 1, h: 1, kin: next, started: function (duration) {
      if (token !== generation) return;
      clearTimeout(tm);
      tm = setTimeout(next, duration * 1000 + 5000);
    } });
    if (zaraz.ni) { next(); return; }
    bufer(x).then(function (b) { if (!b) next(); });
  }
  me.skazhy = function (L, zatr, done, preview) {
    var words = [];
    var folder = document.documentElement.lang === "en" ? "en/" : "uk/";
    if (zatr) cherha.push(zatr);
    L.forEach(function (x) {
      if (typeof x === "number") { cherha.push(x); return; }
      var sample = folder === "uk/" && window.STUDIO && STUDIO.phrase(x,preview);
      var key = sample ? sample.key : folder + x;
      if (sample && sample.text) words.push(sample.text);
      if (ac()) bufer(key);
      cherha.push(key);
    });
    me.caption = words.join(" ");
    if (done) cherha.push(done);
    if (!busy) { busy = true; dali(); }
  };
  me.movchy = function () {
    ++generation;
    var callbacks = cherha.filter(function (item) { return typeof item === "function"; });
    cherha = []; busy = false; clearTimeout(tm);
    if (zaraz) { if (zaraz.s) zaraz.s.onended = null; zaraz.stop(.1); zaraz = null; }
    callbacks.forEach(function (fn) { fn(); });
    if (me.kinets) me.kinets();
  };
  me.hovoryt = function () { return busy; };
  // Таймер і вибір стають доступними разом після репліки.
  me.waitView = function (v) {
    v.left = null;
    v.act = null;
    if (/^n-/.test(v.phase)) v.phase = "night";
    v.players.forEach(function (p) { p.talk = false; });
    return v;
  };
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
