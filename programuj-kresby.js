/* Botova výprava – kresby (len obrázky, žiadna logika): políčka svetov, prekážky, diamant, Bot zhora.
   Štýl: kockový svet ako v Ťukaj a povedz (plné farby, pravé uhly), pohľad zhora s nadhľadom:
   vyvýšená kocka má svetlý vrch posunutý o V nahor a tmavšiu prednú stenu.
   Políčko má S × S bodov. Riadok y leží od y*S + V po (y+1)*S + V (V = miesto pre kocky v hornom rade).
   Nový svet = nová položka v SVETY (farby a funkcia prekazka). */
window.BV_KRESBY = (function(){
"use strict";
const S = 80, V = 26, INK = "#2E2B36";

function mix(hex, k){ /* k < 1 tmavšia, k > 1 svetlejšia */
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255];
  const m = k <= 1 ? c.map(x => Math.round(x * k)) : c.map(x => Math.round(x + (255 - x) * (k - 1)));
  return "#" + m.map(x => x.toString(16).padStart(2, "0")).join("");
}
/* jednoduché "náhodné" číslo podľa políčka, aby sa mapa pri každom vykreslení nemenila */
const hash = (x, y, k = 0) => { let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };

/* vyvýšená kocka na políčku: vrch (x, y-v), predná stena dole */
function kocka(px, py, w, h, v, farba, vnutro = ""){
  return `<rect x="${px}" y="${py + h - v}" width="${w}" height="${v}" fill="${mix(farba, .7)}"/>
    <rect x="${px}" y="${py - v}" width="${w}" height="${h}" fill="${farba}"/>
    <rect x="${px}" y="${py - v}" width="${w}" height="5" fill="#FFFFFF" opacity=".22"/>${vnutro}`;
}
function pixely(px, py, w, h, farby, n, x, y, k){
  let s = "";
  for (let i = 0; i < n; i++){
    const a = Math.floor(hash(x, y, k + i) * (w / 8 - 1)) * 8, b = Math.floor(hash(y, x, k + i * 3) * (h / 8 - 1)) * 8;
    s += `<rect x="${px + a}" y="${py + b}" width="8" height="8" fill="${farby[i % farby.length]}"/>`;
  }
  return s;
}

/* ---------------- svety ---------------- */
const SVETY = {
  luka: {nebo:"#BFE6FF", zem:["#8DCB5D", "#86C456"], hrana:"#6FAE45", bok:"#94653B", bokTm:"#7A5230",
    prekazka: (px, py, x, y) => kocka(px + 4, py + 4, S - 8, S - 8, V, "#3F9A47", pixely(px + 4, py + 4 - V, S - 8, S - 8, ["#4FB257", "#338A3C", "#58BE61"], 7, x, y, 1)
      + (hash(x, y, 9) > .6 ? `<rect x="${px + 30}" y="${py + 18 - V}" width="8" height="8" fill="#E8505B"/><rect x="${px + 50}" y="${py + 38 - V}" width="8" height="8" fill="#E8505B"/>` : "")), meno:"ker"},
  les:  {nebo:"#CDEBD8", zem:["#76B957", "#6EB150"], hrana:"#5E9C43", bok:"#8A5E37", bokTm:"#6E4A2B",
    prekazka: (px, py, x, y) => strom(px, py, x, y), meno:"strom"},
  bana: {nebo:"#2D2B36", zem:["#9A958F", "#918C86"], hrana:"#7E7973", bok:"#5E5A57", bokTm:"#4A4745",
    prekazka: (px, py, x, y) => kocka(px, py, S, S, V, "#77726E", pixely(px, py - V, S, S, ["#8A8580", "#5F5B58", "#6A6662"], 6, x, y, 2)
      + (hash(x, y, 4) > .55 ? `<rect x="${px + 16 + Math.floor(hash(x, y, 5) * 5) * 8}" y="${py + 16 - V + Math.floor(hash(x, y, 6) * 4) * 8}" width="10" height="10" fill="${["#F2B33D", "#E0663A", "#6FD3E8"][Math.floor(hash(x, y, 7) * 3)]}"/>` : "")), meno:"kameň"},
  sneh: {nebo:"#DCEBF7", zem:["#F5F9FD", "#EAF2F9"], hrana:"#C9DBEA", bok:"#8FB2CF", bokTm:"#7398B8",
    prekazka: (px, py, x, y) => kocka(px + 2, py + 2, S - 4, S - 4, V, "#A8D8F0", `<rect x="${px + 10}" y="${py + 8 - V}" width="18" height="6" fill="#FFFFFF" opacity=".7"/><rect x="${px + 10}" y="${py + 18 - V}" width="8" height="14" fill="#FFFFFF" opacity=".5"/>`
      + `<rect x="${px + 2}" y="${py + 2 - V}" width="${S - 4}" height="12" fill="#FFFFFF"/><rect x="${px + 14}" y="${py + 14 - V}" width="12" height="6" fill="#FFFFFF"/><rect x="${px + 48}" y="${py + 14 - V}" width="10" height="8" fill="#FFFFFF"/>`), meno:"ľad"}
};

function strom(px, py, x, y){
  const z = ["#2F8A3B", "#3BA047", "#277532"];
  return `<rect x="${px + 30}" y="${py + 30}" width="20" height="40" fill="#8A5A2E"/><rect x="${px + 30}" y="${py + 30}" width="6" height="40" fill="#A26E3C"/>`
    + kocka(px + 4, py - 4, S - 8, S - 16, V, z[0], pixely(px + 4, py - 4 - V, S - 8, S - 16, [z[1], z[2], "#46AE52"], 8, x, y, 3));
}
function kamen(px, py, x, y){
  return kocka(px + 10, py + 16, S - 20, S - 26, 18, "#8C8782", pixely(px + 10, py - 2, S - 20, S - 26, ["#9E9994", "#76716C"], 4, x, y, 8));
}
function snehuliak(px, py){
  const c = px + S / 2;
  return `<ellipse cx="${c}" cy="${py + 66}" rx="28" ry="7" fill="#1B2430" opacity=".14"/>
    ${kocka(c - 26, py + 30, 52, 38, 12, "#FFFFFF")}
    ${kocka(c - 18, py + 4, 36, 30, 10, "#F7FBFF")}
    <rect x="${c - 10}" y="${py - 1}" width="6" height="6" fill="${INK}"/><rect x="${c + 4}" y="${py - 1}" width="6" height="6" fill="${INK}"/>
    <rect x="${c - 2}" y="${py + 7}" width="14" height="6" fill="#F08A24"/>
    <rect x="${c - 18}" y="${py + 16}" width="36" height="7" fill="#E0463F"/><rect x="${c + 6}" y="${py + 16}" width="8" height="20" fill="#E0463F"/>
    <rect x="${c - 22}" y="${py - 22}" width="44" height="8" fill="${INK}"/><rect x="${c - 14}" y="${py - 40}" width="28" height="20" fill="${INK}"/>
    <rect x="${c - 3}" y="${py + 30}" width="6" height="6" fill="${INK}"/><rect x="${c - 3}" y="${py + 44}" width="6" height="6" fill="${INK}"/>`;
}

/* zem jedného políčka (rovná) */
function zem(svet, px, py, x, y){
  const sv = SVETY[svet];
  return `<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="${sv.zem[(x + y) % 2]}"/>` + pixely(px, py, S, S, [sv.hrana, mix(sv.zem[0], 1.08)], 2, x, y, 11);
}
function voda(px, py){
  return `<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="#3F8FD6"/><rect x="${px}" y="${py}" width="${S}" height="8" fill="#2D6DAA"/>
    <g class="vlny"><rect x="${px + 12}" y="${py + 28}" width="22" height="5" fill="#8FD0FF"/><rect x="${px + 46}" y="${py + 52}" width="20" height="5" fill="#8FD0FF"/></g>`;
}
function blato(px, py, x, y){
  return `<rect x="${px + 8}" y="${py + 12}" width="${S - 16}" height="${S - 24}" fill="#7A5534"/><rect x="${px + 16}" y="${py + 6}" width="${S - 36}" height="8" fill="#7A5534"/>
    <rect x="${px + 18}" y="${py + 22}" width="14" height="8" fill="#94693F"/><rect x="${px + 44}" y="${py + 40}" width="10" height="8" fill="#5F4027"/>`;
}
function kvet(px, py, x, y){
  const f = ["#F5D33B", "#F27BB0", "#FFFFFF", "#B48CF2"][Math.floor(hash(x, y, 2) * 4)];
  const k = (a, b) => `<rect x="${px + a + 6}" y="${py + b + 8}" width="4" height="10" fill="#3D8A3A"/><rect x="${px + a}" y="${py + b}" width="16" height="8" fill="${f}"/><rect x="${px + a + 4}" y="${py + b - 4}" width="8" height="16" fill="${f}"/><rect x="${px + a + 5}" y="${py + b + 1}" width="6" height="6" fill="#F59E2B"/>`;
  return k(16, 18) + k(46, 42);
}

/* diamant (kreslený okolo 0,0) */
const DIAMANT = `<ellipse class="tien-d" cx="0" cy="20" rx="16" ry="5" fill="#1B2430" opacity=".2"/>
  <g class="gem"><path d="M-18 -8 L-9 -18 H9 L18 -8 L0 14 Z" fill="#46D3F0" stroke="#1D7FA6" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-18 -8 H18 M-9 -18 L-4 -8 L0 14 M9 -18 L4 -8 L0 14" fill="none" stroke="#1D7FA6" stroke-width="2"/>
  <path d="M-9 -18 L-4 -8 H-14 Z" fill="#B8F1FF"/><path d="M4 -8 L9 -18 L14 -8 Z" fill="#8BE4F8"/></g>`;

/* ---------------- Bot zhora: 4 smery, nohy na bode 0,0 ---------------- */
const BOT = {vrch:"#A9DDF2", bok:"#4FA8D1", predok:"#73C2E6", obrazovka:"#1F3550", oko:"#7CF29B", antena:"#FFD23F"};
function botTelo(smer){
  const b = BOT;
  const anten = `<line x1="0" y1="-64" x2="0" y2="-76" stroke="${b.bok}" stroke-width="3"/><circle class="anten" cx="0" cy="-78" r="5" fill="${b.antena}"/>`;
  const nohy = smer === 1 || smer === 3
    ? `<g class="noha nl"><rect x="-12" y="-8" width="10" height="9" fill="${INK}"/></g><g class="noha np"><rect x="3" y="-8" width="10" height="9" fill="${INK}"/></g>`
    : `<g class="noha nl"><rect x="-16" y="-8" width="10" height="9" fill="${INK}"/></g><g class="noha np"><rect x="6" y="-8" width="10" height="9" fill="${INK}"/></g>`;
  const telo = `<rect x="-22" y="-64" width="44" height="13" fill="${b.vrch}"/><rect x="-22" y="-52" width="44" height="46" fill="${b.predok}"/><rect x="14" y="-52" width="8" height="46" fill="${b.bok}" opacity=".55"/><rect x="-22" y="-52" width="44" height="5" fill="#FFFFFF" opacity=".22"/>`;
  let tvar;
  if (smer === 2) tvar = `<rect x="-16" y="-46" width="32" height="25" rx="3" fill="${b.obrazovka}"/>
      <g class="oci"><rect x="-10" y="-40" width="6" height="8" fill="${b.oko}"/><rect x="4" y="-40" width="6" height="8" fill="${b.oko}"/></g>
      <rect class="usta" x="-6" y="-28" width="12" height="3" fill="${b.oko}"/>`;
  else if (smer === 0) tvar = `<rect x="-14" y="-46" width="28" height="26" rx="2" fill="${b.bok}"/><path d="M0 -42 L9 -31 H4 V-24 H-4 V-31 H-9 Z" fill="#FFFFFF" opacity=".85"/>
      <circle cx="-17" cy="-48" r="2" fill="${b.bok}"/><circle cx="17" cy="-48" r="2" fill="${b.bok}"/>`;
  else tvar = `<rect x="0" y="-46" width="22" height="25" rx="3" fill="${b.obrazovka}"/><rect x="22" y="-40" width="5" height="12" fill="${b.bok}"/>
      <g class="oci"><rect x="12" y="-40" width="6" height="8" fill="${b.oko}"/></g><rect class="usta" x="10" y="-28" width="9" height="3" fill="${b.oko}"/>`;
  const vnutro = anten + nohy + telo + tvar;
  return `<g transform="scale(${smer === 3 ? -1.2 : 1.2} 1.2)">${vnutro}</g>`;
}
/* šípka na zemi pred Botom (kam sa pozerá); smer 0 hore, 1 vpravo, 2 dole, 3 vľavo */
function sipka(smer){
  return `<g transform="translate(0 -24) rotate(${smer * 90})"><path d="M-11 -36 L0 -48 L11 -36 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/></g>`;
}

/* bočná stena celej zeme pod posledným radom (kockový okraj) */
function okrajZeme(svet, w, h){
  const sv = SVETY[svet], y0 = h * S + V;
  let s = `<rect x="0" y="${y0}" width="${w * S}" height="34" fill="${sv.bok}"/><rect x="0" y="${y0}" width="${w * S}" height="8" fill="${sv.hrana}"/>`;
  for (let x = 0; x < w * 2; x++) s += `<rect x="${x * 40 + Math.floor(hash(x, h, 5) * 4) * 8}" y="${y0 + 8 + Math.floor(hash(h, x, 6) * 2) * 10}" width="8" height="8" fill="${sv.bokTm}"/>`;
  return s;
}

/* malá ikona sveta na výber levelov: kocka zeme s prekážkou */
function ikonaSveta(svet){
  const sv = SVETY[svet];
  return `<svg viewBox="0 0 100 80" aria-hidden="true"><rect width="100" height="80" fill="${sv.nebo}"/>
    <rect x="10" y="44" width="80" height="22" fill="${sv.zem[0]}"/><rect x="10" y="66" width="80" height="12" fill="${sv.bok}"/><rect x="10" y="66" width="80" height="4" fill="${sv.hrana}"/>
    <g transform="translate(14 8) scale(.42)">${sv.prekazka(0, 60, 1, 1)}</g>
    <g transform="translate(64 56) scale(.7)">${DIAMANT}</g></svg>`;
}

return {S, V, INK, SVETY, mix, hash, kocka, strom, kamen, snehuliak, zem, voda, blato, kvet, DIAMANT, botTelo, sipka, okrajZeme, ikonaSveta};
})();
