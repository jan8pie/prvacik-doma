/* Kontrola miestností Programka s Botom pred zverejnením: node kontrola-levelov.js
   Overí, že každé riešenie naozaj vyhrá (aj pre oba matematické režimy Do 10 a Do 100),
   že sedí počet blokov a limit a že mapa aj EN texty sú v poriadku. */
"use strict";
const fs = require("fs"), vm = require("vm");
const J = require("./programuj-jadro.js");
const okno = {};
vm.runInNewContext(fs.readFileSync(__dirname + "/programuj-levely.js", "utf8"), {window: okno});
vm.runInNewContext(fs.readFileSync(__dirname + "/programuj-levely-en.js", "utf8"), {window: okno});
const EN = okno.BV_EN;
const chyby = [], ids = new Set(), levely = new Set(okno.BV_LEVELY.map(s => s.id));
function druhy(prog, s = new Set()){
  prog.forEach(b => {
    s.add(J.druhBloku(b));
    if (b.telo) druhy(b.telo, s);
    if (b.inak) druhy(b.inak, s);
  });
  return s;
}

function skontrolujVariant(L, popis){
  const c = (t) => chyby.push(`${L.id}${popis}: ${t}`);
  try { J.nacitajMapu(L); } catch (e) { c(e.message); return null; }
  let r;
  try { r = J.rozober(L.riesenie); } catch (e) { c("riesenie: " + e.message); return null; }
  const v = J.spusti(L, r), n = J.pocetBlokov(r);
  if (L.druh === "kam"){
    if (!["vyhra", "zostali", "vaha", "neciel"].includes(v.koniec.typ)) c("program v hádanke skončí zle: " + v.koniec.typ);
    if (L.start !== L.riesenie) c("pri kam má byť start rovnaký ako riesenie");
  } else {
    if (v.koniec.typ !== "vyhra") c("riešenie nevyhrá, koniec: " + JSON.stringify(v.koniec));
    if (n !== L.najkratsi) c(`riešenie má ${n} blokov, najkratsi je ${L.najkratsi}`);
    if (n > L.najviac) c(`riešenie má ${n} blokov, viac než najviac ${L.najviac}`);
    if (L.najviac > 18) c("najviac je viac než 18");
    for (const d of druhy(r)) if (!L.bloky.includes(d)) c("riešenie potrebuje blok " + d + ", ktorý nie je v zásobe");
    if (L.start){
      const s = J.rozober(L.start), vs = J.spusti(L, s);
      if (vs.koniec.typ === "vyhra") c("začatý program už vyhráva");
      if (J.pocetBlokov(s) > L.najviac) c("začatý program je dlhší než najviac");
    }
  }
  return n;
}

for (const L of okno.BV_MIESTNOSTI){
  const c = (t) => chyby.push(`${L.id}: ${t}`);
  if (ids.has(L.id)) c("id sa opakuje"); ids.add(L.id);
  if (!levely.has(L.level)) c("neznámy level " + L.level);
  const en = EN.miestnosti[L.id];
  if (!en || !en.nazov || !en.uloha) c("chýba anglický text v programuj-levely-en.js");
  else if (L.tip && !en.tip) c("chýba anglický tip");
  if (new Set(L.mapa.map(r => r.length)).size > 1) c("riadky mapy nemajú rovnakú dĺžku");
  if (L.druh === "otoc"){
    if (!Array.isArray(L.kola) || !L.kola.length){ c("otoc bez kôl"); continue; }
    L.kola.forEach((k, i) => {
      const znak = k.trim()[0];
      if (!"^>v<".includes(znak)){ c(`kolo ${i + 1}: na začiatku chýba smer ^ > v <`); return; }
      const Lk = Object.assign({}, L, {mapa: L.mapa.map(r => r.replace(/[\^><v]/, znak))});
      let p; try { p = J.rozober(k.trim().slice(1)); } catch (e) { c(`kolo ${i + 1}: ${e.message}`); return; }
      const m = J.nacitajMapu(Lk), v = J.spusti(Lk, p), b = v.bot;
      if (!["vyhra", "zostali"].includes(v.koniec.typ)) c(`kolo ${i + 1} skončí zle: ${v.koniec.typ}`);
      const pohyb = p.some(x => x.t === "move" || x.t === "jump");
      const cx = pohyb ? b.x : b.x + J.DX[b.smer], cy = pohyb ? b.y : b.y + J.DY[b.smer];
      if (Math.abs(cx - m.bot.x) + Math.abs(cy - m.bot.y) !== 1 || m.pole[cy][cx].stop) c(`kolo ${i + 1}: cieľ nie je voľné políčko vedľa Bota`);
    });
    console.log(`${L.id.padEnd(8)} otoc     ${String(L.kola.length).padStart(2)} kôl     ${L.nazov}`);
    continue;
  }
  const n10 = skontrolujVariant(J.pripravLevel(L, "10"), L.mat100 ? " [Do 10]" : "");
  if (L.mat100) skontrolujVariant(J.pripravLevel(L, "100"), " [Do 100]");
  console.log(`${L.id.padEnd(8)} ${(L.druh || "postav").padEnd(8)} ${String(n10 || 0).padStart(2)} blokov  ${L.nazov}${L.mat100 ? "  (Do 10 / Do 100)" : ""}`);
}
for (const sv of okno.BV_LEVELY) if (!EN.levely[sv.id]) chyby.push(`level ${sv.id}: chýba anglický názov v programuj-levely-en.js`);
for (const id in EN.miestnosti) if (!ids.has(id)) chyby.push(`${id}: anglický text bez miestnosti`);
if (chyby.length){ console.log("\nCHYBY:\n" + chyby.join("\n")); process.exit(1); }
console.log(`\nVšetkých ${okno.BV_MIESTNOSTI.length} miestností je v poriadku.`);
