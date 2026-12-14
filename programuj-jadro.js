/* Programko s Botom – jadro hry: mapa, príkazy, beh programu. Bez kreslenia, aby sa dalo skúšať aj v node
   (node kontrola-levelov.js). Kreslenie a ovládanie je v programuj.js.

   Program je zoznam blokov:
     {t:"move", o:"forward"|"backward"}   {t:"turn", o:"left"|"right"}   {t:"collect"}
     {t:"repeat", n:3, telo:[...bloky...]}
   Ten istý program sa dá zapísať textom (riešenia a hotové programy v leveloch):
     "move forward, move forward, turn right, repeat 3 { move forward, collect }"            */
(function(koren){
"use strict";

/* smery: 0 = hore (sever), 1 = vpravo, 2 = dole, 3 = vľavo */
const SMERY = {"^":0, ">":1, "v":2, "<":3};
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

/* znaky v mape (programuj-levely.js); čo nie je v zozname, je obyčajná zem */
const POLICKA = {
  ".": {druh:"zem"},
  "D": {druh:"zem", vec:"diamant"},
  "F": {druh:"kvet"},              /* kvet: dá sa prejsť */
  "B": {druh:"blato"},             /* blato: dá sa prejsť, Bot sa zašpiní */
  "W": {druh:"voda", stop:"voda"}, /* voda: Bot spadne dnu */
  "#": {druh:"prekazka", stop:"naraz"}, /* prekážka podľa sveta: ker, strom, kameň, ľad */
  "T": {druh:"strom", stop:"naraz"},
  "K": {druh:"kamen", stop:"naraz"},
  "S": {druh:"snehuliak", stop:"naraz"}
};

/* ---------- mapa z levelu ---------- */
function nacitajMapu(level){
  const riadky = level.mapa, h = riadky.length, w = Math.max(...riadky.map(r => r.length));
  const pole = [], diamanty = [];
  let bot = null;
  for (let y = 0; y < h; y++){
    const rad = [];
    for (let x = 0; x < w; x++){
      const z = riadky[y][x] || "#";
      if (z in SMERY){ bot = {x, y, smer: SMERY[z]}; rad.push(POLICKA["."]); continue; }
      const p = POLICKA[z] || POLICKA["."];
      if (p.vec === "diamant") diamanty.push(x + "," + y);
      rad.push(p);
    }
    pole.push(rad);
  }
  if (!bot) throw new Error("Level " + level.id + ": v mape chýba Bot (> < ^ v).");
  return {w, h, pole, bot, diamanty};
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
      if (s === "move"){ const o = (t[i+1] || "").toLowerCase(); if (o !== "forward" && o !== "backward") throw new Error("move: forward alebo backward"); vysl.push({t:"move", o}); i += 2; continue; }
      if (s === "turn"){ const o = (t[i+1] || "").toLowerCase(); if (o !== "left" && o !== "right") throw new Error("turn: left alebo right"); vysl.push({t:"turn", o}); i += 2; continue; }
      if (s === "collect"){ vysl.push({t:"collect"}); i++; continue; }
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
  return prog.map(b => b.t === "repeat" ? `repeat ${b.n} { ${naText(b.telo)} }` : b.t === "collect" ? "collect" : `${b.t} ${b.o}`).join(", ");
}
function pocetBlokov(prog){
  return prog.reduce((s, b) => s + 1 + (b.t === "repeat" ? pocetBlokov(b.telo) : 0), 0);
}
function maOpakovanie(prog){ return prog.some(b => b.t === "repeat"); }

/* ---------- beh programu ----------
   Vráti zoznam krokov (pre animáciu) a výsledok. Každý krok má cestu k bloku (napr. [2,0] = prvý blok
   v treťom bloku), aby sa dal blok počas behu rozsvietiť. */
const MAX_KROKOV = 400;
function spusti(level, prog){
  const m = nacitajMapu(level);
  const bot = {x: m.bot.x, y: m.bot.y, smer: m.bot.smer};
  const zostava = new Set(m.diamanty);
  const kroky = [];
  let koniec = null, zablateny = false;

  function policko(x, y){ return (y < 0 || y >= m.h || x < 0 || x >= m.w) ? {druh:"okraj", stop:"naraz"} : m.pole[y][x]; }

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
      const kam = b.o === "backward" ? (bot.smer + 2) % 4 : bot.smer;
      const nx = bot.x + DX[kam], ny = bot.y + DY[kam], p = policko(nx, ny);
      if (p.stop === "naraz"){ kroky.push({akcia:"naraz", cesta, o:b.o, x:bot.x, y:bot.y, smer:bot.smer, nx, ny, do:p.druh}); koniec = {typ:"naraz", do:p.druh}; return; }
      bot.x = nx; bot.y = ny;
      if (p.stop === "voda"){ kroky.push({akcia:"voda", cesta, o:b.o, x:nx, y:ny, smer:bot.smer}); koniec = {typ:"voda"}; return; }
      if (p.druh === "blato") zablateny = true;
      kroky.push({akcia:"move", cesta, o:b.o, x:nx, y:ny, smer:bot.smer, blato: p.druh === "blato"});
      return;
    }
    if (b.t === "collect"){
      const k = bot.x + "," + bot.y;
      if (zostava.has(k)){ zostava.delete(k); kroky.push({akcia:"collect", cesta, x:bot.x, y:bot.y, zostava:zostava.size}); }
      else { kroky.push({akcia:"prazdne", cesta, x:bot.x, y:bot.y}); koniec = {typ:"prazdne"}; }
    }
  }

  prog.forEach((b, j) => vykonaj(b, [j]));
  if (!koniec) koniec = zostava.size === 0 ? {typ:"vyhra"} : {typ:"zostali", pocet:zostava.size};
  return {kroky, koniec, bot:{x:bot.x, y:bot.y, smer:bot.smer}, zablateny, zostava:[...zostava]};
}

const API = {SMERY, DX, DY, POLICKA, nacitajMapu, rozober, naText, pocetBlokov, maOpakovanie, spusti, MAX_KROKOV};
if (typeof module !== "undefined" && module.exports) module.exports = API; else koren.BV_JADRO = API;
})(typeof window !== "undefined" ? window : globalThis);
