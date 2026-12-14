/* Programko s Botom – jadro hry: mapa, príkazy, beh programu. Bez kreslenia, aby sa dalo skúšať aj v node
   (node kontrola-levelov.js). Kreslenie a ovládanie je v programuj.js.

   Program je zoznam blokov:
     {t:"move", o:"forward"|"backward"}            krok z pohľadu Bota
     {t:"move", o:"north"|"south"|"east"|"west"}   krok podľa svetovej strany (Bot sa najprv otočí)
     {t:"turn", o:"left"|"right"}   {t:"collect"}   {t:"jump"} (skok o dve políčka, cez vodu, plot, kameň)
     {t:"repeat", n:3, telo:[...bloky...]}
   Ten istý program sa dá zapísať textom (riešenia a hotové programy v leveloch):
     "move forward, jump, turn right, repeat 3 { move north, collect }"            */
(function(koren){
"use strict";

/* smery: 0 = hore (sever), 1 = vpravo (východ), 2 = dole (juh), 3 = vľavo (západ) */
const SMERY = {"^":0, ">":1, "v":2, "<":3};
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
const STRANY = {north:0, east:1, south:2, west:3};
const VOLBY = {move:["forward", "backward"], kompas:["north", "south", "east", "west"], turn:["left", "right"]};

/* znaky v mape (programuj-levely.js); čo nie je v zozname, je obyčajná zem.
   nizka: cez prekážku sa dá preskočiť príkazom jump */
const POLICKA = {
  ".": {druh:"zem"},
  "F": {druh:"kvet"},                               /* kvet: dá sa prejsť */
  "B": {druh:"blato"},                              /* blato: dá sa prejsť, Bot sa zašpiní */
  "W": {druh:"voda", stop:"voda", nizka:true},      /* voda: Bot spadne dnu, preskočiť sa dá */
  "#": {druh:"prekazka", stop:"naraz"},             /* prekážka levelu: ker, strom, skala, ľad, palma */
  "T": {druh:"strom", stop:"naraz"},
  "K": {druh:"kamen", stop:"naraz", nizka:true},
  "P": {druh:"plot", stop:"naraz", nizka:true},
  "S": {druh:"snehuliak", stop:"naraz"},
  "M": {druh:"zem", jed:true}                        /* muchotrávka: nezbierať! */
};
/* D = jedna vec na zbieranie, číslica 2 – 9 = kôpka s toľkými vecami (collect treba toľkokrát) */

/* ---------- mapa z levelu ---------- */
function nacitajMapu(level){
  const riadky = level.mapa, h = riadky.length, w = Math.max(...riadky.map(r => r.length));
  const pole = [], veci = [], jedy = [];
  let bot = null;
  for (let y = 0; y < h; y++){
    const rad = [];
    for (let x = 0; x < w; x++){
      const z = riadky[y][x] || "#";
      if (z in SMERY){ bot = {x, y, smer: SMERY[z]}; rad.push(POLICKA["."]); continue; }
      if (z === "D" || /[2-9]/.test(z)){ veci.push({x, y, pocet: z === "D" ? 1 : Number(z)}); rad.push(POLICKA["."]); continue; }
      const p = POLICKA[z] || POLICKA["."];
      if (p.jed) jedy.push({x, y});
      rad.push(p);
    }
    pole.push(rad);
  }
  if (!bot) throw new Error("Level " + level.id + ": v mape chýba Bot (> < ^ v).");
  const spolu = veci.reduce((s, v) => s + v.pocet, 0);
  return {w, h, pole, bot, veci, jedy, spolu};
}

/* ---------- text <-> bloky ---------- */
function rozober(text){
  const t = String(text || "").replace(/[{}]/g, m => " " + m + " ").replace(/[,;\n]/g, " ; ").split(/\s+/).filter(Boolean);
  let i = 0;
  function zoznam(doKonca){
    const vysl = [];
    while (i < t.length){
      const s = t[i].toLowerCase();
      if (s === ";"){ i++; continue; }
      if (s === "}"){ if (doKonca) throw new Error("Navyše }"); i++; return vysl; }
      if (s === "move"){ const o = (t[i+1] || "").toLowerCase(); if (!VOLBY.move.includes(o) && !VOLBY.kompas.includes(o)) throw new Error("move: forward, backward, north, south, east alebo west"); vysl.push({t:"move", o}); i += 2; continue; }
      if (s === "turn"){ const o = (t[i+1] || "").toLowerCase(); if (!VOLBY.turn.includes(o)) throw new Error("turn: left alebo right"); vysl.push({t:"turn", o}); i += 2; continue; }
      if (s === "collect"){ vysl.push({t:"collect"}); i++; continue; }
      if (s === "jump"){ vysl.push({t:"jump"}); i++; continue; }
      if (s === "repeat"){
        const n = parseInt(t[i+1], 10); i += 2;
        if (!(n >= 1)) throw new Error("repeat: chýba číslo");
        if ((t[i] || "").toLowerCase() === "times") i++;
        if (t[i] !== "{") throw new Error("repeat: chýba {");
        i++;
        vysl.push({t:"repeat", n, telo: zoznam(false)});
        continue;
      }
      throw new Error("Neznámy príkaz: " + t[i]);
    }
    if (!doKonca) throw new Error("Chýba }");
    return vysl;
  }
  return zoznam(true);
}
function naText(prog){
  return prog.map(b => b.t === "repeat" ? `repeat ${b.n} { ${naText(b.telo)} }` : (b.t === "collect" || b.t === "jump") ? b.t : `${b.t} ${b.o}`).join(", ");
}
function pocetBlokov(prog){
  return prog.reduce((s, b) => s + 1 + (b.t === "repeat" ? pocetBlokov(b.telo) : 0), 0);
}
/* druh bloku v zásobe: move so svetovou stranou je samostatný blok "kompas" */
function druhBloku(b){ return b.t === "move" && b.o in STRANY ? "kompas" : b.t; }

/* ---------- beh programu ----------
   Vráti zoznam krokov (pre animáciu) a výsledok. Každý krok má cestu k bloku (napr. [2,0] = prvý blok
   v treťom bloku), aby sa dal blok počas behu rozsvietiť. */
const MAX_KROKOV = 500;
function spusti(level, prog){
  const m = nacitajMapu(level);
  const bot = {x: m.bot.x, y: m.bot.y, smer: m.bot.smer};
  const kopky = new Map(m.veci.map(v => [v.x + "," + v.y, v.pocet]));
  const jedy = new Set(m.jedy.map(j => j.x + "," + j.y));
  let zostava = m.spolu;
  const kroky = [];
  let koniec = null, zablateny = false;

  function policko(x, y){ return (y < 0 || y >= m.h || x < 0 || x >= m.w) ? {druh:"okraj", stop:"naraz"} : m.pole[y][x]; }
  function dopadni(cesta, b, nx, ny, extra){
    const p = policko(nx, ny);
    bot.x = nx; bot.y = ny;
    if (p.stop === "voda"){ kroky.push(Object.assign({akcia:"voda", cesta, o:b.o, x:nx, y:ny, smer:bot.smer, skok: b.t === "jump"}, extra)); koniec = {typ:"voda"}; return; }
    if (p.druh === "blato") zablateny = true;
    kroky.push(Object.assign({akcia: b.t === "jump" ? "jump" : "move", cesta, o:b.o, x:nx, y:ny, smer:bot.smer, blato: p.druh === "blato"}, extra));
  }

  function vykonaj(b, cesta){
    if (koniec) return;
    if (kroky.length >= MAX_KROKOV){ koniec = {typ:"dlho"}; return; }
    if (b.t === "repeat"){
      for (let k = 0; k < b.n && !koniec; k++){
        kroky.push({akcia:"kolo", cesta, kolo:k + 1, z:b.n});
        b.telo.forEach((c, j) => vykonaj(c, cesta.concat(j)));
      }
      return;
    }
    if (b.t === "turn"){
      bot.smer = (bot.smer + (b.o === "right" ? 1 : 3)) % 4;
      kroky.push({akcia:"turn", cesta, o:b.o, x:bot.x, y:bot.y, smer:bot.smer});
      return;
    }
    if (b.t === "move"){
      let otocil = false;
      if (b.o in STRANY && bot.smer !== STRANY[b.o]){ bot.smer = STRANY[b.o]; otocil = true; }
      const kam = b.o === "backward" ? (bot.smer + 2) % 4 : bot.smer;
      const nx = bot.x + DX[kam], ny = bot.y + DY[kam], p = policko(nx, ny);
      if (p.stop === "naraz"){ kroky.push({akcia:"naraz", cesta, o:b.o, x:bot.x, y:bot.y, smer:bot.smer, nx, ny, do:p.druh, kam, otocil}); koniec = {typ:"naraz", do:p.druh}; return; }
      dopadni(cesta, b, nx, ny, {kam, otocil});
      return;
    }
    if (b.t === "jump"){
      const kam = bot.smer, sx = bot.x + DX[kam], sy = bot.y + DY[kam], nx = sx + DX[kam], ny = sy + DY[kam];
      const stred = policko(sx, sy), ciel = policko(nx, ny);
      if (stred.stop === "naraz" && !stred.nizka){ kroky.push({akcia:"naraz", cesta, o:"jump", x:bot.x, y:bot.y, smer:bot.smer, nx:sx, ny:sy, do:stred.druh, kam, vysoko:true}); koniec = {typ:"naraz", do:stred.druh, vysoko:true}; return; }
      if (ciel.stop === "naraz"){ kroky.push({akcia:"naraz", cesta, o:"jump", x:bot.x, y:bot.y, smer:bot.smer, nx, ny, do:ciel.druh, kam, skok:true}); koniec = {typ:"naraz", do:ciel.druh}; return; }
      dopadni(cesta, b, nx, ny, {kam, zx:bot.x, zy:bot.y});
      return;
    }
    if (b.t === "collect"){
      const k = bot.x + "," + bot.y;
      if (jedy.has(k)){ kroky.push({akcia:"jed", cesta, x:bot.x, y:bot.y}); koniec = {typ:"jed"}; return; }
      const n = kopky.get(k) || 0;
      if (n > 0){ kopky.set(k, n - 1); zostava--; kroky.push({akcia:"collect", cesta, x:bot.x, y:bot.y, ostava:n - 1, zostava}); }
      else { kroky.push({akcia:"prazdne", cesta, x:bot.x, y:bot.y}); koniec = {typ:"prazdne"}; }
    }
  }

  prog.forEach((b, j) => vykonaj(b, [j]));
  if (!koniec) koniec = zostava === 0 ? {typ:"vyhra"} : {typ:"zostali", pocet:zostava};
  return {kroky, koniec, bot:{x:bot.x, y:bot.y, smer:bot.smer}, zablateny, zostava};
}

const API = {SMERY, DX, DY, STRANY, VOLBY, POLICKA, nacitajMapu, rozober, naText, pocetBlokov, druhBloku, spusti, MAX_KROKOV};
if (typeof module !== "undefined" && module.exports) module.exports = API; else koren.BV_JADRO = API;
})(typeof window !== "undefined" ? window : globalThis);
