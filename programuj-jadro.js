/* Programko s Botom – jadro hry: mapa, príkazy, beh programu. Bez kreslenia, aby sa dalo skúšať aj v node
   (node kontrola-levelov.js). Kreslenie a ovládanie je v programuj.js.

   Program je zoznam blokov:
     {t:"move", o:"forward"|"backward"}            krok z pohľadu Bota
     {t:"move", o:"north"|"south"|"east"|"west"}   krok podľa svetovej strany (Bot sa najprv otočí)
     {t:"turn", o:"left"|"right"}   {t:"collect"}   {t:"collect", o:"all"}   {t:"jump"}
     {t:"repeat", n:3, telo:[...bloky...]}
     {t:"until", p:"goal"|"wall", telo:[...bloky...]}
     {t:"if", p:"gem"|"water"|"wall", telo:[...], inak?:[...]}
     {t:"if", p:"pile", op:">"|"<"|"=", n:3, telo:[...], inak?:[...]}
   Ten istý program sa dá zapísať textom (riešenia a hotové programy v leveloch):
     "until goal { move forward, if pile > 3 { collect all } }"            */
(function(koren){
"use strict";

/* smery: 0 = hore (sever), 1 = vpravo (východ), 2 = dole (juh), 3 = vľavo (západ) */
const SMERY = {"^":0, ">":1, "v":2, "<":3};
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
const STRANY = {north:0, east:1, south:2, west:3};
const VOLBY = {
  move:["forward", "backward"],
  kompas:["north", "south", "east", "west"],
  turn:["left", "right"],
  podmienka:["gem", "water", "wall"],
  until:["goal", "wall"],
  op:[">", "<", "="]
};

/* znaky v mape (programuj-levely.js); čo nie je v zozname, je obyčajná zem.
   nizka: cez prekážku sa dá preskočiť príkazom jump */
const POLICKA = {
  ".": {druh:"zem"},
  "F": {druh:"kvet"},                               /* kvet: dá sa prejsť */
  "B": {druh:"blato"},                              /* blato: dá sa prejsť, Bot sa zašpiní */
  "W": {druh:"voda", stop:"voda", nizka:true},      /* voda: Bot spadne dnu, preskočiť sa dá */
  "#": {druh:"prekazka", stop:"naraz"},             /* prekážka levelu: ker, strom, skala, ľad, palma, múr */
  "T": {druh:"strom", stop:"naraz"},
  "K": {druh:"kamen", stop:"naraz", nizka:true},
  "P": {druh:"plot", stop:"naraz", nizka:true},
  "S": {druh:"snehuliak", stop:"naraz"},
  "M": {druh:"zem", jed:true},                      /* muchotrávka: nezbierať! */
  "C": {druh:"ciel"},                               /* cieľová vlajka 🏁 (pre until goal a matematické brány) */
  "G": {druh:"brana"}                               /* matematická brána (otvorí sa, keď batoh == cieľ) */
};
/* D = jedna vec na zbieranie, číslica 2 – 9 = kôpka s toľkými vecami, a – e = kôpka s číslom z level.hodnoty */

/* pre matematické miestnosti vráti variant podľa nastavenia Do 10 / Do 100 */
function pripravLevel(level, mat){
  if (!level) return level;
  const v = mat === "100" && level.mat100 ? level.mat100 : level.mat10;
  return v ? Object.assign({}, level, v) : level;
}

/* ---------- mapa z levelu ---------- */
function nacitajMapu(level){
  const riadky = level.mapa, h = riadky.length, w = Math.max(...riadky.map(r => r.length));
  const pole = [], veci = [], jedy = [];
  let bot = null, ciel = null, brana = null;
  const hodnoty = level.hodnoty || {};
  for (let y = 0; y < h; y++){
    const rad = [];
    for (let x = 0; x < w; x++){
      const z = riadky[y][x] || "#";
      if (z in SMERY){ bot = {x, y, smer: SMERY[z]}; rad.push(POLICKA["."]); continue; }
      if (z === "D" || /[2-9]/.test(z)){ veci.push({x, y, pocet: z === "D" ? 1 : Number(z)}); rad.push(POLICKA["."]); continue; }
      if (/[a-e]/.test(z) && hodnoty[z] != null){ veci.push({x, y, pocet: Number(hodnoty[z])}); rad.push(POLICKA["."]); continue; }
      if (z === "C"){ ciel = {x, y}; rad.push(POLICKA["C"]); continue; }
      if (z === "G"){ brana = {x, y, ciel: Number(level.brana || 0)}; rad.push(POLICKA["G"]); continue; }
      const p = POLICKA[z] || POLICKA["."];
      if (p.jed) jedy.push({x, y});
      rad.push(p);
    }
    pole.push(rad);
  }
  if (!bot) throw new Error("Level " + level.id + ": v mape chýba Bot (> < ^ v).");
  const spolu = veci.reduce((s, v) => s + v.pocet, 0);
  const startBatoh = Number(level.startBatoh || 0);
  return {w, h, pole, bot, veci, jedy, spolu, ciel, brana, startBatoh};
}

/* ---------- text <-> bloky ---------- */
function rozober(text){
  const t = String(text || "").replace(/[{}]/g, m => " " + m + " ").replace(/([><=])/g, " $1 ").replace(/[,;\n]/g, " ; ").split(/\s+/).filter(Boolean);
  let i = 0;
  function zoznam(doKonca){
    const vysl = [];
    while (i < t.length){
      const s = t[i].toLowerCase();
      if (s === ";"){ i++; continue; }
      if (s === "}"){ if (doKonca) throw new Error("Navyše }"); i++; return vysl; }
      if (s === "move"){ const o = (t[i+1] || "").toLowerCase(); if (!VOLBY.move.includes(o) && !VOLBY.kompas.includes(o)) throw new Error("move: forward, backward, north, south, east alebo west"); vysl.push({t:"move", o}); i += 2; continue; }
      if (s === "turn"){ const o = (t[i+1] || "").toLowerCase(); if (!VOLBY.turn.includes(o)) throw new Error("turn: left alebo right"); vysl.push({t:"turn", o}); i += 2; continue; }
      if (s === "collect"){
        if ((t[i+1] || "").toLowerCase() === "all"){ vysl.push({t:"collect", o:"all"}); i += 2; }
        else { vysl.push({t:"collect"}); i++; }
        continue;
      }
      if (s === "jump"){ vysl.push({t:"jump"}); i++; continue; }
      if (s === "repeat"){
        if ((t[i+1] || "").toLowerCase() === "until"){
          i += 2;
          const p = (t[i] || "").toLowerCase(); i++;
          if (!VOLBY.until.includes(p)) throw new Error("repeat until: goal alebo wall");
          if (t[i] !== "{") throw new Error("repeat until: chýba {");
          i++;
          vysl.push({t:"until", p, telo: zoznam(false)});
          continue;
        }
        const n = parseInt(t[i+1], 10); i += 2;
        if (!(n >= 1)) throw new Error("repeat: chýba číslo");
        if ((t[i] || "").toLowerCase() === "times") i++;
        if (t[i] !== "{") throw new Error("repeat: chýba {");
        i++;
        vysl.push({t:"repeat", n, telo: zoznam(false)});
        continue;
      }
      if (s === "until"){
        const p = (t[i+1] || "").toLowerCase(); i += 2;
        if (!VOLBY.until.includes(p)) throw new Error("until: goal alebo wall");
        if (t[i] !== "{") throw new Error("until: chýba {");
        i++;
        vysl.push({t:"until", p, telo: zoznam(false)});
        continue;
      }
      if (s === "if"){
        const p = (t[i+1] || "").toLowerCase(); i += 2;
        let blok;
        if (p === "pile"){
          const op = t[i], n = parseInt(t[i+1], 10); i += 2;
          if (!VOLBY.op.includes(op) || isNaN(n)) throw new Error("if pile: treba >, < alebo = a číslo");
          blok = {t:"if", p:"pile", op, n, telo:[]};
        } else {
          if (!VOLBY.podmienka.includes(p)) throw new Error("if: gem, water, wall alebo pile");
          blok = {t:"if", p, telo:[]};
        }
        if (t[i] !== "{") throw new Error("if: chýba {");
        i++;
        blok.telo = zoznam(false);
        if ((t[i] || "").toLowerCase() === "else"){
          i++;
          if (t[i] !== "{") throw new Error("else: chýba {");
          i++;
          blok.inak = zoznam(false);
        }
        vysl.push(blok);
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
  return prog.map(b => {
    if (b.t === "repeat") return `repeat ${b.n} { ${naText(b.telo)} }`;
    if (b.t === "until") return `until ${b.p} { ${naText(b.telo)} }`;
    if (b.t === "if"){
      const pod = b.p === "pile" ? `pile ${b.op} ${b.n}` : b.p;
      return `if ${pod} { ${naText(b.telo)} }` + (b.inak ? ` else { ${naText(b.inak)} }` : "");
    }
    if (b.t === "collect") return b.o === "all" ? "collect all" : "collect";
    if (b.t === "jump") return "jump";
    return `${b.t} ${b.o}`;
  }).join(", ");
}
function pocetBlokov(prog){
  return prog.reduce((s, b) => s + 1 + (b.telo ? pocetBlokov(b.telo) : 0) + (b.inak ? pocetBlokov(b.inak) : 0), 0);
}
/* druh bloku v zásobe: move so svetovou stranou = "kompas", collect all = "collectAll", if s else = "ifelse", if pile = "ifCislo" */
function druhBloku(b){
  if (b.t === "move" && b.o in STRANY) return "kompas";
  if (b.t === "collect" && b.o === "all") return "collectAll";
  if (b.t === "if") return b.p === "pile" ? "ifCislo" : b.inak ? "ifelse" : "if";
  return b.t;
}

/* ---------- beh programu ----------
   Vráti zoznam krokov (pre animáciu) a výsledok. Každý krok má cestu k bloku (napr. [2,0] alebo [0,1,"e",0] pre vetvu else),
   aby sa dal blok počas behu rozsvietiť. */
const MAX_KROKOV = 500;
function spusti(level, prog){
  const m = nacitajMapu(level);
  const bot = {x: m.bot.x, y: m.bot.y, smer: m.bot.smer};
  const kopky = new Map(m.veci.map(v => [v.x + "," + v.y, v.pocet]));
  const jedy = new Set(m.jedy.map(j => j.x + "," + j.y));
  let zostava = m.spolu, batoh = m.startBatoh;
  let branaOtvorena = !m.brana || batoh === m.brana.ciel;
  const kroky = [];
  let koniec = null, zablateny = false;

  function policko(x, y){ return (y < 0 || y >= m.h || x < 0 || x >= m.w) ? {druh:"okraj", stop:"naraz"} : m.pole[y][x]; }
  function branaZatvorena(x, y){ return !!(m.brana && !branaOtvorena && m.brana.x === x && m.brana.y === y); }
  function jeStena(x, y){ return policko(x, y).stop === "naraz" || branaZatvorena(x, y); }
  function plati(b){
    if (b.p === "gem") return (kopky.get(bot.x + "," + bot.y) || 0) > 0;
    if (b.p === "water") return policko(bot.x + DX[bot.smer], bot.y + DY[bot.smer]).druh === "voda";
    if (b.p === "wall") return jeStena(bot.x + DX[bot.smer], bot.y + DY[bot.smer]);
    if (b.p === "pile"){
      const cnt = kopky.get(bot.x + "," + bot.y) || 0;
      if (cnt <= 0) return false;
      return b.op === ">" ? cnt > b.n : b.op === "<" ? cnt < b.n : cnt === b.n;
    }
    return false;
  }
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
    if (b.t === "until"){
      const hotovo = () => b.p === "wall"
        ? jeStena(bot.x + DX[bot.smer], bot.y + DY[bot.smer])
        : !!(m.ciel && bot.x === m.ciel.x && bot.y === m.ciel.y);
      let k = 0;
      while (!koniec && !hotovo()){
        if (kroky.length >= MAX_KROKOV || k >= 60){ koniec = {typ:"dlho"}; return; }
        k++;
        kroky.push({akcia:"kolo", cesta, kolo:k, z: b.p === "wall" ? "🧱" : "🏁"});
        b.telo.forEach((c, j) => vykonaj(c, cesta.concat(j)));
      }
      return;
    }
    if (b.t === "if"){
      const ok = plati(b);
      kroky.push({akcia:"if", cesta, ok, p:b.p});
      if (ok) b.telo.forEach((c, j) => vykonaj(c, cesta.concat(j)));
      else if (b.inak) b.inak.forEach((c, j) => vykonaj(c, cesta.concat("e", j)));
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
      if (branaZatvorena(nx, ny)){
        kroky.push({akcia:"brana", cesta, o:b.o, x:bot.x, y:bot.y, smer:bot.smer, nx, ny, kam, otocil, batoh, ciel:m.brana.ciel});
        koniec = {typ:"brana", batoh, ciel:m.brana.ciel};
        return;
      }
      if (p.stop === "naraz"){ kroky.push({akcia:"naraz", cesta, o:b.o, x:bot.x, y:bot.y, smer:bot.smer, nx, ny, do:p.druh, kam, otocil}); koniec = {typ:"naraz", do:p.druh}; return; }
      dopadni(cesta, b, nx, ny, {kam, otocil});
      return;
    }
    if (b.t === "jump"){
      const kam = bot.smer, sx = bot.x + DX[kam], sy = bot.y + DY[kam], nx = sx + DX[kam], ny = sy + DY[kam];
      const stred = policko(sx, sy), ciel = policko(nx, ny);
      if (branaZatvorena(sx, sy) || branaZatvorena(nx, ny)){
        kroky.push({akcia:"brana", cesta, o:"jump", x:bot.x, y:bot.y, smer:bot.smer, nx:sx, ny:sy, kam, batoh, ciel:m.brana.ciel});
        koniec = {typ:"brana", batoh, ciel:m.brana.ciel};
        return;
      }
      if (stred.stop === "naraz" && !stred.nizka){ kroky.push({akcia:"naraz", cesta, o:"jump", x:bot.x, y:bot.y, smer:bot.smer, nx:sx, ny:sy, do:stred.druh, kam, vysoko:true}); koniec = {typ:"naraz", do:stred.druh, vysoko:true}; return; }
      if (ciel.stop === "naraz"){ kroky.push({akcia:"naraz", cesta, o:"jump", x:bot.x, y:bot.y, smer:bot.smer, nx, ny, do:ciel.druh, kam, skok:true}); koniec = {typ:"naraz", do:ciel.druh}; return; }
      dopadni(cesta, b, nx, ny, {kam, zx:bot.x, zy:bot.y});
      return;
    }
    if (b.t === "collect"){
      const k = bot.x + "," + bot.y;
      if (jedy.has(k)){ kroky.push({akcia:"jed", cesta, x:bot.x, y:bot.y}); koniec = {typ:"jed"}; return; }
      const n = kopky.get(k) || 0;
      if (n > 0){
        const kolko = b.o === "all" ? n : 1;
        kopky.set(k, n - kolko); zostava -= kolko; batoh += kolko;
        let otvorilaBranu = false, zavrelaBranu = false;
        if (m.brana){
          const maBytOtvorena = batoh === m.brana.ciel;
          if (!branaOtvorena && maBytOtvorena) otvorilaBranu = true;
          if (branaOtvorena && !maBytOtvorena) zavrelaBranu = true;
          branaOtvorena = maBytOtvorena;
        }
        kroky.push({akcia:"collect", cesta, x:bot.x, y:bot.y, kolko, ostava:n - kolko, zostava, batoh, otvorilaBranu, zavrelaBranu});
      }
      else { kroky.push({akcia:"prazdne", cesta, x:bot.x, y:bot.y}); koniec = {typ:"prazdne"}; }
    }
  }

  prog.forEach((b, j) => vykonaj(b, [j]));
  if (!koniec){
    if (m.brana){
      const naCieli = !!(m.ciel && bot.x === m.ciel.x && bot.y === m.ciel.y);
      if (naCieli && batoh === m.brana.ciel) koniec = {typ:"vyhra"};
      else if (batoh !== m.brana.ciel) koniec = {typ:"vaha", batoh, ciel:m.brana.ciel};
      else koniec = {typ:"neciel"};
    } else if (m.ciel){
      const naCieli = bot.x === m.ciel.x && bot.y === m.ciel.y;
      if (naCieli && zostava === 0) koniec = {typ:"vyhra"};
      else if (!naCieli) koniec = {typ:"neciel", zostava};
      else koniec = {typ:"zostali", pocet:zostava};
    } else {
      koniec = zostava === 0 ? {typ:"vyhra"} : {typ:"zostali", pocet:zostava};
    }
  }
  return {kroky, koniec, bot:{x:bot.x, y:bot.y, smer:bot.smer}, zablateny, zostava, batoh};
}

const API = {SMERY, DX, DY, STRANY, VOLBY, POLICKA, pripravLevel, nacitajMapu, rozober, naText, pocetBlokov, druhBloku, spusti, MAX_KROKOV};
if (typeof module !== "undefined" && module.exports) module.exports = API; else koren.BV_JADRO = API;
})(typeof window !== "undefined" ? window : globalThis);
