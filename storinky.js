/* МАФІЯ ОНЛАЙН: сторінки «Правила», «Ролі» й 404 */
(function () {
  "use strict";
  const tykho = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Зміст правил: підсвічує розділ, який читають
  const zm = document.querySelector(".zm");
  if (zm && window.IntersectionObserver) {
    const A = [...zm.children], H = A.map(a => document.querySelector(a.getAttribute("href")));
    let id = 0;
    const de = () => { id = 0; const kin = innerHeight + scrollY > document.documentElement.scrollHeight - 4; let k = 0; H.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) k = i; }); if (kin) k = H.length - 1;
      A.forEach((a, i) => { if (i !== k) { a.removeAttribute("aria-current"); return; } if (a.hasAttribute("aria-current")) return; a.setAttribute("aria-current", "true"); zm.scrollTo({ left: a.offsetLeft - (zm.clientWidth - a.offsetWidth) / 2, behavior: tykho ? "auto" : "smooth" }); }); };
    addEventListener("scroll", () => { if (!id) id = requestAnimationFrame(de); }, { passive: true }); de();
  }
  // Ролі за командами: картки переїжджають на нові місця
  const fl = document.querySelector(".fl");
  if (fl) {
    fl.hidden = false; const L = [...document.querySelectorAll(".rl2 li")];
    fl.onclick = e => { const b = e.target.closest("button"); if (!b) return; const zm2 = () => { [...fl.children].forEach(x => x.setAttribute("aria-pressed", String(x === b))); L.forEach(x => { x.hidden = !!b.dataset.f && x.dataset.b !== b.dataset.f; }); }; if (document.startViewTransition && !tykho) document.startViewTransition(zm2); else zm2(); };
  }
  // Ліхтарик на порожній вулиці
  const n4 = document.querySelector(".nema4");
  if (n4) n4.addEventListener("pointermove", e => { n4.style.setProperty("--x", e.clientX + "px"); n4.style.setProperty("--y", e.clientY + "px"); }, { passive: true });
})();
