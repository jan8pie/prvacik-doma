/* Ťukaj a povedz (ANJ): miestnosti vedľa seba, nad scénou lišta s miestnosťami (postavy prejdú do vybranej miestnosti).
   Izba a Farma (druh „skumaj“): dieťa ťuká na veci, kamarát povie krátku frázu, dieťa ju opakuje.
   Trieda a Lúka (druh „otazky“): kamarát sa pýta (bublina s reproduktorom), dieťa ťukne na správnu vec.
   Dáta miestností sú v anj-sceny.js (ANJ_SCENY), kresby v tukaj-kresby.js (TK_KRESBY). Postavy Ema, Ben a robotík Bot sú vlastné kresby v kockovom štýle.
   Nič sa nenahráva, nič sa neposiela. Nastavenie (tempo, pauza, kamarát) si pamätá len tento prehliadač. */
(function(){
"use strict";
const SCENY = ANJ_SCENY, PORADIE = SCENY.poradie.filter(id => SCENY[id] && TK_KRESBY.MIESTNOSTI[id]);
const NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const svg = $("svg");

/* ---------------- nastavenia ---------------- */
const NAST = {tempo:0.7, rola:true, kamarat:null};
try{ Object.assign(NAST, JSON.parse(localStorage.getItem("tukaj-nast")||"{}")); }catch(e){}
const ulozNast = () => { try{ localStorage.setItem("tukaj-nast", JSON.stringify(NAST)); }catch(e){} };

/* ---------------- hlas (rovnaký výber ako v slovníku) ---------------- */
const MA_REC = "speechSynthesis" in window;
let HLAS = null, HLAS_SK = null, hlasyHotove = false;
let zlyhania = 0, zaseknutyOznam = false;   /* počítadlo viet, ktoré sa nerozbehli (pozri zapisVysledok) */
/* Hlas pre každú postavu zvlášť: Ema ženský, Ben a Bot mužský, ak ich zariadenie má.
   Firefox vo Windows nemení výšku hlasu (pitch), preto bez tohto výberu hovorila Ema mužským hlasom. */
let HLAS_P = {};
const ZENSKE = /female|hazel|zira|susan|libby|sonia|maisie|jenny|aria|ana\b|emma|michelle|samantha|karen|serena|kate|moira|tessa|fiona|martha|victoria|allison|ava|nicky|catherine|natasha|clara|heera/i;
const MUZSKE = /\bmale|george|david|mark|ryan|guy|daniel|arthur|oliver|thomas|alex|aaron|fred|james|william|christopher|eric|brian|liam|tom\b|rishi/i;
const jeZensky = v => ZENSKE.test(v.name) && !/\bmale/i.test(v.name.replace(/female/i,""));
const jeMuzsky = v => MUZSKE.test(v.name) && !/female/i.test(v.name);
function hlasPodla(en, test){
  /* len hlasy počítača (Windows, Chrome, Edge). Na telefóne a tablete zostáva jeden predvolený hlas ako v slovníku,
     postavy sa tam líšia len výškou hlasu (hlasy Androidu a iPhonu s menom často nie sú stiahnuté a mlčia). */
  const vhodne = en.filter(v => /^(Microsoft|Google)\s/.test(v.name)).filter(test);
  return najlepsi(vhodne.filter(v=>jazyk(v)==="en-gb")) || najlepsi(vhodne.filter(v=>jazyk(v)==="en-us")) || najlepsi(vhodne) || null;
}
const kvalita = v => (/google|natural|neural|online|premium|enhanced/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0)
                    - (/novelty|whisper|bad news|bells|bubbles|boing|cellos|zarvox|trinoids|jester|organ|superstar|wobble|albert|bahh|fred|junior|ralph|kathy/i.test(v.name) ? 5 : 0);
const najlepsi = zoz => zoz.sort((a,b)=>kvalita(b)-kvalita(a))[0];
const jazyk = v => v.lang.replace("_","-").toLowerCase();
function vyberHlasy(){
  if(!MA_REC) return;
  const vsetky = speechSynthesis.getVoices();
  const en = vsetky.filter(v => /^en([-_]|$)/i.test(v.lang));
  HLAS = najlepsi(en.filter(v=>jazyk(v)==="en-gb")) || najlepsi(en.filter(v=>jazyk(v)==="en-us")) || najlepsi(en) || null;
  HLAS_SK = najlepsi(vsetky.filter(v => /^sk([-_]|$)/i.test(v.lang))) || null;
  const zena = hlasPodla(en, jeZensky), muz = hlasPodla(en, jeMuzsky);
  HLAS_P = { ema: zena || HLAS, ben: muz || HLAS, bot: muz || HLAS };
  const info = document.getElementById("hlasyInfo"), krat = v => v ? v.name.replace(/^(Microsoft|Google)\s+/,"").replace(/\s+-\s+.*$/,"") : "žiadny";
  if(info) info.textContent = "Hlasy na tomto zariadení: Ema – " + krat(HLAS_P.ema) + ", Ben – " + krat(HLAS_P.ben) + ", Bot – " + krat(HLAS_P.bot) + ".";
  ukazOznam();
}
if(MA_REC){
  vyberHlasy();
  try{ speechSynthesis.addEventListener("voiceschanged", vyberHlasy); }catch(e){ speechSynthesis.onvoiceschanged = vyberHlasy; }
}
setTimeout(()=>{ hlasyHotove = true; vyberHlasy(); ukazOznam(); }, 1800);
function ukazOznam(){
  const el = $("oznam");
  if(!MA_REC){ el.innerHTML = "<b>Tento prehliadač nevie čítať nahlas.</b> Otvor stránku v Chrome, Safari alebo Edge. Vety sa zatiaľ len ukážu v bublinách."; el.hidden = false; return; }
  if(!HLAS && hlasyHotove){ el.innerHTML = "<b>Na tomto zariadení chýba anglický hlas.</b> Pridaj ho rovnako ako pri Obrázkovom slovníku (Nastavenia → hlasy → English, United Kingdom) a stránku obnov."; el.hidden = false; return; }
  if(!zaseknutyOznam) el.hidden = true;
}
/* Výška hlasu odlišuje postavy. Bot je hlbší a pomalší. */
const HLASY = { ema:{pitch:1.25, rate:1}, ben:{pitch:0.95, rate:1}, bot:{pitch:0.55, rate:0.9}, sk:{pitch:1, rate:1} };
let hovorId = 0;
/* Hlas v telefóne sa niekedy zasekne (mlčí aj slovník, hudba hrá). Keď sa veta dvakrát po sebe nerozbehne,
   povieme rodičovi, nech prehliadač zavrie a otvorí znova. Zrušené vety (ťuk počas reči) sa nepočítajú. */
function zapisVysledok(zacal){
  const el = $("oznam");
  if(zacal){ zlyhania = 0; if(zaseknutyOznam){ zaseknutyOznam = false; el.hidden = true; } return; }
  if(++zlyhania >= 2 && !zaseknutyOznam && el.hidden){
    zaseknutyOznam = true;
    el.innerHTML = "<b>Hlas sa nespustil.</b> Zatvor prehliadač (aj z prehľadu otvorených aplikácií) a otvor stránku znova. Ak hrá hudba, ale hlas nie, zasekol sa hlas v zariadení.";
    el.hidden = false;
  }
}
function povedz(text, kto){
  const id = ++hovorId, sk = kto==="sk";
  try{
    const hlas = sk ? HLAS_SK : (HLAS_P[kto] || HLAS);
    if(!MA_REC || !hlas) throw 0;
    const ss = window.speechSynthesis, h = HLASY[kto] || HLASY.ema;
    const rychlost = sk ? 0.95 : NAST.tempo * h.rate;
    ss.cancel();
    const warm = new SpeechSynthesisUtterance("a"); warm.voice = hlas; warm.lang = hlas.lang; warm.volume = 0.02; warm.rate = 2;
    const u = new SpeechSynthesisUtterance(text); u.voice = hlas; u.lang = hlas.lang; u.rate = rychlost; u.pitch = h.pitch;
    ss.speak(warm); ss.speak(u);
    return new Promise(res=>{
      const od = Date.now(); let poistka, hotovo = false, zacal = false;
      const koniec = v => {
        if(hotovo) return; hotovo = true; clearTimeout(poistka);
        /* hlas postavy nezačal hovoriť: odteraz pre ňu predvolený hlas a vetu skúsime znova */
        if(!v && !zacal && !sk && hlas !== HLAS && HLAS && id===hovorId){ HLAS_P[kto] = HLAS; res(povedz(text, kto)); return; }
        if(id===hovorId) zapisVysledok(zacal);
        res(v && id===hovorId);
      };
      const kontrola = () => { if(ss.speaking && Date.now()-od < 12000) poistka = setTimeout(kontrola, 250); else koniec(zacal); };
      u.onstart = () => { zacal = true; };
      poistka = setTimeout(kontrola, 1500 + String(text).length*160/rychlost);
      u.onend = () => { zacal = true; koniec(true); };
      u.onerror = () => koniec(false);
    });
  }catch(e){
    /* bez hlasu: aspoň počkáme toľko, koľko by veta trvala, a ukážeme ju */
    return new Promise(r => setTimeout(()=>r(false), 900 + String(text).length*60));
  }
}
const pockaj = ms => new Promise(r=>setTimeout(r,ms));
/* pauza na zopakovanie: zhruba 1,5-krát dlhšia ako veta */
const pauzaNa = text => Math.min(4200, Math.max(1700, (700 + text.length*85) / NAST.tempo));


/* ---------------- kresby a pomocné ---------------- */
const K = TK_KRESBY, INK = K.INK, tmavsia = K.tmavsia;
const el = (tag, attrs={}, html="") => { const e = document.createElementNS(NS, tag); for(const k in attrs) e.setAttribute(k, attrs[k]); if(html) e.innerHTML = html; return e; };
/* vynúti prepočet, aby sa animácia pri opakovanom ťuku spustila znova */
const reflow = e => e.getBoundingClientRect();
const nahodne = zoz => zoz[Math.floor(Math.random()*zoz.length)];
const zamiesaj = zoz => { const a = zoz.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };

/* ---------------- stavba scény: svet (miestnosti vedľa seba) + postavy + efekty + bubliny ---------------- */
svg.innerHTML = "";
const svet = el("g", {class:"svet"});
const vrstvaPostav = el("g"), vrstvaEfekty = el("g", {class:"efekty"}), vrstvaBublin = el("g");
svg.append(svet, vrstvaPostav, vrstvaEfekty, vrstvaBublin);

const MIEST = {};
PORADIE.forEach((id, i) => {
  const d = SCENY[id];
  const g = el("g", {class:"miestnost", "data-m":id, transform:`translate(${i*1200} 0)`}, K.MIESTNOSTI[id]());
  const gVeci = el("g", {class:"veci"});
  g.appendChild(gVeci); svet.appendChild(g);
  /* kuriatka idú pred zvieratá (vpredu na tráve), ťuky nimi prechádzajú */
  const kura = g.querySelector(".kura"); if(kura) g.appendChild(kura);
  const M = {id, d, i, g, gVeci, STAV:{}, uvod:false, ot:null};
  d.veci.forEach((v, j) => {
    const f = v.farby ? paleta(d, v)[0] : d.farby[(j*2) % d.farby.length];
    const gv = el("g", {class:"vec", "data-id":v.id, "data-m":id, role:"button", tabindex:"-1", "aria-label":v.en});
    const pohyb = el("g", {class:"pohyb"});
    const pos = el("g", {transform:`translate(${v.x} ${v.y}) scale(${v.zrkadlo ? -v.s : v.s} ${v.s})`});
    const kr = K.VECI[v.kresba];
    pos.appendChild(el("g", {class:"tien-v"}, `<ellipse cx="0" cy="${kr.tien[0]}" rx="${kr.tien[1]}" ry="${Math.max(6,kr.tien[1]*.17)}" fill="#1B2430" opacity=".16"/>`));
    const tvar = el("g", {class:"tvar"}, kr.k(f.hex));
    pos.appendChild(tvar); pohyb.appendChild(pos); gv.appendChild(pohyb); gVeci.appendChild(gv);
    /* priehľadná plocha na ťuk okolo celej veci (aj tenká ceruzka sa dá trafiť); pri nápovede sa rozžiari */
    let b = {x:-60, y:-60, width:120, height:120};
    try{ b = tvar.getBBox(); }catch(e){}
    const pad = 12 / v.s, minW = 70 / v.s;
    const w = Math.max(b.width + 2*pad, minW), h = Math.max(b.height + 2*pad, minW);
    tvar.insertBefore(el("rect", {class:"hit", x:b.x + b.width/2 - w/2, y:b.y + b.height/2 - h/2, width:w, height:h, rx:16/v.s, fill:"transparent"}), tvar.firstChild);
    M.STAV[v.id] = {vec:v, farba:f, krok:0, kola:0, g:gv, pohyb, M}; gv.dataset.farba = f.en;
  });
  if(d.druh === "otazky") rozdajFarby(M, false);
  M.kura = g.querySelectorAll(".kura-i").length ? 7 + Math.floor(Math.random()*3) : 0;
  MIEST[id] = M;
  ukazKura(M);
});
let aktualna = Math.max(0, PORADIE.indexOf(location.hash.slice(1)));
const akt = () => MIEST[PORADIE[aktualna]];
svet.style.transform = `translateX(${-aktualna*1200}px)`;
nastavTabIndex();

/* farby, aké vec môže mať: vlastný zoznam (zvieratá majú len prirodzené farby) alebo všetky farby miestnosti */
function paleta(d, v){
  if(!v.farby) return d.farby;
  const p = v.farby.map(en => d.farby.find(f => f.en===en)).filter(Boolean);
  return p.length ? p : d.farby;
}
function nastavFarbu(s, f){
  s.farba = f; s.g.dataset.farba = f.en;
  s.g.querySelectorAll(".farba").forEach(e=>e.setAttribute("fill", f.hex));
  s.g.querySelectorAll(".farba-tm").forEach(e=>e.setAttribute("fill", tmavsia(f.hex,.7)));
  s.g.querySelectorAll(".farba-kon").forEach(e=>e.setAttribute("fill", K.kontrast(f.hex)));
}
/* nová farba: iná ako doteraz a iná ako farby vecí rovnakého druhu v miestnosti (otázky musia byť jednoznačné) */
function inaFarba(s){
  const p = paleta(s.M.d, s.vec);
  if(p.length < 2) return;   /* prasiatko je vždy ružové */
  const obsadene = Object.values(s.M.STAV).filter(t => t.vec.en===s.vec.en).map(t => t.farba.en);
  const ine = p.filter(f => !obsadene.includes(f.en));
  nastavFarbu(s, nahodne(ine.length ? ine : p.filter(f=>f.en!==s.farba.en)));
}
/* trieda: veci rovnakého druhu dostanú rôzne farby; s animáciou „puf“ pri novom kole */
function rozdajFarby(M, anim){
  const druhy = {};
  Object.values(M.STAV).forEach(s => (druhy[s.vec.en] = druhy[s.vec.en] || []).push(s));
  Object.values(druhy).forEach(zoz => {
    const farby = zamiesaj(paleta(M.d, zoz[0].vec));
    zoz.forEach((s, i) => {
      const f = farby[i % farby.length];
      if(!anim){ nastavFarbu(s, f); return; }
      setTimeout(() => { s.g.classList.remove("puf"); reflow(s.g); s.g.classList.add("puf"); setTimeout(()=>nastavFarbu(s, f), 220); }, Math.random()*350);
    });
  });
}

/* kuriatka na farme: ukáže sa ich M.kura (7 – 9), ostatné sa schovajú */
function ukazKura(M, anim){
  M.g.querySelectorAll(".kura-i").forEach(k => {
    const vid = +k.dataset.i < M.kura;
    if(anim && vid !== !k.classList.contains("prec")){ k.classList.remove("puf-k"); reflow(k); k.classList.add("puf-k"); }
    k.classList.toggle("prec", !vid);
  });
}
function zmenKura(M){
  if(!M.kura) return;
  const ine = [7, 8, 9].filter(n => n !== M.kura);
  M.kura = nahodne(ine);
  ukazKura(M, true);
}

/* postavy: Ema vľavo, Ben vpravo (rovnako v každej miestnosti); uhly rúk podľa strany */
const POZICIE = {
  ema: {x:58,  y:340, s:1.6, uhly:"--uk:-80deg;--py:-35deg;--po:-62deg;--mv1:140deg;--mv2:172deg", ruka:[223,566], bub:[180,300]},
  ben: {x:918, y:340, s:1.6, uhly:"--uk:80deg;--py:35deg;--po:62deg;--mv1:-140deg;--mv2:-172deg", ruka:[977,566], bub:[1020,300]}
};
const POSTAVY = K.POSTAVY;
const gPostava = {}, gMiesto = {};
for(const kto of ["ema","ben"]){
  const P = POZICIE[kto];
  const m = el("g", {class:"miesto"}); m.style.transform = `translate(${P.x}px, ${P.y}px)`;
  const g = el("g", {class:"postava", "data-kto":kto, transform:`scale(${P.s})`, style:P.uhly, "aria-label":POSTAVY[kto].meno}, K.postava(kto));
  m.appendChild(g); vrstvaPostav.appendChild(m); gPostava[kto] = g; gMiesto[kto] = m;
}
{
  const bp = akt().d.bot_poz;
  const m = el("g", {class:"miesto"}); m.style.transform = `translate(${bp[0]}px, ${bp[1]}px)`;
  const g = el("g", {class:"bot", transform:`scale(${bp[2]})`, role:"button", "aria-label":"Robotík Bot", tabindex:"0"}, K.bot());
  m.appendChild(g); vrstvaPostav.appendChild(m); gPostava.bot = g; gMiesto.bot = m;
}

/* bubliny nad hlavami (pre Bota nad ním, podľa toho, kde v miestnosti stojí) */
const bubPos = kto => {
  if(kto !== "bot") return POZICIE[kto].bub;
  const [x, y, s] = akt().d.bot_poz;
  return [x + 43*s, Math.max(60, y - 68*s)];
};
const gBub = {};
for(const kto of ["ema","ben","bot"]){
  const g = el("g", {class:"bub skryta"});
  g.appendChild(el("path")); g.appendChild(el("rect", {rx:"22"})); g.appendChild(el("text", {"text-anchor":"middle"}));
  vrstvaBublin.appendChild(g); gBub[kto] = g;
}
let bubTimer = {};
const esc = s => s.replace(/[&<>]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
/* farebné slovo vo svojej farbe, názov veci tučne podčiarknutý */
function zvyrazniSlova(text, s, svg){
  let html = esc(text);
  if(!s) return html;
  const fh = s.farba.en==="yellow" ? "#C99A00" : s.farba.hex, biela = s.farba.en==="white";
  /* biela a svetlé farby dostanú tmavý obrys, inak by na bielej bubline zmizli */
  html = html.replace(new RegExp("\\b"+s.farba.en+"\\b","gi"), m => svg
      ? (biela ? `<tspan fill="#FFFFFF" stroke="#1F2433" stroke-width="2.4" paint-order="stroke">${m}</tspan>` : `<tspan fill="${fh}">${m}</tspan>`)
      : `<span class="f${biela ? " biela" : ""}" style="color:${fh}">${m}</span>`)
             .replace(new RegExp("\\b"+s.vec.en+"\\b","g"), m => svg ? `<tspan text-decoration="underline">${m}</tspan>` : `<u>${m}</u>`);
  return html;
}
function ukazBublinu(kto, text, s, nadlho){
  const g = gBub[kto]; clearTimeout(bubTimer[kto]);
  const t = g.querySelector("text");
  t.innerHTML = zvyrazniSlova(text, s, true);
  const [cx, cy] = bubPos(kto);
  /* dlhá veta: písmo sa zmenší, aby sa bublina zmestila do miestnosti (najviac 1160 px) */
  t.style.fontSize = "";
  let w = 120;
  try{
    const dl = t.getComputedTextLength();
    if(dl + 56 > 1160){ t.style.fontSize = Math.max(22, Math.floor(38 * 1100 / dl)) + "px"; }
    w = Math.min(1184, Math.max(90, t.getComputedTextLength() + 56));
  }catch(e){}
  const x = Math.max(8, Math.min(1192 - w, cx - w/2)), h = 68;
  t.setAttribute("x", x + w/2); t.setAttribute("y", cy + 13);   /* bežná základná čiara: dominant-baseline Firefox nededí do farebných slov (tspan) */
  const r = g.querySelector("rect"); r.setAttribute("x", x); r.setAttribute("y", cy - h/2); r.setAttribute("width", w); r.setAttribute("height", h);
  const chvost = kto==="bot" ? cx : Math.max(x+30, Math.min(x+w-30, cx));
  g.querySelector("path").setAttribute("d", `M${chvost-14} ${cy+h/2-4} L${chvost} ${cy+h/2+22} L${chvost+14} ${cy+h/2-4} Z`);
  g.classList.remove("skryta");
  bubTimer[kto] = setTimeout(()=>g.classList.add("skryta"), nadlho || 2600);
}
const skryBubliny = () => Object.values(gBub).forEach(g=>g.classList.add("skryta"));

/* ---------------- efekty: iskry z kociek pri ťuku a konfety na konci kola ---------------- */
const MOZE_ANIM = typeof Element !== "undefined" && "animate" in Element.prototype;
function iskry(x, y, farby, pocet=10, sila=90){
  if(!MOZE_ANIM) return;
  for(let i=0;i<pocet;i++){
    const a = (i/pocet)*Math.PI*2 + Math.random()*.5, d = sila*(.6+Math.random()*.6), v = 12 + Math.random()*10;
    const r = el("rect", {x:x-v/2, y:y-v/2, width:v, height:v, fill:nahodne(farby)});
    r.style.transformBox = "fill-box"; r.style.transformOrigin = "center";
    vrstvaEfekty.appendChild(r);
    const an = r.animate([
      {transform:"translate(0px,0px) rotate(0deg) scale(1)", opacity:1},
      {transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d - 20}px) rotate(${Math.random()*360}deg) scale(.4)`, opacity:0}
    ], {duration:650 + Math.random()*250, easing:"cubic-bezier(.2,.7,.3,1)"});
    an.onfinish = () => r.remove();
  }
}
function konfety(){
  if(!MOZE_ANIM) return;
  const farby = ["#E53935","#2F6FDE","#3DAA4E","#F6C21C","#F28C1E","#8E5BD1"];
  for(let i=0;i<46;i++){
    const x = 40 + Math.random()*1120, v = 10 + Math.random()*10;
    const r = el("rect", {x, y:-30, width:v, height:v*.7, fill:nahodne(farby)});
    r.style.transformBox = "fill-box"; r.style.transformOrigin = "center";
    vrstvaEfekty.appendChild(r);
    const an = r.animate([
      {transform:"translate(0px,0px) rotate(0deg)", opacity:1},
      {transform:`translate(${(Math.random()-.5)*160}px,${420+Math.random()*280}px) rotate(${(Math.random()-.5)*900}deg)`, opacity:.9, offset:.85},
      {transform:`translate(${(Math.random()-.5)*180}px,${520+Math.random()*260}px) rotate(${(Math.random()-.5)*1000}deg)`, opacity:0}
    ], {duration:2000 + Math.random()*1300, delay:Math.random()*500, easing:"cubic-bezier(.3,.1,.6,1)", fill:"backwards"});
    an.onfinish = () => r.remove();
  }
}
const stredVeci = s => [s.vec.x, s.vec.y];
function pruz(s){ s.g.classList.remove("pruz","zle"); reflow(s.g); s.g.classList.add("pruz"); }

/* ---------------- texty viet ---------------- */
const clen = slovo => /^[aeiou]/i.test(slovo) ? "an" : "a";
const CISLA = ["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const velke = t => t.charAt(0).toUpperCase() + t.slice(1);
function vyplnText(en, s){
  const M = s ? s.M : akt();
  if(M && M.kura) en = en.replace("{Pocet}", velke(CISLA[M.kura])).replace("{pocet}", CISLA[M.kura]);
  if(!s) return en;
  /* {fv}: farba len vtedy, keď je v miestnosti viac vecí toho druhu (Where is the pig? / Where is the black cat?) */
  const viac = Object.values(s.M.STAV).filter(t => t.vec.en===s.vec.en).length > 1;
  const fv = (viac ? s.farba.en + " " : "") + s.vec.en;
  if(en.includes("{a_iny}")){
    const ine = [...new Set(s.M.d.veci.map(v => v.en))].filter(x => x !== s.vec.en);
    const iny = nahodne(ine.length ? ine : [s.vec.en]);
    en = en.replace("{a_iny}", clen(iny)+" "+iny);
  }
  en = en.replace("{a_fv}", clen(fv)+" "+fv).replace(/\{fv\}/g, fv);
  return en.replace("{a_vec}", clen(s.vec.en)+" "+s.vec.en)
           .replace("{a_farba}", clen(s.farba.en)+" "+s.farba.en)
           .replace("{A_farba}", (clen(s.farba.en)==="an"?"An":"A")+" "+s.farba.en)
           .replace(/\{farba\}/g, s.farba.en).replace(/\{vec\}/g, s.vec.en);
}

/* ---------------- prehrávanie ---------------- */
let beh = 0;
/* kým postavy hovoria, ďalšie ťuky nič nerobia (netrpezlivé ťukanie by hlas usekávalo) */
let zaneprazdnene = false, prechod = false;
function nastavZaneprazdnene(v){ zaneprazdnene = v; svg.classList.toggle("caka", v); }
const kto2 = r => r.kto==="hlavny" ? NAST.kamarat : r.kto==="druhy" ? (NAST.kamarat==="ema"?"ben":"ema") : r.kto;
function poza(kto, p){
  const g = gPostava[kto]; if(!g || kto==="bot") return;
  g.classList.remove("p-ukazuje","p-pyta","p-podava","p-mava");
  if(p) g.classList.add("p-"+p);
}
function stichni(){
  beh++; hovorId++; nastavZaneprazdnene(false);
  try{ speechSynthesis.cancel(); }catch(e){}
  for(const k in gPostava) gPostava[k].classList.remove("hovori","tvoj-rad","tanec","p-ukazuje","p-pyta","p-podava","p-mava");
  $("otazka").classList.remove("hovori");
  for(const id in MIEST) for(const sid in MIEST[id].STAV) vratVec(MIEST[id].STAV[sid], true);
}
async function hovor(kto, text, s, id, bezBubliny){
  const g = gPostava[kto];
  g.classList.add("hovori");
  await povedz(text, kto);
  g.classList.remove("hovori");
  if(id !== beh) return false;
  if(!bezBubliny) ukazBublinu(kto, text, s);
  return true;
}
/* podanie: vec preletí do ruky druhej postavy (nad postavy, aby ju bolo vidieť v ruke) a potom sa vráti */
function vratVec(s, hned){
  s.g.classList.remove("zvyrazni");
  if(s.g.parentNode === vrstvaEfekty || s.pohyb.style.transform){
    s.pohyb.style.transform = "";
    const spat = () => { if(!s.pohyb.style.transform && s.g.parentNode === vrstvaEfekty) s.M.gVeci.appendChild(s.g); };
    if(hned) spat(); else setTimeout(spat, 850);
  }
}
function akcia(a, s, kto){
  if(!s) return;
  if(a==="zvyrazni"){ s.g.classList.remove("zvyrazni"); reflow(s.g); s.g.classList.add("zvyrazni"); }
  if(a==="podaj"){
    const ciel = POZICIE[kto==="ema"?"ben":"ema"].ruka;
    vrstvaEfekty.appendChild(s.g); getComputedStyle(s.pohyb).transform;   /* bez toho by presun nebol plynulý */
    s.pohyb.style.transform = `translate(${ciel[0]-s.vec.x}px, ${ciel[1]-s.vec.y-20}px) scale(.6)`;
  }
  if(a==="vrat") setTimeout(()=>vratVec(s), 1300);
}
async function prehraj(riadky, s, id){
  nastavZaneprazdnene(true);
  try{ await prehrajRiadky(riadky, s, id); }
  finally{ if(id === beh) nastavZaneprazdnene(false); }
}
async function prehrajRiadky(riadky, s, id){
  const M = akt();
  for(const r of riadky){
    if(id !== beh) return;
    if(r.pocitaj){ if(!await pocitajKura(M, id)) return; await pockaj(350); continue; }
    const kto = kto2(r);
    if(r.riekanka){ s = M.STAV[r.riekanka]; inaFarba(s); pruz(s); }
    if(r.riekanka || r.tanec) for(const k of ["ema","ben","bot"]) gPostava[k].classList.add("tanec");
    const text = vyplnText(r.en, s);
    poza(kto, r.poza);
    if(r.akcia==="podaj") akcia("podaj", s, kto);
    /* prevzatie roly: od 3. kola kamarát odpoveď najprv nepovie */
    const rolaOd = M.d.rola_od == null ? 2 : M.d.rola_od;
    if(r.rola && NAST.rola && (s ? (s.koloTeraz ?? s.kola) >= rolaOd : (botKrok[M.id] || 0) >= 2)){
      gPostava[kto].classList.add("tvoj-rad");
      ukazBublinu(kto, "?", null, pauzaNa(text) + 400);
      await pockaj(pauzaNa(text));
      if(id !== beh) return;
      gPostava[kto].classList.remove("tvoj-rad");
    }
    if(!await hovor(kto, text, s, id)) return;
    if(r.akcia && r.akcia!=="podaj") akcia(r.akcia, s, kto);
    await pockaj(350);
  }
  if(id === beh){
    for(const k of ["ema","ben","bot"]) gPostava[k].classList.remove("tanec");
    setTimeout(()=>{ if(id===beh) { poza("ema"); poza("ben"); } }, 900);
  }
}

/* Bot ráta kuriatka: každé pri svojom čísle poskočí a ukáže sa nad ním číslica (spojenie s matematikou) */
async function pocitajKura(M, id){
  const kura = [...M.g.querySelectorAll(".kura-i")].filter(k => !k.classList.contains("prec"));
  for(let i = 0; i < kura.length; i++){
    if(id !== beh) return false;
    const k = kura[i];
    k.querySelector(".kura-c").textContent = i + 1;
    k.classList.remove("skok"); reflow(k); k.classList.add("skok", "ratane");
    if(!await hovor("bot", velke(CISLA[i+1]), null, id, true)) return false;
    await pockaj(120);
  }
  setTimeout(() => kura.forEach(k => k.classList.remove("ratane")), 4000);
  return id === beh;
}

/* ---------------- miestnosť „skúmaj“ (izba): ťuky na vec v pevnom poradí krokov ---------------- */
function tukSkumaj(s){
  const M = s.M;
  stichni(); skryBubliny();
  const id = beh;
  pruz(s); iskry(...stredVeci(s), [s.farba.hex, "#FFFFFF", "#FFD23F"], 8, 70);
  if(s.krok===0 && s.kola>0) inaFarba(s);
  const riadky = M.d.kroky[s.krok];
  s.koloTeraz = s.kola;   /* kolo, v ktorom je tento ťuk (s.kola sa po poslednom kroku hneď zvýši) */
  s.krok = (s.krok + 1) % M.d.kroky.length;
  if(s.krok===0) s.kola++;
  prehraj(riadky, s, id);
}

/* ---------------- miestnosť „otázky“ (trieda): kamarát sa pýta, dieťa ťukne na správnu vec ---------------- */
const otEl = $("otazka"), otText = $("otText"), otRepro = $("otRepro"), otZnova = $("otZnova");
function ukazOtazku(M){
  const ot = M.ot;
  otEl.hidden = false;
  if(!ot || ot.hotovo){ otEl.classList.add("koniec"); otText.innerHTML = ""; return; }
  otEl.classList.remove("koniec");
  otText.innerHTML = zvyrazniSlova(ot.text, ot.ciel, false);
}
function noveKolo(M, anim){
  M.ot = {cislo:0, hotovo:false, posledny:null, vzorPosl:null, pouzite:[]};
  if(anim) rozdajFarby(M, true);
  dalsiaOtazka(M, anim ? 700 : 0);
}
function dalsiaOtazka(M, oneskorenie){
  const ot = M.ot, O = M.d.otazky;
  /* v jednom kole sa vec neopakuje; ďalšia otázka sa nepýta na ten istý druh veci ako predošlá, ak sa dá */
  let moznosti = Object.values(M.STAV).filter(s => !ot.pouzite.includes(s));
  if(!moznosti.length) moznosti = Object.values(M.STAV).filter(s => s !== ot.posledny);
  const inyDruh = moznosti.filter(s => !ot.posledny || s.vec.en !== ot.posledny.vec.en);
  ot.ciel = nahodne(inyDruh.length ? inyDruh : moznosti); ot.posledny = ot.ciel; ot.pouzite.push(ot.ciel);
  /* vzory sa striedajú, aby dieťa počulo obe otázky */
  const vzory = O.vzory.filter(v => v !== ot.vzorPosl);
  ot.vzor = Math.random() < .7 ? nahodne(vzory) : nahodne(O.vzory); ot.vzorPosl = ot.vzor;
  ot.text = vyplnText(ot.vzor.en, ot.ciel); ot.zle = 0; ot.aktivna = true;
  Object.values(M.STAV).forEach(s => s.g.classList.remove("napoveda"));
  ukazOtazku(M);
  stichni();
  const id = beh;
  nastavZaneprazdnene(true);
  pockaj(oneskorenie || 0).then(() => { if(id===beh) polozOtazku(M, id); });
}
/* otázku povie druhá postava (pýta sa), reproduktor v bubline sa hýbe; text je hore v bubline */
async function polozOtazku(M, id){
  const ot = M.ot; if(!ot || !ot.aktivna) return;
  const kto = kto2({kto:M.d.otazky.kto});
  nastavZaneprazdnene(true);
  poza(kto, "pyta"); otEl.classList.add("hovori");
  await hovor(kto, ot.text, ot.ciel, id, true);
  otEl.classList.remove("hovori");
  if(id === beh){ nastavZaneprazdnene(false); setTimeout(()=>{ if(id===beh) poza(kto); }, 700); }
}
async function tukOtazka(s){
  const M = s.M, ot = M.ot;
  if(!ot || !ot.aktivna) return;
  stichni(); skryBubliny();
  const id = beh;
  if(s === ot.ciel){
    ot.aktivna = false;
    s.g.classList.remove("napoveda");
    pruz(s); iskry(...stredVeci(s), [s.farba.hex, "#FFD23F", "#FFFFFF", "#7CF29B"], 16, 120);
    otText.innerHTML = zvyrazniSlova(ot.text, s, false) + ' <span class="ok" aria-hidden="true">✓</span>';
    await prehraj(ot.vzor.spravne, s, id);
    if(id !== beh) return;
    ot.cislo++;
    if(ot.cislo >= M.d.otazky.kolo){ koniecKola(M, id); return; }
    await pockaj(500);
    if(id === beh) dalsiaOtazka(M);
  }else{
    s.g.classList.remove("pruz","zle"); reflow(s.g); s.g.classList.add("zle");
    ot.zle++;
    if(ot.zle >= 2) ot.ciel.g.classList.add("napoveda");
    await prehraj(M.d.otazky.zle, s, id);
    if(id === beh){ otRepro.classList.remove("zatras"); void otRepro.offsetWidth; otRepro.classList.add("zatras"); }
  }
}
async function koniecKola(M, id){
  M.ot.hotovo = true;
  ukazOtazku(M);
  konfety();
  for(const k of ["ema","ben","bot"]) gPostava[k].classList.add("tanec");
  await prehraj(M.d.otazky.koniec, null, id);
  if(id === beh) for(const k of ["ema","ben","bot"]) gPostava[k].classList.remove("tanec");
}
otRepro.addEventListener("click", () => {
  const M = akt(); if(!NAST.kamarat || prechod || !M.ot || !M.ot.aktivna || zaneprazdnene) return;
  stichni(); skryBubliny(); polozOtazku(M, beh);
});
otZnova.addEventListener("click", () => {
  const M = akt(); if(!NAST.kamarat || prechod) return;
  stichni(); skryBubliny(); noveKolo(M, true);
});

/* ---------------- ťuky ---------------- */
function tukVec(sid){
  const M = akt();
  if(!NAST.kamarat || zaneprazdnene || prechod) return;
  const s = M.STAV[sid]; if(!s) return;
  if(M.d.druh === "otazky") tukOtazka(s); else tukSkumaj(s);
}
const botKrok = {};
function tukBot(){
  const M = akt();
  if(!NAST.kamarat || zaneprazdnene || prechod) return;
  stichni(); skryBubliny();
  const k = botKrok[M.id] || 0, id = beh, riadky = M.d.bot[k % M.d.bot.length];
  botKrok[M.id] = k + 1;
  iskry(bubPos("bot")[0], bubPos("bot")[1] + 60, ["#7CF29B","#73C2E6","#FFD23F"], 8, 60);
  /* po rátaní sa kuriatka rozbehnú a nabudúce ich je iný počet */
  prehraj(riadky, null, id).then(() => { if(id === beh && riadky.some(r => r.pocitaj)) setTimeout(() => { if(id === beh) zmenKura(M); }, 1600); });
}
/* pointerdown by bol na tablete rýchlejší, ale click neodpáli ťuk pri posúvaní stránky */
svg.addEventListener("click", e => {
  const v = e.target.closest(".vec"); if(v){ tukVec(v.dataset.id); return; }
  if(e.target.closest(".bot")) { tukBot(); return; }
});
svg.addEventListener("keydown", e => {
  if(e.key!=="Enter" && e.key!==" ") return;
  const v = e.target.closest(".vec"); if(v){ e.preventDefault(); tukVec(v.dataset.id); }
  else if(e.target.closest(".bot")){ e.preventDefault(); tukBot(); }
});
function nastavTabIndex(){
  for(const id in MIEST) for(const sid in MIEST[id].STAV) MIEST[id].STAV[sid].g.setAttribute("tabindex", id===PORADIE[aktualna] ? "0" : "-1");
}

/* ---------------- miestnosti: lišta nad scénou, vstup a prechod (postavy kráčajú, svet sa posunie) ----------------
   Lišta ukáže všetky miestnosti naraz (po skupinách podľa lekcie), takže aj do vzdialenej miestnosti stačí jeden ťuk.
   Postavy pri tom prejdú cez miestnosti medzi nimi (dlhší posun), aby dieťa videlo, kam išli. */
const SKLON = {ema:"s Emou", ben:"s Benom"};
const mapa = $("mapa"), tlMiest = {};
{
  const skupiny = (SCENY.skupiny || []).map(sk => ({...sk, miestnosti: sk.miestnosti.filter(id => PORADIE.includes(id))})).filter(sk => sk.miestnosti.length);
  const zarad = new Set(skupiny.flatMap(sk => sk.miestnosti));
  const zvysok = PORADIE.filter(id => !zarad.has(id));
  if(zvysok.length) skupiny.push({nazov:"", miestnosti:zvysok});
  for(const sk of skupiny){
    const g = document.createElement("div"); g.className = "tk-skup"; g.setAttribute("role", "group");
    if(sk.nazov){ g.setAttribute("aria-label", sk.nazov); const n = document.createElement("span"); n.className = "tk-skup-n"; n.textContent = sk.nazov; g.appendChild(n); }
    const r = document.createElement("div"); r.className = "tk-skup-r"; g.appendChild(r);
    for(const id of sk.miestnosti){
      const b = document.createElement("button"); b.type = "button"; b.className = "tk-m"; b.dataset.m = id;
      b.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${K.IKONY[id] || ""}</svg><span>${esc(SCENY[id].kratko || SCENY[id].nazov)}</span>`;
      b.setAttribute("aria-label", SCENY[id].nazov);
      b.addEventListener("click", () => chodDo(PORADIE.indexOf(id)));
      r.appendChild(b); tlMiest[id] = b;
    }
    mapa.appendChild(g);
  }
}
function obnovMiestnost(){
  for(const id in tlMiest){ const tu = id === PORADIE[aktualna]; tlMiest[id].setAttribute("aria-current", tu ? "true" : "false"); }
  const M = akt();
  $("pokyn").textContent = M.d.pokyn;
  svg.setAttribute("aria-label", M.d.nazov + " s Emou, Benom a robotíkom Botom");
  if(NAST.kamarat && M.d.druh === "otazky" && M.ot) ukazOtazku(M); else otEl.hidden = true;
}
/* vstup do miestnosti: prvýkrát slovenský pokyn, potom podľa druhu (pozdrav alebo otázka) */
function vstup(){
  const M = akt();
  stichni();
  const id = beh;
  nastavZaneprazdnene(true);
  const pokyn = !M.uvod ? M.d.pokyn_sk.replace("{s_kym}", SKLON[NAST.kamarat]) : null;
  M.uvod = true;
  (pokyn ? povedz(pokyn, "sk") : Promise.resolve()).then(async () => {
    if(id !== beh) return;
    await pockaj(300);
    if(id !== beh) return;
    if(M.d.druh === "otazky"){
      nastavZaneprazdnene(false);
      if(!M.ot) noveKolo(M, false);
      else if(M.ot.aktivna){ ukazOtazku(M); polozOtazku(M, id); }
      else if(!M.ot.hotovo) dalsiaOtazka(M);
    }else{
      prehraj([{kto:"hlavny", en:"Hello!", poza:"mava"}], null, id);
    }
  });
}
function presunBota(M, anim){
  const [x, y, s] = M.d.bot_poz, m = gMiesto.bot, g = gPostava.bot;
  const ciel = `translate(${x}px, ${y}px)`;
  if(anim && MOZE_ANIM){
    /* skok oblúkom na nové miesto */
    const z = m.style.transform.match(/-?[\d.]+/g).map(Number);
    const vrch = Math.min(z[1], y) - 140;
    m.animate([{transform:m.style.transform}, {transform:`translate(${(z[0]+x)/2}px, ${vrch}px)`}, {transform:ciel}], {duration:750, easing:"ease-in-out"});
  }
  m.style.transform = ciel;
  g.setAttribute("transform", `scale(${s})`);
}
/* pred výberom kamaráta (alebo pri zníženom pohybe nie) sa miestnosť len prepne, bez chôdze */
function skocDo(novy){
  aktualna = novy;
  svet.style.transitionDuration = "0ms";
  svet.style.transform = `translateX(${-novy*1200}px)`;
  history.replaceState(null, "", "#" + PORADIE[novy]);
  presunBota(akt(), false);
  nastavTabIndex(); obnovMiestnost();
}
async function chodDo(novy){
  if(prechod || novy < 0 || novy >= PORADIE.length || novy === aktualna) return;
  if(!NAST.kamarat){ skocDo(novy); return; }
  prechod = true;
  stichni(); skryBubliny(); otEl.hidden = true;
  const smer = novy > aktualna ? 1 : -1, krokov = Math.abs(novy - aktualna);
  /* cez viac miestností dlhší posun (1,8 s na susednú, najviac 3,2 s) */
  const trvanie = Math.min(3200, 1800 + (krokov - 1) * 700);
  svet.style.transitionDuration = trvanie + "ms";
  for(const id in tlMiest) tlMiest[id].setAttribute("aria-current", id === PORADIE[novy] ? "true" : "false");
  /* postavy sa otočia smerom chôdze a kráčajú; Bot poskakuje; svet sa posunie (miestnosti sú vedľa seba) */
  for(const k of ["ema","ben","bot"]){ gPostava[k].classList.add("ide"); gPostava[k].style.setProperty("--smer", smer); }
  await pockaj(380);
  aktualna = novy;
  svet.style.transform = `translateX(${-novy*1200}px)`;
  history.replaceState(null, "", "#" + PORADIE[novy]);
  await pockaj(trvanie + 50);
  presunBota(akt(), true);
  await pockaj(500);
  for(const k of ["ema","ben","bot"]) gPostava[k].classList.remove("ide");
  prechod = false;
  nastavTabIndex(); obnovMiestnost();
  vstup();
}
document.addEventListener("keydown", e => {
  if(e.target.closest && e.target.closest("input,textarea,select,details")) return;
  if(e.key === "ArrowLeft") chodDo(aktualna - 1);
  if(e.key === "ArrowRight") chodDo(aktualna + 1);
});

/* ---------------- štart: výber kamaráta ---------------- */
for(const kto of ["ema","ben"]){
  const b = $(kto==="ema"?"volEma":"volBen");
  b.innerHTML = `<svg viewBox="20 8 100 100" aria-hidden="true">${K.postava(kto).replace('class="kruh"','class="kruh" display="none"')}</svg>${POSTAVY[kto].meno}`;
  b.addEventListener("click", () => zacni(kto));
}
function zacni(kto){
  NAST.kamarat = kto; ulozNast();
  $("start").hidden = true;
  for(const id in MIEST) MIEST[id].uvod = false;
  obnovMiestnost();
  vstup();
}
$("btnZmen").addEventListener("click", () => { stichni(); skryBubliny(); $("start").hidden = false; $("info").open = false; window.scrollTo(0,0); });

/* ---------------- nastavenia pre rodiča ---------------- */
function obnovTlacidla(){
  document.querySelectorAll("[data-tempo]").forEach(b=>b.setAttribute("aria-pressed", String(+b.dataset.tempo===NAST.tempo)));
  document.querySelectorAll("[data-rola]").forEach(b=>b.setAttribute("aria-pressed", String((b.dataset.rola==="1")===NAST.rola)));
}
document.querySelectorAll("[data-tempo]").forEach(b=>b.addEventListener("click", ()=>{ NAST.tempo = +b.dataset.tempo; ulozNast(); obnovTlacidla(); }));
document.querySelectorAll("[data-rola]").forEach(b=>b.addEventListener("click", ()=>{ NAST.rola = b.dataset.rola==="1"; ulozNast(); obnovTlacidla(); }));
obnovTlacidla();
obnovMiestnost();
otEl.hidden = true;
/* svet sa posúva plynulo až po prvom vykreslení (pri otvorení s #trieda bez posunu) */
requestAnimationFrame(() => requestAnimationFrame(() => svet.classList.add("plynule")));
/* štart sa ukáže vždy (prvý ťuk zároveň odomkne hlas na iPade) */
NAST.kamarat = null;
})();
