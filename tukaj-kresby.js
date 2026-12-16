/* Ťukaj a povedz (ANJ) – kresby: veci, postavy (Ema, Ben, robotík Bot) a miestnosti. Len obrázky, žiadna logika.
   Štýl: kockový svet (pravé uhly, plné farby, tmavý obrys pri veciach), nábytok ako kocky so svetlým vrchom a tmavším bokom.
   Miestnosť kreslí plátno 1200 × 700, postavy stoja vľavo a vpravo (pozri POZICIE v tukaj.js), stred je pre veci.
   Nová miestnosť = nová funkcia v MIESTNOSTI a ikona v IKONY; veci sa kreslia z VECI podľa mena v anj-sceny.js. */
window.TK_KRESBY = (function(){
"use strict";
const INK = "#2E2B36";
function tmavsia(hex, k=0.78){
  const n = parseInt(hex.slice(1),16);
  const c = [n>>16, (n>>8)&255, n&255].map(x=>Math.round(x*k));
  return "#" + c.map(x=>x.toString(16).padStart(2,"0")).join("");
}
function svetlejsia(hex, k=0.3){
  const n = parseInt(hex.slice(1),16);
  const c = [n>>16, (n>>8)&255, n&255].map(x=>Math.round(x + (255-x)*k));
  return "#" + c.map(x=>x.toString(16).padStart(2,"0")).join("");
}
/* kocka: predná stena x, y, w, h; hĺbka d ide šikmo hore doprava (vrch svetlejší, bok tmavší) */
function kocka(x, y, w, h, d, f, obrys){
  const dx = d, dy = Math.round(d*0.6), s = obrys ? ` stroke="${obrys}" stroke-width="3" stroke-linejoin="round"` : "";
  return `<path d="M${x} ${y} L${x+dx} ${y-dy} L${x+w+dx} ${y-dy} L${x+w} ${y} Z" fill="${svetlejsia(f,.28)}"${s}/>
    <path d="M${x+w} ${y} L${x+w+dx} ${y-dy} L${x+w+dx} ${y+h-dy} L${x+w} ${y+h} Z" fill="${tmavsia(f,.72)}"${s}/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${s}/>`;
}
const tien = (cx, cy, rx, o=.16) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.max(5, rx*.16)}" fill="#1B2430" opacity="${o}"/>`;

/* ---------------- veci: kreslené okolo bodu 0,0; prvok s triedou "farba" mení farbu ----------------
   tien = [y spodku, polovica šírky] pre mäkký tieň pod vecou (tieň sa pri pružení nehýbe) */
const VECI = {
  lopta: {tien:[46,40], k: f => `<circle class="farba" r="46" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <path d="M-44 -6 Q0 22 44 -6" stroke="#FFFFFF" stroke-width="9" fill="none" opacity=".75"/>
    <rect x="-24" y="-30" width="14" height="10" rx="3" fill="#FFFFFF" opacity=".7"/>`},
  ceruzka: {tien:[16,70], k: f => `<g transform="rotate(-8)"><rect x="-82" y="-12" width="14" height="24" rx="3" fill="#F48FB1" stroke="${INK}" stroke-width="4"/>
    <rect x="-70" y="-12" width="10" height="24" fill="#B8BEC8" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="-60" y="-12" width="96" height="24" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-60" y="-12" width="96" height="7" fill="#FFFFFF" opacity=".3"/>
    <path d="M36 -12 L66 0 L36 12 Z" fill="#F2D3A2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M56 -4 L66 0 L56 4 Z" fill="${INK}"/></g>`},
  pastelka: {tien:[22,46], k: f => `<g transform="rotate(12)"><rect class="farba" x="-48" y="-17" width="72" height="34" rx="4" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-34" y="-17" width="40" height="34" fill="#FFFFFF" opacity=".42"/>
    <path class="farba" d="M24 -13 L50 -5 L50 5 L24 13 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`},
  kniha: {tien:[54,46], k: f => `<rect x="-40" y="-52" width="86" height="104" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="-50" y="-56" width="88" height="110" rx="5" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <rect x="-50" y="-56" width="14" height="110" rx="4" fill="#000" opacity=".18"/>
    <rect x="-24" y="-34" width="48" height="10" rx="3" fill="#FFFFFF" opacity=".8"/>
    <rect x="-24" y="-16" width="34" height="8" rx="3" fill="#FFFFFF" opacity=".6"/>`},
  taska: {tien:[56,60], k: f => `<path d="M-30 -42 Q-30 -76 0 -76 Q30 -76 30 -42" stroke="${INK}" stroke-width="9" fill="none"/>
    <rect class="farba" x="-58" y="-44" width="116" height="100" rx="14" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <path class="farba" d="M-58 -30 Q-58 -44 -44 -44 H44 Q58 -44 58 -30 V2 H-58 Z" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <path d="M-58 -30 Q-58 -44 -44 -44 H44 Q58 -44 58 -30 V2 H-58 Z" fill="#000" opacity=".14"/>
    <rect x="-11" y="-6" width="22" height="18" rx="3" fill="#FFD23F" stroke="${INK}" stroke-width="4"/>`},
  stolicka: {tien:[64,58], k: f => `<rect class="farba" x="-40" y="-104" width="80" height="62" rx="6" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <rect x="-28" y="-92" width="56" height="14" rx="4" fill="#FFFFFF" opacity=".35"/>
    <rect class="farba" x="-30" y="-44" width="12" height="40" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <rect class="farba" x="18" y="-44" width="12" height="40" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <rect class="farba" x="-50" y="-8" width="100" height="18" rx="4" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <rect x="-44" y="10" width="12" height="54" fill="${tmavsia(f,.7)}" stroke="${INK}" stroke-width="5" class="farba-tm"/>
    <rect x="32" y="10" width="12" height="54" fill="${tmavsia(f,.7)}" stroke="${INK}" stroke-width="5" class="farba-tm"/>`},

  /* ---- zvieratá na farme (Beehive U3): bokom, hlava vpravo, nohy na y = 50. Telo má triedu "farba",
     vzdialenejšie nohy "farba-tm" (tmavšie), škvrny a hriva "farba-kon" (kontrast k telu, pozri kontrast()). ---- */
  kon: {tien:[50,62], k: f => `
    <rect class="farba-kon" x="-74" y="-18" width="16" height="40" rx="5" fill="${kontrast(f)}" stroke="${INK}" stroke-width="4"/>
    ${noha(-44, 8, 14, 42, f, true)}${noha(24, 8, 14, 42, f, true)}
    <rect class="farba" x="-62" y="-26" width="112" height="42" rx="8" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-56" y="-22" width="90" height="7" rx="3" fill="#FFFFFF" opacity=".22"/>
    ${noha(-32, 8, 14, 42, f)}${noha(36, 8, 14, 42, f)}
    <path class="farba" d="M18 -22 L34 -76 L62 -76 L58 -6 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba" x="36" y="-92" width="54" height="32" rx="7" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-tm" x="72" y="-82" width="20" height="24" rx="6" fill="${tmavsia(f,.78)}" stroke="${INK}" stroke-width="4"/>
    <rect x="83" y="-76" width="4" height="6" fill="${INK}"/>
    <path class="farba" d="M40 -90 L44 -106 L52 -90 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path class="farba-kon" d="M30 -96 H44 V-86 L30 -26 L16 -26 Z" fill="${kontrast(f)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${oko(56, -84)}`},
  krava: {tien:[50,66], k: f => `
    <rect x="-76" y="-22" width="8" height="32" fill="${INK}"/><rect x="-80" y="8" width="16" height="12" rx="3" fill="${INK}"/>
    ${noha(-50, 20, 16, 30, f, true)}${noha(22, 20, 16, 30, f, true)}
    <rect class="farba" x="-70" y="-34" width="118" height="58" rx="8" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-kon" x="-52" y="-26" width="30" height="24" rx="5" fill="${kontrast(f)}"/>
    <rect class="farba-kon" x="2" y="-6" width="26" height="22" rx="5" fill="${kontrast(f)}"/>
    <rect class="farba-kon" x="-24" y="6" width="16" height="14" rx="4" fill="${kontrast(f)}"/>
    <rect x="-20" y="22" width="22" height="10" rx="4" fill="#F4A6B8" stroke="${INK}" stroke-width="3"/>
    ${noha(-38, 20, 16, 30, f)}${noha(32, 20, 16, 30, f)}
    <rect x="46" y="-64" width="8" height="14" fill="#F4F1E6" stroke="${INK}" stroke-width="3"/><rect x="80" y="-64" width="8" height="14" fill="#F4F1E6" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="32" y="-46" width="16" height="10" rx="2" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="42" y="-54" width="50" height="46" rx="6" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="58" y="-24" width="40" height="22" rx="6" fill="#F4A6B8" stroke="${INK}" stroke-width="4"/>
    <rect x="66" y="-17" width="5" height="6" fill="${INK}"/><rect x="84" y="-17" width="5" height="6" fill="${INK}"/>
    ${oko(64, -44)}`},
  ovca: {tien:[50,58], k: f => `
    <rect x="-40" y="16" width="11" height="34" fill="${INK}"/><rect x="18" y="16" width="11" height="34" fill="${INK}"/>
    <path class="farba" d="M-64 -24 H-52 V-36 H-30 V-44 H-6 V-36 H14 V-44 H36 V-34 H50 V-22 H58 V14 H48 V24 H-54 V14 H-66 V-24 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-44" y="-30" width="22" height="8" fill="#FFFFFF" opacity=".35"/><rect x="-2" y="-38" width="20" height="8" fill="#FFFFFF" opacity=".35"/>
    <rect x="-28" y="20" width="11" height="30" fill="${INK}"/><rect x="30" y="20" width="11" height="30" fill="${INK}"/>
    <rect x="36" y="-46" width="40" height="38" rx="7" fill="#3B3843" stroke="${INK}" stroke-width="4"/>
    <rect x="26" y="-40" width="16" height="9" rx="3" fill="#3B3843" stroke="${INK}" stroke-width="3"/>
    <path class="farba" d="M34 -50 H70 V-40 H34 Z" fill="${f}" stroke="${INK}" stroke-width="3"/>
    ${oko(56, -34)}`},
  koza: {tien:[50,54], k: f => `
    <rect class="farba" x="-62" y="-34" width="10" height="16" rx="2" fill="${f}" stroke="${INK}" stroke-width="4"/>
    ${noha(-40, 8, 11, 42, f, true)}${noha(22, 8, 11, 42, f, true)}
    <rect class="farba" x="-56" y="-24" width="96" height="38" rx="7" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-50" y="-20" width="76" height="6" rx="3" fill="#FFFFFF" opacity=".25"/>
    ${noha(-30, 8, 11, 42, f)}${noha(32, 8, 11, 42, f)}
    <path d="M38 -54 L30 -74 L18 -80" stroke="#8C7A6B" stroke-width="7" fill="none" stroke-linecap="square"/>
    <path class="farba" d="M24 -18 L32 -54 L56 -54 L52 -12 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba" x="36" y="-66" width="40" height="30" rx="6" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-tm" x="64" y="-40" width="10" height="18" rx="2" fill="${tmavsia(f,.78)}" stroke="${INK}" stroke-width="3"/>
    <rect class="farba-tm" x="22" y="-62" width="18" height="9" rx="3" fill="${tmavsia(f,.78)}" stroke="${INK}" stroke-width="3"/>
    <rect x="70" y="-56" width="4" height="5" fill="${INK}"/>
    ${oko(54, -58)}`},
  prasa: {tien:[50,58], k: f => `
    <path d="M-62 -6 q-12 -4 -8 -14 q6 -6 10 2" stroke="${tmavsia(f,.72)}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${noha(-44, 22, 15, 28, f, true)}${noha(22, 22, 15, 28, f, true)}
    <rect class="farba" x="-60" y="-34" width="112" height="62" rx="16" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-50" y="-28" width="70" height="8" rx="4" fill="#FFFFFF" opacity=".3"/>
    ${noha(-32, 22, 15, 28, f)}${noha(34, 22, 15, 28, f)}
    <path class="farba-tm" d="M26 -32 L32 -52 L44 -32 Z" fill="${tmavsia(f,.82)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba-tm" x="50" y="-16" width="24" height="24" rx="6" fill="${tmavsia(f,.82)}" stroke="${INK}" stroke-width="4"/>
    <rect x="57" y="-8" width="4" height="8" fill="${INK}"/><rect x="64" y="-8" width="4" height="8" fill="${INK}"/>
    ${oko(36, -16)}`},
  sliepka: {tien:[50,40], k: f => `
    <rect x="-12" y="26" width="6" height="22" fill="#F28C1E"/><rect x="4" y="26" width="6" height="22" fill="#F28C1E"/>
    <rect x="-18" y="44" width="16" height="6" fill="#F28C1E"/><rect x="0" y="44" width="16" height="6" fill="#F28C1E"/>
    <rect class="farba-tm" x="-52" y="-42" width="22" height="40" rx="4" fill="${tmavsia(f,.78)}" stroke="${INK}" stroke-width="4" transform="rotate(-14 -41 -22)"/>
    <rect class="farba" x="-44" y="-22" width="72" height="52" rx="16" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-tm" x="-26" y="-8" width="32" height="20" rx="6" fill="${tmavsia(f,.78)}" stroke="${INK}" stroke-width="3"/>
    <rect x="14" y="-64" width="8" height="12" fill="#E53935" stroke="${INK}" stroke-width="3"/><rect x="22" y="-70" width="8" height="18" fill="#E53935" stroke="${INK}" stroke-width="3"/><rect x="30" y="-64" width="8" height="12" fill="#E53935" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="8" y="-54" width="34" height="38" rx="7" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <path d="M42 -42 L58 -36 L42 -30 Z" fill="#F6C21C" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="36" y="-28" width="9" height="12" rx="3" fill="#E53935" stroke="${INK}" stroke-width="3"/>
    ${oko(28, -46, 8)}`},
  kacica: {tien:[50,46], k: f => `
    <rect x="-6" y="30" width="6" height="14" fill="#F28C1E"/><rect x="10" y="30" width="6" height="14" fill="#F28C1E"/>
    <rect x="-12" y="42" width="16" height="7" rx="2" fill="#F28C1E"/><rect x="4" y="42" width="16" height="7" rx="2" fill="#F28C1E"/>
    <path class="farba" d="M-58 -6 L-40 -14 H30 Q42 -14 42 0 V20 Q42 34 28 34 H-30 Q-50 34 -54 14 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba-tm" x="-30" y="-4" width="40" height="20" rx="8" fill="${tmavsia(f,.8)}" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="14" y="-56" width="32" height="48" rx="10" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="42" y="-42" width="26" height="12" rx="5" fill="#F28C1E" stroke="${INK}" stroke-width="3"/>
    ${oko(32, -46, 8)}`},
  pes: {tien:[50,56], k: f => `
    <rect class="farba" x="-66" y="-46" width="11" height="30" rx="4" fill="${f}" stroke="${INK}" stroke-width="4" transform="rotate(-24 -60 -16)"/>
    ${noha(-42, 6, 13, 44, f, true)}${noha(18, 6, 13, 44, f, true)}
    <rect class="farba" x="-56" y="-20" width="92" height="36" rx="8" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-kon" x="-34" y="-20" width="24" height="16" rx="3" fill="${kontrast(f)}" stroke="${INK}" stroke-width="3"/>
    ${noha(-30, 6, 13, 44, f)}${noha(28, 6, 13, 44, f)}
    <rect x="22" y="-26" width="22" height="9" rx="2" fill="#E53935" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="24" y="-62" width="44" height="40" rx="7" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="58" y="-46" width="24" height="22" rx="5" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="74" y="-48" width="11" height="10" rx="3" fill="${INK}"/>
    <rect x="62" y="-26" width="10" height="10" rx="3" fill="#F28C8C" stroke="${INK}" stroke-width="3"/>
    <rect class="farba-tm" x="26" y="-62" width="16" height="32" rx="5" fill="${tmavsia(f,.72)}" stroke="${INK}" stroke-width="4"/>
    ${oko(50, -52)}`},
  macka: {tien:[50,50], k: f => `
    <path class="farba" d="M-50 0 H-62 V-58 H-50 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba-tm" x="-62" y="-58" width="12" height="10" fill="${tmavsia(f,.72)}" stroke="${INK}" stroke-width="3"/>
    ${noha(-38, 10, 11, 40, f, true)}${noha(14, 10, 11, 40, f, true)}
    <rect class="farba" x="-52" y="-12" width="84" height="32" rx="8" fill="${f}" stroke="${INK}" stroke-width="4"/>
    ${noha(-28, 10, 11, 40, f)}${noha(24, 10, 11, 40, f)}
    <path class="farba" d="M22 -48 L26 -66 L38 -52 Z M50 -52 L62 -66 L66 -48 Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba" x="18" y="-54" width="52" height="42" rx="8" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="25" y="-44" width="13" height="12" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><rect x="29" y="-43" width="6" height="10" rx="2" fill="#3DAA4E"/><rect x="31" y="-42" width="2" height="8" fill="${INK}"/>
    <rect x="49" y="-44" width="13" height="12" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><rect x="53" y="-43" width="6" height="10" rx="2" fill="#3DAA4E"/><rect x="55" y="-42" width="2" height="8" fill="${INK}"/>
    <path d="M40 -28 H48 L44 -23 Z" fill="#F28C8C" stroke="${INK}" stroke-width="2"/>
    <path d="M30 -24 H6 M30 -19 H8 M58 -24 H82 M58 -19 H80" stroke="${INK}" stroke-width="2.5"/>`},
  zajac: {tien:[50,44], k: f => `
    <rect class="farba" x="18" y="-96" width="12" height="46" rx="5" fill="${f}" stroke="${INK}" stroke-width="4" transform="rotate(-8 24 -50)"/>
    <rect x="22" y="-88" width="5" height="32" rx="2" fill="#F4A6B8" transform="rotate(-8 24 -50)"/>
    <rect class="farba" x="34" y="-92" width="12" height="44" rx="5" fill="${f}" stroke="${INK}" stroke-width="4" transform="rotate(8 40 -48)"/>
    <rect x="38" y="-84" width="5" height="30" rx="2" fill="#F4A6B8" transform="rotate(8 40 -48)"/>
    <circle cx="-42" cy="4" r="12" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="-38" y="-20" width="68" height="56" rx="18" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba-tm" x="-36" y="34" width="34" height="14" rx="6" fill="${tmavsia(f,.8)}" stroke="${INK}" stroke-width="4"/>
    <rect class="farba" x="8" y="-52" width="44" height="40" rx="10" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="46" y="-34" width="8" height="7" rx="2" fill="#F28C8C" stroke="${INK}" stroke-width="2"/>
    <path d="M50 -26 H62 M50 -22 H60" stroke="${INK}" stroke-width="2"/>
    <rect class="farba" x="20" y="22" width="20" height="26" rx="5" fill="${f}" stroke="${INK}" stroke-width="4"/>
    ${oko(34, -42)}`},
  vtak: {tien:[40,30], k: f => `
    <rect x="-6" y="18" width="4" height="18" fill="#F28C1E"/><rect x="6" y="18" width="4" height="18" fill="#F28C1E"/>
    <path class="farba-tm" d="M-26 -6 L-50 -18 L-46 8 Z" fill="${tmavsia(f,.75)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect class="farba" x="-30" y="-30" width="58" height="52" rx="18" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-8" y="-2" width="30" height="18" rx="8" fill="#FFFFFF" opacity=".35"/>
    <path class="farba-tm" d="M-22 -8 H4 L-6 10 H-22 Z" fill="${tmavsia(f,.75)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M26 -16 L42 -10 L26 -4 Z" fill="#F6C21C" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${oko(12, -18, 8)}`},
  traktor: {tien:[54,84], k: f => `
    <rect x="-36" y="-92" width="8" height="34" fill="#5E5E70" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="-50" y="-54" width="130" height="50" rx="6" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="62" y="-46" width="18" height="10" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>
    <rect class="farba" x="-96" y="-116" width="62" height="78" rx="6" fill="${f}" stroke="${INK}" stroke-width="4"/>
    <rect x="-86" y="-106" width="42" height="34" rx="3" fill="#BFE3FF" stroke="${INK}" stroke-width="3"/>
    <rect x="-86" y="-106" width="12" height="34" fill="#FFFFFF" opacity=".5"/>
    <rect class="farba-tm" x="-100" y="-122" width="70" height="10" rx="3" fill="${tmavsia(f,.72)}" stroke="${INK}" stroke-width="3"/>
    <circle cx="-58" cy="14" r="40" fill="${INK}"/><circle cx="-58" cy="14" r="20" fill="#E9EDF2" stroke="${INK}" stroke-width="4"/><circle cx="-58" cy="14" r="6" fill="${INK}"/>
    <circle cx="54" cy="30" r="24" fill="${INK}"/><circle cx="54" cy="30" r="11" fill="#E9EDF2" stroke="${INK}" stroke-width="3"/>`}
};
/* noha zvieraťa: bližšia v farbe tela, vzdialenejšia tmavšia; kopýtko/labka tmavé */
function noha(x, y, w, h, f, vzadu){
  return `<rect class="${vzadu ? "farba-tm" : "farba"}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${vzadu ? tmavsia(f,.72) : f}" stroke="${INK}" stroke-width="4"/>
    <rect x="${x}" y="${y+h-8}" width="${w}" height="8" fill="${INK}"/>`;
}
/* oko: biely štvorček s tmavou zrenicou, viditeľné na svetlom aj tmavom tele */
const oko = (x, y, v=10) => `<rect x="${x}" y="${y}" width="${v}" height="${v}" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><rect x="${x+v*.35}" y="${y+v*.2}" width="${v*.5}" height="${v*.6}" fill="${INK}"/>`;
/* kontrast k farbe tela (škvrny kravy, hriva koňa): na svetlom tele tmavá, na tmavom svetlá */
function kontrast(hex){
  const n = parseInt(hex.slice(1),16), y = (0.299*(n>>16) + 0.587*((n>>8)&255) + 0.114*(n&255));
  return y > 170 ? "#4A4652" : y < 80 ? "#F4F1E6" : tmavsia(hex, .5);
}
/* kuriatko (ozdoba na farme, Bot ich ráta): drobná žltá kocka */
const kuriatko = (x, y, i) => `<g class="kura-i" data-i="${i}" transform="translate(${x} ${y})"><g class="kura-t">
  <rect x="-3" y="10" width="3" height="8" fill="#F28C1E"/><rect x="4" y="10" width="3" height="8" fill="#F28C1E"/>
  <rect x="-14" y="-14" width="28" height="26" rx="8" fill="#FFE04F" stroke="${INK}" stroke-width="3"/>
  <rect x="-8" y="-2" width="12" height="8" rx="3" fill="#F6C21C"/>
  <path d="M14 -6 L22 -3 L14 0 Z" fill="#F28C1E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <rect x="4" y="-9" width="5" height="5" fill="${INK}"/></g>
  <text class="kura-c" x="0" y="-26" text-anchor="middle"></text></g>`;

/* ---------------- postavy: kockový štýl, kreslené v 140 × 210 ----------------
   ruka-in = ruka smerom do izby (ukazuje, podáva), ruka-von = máva. nl/np = ľavá/pravá noha, rl/rp = ľavá/pravá ruka (chôdza). */
const POSTAVY = {
  ema: {meno:"Ema", vlasy:"#B9824A", koza:"#F3C9A2", krk:"#E5B48C", mikina:"#F07A55", svetla:"#F7A184", tmava:"#D9643F", rukaVon:"#F07A55", rukaIn:"#E06A46", nohavice:"#3D5A99", nohSv:"#5272B8", topanky:INK,
        inVpravo:true},
  ben: {meno:"Ben", vlasy:"#C2622D", koza:"#F1C7A3", krk:"#E2B188", mikina:"#8BC34A", svetla:"#A6D66E", tmava:"#73A73A", rukaVon:"#7AB13C", rukaIn:"#8BC34A", nohavice:"#4A4A5A", nohSv:"#5E5E70", topanky:"#E2574C",
        inVpravo:false}
};
function postava(kto){
  const p = POSTAVY[kto];
  const lavaRuka = p.inVpravo ? p.rukaVon : p.rukaIn, pravaRuka = p.inVpravo ? p.rukaIn : p.rukaVon;
  const vlasy = kto==="ema"
    ? `<path d="M34 46 V30 Q34 22 42 22 H98 Q106 22 106 30 V46 H92 V40 H80 V46 H66 V40 H52 V46 Z" fill="${p.vlasy}"/>
       <rect x="42" y="24" width="30" height="6" rx="3" fill="#FFFFFF" opacity=".22"/>
       <rect x="34" y="38" width="12" height="52" rx="3" fill="${p.vlasy}"/><rect x="94" y="38" width="12" height="52" rx="3" fill="${p.vlasy}"/>
       <rect x="98" y="38" width="8" height="52" rx="3" fill="#000" opacity=".12"/>
       <rect x="86" y="25" width="11" height="11" rx="2" fill="#FFD23F" transform="rotate(45 91.5 30.5)"/>`
    : `<path d="M36 52 V30 Q36 24 42 24 H50 V16 H62 V24 H72 V14 H84 V24 H98 Q104 24 104 30 V52 H96 V40 H44 V52 Z" fill="${p.vlasy}"/>
       <rect x="50" y="16" width="12" height="5" fill="#FFFFFF" opacity=".2"/><rect x="72" y="14" width="12" height="5" fill="#FFFFFF" opacity=".2"/>`;
  const ruka = (x, f, cls) => `<g class="ruka ${cls}"><rect x="${x}" y="100" width="15" height="44" rx="4" fill="${f}"/><rect x="${x}" y="142" width="15" height="12" rx="3" fill="${p.koza}"/></g>`;
  return `<ellipse class="tien-p" cx="70" cy="203" rx="46" ry="8" fill="#1B2430" opacity=".18"/>
  <ellipse class="kruh" cx="70" cy="205" rx="58" ry="12" fill="none" stroke="#24865A" stroke-width="5"/>
  <g class="telo">
    <g class="noha nl"><rect x="50" y="152" width="18" height="42" fill="${p.nohavice}"/><rect x="46" y="190" width="24" height="12" rx="2" fill="${p.topanky}"/></g>
    <g class="noha np"><rect x="72" y="152" width="18" height="42" fill="${p.nohavice}"/><rect x="72" y="152" width="5" height="42" fill="${p.nohSv}"/><rect x="70" y="190" width="24" height="12" rx="2" fill="${p.topanky}"/></g>
    <rect x="62" y="88" width="16" height="12" fill="${p.krk}"/>
    ${ruka(29, lavaRuka, (p.inVpravo ? "ruka-von" : "ruka-in") + " rl")}
    ${ruka(96, pravaRuka, (p.inVpravo ? "ruka-in" : "ruka-von") + " rp")}
    <rect x="44" y="96" width="52" height="60" rx="5" fill="${p.mikina}"/>
    <rect x="44" y="96" width="9" height="60" rx="3" fill="${p.svetla}"/>
    <rect x="88" y="96" width="8" height="60" rx="3" fill="#000" opacity=".1"/>
    <rect x="56" y="130" width="28" height="14" rx="2" fill="${p.tmava}"/>
    <rect x="38" y="30" width="64" height="62" rx="9" fill="${p.koza}"/>
    <rect x="93" y="34" width="9" height="54" rx="4" fill="#B0703F" opacity=".14"/>
    ${vlasy}
    <g class="oci"><rect x="55" y="57" width="9" height="11" rx="2" fill="${INK}"/><rect x="57" y="59" width="3" height="3" fill="#fff"/>
    <rect x="76" y="57" width="9" height="11" rx="2" fill="${INK}"/><rect x="78" y="59" width="3" height="3" fill="#fff"/></g>
    <rect x="48" y="71" width="8" height="5" rx="2" fill="#F08A8A" opacity=".55"/><rect x="84" y="71" width="8" height="5" rx="2" fill="#F08A8A" opacity=".55"/>
    <path class="usta-z" d="M62 77 Q70 84 78 77" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <rect class="usta-o" x="64" y="76" width="12" height="8" rx="3" fill="${INK}"/>
  </g>`;
}
function bot(){
  return `<ellipse class="tien-p" cx="42" cy="84" rx="30" ry="6" fill="#1B2430" opacity=".18"/>
  <g class="telo-bot">
    <line x1="52" y1="24" x2="52" y2="8" stroke="#4FA8D1" stroke-width="3"/><circle class="anten" cx="52" cy="7" r="5" fill="#FFD23F"/>
    <path d="M20 30 L40 18 L84 18 L64 30 Z" fill="#A9DDF2"/>
    <path d="M64 30 L84 18 L84 62 L64 74 Z" fill="#4FA8D1"/>
    <rect x="20" y="30" width="44" height="44" fill="#73C2E6"/>
    <rect x="20" y="30" width="44" height="6" fill="#FFFFFF" opacity=".25"/>
    <rect x="26" y="37" width="32" height="25" rx="3" fill="#1F3550"/>
    <g class="bot-oci"><rect x="32" y="43" width="6" height="8" fill="#7CF29B"/><rect x="46" y="43" width="6" height="8" fill="#7CF29B"/></g>
    <rect x="36" y="55" width="12" height="3" fill="#7CF29B"/>
    <g class="bot-noha nl"><rect x="26" y="74" width="10" height="9" fill="${INK}"/></g><g class="bot-noha np"><rect x="48" y="74" width="10" height="9" fill="${INK}"/></g></g>`;
}

/* ---------------- spoločné kúsky miestností ---------------- */
function oblaky(id, x, y, w, h){
  /* oblaky pomaly plávajú za oknom (orezané oknom) */
  return `<clipPath id="okno-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#okno-${id})">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#BFE3FF"/>
      <rect x="${x}" y="${y+h*.62}" width="${w}" height="${h*.38}" fill="#D6EEFF"/>
      <g class="oblak o1"><rect x="${x+20}" y="${y+h*.58}" width="70" height="22" fill="#FFFFFF"/><rect x="${x+38}" y="${y+h*.58-14}" width="36" height="16" fill="#FFFFFF"/></g>
      <g class="oblak o2"><rect x="${x+w*.55}" y="${y+h*.22}" width="56" height="18" fill="#FFFFFF" opacity=".9"/><rect x="${x+w*.55+14}" y="${y+h*.22-12}" width="28" height="14" fill="#FFFFFF" opacity=".9"/></g>
    </g>`;
}
/* hrubý stĺp steny na okraji miestnosti: pri prechode ním postavy „prejdú“ do vedľajšej miestnosti */
const stlp = (x, f) => `<rect x="${x}" y="0" width="22" height="700" fill="${f}"/><rect x="${x}" y="0" width="5" height="700" fill="#FFFFFF" opacity=".25"/><rect x="${x+17}" y="0" width="5" height="700" fill="#000" opacity=".12"/>`;
function dosky(y0, farba, ciara){
  let s = `<rect y="${y0}" width="1200" height="${700-y0}" fill="${farba}"/>`;
  for(let y=y0+8; y<700; y+=44) s += `<rect x="0" y="${y}" width="1200" height="2" fill="${ciara}"/>`;
  for(let i=0;i<6;i++){ const y = y0+8 + i*44; for(let x=(i%2)*90; x<1200; x+=180) s += `<rect x="${x}" y="${y}" width="2" height="44" fill="${ciara}"/>`; }
  /* vpredu tmavšie: hĺbka */
  s += `<rect y="${y0+150}" width="1200" height="${700-y0-150}" fill="#5A3A1A" opacity=".06"/>`;
  return s;
}

/* ---------------- miestnosti ---------------- */
const MIESTNOSTI = {
  /* Detská izba: okno so závesmi, polička, stolík (kniha, ceruzka, pastelka), koberec, rastlina, obrázok a lampa */
  izba(){
    let tapeta = "";
    for(let x=30; x<1200; x+=60) tapeta += `<rect x="${x}" y="18" width="14" height="440" fill="#D7E6F7" opacity=".55"/>`;
    for(let x=60; x<1200; x+=120) for(let y=70; y<440; y+=110) tapeta += `<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#C6DAF1" transform="rotate(45 ${x} ${y})"/>`;
    return `<rect width="1200" height="700" fill="#E6F0FB"/>${tapeta}
    <rect y="0" width="1200" height="18" fill="#D3E2F4"/>
    ${dosky(470, "#E6CCA0", "#C9A675")}
    <rect y="452" width="1200" height="22" fill="#FFFFFF"/><rect y="470" width="1200" height="4" fill="#C9A675"/>
    <!-- okno -->
    <g>${oblaky("izba", 480, 70, 240, 150)}
      <rect x="650" y="88" width="40" height="40" fill="#FFD23F"/><rect x="656" y="94" width="28" height="28" fill="#FFE27A"/>
      <rect x="470" y="60" width="260" height="170" rx="6" fill="none" stroke="#FFFFFF" stroke-width="12"/>
      <rect x="470" y="60" width="260" height="170" rx="6" fill="none" stroke="#9FB4CC" stroke-width="3"/>
      <rect x="596" y="70" width="8" height="150" fill="#FFFFFF"/><rect x="480" y="141" width="240" height="8" fill="#FFFFFF"/>
      <rect x="458" y="228" width="284" height="14" fill="#FFFFFF"/><rect x="458" y="240" width="284" height="5" fill="#C9D6E6"/>
      <!-- závesy z kociek -->
      <rect x="420" y="40" width="360" height="10" rx="5" fill="#9E6E47"/>
      <path d="M428 50 H486 V250 H476 V262 H450 V250 H428 Z" fill="#F28C8C"/><rect x="428" y="50" width="12" height="200" fill="#FFFFFF" opacity=".22"/>
      <path d="M714 50 H772 V250 H750 V262 H724 V250 H714 Z" fill="#F28C8C"/><rect x="760" y="50" width="12" height="200" fill="#000" opacity=".1"/>
      <rect x="442" y="96" width="44" height="12" fill="#E06A6A"/><rect x="714" y="96" width="44" height="12" fill="#E06A6A"/></g>
    <!-- polička s knihami a rastlinkou -->
    <g>${kocka(92, 150, 200, 14, 12, "#B5835A")}
      <rect x="104" y="98" width="22" height="52" fill="#E9B949"/><rect x="104" y="98" width="5" height="52" fill="#FFFFFF" opacity=".3"/>
      <rect x="128" y="108" width="18" height="42" fill="#5AA1E3"/><rect x="148" y="94" width="24" height="56" fill="#E57F7F"/>
      <rect x="176" y="124" width="30" height="10" fill="#B07AD8"/><rect x="176" y="134" width="30" height="16" fill="#8E5BD1"/>
      ${kocka(222, 120, 30, 30, 8, "#D98C5F")}<rect x="226" y="98" width="8" height="22" fill="#5DBB63"/><rect x="236" y="90" width="8" height="30" fill="#4CA552"/><rect x="246" y="102" width="8" height="18" fill="#5DBB63"/></g>
    <!-- obrázok s horami -->
    <g><rect x="886" y="96" width="150" height="116" fill="#FFFFFF" stroke="#B5835A" stroke-width="8"/>
      <rect x="894" y="104" width="134" height="100" fill="#CDE9FF"/><path d="M894 204 L930 150 L952 176 L984 128 L1028 204 Z" fill="#6CC27A"/>
      <path d="M984 128 L996 146 L972 146 Z" fill="#FFFFFF"/><rect x="1000" y="112" width="16" height="16" fill="#FFD23F"/></g>
    <!-- lampa zo stropu -->
    <g><rect x="324" y="0" width="4" height="70" fill="#7D8A99"/><path d="M296 70 H356 L344 100 H308 Z" fill="#FFD23F"/><rect x="296" y="70" width="60" height="6" fill="#FFFFFF" opacity=".35"/>
      <rect x="318" y="100" width="16" height="6" fill="#FFF2B3"/></g>
    <!-- stolík -->
    <g>${tien(680, 506, 200, .12)}${kocka(500, 388, 360, 20, 18, "#B5835A")}
      <rect x="514" y="408" width="18" height="96" fill="#9E6E47"/><rect x="828" y="408" width="18" height="96" fill="#9E6E47"/>
      <rect x="528" y="408" width="4" height="96" fill="#000" opacity=".1"/><rect x="842" y="408" width="4" height="96" fill="#000" opacity=".1"/></g>
    <!-- rastlina v kvetináči -->
    <g>${tien(912, 478, 30)}${kocka(888, 432, 44, 44, 10, "#E07B4F")}
      <rect x="900" y="372" width="10" height="60" fill="#4CA552"/><rect x="914" y="352" width="10" height="80" fill="#5DBB63"/><rect x="928" y="384" width="10" height="48" fill="#3E9147"/>
      <rect x="886" y="384" width="18" height="10" fill="#5DBB63"/><rect x="920" y="364" width="20" height="10" fill="#4CA552"/></g>
    <!-- koberec -->
    <g><rect x="430" y="604" width="460" height="68" rx="10" fill="#8FC7A6"/>
      <rect x="446" y="616" width="428" height="44" rx="6" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="16 10" opacity=".7"/></g>
    ${stlp(1178, "#C9D8EA")}${stlp(0, "#C9D8EA")}`;
  },

  /* Trieda: tabuľa, knižnica (bookcase) s knihami, dve lavice spolu, okno, hodiny */
  trieda(){
    let dlazba = `<rect y="470" width="1200" height="230" fill="#DCDDE6"/>`;
    for(let i=0;i<6;i++) for(let j=0;j<20;j++) if((i+j)%2) dlazba += `<rect x="${j*60}" y="${474+i*40}" width="60" height="40" fill="#CDD0DC"/>`;
    dlazba += `<rect y="620" width="1200" height="80" fill="#4A4F66" opacity=".05"/>`;
    return `<rect width="1200" height="700" fill="#FFF3DC"/>
    <rect y="0" width="1200" height="18" fill="#F3E3C2"/>
    <rect y="320" width="1200" height="140" fill="#D9EBD3"/><rect y="316" width="1200" height="8" fill="#B5D3AB"/>
    ${dlazba}
    <rect y="452" width="1200" height="22" fill="#FFFFFF"/><rect y="470" width="1200" height="4" fill="#B9BCCB"/>
    <!-- stropné svetlá -->
    <rect x="300" y="18" width="150" height="10" fill="#FFFBE6"/><rect x="760" y="18" width="150" height="10" fill="#FFFBE6"/>
    <!-- okno vľavo hore -->
    <g>${oblaky("trieda", 70, 70, 170, 160)}
      <rect x="198" y="88" width="26" height="26" fill="#FFD23F"/>
      <rect x="60" y="60" width="190" height="180" fill="none" stroke="#FFFFFF" stroke-width="12"/>
      <rect x="151" y="66" width="8" height="168" fill="#FFFFFF"/><rect x="66" y="146" width="178" height="8" fill="#FFFFFF"/>
      <rect x="48" y="238" width="214" height="14" fill="#FFFFFF"/></g>
    <!-- tabuľa s kresbami kriedou -->
    <g><rect x="590" y="100" width="330" height="190" fill="#B5835A"/><rect x="600" y="110" width="310" height="170" fill="#2F6B4F"/>
      <rect x="600" y="110" width="310" height="10" fill="#FFFFFF" opacity=".06"/>
      <g fill="none" stroke="#F4F1E6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9">
        <circle cx="660" cy="166" r="20"/><path d="M660 132 V138 M660 194 V200 M626 166 H632 M688 166 H694 M636 142 L640 146 M680 186 L684 190 M684 142 L680 146 M640 186 L636 190"/>
        <path d="M730 250 V200 L770 170 L810 200 V250 Z M760 250 V222 H780 V250"/>
        <path d="M850 252 V214"/><rect x="826" y="172" width="48" height="44" rx="8"/>
      </g>
      <rect x="610" y="286" width="290" height="10" fill="#9E6E47"/><rect x="640" y="280" width="26" height="7" fill="#FFFFFF"/><rect x="676" y="280" width="18" height="7" fill="#F6C21C"/></g>
    <!-- hodiny -->
    <g><circle cx="1080" cy="140" r="44" fill="#FFFFFF" stroke="#E53935" stroke-width="10"/>
      <path d="M1080 140 V110 M1080 140 H1100" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="1080" cy="140" r="5" fill="#E53935"/>
      <rect x="1077" y="102" width="6" height="8" fill="#9AA4B2"/><rect x="1077" y="170" width="6" height="8" fill="#9AA4B2"/><rect x="1042" y="137" width="8" height="6" fill="#9AA4B2"/><rect x="1110" y="137" width="8" height="6" fill="#9AA4B2"/></g>
    <!-- knižnica (bookcase): hore tri knihy na ťuknutie, dole glóbus a krabice -->
    <g>${tien(430, 474, 140, .12)}${kocka(300, 184, 240, 288, 22, "#C99A70")}
      <rect x="314" y="198" width="212" height="112" fill="#8C5F3C"/><rect x="314" y="326" width="212" height="132" fill="#8C5F3C"/>
      <rect x="314" y="198" width="212" height="10" fill="#000" opacity=".15"/><rect x="314" y="326" width="212" height="10" fill="#000" opacity=".15"/>
      ${kocka(330, 418, 56, 40, 8, "#F6C21C")}${kocka(392, 426, 46, 32, 8, "#5AA1E3")}
      <rect x="474" y="440" width="8" height="18" fill="#7D8A99"/><rect x="460" y="454" width="36" height="6" fill="#7D8A99"/>
      <circle cx="478" cy="404" r="34" fill="#5AA1E3"/><path d="M458 384 h14 v10 h10 v14 h-18 z M486 410 h12 v14 h-10 z" fill="#6CC27A"/>
      <circle cx="478" cy="404" r="34" fill="none" stroke="#9E6E47" stroke-width="5" stroke-dasharray="80 134"/></g>
    <!-- dve lavice spolu -->
    <g>${tien(740, 524, 180, .12)}${kocka(580, 410, 320, 20, 20, "#7FB3E0")}
      <rect x="592" y="430" width="16" height="92" fill="#5B7A99"/><rect x="872" y="430" width="16" height="92" fill="#5B7A99"/><rect x="732" y="430" width="16" height="92" fill="#5B7A99"/>
      <rect x="580" y="410" width="320" height="5" fill="#FFFFFF" opacity=".3"/></g>
    ${stlp(1178, "#EAD8B4")}${stlp(0, "#EAD8B4")}`;
  }
};

/* ---------------- vonku: obloha, kopce, plot, tráva (farma a lúka) ---------------- */
function vonku(id, horizont){
  let s = `<rect width="1200" height="700" fill="#BFE6FF"/><rect y="${horizont-150}" width="1200" height="150" fill="#D3EEFF"/>
    <rect x="1010" y="56" width="70" height="70" fill="#FFD23F"/><rect x="1022" y="68" width="46" height="46" fill="#FFE27A"/>
    <g class="oblak o1"><rect x="150" y="70" width="120" height="30" fill="#FFFFFF"/><rect x="180" y="48" width="60" height="24" fill="#FFFFFF"/></g>
    <g class="oblak o2"><rect x="760" y="110" width="96" height="24" fill="#FFFFFF" opacity=".9"/><rect x="784" y="92" width="44" height="20" fill="#FFFFFF" opacity=".9"/></g>
    <path d="M0 ${horizont-40} H140 V${horizont-70} H330 V${horizont-50} H520 V${horizont} H0 Z" fill="#A9D98B"/>
    <path d="M640 ${horizont} V${horizont-60} H860 V${horizont-90} H1060 V${horizont-55} H1200 V${horizont} Z" fill="#A9D98B"/>
    <rect y="${horizont}" width="1200" height="${700-horizont}" fill="#8CCB6A"/>`;
  /* pásy trávy (vpredu tmavšie) */
  for(let y = horizont + 30, i = 0; y < 700; y += 46, i++) s += `<rect y="${y}" width="1200" height="${8+i*2}" fill="#7DBE5C" opacity=".55"/>`;
  for(let i = 0; i < 26; i++){ const x = (i*157)%1180 + 10, y = horizont + 40 + (i*89)%(640-horizont); s += `<rect x="${x}" y="${y}" width="6" height="12" fill="#6AAE4C"/><rect x="${x+8}" y="${y+4}" width="6" height="8" fill="#6AAE4C"/>`; }
  return s;
}
function plot(x1, x2, y){
  let s = `<rect x="${x1}" y="${y+12}" width="${x2-x1}" height="10" fill="#C99A70"/><rect x="${x1}" y="${y+38}" width="${x2-x1}" height="10" fill="#C99A70"/>`;
  for(let x = x1; x <= x2 - 14; x += 56) s += `<rect x="${x}" y="${y}" width="14" height="60" fill="#B5835A"/><rect x="${x}" y="${y}" width="14" height="5" fill="#FFFFFF" opacity=".25"/>`;
  return s;
}
const strom = (x, y, k=1) => `<g transform="translate(${x} ${y}) scale(${k})">
  <rect x="-16" y="0" width="32" height="150" fill="#8C5F3C"/><rect x="-16" y="0" width="8" height="150" fill="#FFFFFF" opacity=".15"/>
  <rect x="-110" y="-120" width="220" height="130" fill="#4CA552"/><rect x="-80" y="-160" width="160" height="50" fill="#5DBB63"/>
  <rect x="-110" y="-120" width="220" height="16" fill="#FFFFFF" opacity=".12"/><rect x="-110" y="-10" width="220" height="20" fill="#000" opacity=".1"/>
  <rect x="-70" y="-90" width="14" height="14" fill="#E53935"/><rect x="40" y="-60" width="14" height="14" fill="#E53935"/><rect x="-10" y="-40" width="14" height="14" fill="#E53935"/></g>`;
const bala = (x, y) => `<g>${kocka(x, y, 110, 56, 18, "#EAC25C")}<rect x="${x+8}" y="${y+14}" width="94" height="4" fill="#C99A3A"/><rect x="${x+8}" y="${y+36}" width="94" height="4" fill="#C99A3A"/></g>`;

Object.assign(MIESTNOSTI, {
  /* Farma (dvor): stodola, plot, balíky sena, traktor; kuriatka pred stodolou ráta Bot */
  farma(){
    let kura = "";
    for(let i = 0; i < 9; i++) kura += kuriatko(352 + i*62, 678 - (i%2)*6, i);
    return `${vonku("farma", 330)}
    ${plot(0, 470, 286)}${plot(760, 1200, 286)}
    <!-- stodola -->
    <g>${tien(605, 382, 160, .14)}
      <rect x="470" y="190" width="270" height="190" fill="#D9483B"/><rect x="470" y="190" width="18" height="190" fill="#FFFFFF" opacity=".15"/><rect x="722" y="190" width="18" height="190" fill="#000" opacity=".12"/>
      <path d="M452 196 L520 120 H690 L758 196 Z" fill="#B53A30"/><path d="M452 196 L520 120 H690 L758 196" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>
      <rect x="575" y="140" width="60" height="40" fill="#8C2E26" stroke="#FFFFFF" stroke-width="6"/>
      <rect x="555" y="268" width="100" height="112" fill="#6E2620"/><rect x="555" y="268" width="100" height="112" fill="none" stroke="#FFFFFF" stroke-width="7"/>
      <path d="M558 271 L652 377 M652 271 L558 377" stroke="#FFFFFF" stroke-width="6"/>
      <rect x="490" y="220" width="40" height="34" fill="#FFE27A" stroke="#FFFFFF" stroke-width="5"/><rect x="680" y="220" width="40" height="34" fill="#FFE27A" stroke="#FFFFFF" stroke-width="5"/></g>
    ${bala(70, 270)}${bala(110, 220)}${bala(810, 290)}
    <g class="kura">${kura}</g>
    ${stlp(1178, "#B5835A")}${stlp(0, "#B5835A")}`;
  },
  /* Lúka (otázky): strom s vtáčikom, jazierko s kačicami, plot a kopce */
  luka(){
    return `${vonku("luka", 300)}
    ${plot(0, 1200, 258)}
    ${strom(196, 160, .9)}
    <!-- jazierko -->
    <g><rect x="560" y="566" width="330" height="104" rx="40" fill="#5AA1E3"/><rect x="560" y="566" width="330" height="104" rx="40" fill="none" stroke="#7DBE5C" stroke-width="10"/>
      <rect x="600" y="590" width="70" height="8" fill="#FFFFFF" opacity=".45"/><rect x="760" y="636" width="54" height="8" fill="#FFFFFF" opacity=".45"/>
      <rect x="872" y="540" width="8" height="40" fill="#3E9147"/><rect x="884" y="528" width="8" height="52" fill="#4CA552"/><rect x="884" y="524" width="8" height="14" fill="#8C5F3C"/></g>
    <!-- kvety -->
    <g><rect x="520" y="668" width="12" height="12" fill="#F28C8C"/><rect x="930" y="460" width="12" height="12" fill="#FFD23F"/><rect x="310" y="580" width="12" height="12" fill="#FFFFFF"/><rect x="1060" y="640" width="12" height="12" fill="#B07AD8"/></g>
    ${stlp(1178, "#B5835A")}${stlp(0, "#B5835A")}`;
  }
});

/* malé ikonky miestností na šípkach (viewBox 0 0 40 40) */
const IKONY = {
  izba: `<rect x="4" y="22" width="32" height="10" fill="#F28C8C"/><rect x="4" y="14" width="8" height="22" fill="#B5835A"/><rect x="12" y="18" width="10" height="6" fill="#FFFFFF"/><rect x="4" y="32" width="4" height="4" fill="#9E6E47"/><rect x="32" y="32" width="4" height="4" fill="#9E6E47"/>`,
  farma: `<rect x="4" y="16" width="32" height="20" fill="#D9483B"/><path d="M2 17 L10 6 H30 L38 17 Z" fill="#B53A30"/><rect x="15" y="22" width="10" height="14" fill="#6E2620"/><path d="M16 23 L24 35 M24 23 L16 35" stroke="#FFFFFF" stroke-width="1.6"/><rect x="0" y="35" width="40" height="3" fill="#6AAE4C"/>`,
  luka: `<rect x="0" y="26" width="40" height="12" fill="#8CCB6A"/><rect x="18" y="16" width="5" height="14" fill="#8C5F3C"/><rect x="8" y="4" width="25" height="14" fill="#4CA552"/><rect x="13" y="1" width="15" height="5" fill="#5DBB63"/><rect x="22" y="29" width="16" height="7" rx="3" fill="#5AA1E3"/><rect x="2" y="24" width="12" height="8" rx="2" fill="#F4F1E6" stroke="#2E2B36" stroke-width="1.5"/>`,
  trieda: `<rect x="4" y="7" width="32" height="22" fill="#B5835A"/><rect x="7" y="10" width="26" height="16" fill="#2F6B4F"/><path d="M11 22 L16 16 L21 22 M24 14 h5" stroke="#F4F1E6" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="10" y="29" width="3" height="6" fill="#9E6E47"/><rect x="27" y="29" width="3" height="6" fill="#9E6E47"/>`
};

return {INK, tmavsia, svetlejsia, kontrast, VECI, POSTAVY, postava, bot, MIESTNOSTI, IKONY, tien};
})();
