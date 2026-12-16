/* Вкладка адміна: відкриває пробну гру з вибраними налаштуваннями */
(function () {
  "use strict";
  var f = document.getElementById("f"), K = "mafia-admin"; try { var o = JSON.parse(localStorage.getItem(K) || "{}"); Object.keys(o).forEach(function (k) { var e = f.elements[k]; if (!e) return; if (e.type === "checkbox") e.checked = !!o[k]; else e.value = o[k]; }); } catch (e) {}
  // вид гри з ботами: роль, для якої існує цей екран, підставляється сама
  var ROL = { mafiia: "maf", don: "don", komisar: "cop", likar: "doc", kishka: "cat", blok: "cop" };
  function hrai(ek) {
    var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; }); try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {}
    if (ek) { d.ek = ek; if (ek === "karta" || ek === "blok") d.bot = "gravets"; if (ROL[ek] && d.bot === "gravets") d.rol = ROL[ek]; } if (d.bot === "veduchyi" || !d.rol) delete d.rol; d.z = "admin"; if (d.vyhliad) { try { localStorage.setItem("mafia-tema2", d.vyhliad); } catch (e) {} } location.href = "../?" + new URLSearchParams(d);
  }
  f.addEventListener("submit", function (e) { e.preventDefault(); hrai(); }); document.querySelector(".ek").addEventListener("click", function (e) { var b = e.target.closest("[data-e]"); if (b) hrai(b.dataset.e); });
  function rol() { f.rol.disabled = f.bot.value !== "gravets"; } f.addEventListener("change", rol); rol();
})();
