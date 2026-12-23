/* Programko s Botom – kresby (len obrázky, žiadna logika): obloha, políčka levelov, prekážky, veci, Bot zhora.
   Štýl: kockový svet ako v Ťukaj a povedz (plné farby, pravé uhly), pohľad zhora s nadhľadom:
   vyvýšená kocka má svetlý vrch posunutý o V nahor a tmavšiu prednú stenu, svetlo ide zľava zhora (tiene vpravo a dole).
   Políčko má S × S bodov. Riadok y leží od y*S + V po (y+1)*S + V. Nad mapou je pás oblohy vysoký NEBO.
   Nový level = nová položka v SVETY (farby, voda, prekážka, ozdoby oblohy). Nová vec = nová položka vo VECI. */
window.BV_KRESBY = (function(){
"use strict";
const S = 80, V = 26, NEBO = 70, INK = "#2E2B36";

function mix(hex, k){ /* k < 1 tmavšia, k > 1 svetlejšia */
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255];
  const m = k <= 1 ? c.map(x => Math.round(x * k)) : c.map(x => Math.round(x + (255 - x) * (k - 1)));
  return "#" + m.map(x => x.toString(16).padStart(2, "0")).join("");
}
/* jednoduché "náhodné" číslo podľa políčka, aby sa mapa pri každom vykreslení nemenila */
const hash = (x, y, k = 0) => { let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };

/* vyvýšená kocka: vrch (px, py-v) w × h, predná stena v dole; svetlá hrana hore a vľavo */
function kocka(px, py, w, h, v, farba, vnutro = ""){
  return `<rect x="${px}" y="${py + h - v}" width="${w}" height="${v}" fill="${mix(farba, .68)}"/>
    <rect x="${px}" y="${py + h - v}" width="${w}" height="4" fill="#000" opacity=".12"/>
    <rect x="${px}" y="${py - v}" width="${w}" height="${h}" fill="${farba}"/>
    <rect x="${px}" y="${py - v}" width="${w}" height="5" fill="#FFFFFF" opacity=".26"/>
    <rect x="${px}" y="${py - v}" width="4" height="${h}" fill="#FFFFFF" opacity=".14"/>
    <rect x="${px + w - 4}" y="${py - v}" width="4" height="${h}" fill="#000" opacity=".1"/>${vnutro}`;
}
function pixely(px, py, w, h, farby, n, x, y, k){
  let s = "";
  for (let i = 0; i < n; i++){
    const a = Math.floor(hash(x, y, k + i) * (w / 8 - 1)) * 8, b = Math.floor(hash(y, x, k + i * 3) * (h / 8 - 1)) * 8;
    s += `<rect x="${px + a}" y="${py + b}" width="8" height="8" fill="${farby[i % farby.length]}"/>`;
  }
  return s;
}

/* ---------------- prekážky ---------------- */
function ker(px, py, x, y){
  return kocka(px + 4, py + 4, S - 8, S - 8, V, "#3F9A47", pixely(px + 4, py + 4 - V, S - 8, S - 8, ["#4FB257", "#338A3C", "#58BE61"], 7, x, y, 1)
    + (hash(x, y, 9) > .55 ? `<rect x="${px + 22}" y="${py + 18 - V}" width="8" height="8" fill="#E8505B"/><rect x="${px + 50}" y="${py + 34 - V}" width="8" height="8" fill="#E8505B"/><rect x="${px + 34}" y="${py + 50 - V}" width="8" height="8" fill="#9B5BD6"/>` : ""));
}
function strom(px, py, x, y, ovocie){
  const z = ["#2F8A3B", "#3BA047", "#277532"];
  let jablka = "";
  if (ovocie) for (let i = 0; i < 4; i++){
    const a = px + 12 + Math.floor(hash(x, y, 20 + i) * 6) * 8, b = py - 4 - V + 6 + Math.floor(hash(y, x, 30 + i) * 5) * 8;
    jablka += `<rect x="${a}" y="${b}" width="9" height="9" fill="#E33D3D"/><rect x="${a + 2}" y="${b + 1}" width="3" height="3" fill="#FFB3A8"/>`;
  }
  return `<rect x="${px + 30}" y="${py + 30}" width="20" height="40" fill="#8A5A2E"/><rect x="${px + 30}" y="${py + 30}" width="6" height="40" fill="#A26E3C"/><rect x="${px + 44}" y="${py + 30}" width="6" height="40" fill="#6E4522"/>`
    + kocka(px + 4, py - 4, S - 8, S - 16, V, z[0], pixely(px + 4, py - 4 - V, S - 8, S - 16, [z[1], z[2], "#46AE52"], 8, x, y, 3) + jablka);
}
function skala(px, py, x, y, ruda){
  return kocka(px, py, S, S, V, "#8A8580", pixely(px, py - V, S, S, ["#9E9994", "#6E6A66", "#7A7672"], 6, x, y, 2)
    + (ruda && hash(x, y, 4) > .55 ? `<rect x="${px + 16 + Math.floor(hash(x, y, 5) * 5) * 8}" y="${py + 16 - V + Math.floor(hash(x, y, 6) * 4) * 8}" width="10" height="10" fill="${["#F2B33D", "#E0663A", "#6FD3E8"][Math.floor(hash(x, y, 7) * 3)]}"/>` : ""));
}
function horskaSkala(px, py, x, y){
  return kocka(px, py, S, S, V, "#8D8A93", pixely(px, py - V, S, S, ["#A3A0A8", "#77747D"], 6, x, y, 2)
    + `<rect x="${px}" y="${py - V}" width="${S}" height="12" fill="#FFFFFF"/><rect x="${px + 8 + Math.floor(hash(x, y, 3) * 6) * 8}" y="${py - V + 12}" width="16" height="8" fill="#FFFFFF"/><rect x="${px + 40 + Math.floor(hash(x, y, 4) * 3) * 8}" y="${py - V + 12}" width="8" height="6" fill="#FFFFFF"/>`);
}
function lad(px, py){
  return kocka(px + 2, py + 2, S - 4, S - 4, V, "#A8D8F0", `<rect x="${px + 10}" y="${py + 8 - V}" width="18" height="6" fill="#FFFFFF" opacity=".7"/><rect x="${px + 10}" y="${py + 18 - V}" width="8" height="14" fill="#FFFFFF" opacity=".5"/>`
    + `<rect x="${px + 2}" y="${py + 2 - V}" width="${S - 4}" height="12" fill="#FFFFFF"/><rect x="${px + 14}" y="${py + 14 - V}" width="12" height="6" fill="#FFFFFF"/><rect x="${px + 48}" y="${py + 14 - V}" width="10" height="8" fill="#FFFFFF"/>`);
}
/* hradný kamenný múr s cimburím (pre level Hrad: repeat v repeat) */
function hradba(px, py, x, y){
  const tehly = `<rect x="${px + 6}" y="${py + 14 - V}" width="26" height="10" fill="#ABA8B6"/><rect x="${px + 40}" y="${py + 14 - V}" width="30" height="10" fill="#898694"/>`
    + `<rect x="${px + 20}" y="${py + 32 - V}" width="32" height="10" fill="#ABA8B6"/><rect x="${px + 6}" y="${py + 50 - V}" width="24" height="10" fill="#898694"/><rect x="${px + 42}" y="${py + 50 - V}" width="26" height="10" fill="#ABA8B6"/>`
    + `<rect x="${px + 2}" y="${py - V - 6}" width="20" height="10" fill="#B5B2BF"/><rect x="${px + 30}" y="${py - V - 6}" width="20" height="10" fill="#B5B2BF"/><rect x="${px + 58}" y="${py - V - 6}" width="20" height="10" fill="#B5B2BF"/>`
    + `<rect x="${px + 2}" y="${py - V - 6}" width="20" height="3" fill="#FFFFFF" opacity=".32"/><rect x="${px + 30}" y="${py - V - 6}" width="20" height="3" fill="#FFFFFF" opacity=".32"/><rect x="${px + 58}" y="${py - V - 6}" width="20" height="3" fill="#FFFFFF" opacity=".32"/>`;
  const vlajka = y === 0 && (x === 1 || x === 4) ? `<rect x="${px + 38}" y="${py - V - 32}" width="4" height="30" fill="#6E4522"/><path d="M${px + 42} ${py - V - 32} H${px + 68} L${px + 61} ${py - V - 24} L${px + 68} ${py - V - 16} H${px + 42} Z" fill="${x === 1 ? "#D9433A" : "#2D7FF9"}"/><rect x="${px + 46}" y="${py - V - 27}" width="8" height="6" fill="#FFD23F"/>` : "";
  return kocka(px, py, S, S, V, "#9895A3", tehly) + vlajka;
}
/* 2. výprava – prekážky: machový pilier mosta, hmlistý stĺp s lampášom, jaskynná skala s kryštálmi */
function pilier(px, py, x, y){
  return kocka(px + 2, py + 2, S - 4, S - 4, V, "#6E8E72", pixely(px + 6, py + 6 - V, S - 12, S - 12, ["#81A685", "#56755A", "#93B896"], 6, x, y, 5)
    + `<rect x="${px + 6}" y="${py + 6 - V}" width="${S - 12}" height="8" fill="#4BA356" opacity=".65"/>`);
}
function lucerna(px, py, x, y){
  const ma = hash(x, y, 51) > .72;
  return kocka(px, py, S, S, V, "#5B6482", pixely(px, py - V, S, S, ["#6C7696", "#4B536E"], 5, x, y, 6)
    + (ma ? `<rect x="${px + 28}" y="${py + 22 - V}" width="24" height="24" rx="4" fill="#FFE074"/><rect x="${px + 33}" y="${py + 27 - V}" width="14" height="14" rx="2" fill="#FFF8D2"/>` : ""));
}
function jaskyna(px, py, x, y){
  return kocka(px, py, S, S, V, "#51456E", pixely(px, py - V, S, S, ["#625484", "#413659"], 6, x, y, 7)
    + (hash(x, y, 53) > .55 ? `<rect x="${px + 18 + Math.floor(hash(x, y, 54) * 4) * 8}" y="${py + 18 - V + Math.floor(hash(x, y, 55) * 4) * 8}" width="12" height="12" rx="2" fill="${hash(x, y, 56) > .5 ? "#FFD23F" : "#6EE7B7"}"/>` : ""));
}
/* cieľová vlajka (C) a matematická brána (G) */
function cielVlajka(px, py){
  const c = px + S / 2;
  return `<rect x="${px + 10}" y="${py + 10}" width="${S - 20}" height="${S - 20}" rx="12" fill="#FFD23F" fill-opacity=".28" stroke="#E0A51A" stroke-width="3" stroke-dasharray="8 6"/>
    <ellipse cx="${c}" cy="${py + 60}" rx="16" ry="5" fill="#1B2430" opacity=".2"/>
    <rect x="${c - 10}" y="${py - 4}" width="6" height="64" rx="2" fill="${INK}"/>
    <path d="M${c - 4} ${py - 4} H${c + 30} L${c + 21} ${py + 10} L${c + 30} ${py + 24} H${c - 4} Z" fill="#E0463F" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="${c + 2}" y="${py + 1}" width="8" height="8" fill="#FFFFFF"/><rect x="${c + 10}" y="${py + 9}" width="8" height="8" fill="#FFFFFF"/><rect x="${c + 2}" y="${py + 17}" width="8" height="6" fill="#FFFFFF"/>`;
}
function brana(px, py, ciel, otvorena){
  const c = px + S / 2;
  if (otvorena){
    return `<rect x="${px + 6}" y="${py + 6}" width="${S - 12}" height="${S - 12}" rx="10" fill="#2ECC71" fill-opacity=".26" stroke="#1E8E4E" stroke-width="3.5"/>
      <path d="M${c - 14} ${py + 42} L${c - 4} ${py + 52} L${c + 16} ${py + 28}" fill="none" stroke="#187842" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return kocka(px + 2, py + 4, S - 4, S - 8, V + 4, "#6D6A7D",
    `<rect x="${px + 10}" y="${py + 10 - V}" width="8" height="${S - 24}" fill="#4A4757"/><rect x="${px + S - 18}" y="${py + 10 - V}" width="8" height="${S - 24}" fill="#4A4757"/>
     <rect x="${px + 12}" y="${py + 14 - V}" width="${S - 24}" height="34" rx="8" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>
     <text x="${c}" y="${py + 39 - V}" text-anchor="middle" fill="${INK}" font-family="Lexend,sans-serif" font-size="${ciel >= 100 ? 20 : 24}" font-weight="800">${ciel}</text>`);
}
function palma(px, py, x, y){
  const c = px + S / 2, ohnutie = hash(x, y, 1) > .5 ? 1 : -1;
  return `<ellipse cx="${c + 6}" cy="${py + 66}" rx="26" ry="7" fill="#1B2430" opacity=".14"/>
    <rect x="${c - 6}" y="${py + 6}" width="12" height="62" fill="#B07A44"/><rect x="${c - 6}" y="${py + 6}" width="4" height="62" fill="#C9935C"/>
    <rect x="${c - 6}" y="${py + 22}" width="12" height="3" fill="#7E5230"/><rect x="${c - 6}" y="${py + 40}" width="12" height="3" fill="#7E5230"/>
    <g transform="translate(${c} ${py + 4})">
      <rect x="-38" y="-6" width="34" height="12" fill="#2E9E4A"/><rect x="-44" y="2" width="12" height="10" fill="#2E9E4A"/>
      <rect x="4" y="-6" width="34" height="12" fill="#37B356"/><rect x="32" y="2" width="12" height="10" fill="#37B356"/>
      <rect x="-8" y="-26" width="16" height="24" fill="#2E9E4A"/><rect x="${ohnutie * 6 - 20}" y="-20" width="20" height="10" fill="#37B356"/><rect x="${ohnutie * 6}" y="-16" width="22" height="10" fill="#2A8C42"/>
      <rect x="-8" y="2" width="8" height="8" fill="#7A4B22"/><rect x="2" y="4" width="8" height="8" fill="#7A4B22"/></g>`;
}
function kamen(px, py, x, y){
  return kocka(px + 12, py + 18, S - 24, S - 28, 16, "#8C8782", pixely(px + 12, py + 2, S - 24, S - 28, ["#9E9994", "#76716C"], 4, x, y, 8));
}
function plot(px, py){
  const d = "#B9824A", t = "#8F5E30";
  return `<rect x="${px + 6}" y="${py + 26}" width="${S - 12}" height="10" fill="${d}"/><rect x="${px + 6}" y="${py + 44}" width="${S - 12}" height="10" fill="${d}"/>
    <rect x="${px + 6}" y="${py + 34}" width="${S - 12}" height="2" fill="${t}"/><rect x="${px + 6}" y="${py + 52}" width="${S - 12}" height="2" fill="${t}"/>
    <rect x="${px + 10}" y="${py + 14}" width="12" height="50" fill="${d}"/><rect x="${px + 58}" y="${py + 14}" width="12" height="50" fill="${d}"/>
    <rect x="${px + 10}" y="${py + 14}" width="12" height="4" fill="#D9A56B"/><rect x="${px + 58}" y="${py + 14}" width="12" height="4" fill="#D9A56B"/>
    <rect x="${px + 18}" y="${py + 14}" width="4" height="50" fill="${t}"/><rect x="${px + 66}" y="${py + 14}" width="4" height="50" fill="${t}"/>`;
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
/* fakľa v bani (plameň bliká cez CSS) */
function fakla(px, py){
  return `<circle class="ziara" cx="${px + S / 2}" cy="${py + S / 2 - V}" r="80" fill="url(#ziara)"/>
    <rect x="${px + 36}" y="${py + 10 - V}" width="8" height="26" fill="#7A4B22"/>
    <g class="plamen"><rect x="${px + 32}" y="${py - 4 - V}" width="16" height="16" fill="#F59E2B"/><rect x="${px + 36}" y="${py - 10 - V}" width="8" height="10" fill="#FFD23F"/></g>`;
}

/* ---------------- levely (svety) ----------------
   nebo: farby oblohy zhora nadol, ozdoba: čo je na oblohe (oblaky, hory, slnko, tma, vločky) */
const SVETY = {
  luka: {nebo:["#7CC8F5", "#CDEEFF"], ozdoba:"oblaky", zem:["#8DCB5D", "#86C456"], trava:"#6FAE45", bok:"#94653B", bokTm:"#7A5230", voda:"#3F8FD6",
    prekazka:ker, meno:"do kríka"},
  /* Vzory: záhrada s dlažbou, výraznejšie šachovnicové políčka, aby sa dali ľahko počítať kroky a vidieť opakovaný vzor */
  vzory: {nebo:["#9FD3F2", "#E3F4FF"], ozdoba:"oblaky", zem:["#AEDB78", "#93C862"], trava:"#78B04A", bok:"#94653B", bokTm:"#7A5230", voda:"#3F8FD6",
    prekazka:ker, meno:"do kríka"},
  /* Vľavo, vpravo: svetlá lúka s výraznou šachovnicou, aby bolo dobre vidieť políčka okolo Bota */
  otocky: {nebo:["#8FD0F4", "#E0F3FF"], ozdoba:"oblaky", zem:["#A4D670", "#8FC75E"], trava:"#74AD46", bok:"#94653B", bokTm:"#7A5230", voda:"#3F8FD6",
    prekazka:ker, meno:"do kríka"},
  les:  {nebo:["#8CCBB0", "#DDF3E7"], ozdoba:"oblaky", zem:["#76B957", "#6EB150"], trava:"#5E9C43", bok:"#8A5E37", bokTm:"#6E4A2B", voda:"#3A86C8",
    prekazka:(px, py, x, y) => strom(px, py, x, y), meno:"do stromu"},
  bana: {nebo:["#15131C", "#2E2A38"], ozdoba:"tma", zem:["#6B5A4C", "#645345"], trava:"#57483C", bok:"#4A3F38", bokTm:"#3A312B", voda:"#2F6FA8",
    prekazka:(px, py, x, y) => skala(px, py, x, y, true) + (hash(x, y, 40) > .8 ? fakla(px, py) : ""), meno:"do skaly"},
  sneh: {nebo:["#A9CBEA", "#EEF6FD"], ozdoba:"vlocky", zem:["#F5F9FD", "#EAF2F9"], trava:"#C9DBEA", bok:"#8FB2CF", bokTm:"#7398B8", voda:"#5AA7DE",
    prekazka:lad, meno:"do ľadu"},
  hrad: {nebo:["#7AB2EB", "#FFE1B5"], ozdoba:"hrad", zem:["#E6D5B8", "#D8C4A3"], trava:"#C2AC88", bok:"#9E8766", bokTm:"#806B4E", voda:"#3F8FD6",
    prekazka:hradba, meno:"do múru"},
  sad:  {nebo:["#86CFF7", "#DDF3FF"], ozdoba:"oblaky", zem:["#9DD46B", "#95CC63"], trava:"#7DB84D", bok:"#94653B", bokTm:"#7A5230", voda:"#3F8FD6",
    prekazka:(px, py, x, y) => strom(px, py, x, y, true), meno:"do jablone"},
  hory: {nebo:["#8FB4DC", "#E4EDF6"], ozdoba:"hory", zem:["#A8BE86", "#A0B67E"], trava:"#8BA06C", bok:"#7A7480", bokTm:"#625C68", voda:"#3D9BD8",
    prekazka:horskaSkala, meno:"do skaly"},
  ostrov: {nebo:["#5CC3EE", "#D3F2FF"], ozdoba:"slnko", zem:["#F2DC9B", "#ECD38D"], trava:"#E0C27A", bok:"#D4B26A", bokTm:"#B8954F", voda:"#27B1C9",
    prekazka:palma, meno:"do palmy"},
  most: {nebo:["#74C7EC", "#DDF5FF"], ozdoba:"oblaky", zem:["#D9C39A", "#CEB78C"], trava:"#B49D72", bok:"#8F7852", bokTm:"#735E3D", voda:"#358FD6",
    prekazka:pilier, meno:"do piliera"},
  hmla: {nebo:["#5C6A99", "#C2CDE8"], ozdoba:"oblaky", zem:["#BCC9DE", "#AEBBD2"], trava:"#8E9DB8", bok:"#6E7C99", bokTm:"#56637D", voda:"#3D7EC2",
    prekazka:lucerna, meno:"do múru"},
  vahy: {nebo:["#231F3A", "#483E70"], ozdoba:"hviezdy", zem:["#E3CEAA", "#D5BE97"], trava:"#B89F78", bok:"#8E7652", bokTm:"#725D3F", voda:"#397FB8",
    prekazka:jaskyna, meno:"do skaly"}
};

/* ---------------- obloha nad mapou ---------------- */
function obloha(svet, w){
  const sv = SVETY[svet], W = w * S;
  let s = `<defs><linearGradient id="nebo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sv.nebo[0]}"/><stop offset="1" stop-color="${sv.nebo[1]}"/></linearGradient>
    <radialGradient id="ziara"><stop offset="0" stop-color="#FFC75A" stop-opacity=".5"/><stop offset="1" stop-color="#FFC75A" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect x="-200" y="${-NEBO - 200}" width="${W + 400}" height="${NEBO + 200 + V + 20}" fill="url(#nebo)"/>`;
  const oblak = (x, y, k) => `<g class="oblak" transform="translate(${x} ${y}) scale(${k.toFixed(2)})"><rect x="0" y="8" width="64" height="16" fill="#FFFFFF"/><rect x="12" y="0" width="28" height="12" fill="#FFFFFF"/><rect x="34" y="-4" width="20" height="14" fill="#FFFFFF"/><rect x="0" y="20" width="64" height="4" fill="#DDEBF5"/></g>`;
  if (sv.ozdoba === "oblaky" || sv.ozdoba === "slnko" || sv.ozdoba === "hrad"){
    for (let i = 0; i < Math.ceil(w / 3); i++) s += oblak(30 + i * 240 + Math.floor(hash(i, w, 1) * 80), -NEBO + 12 + Math.floor(hash(w, i, 2) * 22), .8 + hash(i, i, 3) * .5);
  }
  if (sv.ozdoba === "hrad"){
    for (let i = 0; i < w; i += 2){
      const x = i * S + 18 + Math.floor(hash(i, 9, 1) * 30), v = 32 + Math.floor(hash(i, 9, 2) * 24);
      s += `<rect x="${x}" y="${V - v}" width="44" height="${v + 12}" fill="#B9A99A" opacity=".55"/>`
        + `<rect x="${x}" y="${V - v - 8}" width="12" height="8" fill="#B9A99A" opacity=".55"/><rect x="${x + 16}" y="${V - v - 8}" width="12" height="8" fill="#B9A99A" opacity=".55"/><rect x="${x + 32}" y="${V - v - 8}" width="12" height="8" fill="#B9A99A" opacity=".55"/>`
        + `<rect x="${x + 18}" y="${V - v + 10}" width="8" height="12" rx="4" fill="#6F6358" opacity=".4"/>`;
    }
  }
  if (sv.ozdoba === "slnko") s += `<g transform="translate(${W - 60} ${-NEBO + 34})"><rect x="-28" y="-6" width="56" height="12" fill="#FFE066" opacity=".55"/><rect x="-6" y="-28" width="12" height="56" fill="#FFE066" opacity=".55"/><rect x="-20" y="-20" width="40" height="40" fill="#FFE066"/><rect x="-14" y="-14" width="10" height="10" fill="#FFF6C2"/></g>`;
  if (sv.ozdoba === "hory"){
    for (let i = -1; i < w + 1; i += 2){
      const x = i * S + Math.floor(hash(i, 3, 1) * 40), v = 40 + Math.floor(hash(i, 4, 2) * 30);
      s += `<path d="M${x - 90} ${V + 4} L${x} ${-v} L${x + 90} ${V + 4} Z" fill="#9AA9BE"/><path d="M${x - 22} ${-v + 24} L${x} ${-v} L${x + 22} ${-v + 24} L${x + 8} ${-v + 18} L${x - 6} ${-v + 26} Z" fill="#FFFFFF"/>`;
    }
  }
  if (sv.ozdoba === "tma"){
    for (let i = 0; i < w * 3; i++) s += `<rect x="${Math.floor(hash(i, 7, 1) * W)}" y="${-NEBO + Math.floor(hash(7, i, 2) * (NEBO + V))}" width="6" height="6" fill="#3E3A4A"/>`;
  }
  if (sv.ozdoba === "hviezdy"){
    for (let i = 0; i < w * 4; i++) s += `<rect x="${Math.floor(hash(i, 8, 1) * W)}" y="${-NEBO + Math.floor(hash(8, i, 2) * (NEBO + V - 10))}" width="${i % 3 ? 4 : 6}" height="${i % 3 ? 4 : 6}" fill="${i % 4 === 0 ? "#FFD23F" : "#D6DDF8"}" opacity=".85"/>`;
  }
  return s;
}
/* sneženie: vločky padajú cez celú mapu (CSS animácia) */
function vlocky(w, h){
  let s = "";
  for (let i = 0; i < w * 3; i++){
    const x = Math.floor(hash(i, 2, 5) * w * S), d = (5 + hash(i, 3, 6) * 5).toFixed(1), z = (-hash(i, 4, 7) * 9).toFixed(1);
    s += `<rect class="vlocka" x="${x}" y="${-NEBO}" width="6" height="6" fill="#FFFFFF" style="animation-duration:${d}s;animation-delay:${z}s"/>`;
  }
  return `<g class="vlocky" style="--h:${h * S + NEBO + V}px">${s}</g>`;
}

/* ---------------- zem ---------------- */
function zem(svet, px, py, x, y){
  const sv = SVETY[svet];
  let s = `<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="${sv.zem[(x + y) % 2]}"/>
    <rect x="${px}" y="${py}" width="${S}" height="3" fill="#FFFFFF" opacity=".16"/><rect x="${px}" y="${py}" width="3" height="${S}" fill="#FFFFFF" opacity=".1"/>
    <rect x="${px}" y="${py + S - 2}" width="${S}" height="2" fill="#000" opacity=".06"/>`
    + pixely(px, py, S, S, [sv.trava, mix(sv.zem[0], 1.1)], 3, x, y, 11);
  if ((svet === "luka" || svet === "les" || svet === "sad" || svet === "vzory" || svet === "otocky") && hash(x, y, 31) > .55){
    const a = px + 10 + Math.floor(hash(x, y, 32) * 7) * 8, b = py + 14 + Math.floor(hash(x, y, 33) * 6) * 8;
    s += `<rect x="${a}" y="${b}" width="3" height="8" fill="${sv.trava}"/><rect x="${a + 4}" y="${b - 3}" width="3" height="11" fill="${sv.trava}"/><rect x="${a + 8}" y="${b + 1}" width="3" height="7" fill="${sv.trava}"/>`;
  }
  if (svet === "hrad" || svet === "hmla" || svet === "vahy"){
    s += `<rect x="${px + 2}" y="${py + 2}" width="${S - 4}" height="${S - 4}" fill="none" stroke="${sv.trava}" stroke-width="2" opacity=".45"/>`;
  }
  if (svet === "ostrov" && hash(x, y, 34) > .8){ const a = px + 24 + Math.floor(hash(x, y, 35) * 4) * 8; s += `<rect x="${a}" y="${py + 30}" width="10" height="6" fill="#F7A6B0"/><rect x="${a + 2}" y="${py + 28}" width="6" height="2" fill="#F7A6B0"/>`; }
  return s;
}
/* tieň vyvýšenej veci na susedných políčkach (svetlo zľava zhora) */
function tien(px, py, dole, vpravo){
  return (dole ? `<rect x="${px + 4}" y="${py + S}" width="${S - 4}" height="14" fill="#1B2430" opacity=".16"/>` : "")
    + (vpravo ? `<rect x="${px + S}" y="${py + 6}" width="12" height="${S - 6}" fill="#1B2430" opacity=".1"/>` : "");
}
function voda(svet, px, py, x, y){
  const f = SVETY[svet].voda;
  return `<rect x="${px}" y="${py}" width="${S}" height="${S}" fill="${f}"/><rect x="${px}" y="${py}" width="${S}" height="10" fill="${mix(f, .72)}"/>
    <g class="vlny" style="animation-delay:${(-hash(x, y, 1) * 2).toFixed(2)}s"><rect x="${px + 12}" y="${py + 28}" width="22" height="5" fill="${mix(f, 1.45)}"/><rect x="${px + 46}" y="${py + 52}" width="20" height="5" fill="${mix(f, 1.45)}"/></g>
    <rect class="trblet" x="${px + 30 + Math.floor(hash(x, y, 2) * 3) * 8}" y="${py + 40}" width="5" height="5" fill="#FFFFFF" style="animation-delay:${(-hash(x, y, 3) * 3).toFixed(2)}s"/>`;
}
function blato(px, py){
  return `<rect x="${px + 8}" y="${py + 12}" width="${S - 16}" height="${S - 24}" fill="#7A5534"/><rect x="${px + 16}" y="${py + 6}" width="${S - 36}" height="8" fill="#7A5534"/>
    <rect x="${px + 18}" y="${py + 22}" width="14" height="8" fill="#94693F"/><rect x="${px + 44}" y="${py + 40}" width="10" height="8" fill="#5F4027"/>`;
}
function kvet(px, py, x, y){
  const f = ["#F5D33B", "#F27BB0", "#FFFFFF", "#B48CF2"][Math.floor(hash(x, y, 2) * 4)];
  const k = (a, b) => `<rect x="${px + a + 6}" y="${py + b + 8}" width="4" height="10" fill="#3D8A3A"/><rect x="${px + a}" y="${py + b}" width="16" height="8" fill="${f}"/><rect x="${px + a + 4}" y="${py + b - 4}" width="8" height="16" fill="${f}"/><rect x="${px + a + 5}" y="${py + b + 1}" width="6" height="6" fill="#F59E2B"/>`;
  return k(16, 18) + k(46, 42);
}
function muchotravka(px, py){
  const c = px + S / 2, y = py + S / 2 + 4;
  return `<ellipse cx="${c}" cy="${y + 18}" rx="18" ry="5" fill="#1B2430" opacity=".18"/>
    <rect x="${c - 7}" y="${y - 2}" width="14" height="20" fill="#F4EEE2"/><rect x="${c - 7}" y="${y - 2}" width="4" height="20" fill="#FFFFFF"/>
    <rect x="${c - 22}" y="${y - 16}" width="44" height="16" rx="3" fill="#E0302B"/><rect x="${c - 14}" y="${y - 22}" width="28" height="8" fill="#E0302B"/>
    <rect x="${c - 22}" y="${y - 4}" width="44" height="4" fill="#A81F1B"/>
    <rect x="${c - 14}" y="${y - 14}" width="6" height="6" fill="#FFFFFF"/><rect x="${c + 4}" y="${y - 18}" width="6" height="6" fill="#FFFFFF"/><rect x="${c + 12}" y="${y - 10}" width="5" height="5" fill="#FFFFFF"/><rect x="${c - 4}" y="${y - 8}" width="5" height="5" fill="#FFFFFF"/>`;
}

/* bočná stena celej zeme pod posledným radom (kockový okraj) */
function okrajZeme(svet, w, h){
  const sv = SVETY[svet], y0 = h * S + V;
  let s = `<rect x="0" y="${y0}" width="${w * S}" height="34" fill="${sv.bok}"/><rect x="0" y="${y0}" width="${w * S}" height="8" fill="${sv.trava}"/>`;
  for (let x = 0; x < w * 2; x++) s += `<rect x="${x * 40 + Math.floor(hash(x, h, 5) * 4) * 8}" y="${y0 + 10 + Math.floor(hash(h, x, 6) * 2) * 10}" width="8" height="8" fill="${sv.bokTm}"/>`;
  return s;
}

/* ---------------- veci na zbieranie (kreslené okolo 0,0) ---------------- */
const VECI = {
  diamant: {nazov:["diamant", "diamanty", "diamantov"], k:`<path d="M-18 -8 L-9 -18 H9 L18 -8 L0 14 Z" fill="#46D3F0" stroke="#1D7FA6" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-18 -8 H18 M-9 -18 L-4 -8 L0 14 M9 -18 L4 -8 L0 14" fill="none" stroke="#1D7FA6" stroke-width="2"/>
    <path d="M-9 -18 L-4 -8 H-14 Z" fill="#B8F1FF"/><path d="M4 -8 L9 -18 L14 -8 Z" fill="#8BE4F8"/>`},
  jablko: {nazov:["jablko", "jablká", "jabĺk"], k:`<rect x="-16" y="-12" width="32" height="26" rx="6" fill="#E33D3D" stroke="#8E1F1F" stroke-width="3"/><rect x="-12" y="-16" width="10" height="8" rx="3" fill="#E33D3D"/><rect x="2" y="-16" width="10" height="8" rx="3" fill="#E33D3D"/>
    <rect x="-1" y="-24" width="4" height="10" fill="#6E4522"/><rect x="3" y="-24" width="12" height="7" rx="2" fill="#4FB257"/><rect x="-10" y="-8" width="6" height="8" rx="2" fill="#FFB3A8"/>`},
  krystal: {nazov:["krystál", "krystály", "krystálov"], k:`<path d="M-4 14 L-12 -2 L-4 -20 L4 -2 Z" fill="#B57CF2" stroke="#5E2E9A" stroke-width="3" stroke-linejoin="round"/>
    <path d="M4 14 L0 2 L8 -12 L16 2 Z" fill="#9B5BE0" stroke="#5E2E9A" stroke-width="3" stroke-linejoin="round"/><path d="M-12 14 L-18 4 L-14 -6 L-8 4 Z" fill="#C99BF6" stroke="#5E2E9A" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-4 -16 L-1 -4 L-6 -4 Z" fill="#EBD9FF"/>`},
  minca: {nazov:["minca", "mince", "mincí"], k:`<rect x="-15" y="-15" width="30" height="30" rx="8" fill="#F5B82E" stroke="#9A6A07" stroke-width="3"/><rect x="-9" y="-9" width="18" height="18" rx="4" fill="none" stroke="#C98A00" stroke-width="3"/>
    <rect x="-3" y="-6" width="6" height="12" fill="#C98A00"/><rect x="-11" y="-12" width="6" height="4" fill="#FFE7A0"/>`},
  smaragd: {nazov:["smaragd", "smaragdy", "smaragdov"], k:`<path d="M-12 -18 H12 L18 -9 V9 L12 18 H-12 L-18 9 V-9 Z" fill="#2ECC71" stroke="#187842" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-7 -11 H7 L11 -5 V5 L7 11 H-7 L-11 5 V-5 Z" fill="#5CE092" stroke="#1E8E4E" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-12 -18 L-7 -11 M12 -18 L7 -11 M18 -9 L11 -5 M18 9 L11 5 M12 18 L7 11 M-12 18 L-7 11 M-18 9 L-11 5 M-18 -9 L-11 -5" stroke="#187842" stroke-width="1.6"/>
    <path d="M-7 -11 H4 L-2 -3 H-11 Z" fill="#B8FAD2"/>`},
  hviezda: {nazov:["hviezda", "hviezdy", "hviezd"], k:`<path d="M0 -20 L5.8 -6.5 L20 -5.2 L9.2 4.2 L12.5 18.5 L0 11 L-12.5 18.5 L-9.2 4.2 L-20 -5.2 L-5.8 -6.5 Z" fill="#FFD23F" stroke="#B57A08" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M0 -13 L3.5 -4.5 L12 -3.6 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5 L-5.5 2 L-12 -3.6 L-3.5 -4.5 Z" fill="#FFF0A8"/>`}
};
function vec(druh){ return (VECI[druh] || VECI.diamant).k; }
/* vec na mape: tieň, pri kôpke ďalšie kúsky vzadu a odznak s číslom (pre 2-ciferné čísla širšia pilulka) */
function vecNaMape(druh, pocet){
  const k = vec(druh);
  let s = `<ellipse class="tien-d" cx="0" cy="19" rx="18" ry="5" fill="#1B2430" opacity=".2"/><g class="bob">`;
  if (pocet > 1) s += `<g class="kopka"><g transform="translate(-11 -7) scale(.8)">${k}</g><g transform="translate(11 -9) scale(.8)">${k}</g></g>`;
  s += k + `</g><g class="iskra"><path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#FFFFFF"/></g>`;
  if (pocet > 1){
    const s2 = pocet >= 10;
    s += `<g class="odznak" transform="translate(${s2 ? 18 : 22} -24)">${s2 ? `<rect x="-20" y="-15" width="40" height="30" rx="15" fill="${INK}" stroke="#FFFFFF" stroke-width="3"/>` : `<circle r="15" fill="${INK}" stroke="#FFFFFF" stroke-width="3"/>`}<text y="7" text-anchor="middle" fill="#FFFFFF"${s2 ? ' font-size="18"' : ""}>${pocet}</text></g>`;
  }
  return s;
}
const DIAMANT = vecNaMape("diamant", 1);
function tvarVeci(druh, n){ /* 1 diamant, 2 diamanty, 5 diamantov */
  const t = (VECI[druh] || VECI.diamant).nazov;
  return n === 1 ? t[0] : n >= 2 && n <= 4 ? t[1] : t[2];
}

/* ---------------- Bot zhora: 4 smery, nohy na bode 0,0 ---------------- */
const BOT = {vrch:"#A9DDF2", bok:"#4FA8D1", predok:"#73C2E6", obrazovka:"#1F3550", oko:"#7CF29B", antena:"#FFD23F"};
/* farebné ruky Bota (level Vľavo, vpravo a nastavenie Pomoc left/right): left modrá, right oranžová */
const RUKY = {left:"#2D7FF9", right:"#FF8A1F"};
function ruka(strana, x){
  return `<g class="ruka ruka-${strana}"><rect x="${x}" y="-42" width="11" height="18" rx="2.5" fill="${RUKY[strana]}" stroke="${INK}" stroke-width="2"/><rect x="${x + 2.5}" y="-39" width="3" height="6" fill="#FFFFFF" opacity=".5"/></g>`;
}
function botRuky(smer){
  /* spredu (smer 2) je Botova left ruka na našej pravej strane, zozadu (smer 0) na ľavej; zboku vidno len bližšiu ruku
     (pozerá sa doprava = bližšie k nám je right, doľava = left; kresba doľava je zrkadlená) */
  if (smer === 2) return ruka("right", -33) + ruka("left", 22);
  if (smer === 0) return ruka("left", -33) + ruka("right", 22);
  return ruka(smer === 1 ? "right" : "left", -8);
}
function botTelo(smer, ruky){
  const b = BOT;
  const anten = `<line x1="0" y1="-64" x2="0" y2="-76" stroke="${b.bok}" stroke-width="3"/><circle class="anten-svetlo" cx="0" cy="-78" r="9" fill="${b.antena}" opacity=".35"/><circle class="anten" cx="0" cy="-78" r="5" fill="${b.antena}"/>`;
  const nohy = smer === 1 || smer === 3
    ? `<g class="noha nl"><rect x="-12" y="-8" width="10" height="9" fill="${INK}"/></g><g class="noha np"><rect x="3" y="-8" width="10" height="9" fill="${INK}"/></g>`
    : `<g class="noha nl"><rect x="-16" y="-8" width="10" height="9" fill="${INK}"/></g><g class="noha np"><rect x="6" y="-8" width="10" height="9" fill="${INK}"/></g>`;
  const telo = `<rect x="-22" y="-64" width="44" height="13" fill="${b.vrch}"/><rect x="-22" y="-64" width="44" height="3" fill="#FFFFFF" opacity=".5"/>
    <rect x="-22" y="-52" width="44" height="46" fill="${b.predok}"/><rect x="14" y="-52" width="8" height="46" fill="${b.bok}" opacity=".55"/><rect x="-22" y="-52" width="4" height="46" fill="#FFFFFF" opacity=".2"/>
    <rect x="-22" y="-12" width="44" height="6" fill="${b.bok}" opacity=".6"/>`;
  let tvar;
  if (smer === 2) tvar = `<rect x="-16" y="-46" width="32" height="25" rx="3" fill="${b.obrazovka}"/><rect x="-14" y="-44" width="10" height="3" fill="#FFFFFF" opacity=".18"/>
      <g class="oci"><rect x="-10" y="-40" width="6" height="8" fill="${b.oko}"/><rect x="4" y="-40" width="6" height="8" fill="${b.oko}"/></g>
      <rect class="usta" x="-6" y="-28" width="12" height="3" fill="${b.oko}"/><rect x="-20" y="-30" width="4" height="4" fill="#F59AB0" opacity=".7"/><rect x="16" y="-30" width="4" height="4" fill="#F59AB0" opacity=".7"/>`;
  else if (smer === 0) tvar = `<rect x="-14" y="-46" width="28" height="26" rx="2" fill="${b.bok}"/><path d="M0 -42 L9 -31 H4 V-24 H-4 V-31 H-9 Z" fill="#FFFFFF" opacity=".85"/>
      <circle cx="-17" cy="-48" r="2" fill="${b.bok}"/><circle cx="17" cy="-48" r="2" fill="${b.bok}"/>`;
  else tvar = `<rect x="0" y="-46" width="22" height="25" rx="3" fill="${b.obrazovka}"/><rect x="22" y="-40" width="5" height="12" fill="${b.bok}"/>
      <g class="oci"><rect x="12" y="-40" width="6" height="8" fill="${b.oko}"/></g><rect class="usta" x="10" y="-28" width="9" height="3" fill="${b.oko}"/>`;
  return `<ellipse class="bot-tien" cx="0" cy="0" rx="26" ry="7" fill="#1B2430" opacity=".22"/><g transform="scale(${smer === 3 ? -1.2 : 1.2} 1.2)"><g class="bot-dych">${anten + nohy + telo + tvar + (ruky ? botRuky(smer) : "")}</g></g>`;
}
/* značky left a right na políčkach vedľa Bota; nohy Bota sú na bode 0,0, stred políčka o S*.22 vyššie.
   Nápis na políčku nad Botom ide do hornej časti políčka, aby ho nezakryla Botova hlava. */
const DXK = [0, 1, 0, -1], DYK = [-1, 0, 1, 0];
function stranyLR(smer){
  const cy = -S * .22;
  let s = "";
  for (const strana of ["left", "right"]){
    const d = (smer + (strana === "left" ? 3 : 1)) % 4, x = DXK[d] * S, y = cy + DYK[d] * S, ny = d === 0 ? -S / 2 + 21 : 0;
    s += `<g class="lr-znacka lr-${strana}" transform="translate(${x} ${y})"><rect x="-${S / 2 - 6}" y="-${S / 2 - 6}" width="${S - 12}" height="${S - 12}" rx="12" fill="${RUKY[strana]}" fill-opacity=".22" stroke="${RUKY[strana]}" stroke-width="4"/>
      <rect x="-31" y="${ny - 15}" width="62" height="30" rx="15" fill="${RUKY[strana]}" stroke="${INK}" stroke-width="2.5"/><text y="${ny + 7}" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="800">${strana}</text></g>`;
  }
  return s;
}
/* šípka na zemi pred Botom (kam sa pozerá); smer 0 hore, 1 vpravo, 2 dole, 3 vľavo */
function sipka(smer){
  return `<g transform="translate(0 -24) rotate(${smer * 90})"><path d="M-11 -36 L0 -48 L11 -36 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/></g>`;
}
/* ružica svetových strán (pri blokoch move north/south/east/west) */
function ruzica(){
  const p = (t, x, y) => `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
  return `<g class="ruzica"><rect x="-40" y="-40" width="80" height="80" rx="14" fill="#FFFFFF" opacity=".94" stroke="${INK}" stroke-width="3"/>
    <path d="M0 -22 L6 -6 L0 -2 L-6 -6 Z" fill="#E0463F"/><path d="M0 22 L6 6 L0 2 L-6 6 Z" fill="#5A6676"/><path d="M22 0 L6 6 L2 0 L6 -6 Z" fill="#5A6676"/><path d="M-22 0 L-6 6 L-2 0 L-6 -6 Z" fill="#5A6676"/>
    ${p("N", 0, -24)}${p("S", 0, 35)}${p("E", 31, 6)}${p("W", -31, 6)}</g>`;
}

/* malá ikona levelu na výber: kúsok zeme, prekážka, vec a Bot */
function ikonaSveta(svet, druh){
  const sv = SVETY[svet];
  return `<svg viewBox="0 0 100 80" aria-hidden="true"><defs><linearGradient id="ik-${svet}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sv.nebo[0]}"/><stop offset="1" stop-color="${sv.nebo[1]}"/></linearGradient></defs>
    <rect width="100" height="80" fill="url(#ik-${svet})"/>
    <rect x="0" y="48" width="100" height="20" fill="${sv.zem[0]}"/><rect x="0" y="68" width="100" height="12" fill="${sv.bok}"/><rect x="0" y="68" width="100" height="4" fill="${sv.trava}"/>
    <g transform="translate(0 16) scale(.42)">${sv.prekazka(0, 60, 1, 1)}</g>
    <g transform="translate(82 56) scale(.6)">${vec(druh || "diamant")}</g>
    <g transform="translate(56 70) scale(.5)">${botTelo(2, svet === "otocky")}</g></svg>`;
}

/* Hviezdna loď Bota v hlavičke 2. výpravy: hotové levely rozsvietia jednotlivé diely lode */
function lod(hotove){
  const op = (id) => hotove[id] ? 1 : .24;
  return `<svg viewBox="0 0 180 96" aria-hidden="true">
    <rect width="180" height="96" rx="14" fill="#1C2538"/>
    <circle cx="20" cy="18" r="1.8" fill="#FFD23F" opacity=".85"/><circle cx="158" cy="22" r="2" fill="#7CC8F5" opacity=".85"/>
    <circle cx="144" cy="76" r="1.6" fill="#fff" opacity=".6"/><circle cx="32" cy="78" r="1.5" fill="#fff" opacity=".55"/>
    <g opacity="${op("rampa")}"><path d="M46 49 L20 56 L46 63 Z" fill="#F59E2B"/><path d="M46 53 L30 56 L46 59 Z" fill="#FFD23F"/></g>
    <g opacity="${op("brany")}"><polygon points="62,42 82,18 94,42" fill="#D9433A"/><polygon points="62,70 82,92 94,70" fill="#D9433A"/></g>
    <g opacity="${op("most")}"><rect x="48" y="40" width="72" height="32" rx="10" fill="#73C2E6" stroke="#2E2B36" stroke-width="2.5"/><path d="M116 40 L146 56 L116 72 Z" fill="#4FA8D1" stroke="#2E2B36" stroke-width="2.5" stroke-linejoin="round"/></g>
    <g opacity="${op("hmla")}"><circle cx="98" cy="56" r="10.5" fill="#1F3550" stroke="#FFD23F" stroke-width="2.5"/><rect x="93" y="53" width="4" height="5" fill="#7CF29B"/><rect x="99" y="53" width="4" height="5" fill="#7CF29B"/></g>
    <g opacity="${op("vahy")}"><rect x="58" y="47" width="20" height="18" rx="4" fill="#2ECC71" stroke="#187842" stroke-width="2"/><text x="68" y="60" text-anchor="middle" fill="#fff" font-family="Lexend,sans-serif" font-size="11" font-weight="800">★</text></g>
    <g opacity="${op("triky")}"><rect x="76" y="32" width="16" height="8" rx="3" fill="#B57CF2" stroke="#2E2B36" stroke-width="1.5"/><circle cx="84" cy="28" r="3.5" fill="#FFD23F"/></g>
  </svg>`;
}

return {S, V, NEBO, INK, SVETY, VECI, mix, hash, kocka, strom, kamen, plot, snehuliak, cielVlajka, brana, lod, zem, tien, voda, blato, kvet, muchotravka, obloha, vlocky,
  vec, vecNaMape, tvarVeci, DIAMANT, botTelo, sipka, RUKY, stranyLR, ruzica, okrajZeme, ikonaSveta};
})();
