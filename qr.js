/* МАФІЯ ОНЛАЙН: QR-код запрошення. Малює сам браузер, адреса кімнати нікуди не надсилається.
   Байтовий режим, корекція M, версії 1–10 (до 213 символів) */
window.QR = (function () {
  "use strict";
  // версія: [байтів корекції на блок, блоків]; усього кодових слів
  const EC = [0, [10, 1], [16, 1], [26, 1], [18, 2], [24, 2], [16, 4], [18, 4], [22, 4], [22, 5], [26, 5]], TOT = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
  const AL = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  function mul(a, b) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((b >>> i) & 1) * a; } return z; }
  function dilnyk(n) { const r = new Uint8Array(n); r[n - 1] = 1; let k = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = mul(r[j], k); if (j + 1 < n) r[j] ^= r[j + 1]; } k = mul(k, 2); } return r; }
  function zalyshok(d, g) { const r = new Array(g.length).fill(0); d.forEach(b => { const f = b ^ r.shift(); r.push(0); g.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; }
  function kod(text) {
    const B = [...new TextEncoder().encode(text)]; let v = 1, cap;
    for (; v <= 10; v++) { cap = TOT[v] - EC[v][0] * EC[v][1]; if (4 + (v < 10 ? 8 : 16) + B.length * 8 <= cap * 8) break; }
    if (v > 10) return null;
    const bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
    put(4, 4); put(B.length, v < 10 ? 8 : 16); B.forEach(b => put(b, 8)); put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const D = []; for (let i = 0; i < bits.length; i += 8) D.push(parseInt(bits.slice(i, i + 8).join(""), 2)); for (let p = 0xec; D.length < cap; p ^= 0xec ^ 0x11) D.push(p);
    // блоки й корекція
    const [el, nb] = EC[v], g = dilnyk(el), kor = nb - TOT[v] % nb, sl = Math.floor(TOT[v] / nb) - el, bl = [], ec = []; let k = 0;
    for (let i = 0; i < nb; i++) { const d = D.slice(k, k += sl + (i < kor ? 0 : 1)); bl.push(d); ec.push(zalyshok(d, g)); }
    const out = []; for (let i = 0; i <= sl; i++) bl.forEach(d => { if (i < d.length) out.push(d[i]); }); for (let i = 0; i < el; i++) ec.forEach(e => out.push(e[i]));
    // поле
    const n = v * 4 + 17, M = Array.from({ length: n }, () => new Uint8Array(n)), F = Array.from({ length: n }, () => new Uint8Array(n));
    const s = (x, y, d) => { M[y][x] = d ? 1 : 0; F[y][x] = 1; };
    for (let i = 0; i < n; i++) { s(6, i, i % 2 === 0); s(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) s(x, y, d !== 2 && d !== 4); } });
    const A = AL[v], L = A.length; A.forEach((x, i) => A.forEach((y, j) => { if ((!i && !j) || (!i && j === L - 1) || (i === L - 1 && !j)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) s(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    function format(m) { let d = m, r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = ((d << 10) | r) ^ 0x5412, t = i => (b >>> i) & 1; // рівень M має код 00
      for (let i = 0; i <= 5; i++) s(8, i, t(i)); s(8, 7, t(6)); s(8, 8, t(7)); s(7, 8, t(8)); for (let i = 9; i < 15; i++) s(14 - i, 8, t(i)); for (let i = 0; i < 8; i++) s(n - 1 - i, 8, t(i)); for (let i = 8; i < 15; i++) s(8, n - 15 + i, t(i)); s(8, n - 8, 1); }
    format(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); s(a, c, (b >>> i) & 1); s(c, a, (b >>> i) & 1); } }
    let i = 0; for (let r = n - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let q = 0; q < n; q++) for (let j = 0; j < 2; j++) { const x = r - j, y = ((r + 1) & 2) === 0 ? n - 1 - q : q; if (!F[y][x] && i < out.length * 8) { M[y][x] = (out[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
    const MA = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
    const maska = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && !MA[m](x, y)) M[y][x] ^= 1; };
    function shtraf() { let p = 0, t = 0; const at = (z, a, b) => z ? M[b][a] : M[a][b];
      for (let z = 0; z < 2; z++) for (let a = 0; a < n; a++) { let run = 0, last = -1, w = ""; for (let b = 0; b < n; b++) { const c = at(z, a, b); w += c; if (c === last) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { run = 1; last = c; } } for (let b = 0; b + 11 <= n; b++) { const u = w.substr(b, 11); if (u === "10111010000" || u === "00001011101") p += 40; } }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { t += M[y][x]; if (x < n - 1 && y < n - 1 && M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) p += 3; }
      return p + Math.floor(Math.abs(t * 20 - n * n * 10) / (n * n)) * 10; }
    let kr = 0, min = 1e9; for (let m = 0; m < 8; m++) { maska(m); format(m); const p = shtraf(); if (p < min) { min = p; kr = m; } maska(m); } maska(kr); format(kr); return M;
  }
  // Готова картинка SVG з білим полем навколо
  function svg(text, label) { const M = kod(text); if (!M) return ""; const n = M.length; let d = ""; M.forEach((r, y) => { for (let x = 0; x < n; x++) if (r[x]) { let w = 1; while (r[x + w]) w++; d += "M" + (x + 4) + " " + (y + 4) + "h" + w + "v1h-" + w + "z"; x += w; } });
    return '<svg class="qr" role="img" aria-label="' + label + '" viewBox="0 0 ' + (n + 8) + " " + (n + 8) + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#f4eee4"/><path fill="#14100d" d="' + d + '"/></svg>'; }
  return { kod, svg };
})();
