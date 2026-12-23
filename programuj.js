/* Programko s Botom – stránka hry: výber levelu a miestnosti, bloky (ťahanie, ťuk), mapa a animácia Bota.
   Pravidlá a beh programu sú v programuj-jadro.js, levely v programuj-levely.js, kresby v programuj-kresby.js. */
(function(){
"use strict";
const J = window.BV_JADRO, K = window.BV_KRESBY, LEVELY = window.BV_MIESTNOSTI, SVETY = window.BV_LEVELY, TK = window.TK_KRESBY, EN = window.BV_EN || {levely:{}, miestnosti:{}};
const S = K.S, V = K.V, NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const cakaj = ms => new Promise(r => setTimeout(r, ms));
const DX = J.DX, DY = J.DY;

/* ---------------- nastavenia a postup (len v prehliadači) ---------------- */
function nacitaj(k){ try { return JSON.parse(localStorage.getItem(k)) || null; } catch(e){ return null; } }
function uloz(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
const nast = Object.assign({zobraz:"ikony", tempo:"bezne", hlas:"1", zvuk:"1", jazyk:"sk", ruky:"level", mat:"10", vyprava:1}, nacitaj("bv-nastavenia"));
let postup = nacitaj("bv-postup") || {};
const TEMPO = {pomaly:400, bezne:230, rychlo:130};
const T = () => TEMPO[nast.tempo] || 230;

/* ---------------- jazyk hry: slovenčina alebo jednoduchá angličtina ---------------- */
const en = () => nast.jazyk === "en";
const VECI_EN = {diamant:["diamond", "diamonds"], jablko:["apple", "apples"], krystal:["crystal", "crystals"], minca:["coin", "coins"], smaragd:["emerald", "emeralds"], hviezda:["star", "stars"]};
const tvarVeci = (vec, n) => en() ? (VECI_EN[vec] || VECI_EN.diamant)[n === 1 ? 0 : 1] : K.tvarVeci(vec, n);
const nazovSveta = sv => en() && EN.levely[sv.id] ? EN.levely[sv.id].nazov : sv.nazov;
const popisSveta = sv => en() && EN.levely[sv.id] ? EN.levely[sv.id].popis : sv.popis;
const txM = (L, k) => {
  const r = J.pripravLevel(L, nast.mat);
  let s = en() && EN.miestnosti[L.id] && EN.miestnosti[L.id][k] || (en() && k === "tip" ? "" : r[k]);
  if (typeof s === "string" && r){
    const b = Number(r.brana || 0), sb = Number(r.startBatoh || 0);
    s = s.replace(/\{brana\}/g, String(b)).replace(/\{batoh\}/g, String(sb)).replace(/\{rozdiel\}/g, String(Math.max(0, b - sb)));
  }
  return s;
};
const NARAZ_EN = {strom:"a tree", kamen:"a stone", plot:"the fence", snehuliak:"a snowman", okraj:"the edge of the map"};
const PREKAZKA_EN = {luka:"a bush", otocky:"a bush", vzory:"a bush", les:"a tree", bana:"a rock", sneh:"the ice", hrad:"the castle wall", sad:"an apple tree", hory:"a rock", ostrov:"a palm tree", most:"a bridge pillar", hmla:"the wall", vahy:"a rock"};
const TX = {
  sk: {
    miestnosti: (h, n) => `${h} z ${n} miestností`, miestnost: "miestnosť", hotova: ", hotová", z: "z",
    blokov: n => `${n} blokov`, zMax: (n, m) => `<b>${n}</b> z ${m} blokov`,
    hadanka: "Hádanka", hadankaText: "Program sa nedá meniť. Prečítaj ho a ťukni na mape na políčko, kde Bot skončí. Potom stlač Spusti.",
    bloky: "Bloky", kos: "Pusti sem a blok zmizne", kolko: "Koľkokrát", zmen: "Zmeniť", kolkoOkno: "Koľkokrát opakovať", smerOkno: "Vyber smer",
    podmOkno: "Kedy vykonať?", untilOkno: "Dokiaľ opakovať?", opOkno: "Vyber porovnanie", cisloOkno: "Vyber číslo",
    vyprava1: "1. výprava · Základy", vyprava1Pop: "10 levelov · kroky, otočky, repeat",
    vyprava2: "2. výprava · Hviezdna loď", vyprava2Pop: "príbeh, podmienky if a matematika",
    lodNadpis: "Oprav Botovu Hviezdnu loď!",
    lodPopis: "Hviezdna loď núdzovo pristála. Za každý dokončený level nájde Bot jeden stratený diel a loď sa postupne rozsvieti.",
    lodCasti: (h, n) => `Opravené ${h} zo ${n} dielov lode`,
    coskoro: "Pripravujeme",
    branaMalo: (b, c) => `<b>Brána je zamknutá!</b> Potrebuje presne <b>${c}</b>, ale v batohu máš len <b>${b}</b>. Chýba ešte <b>${c - b}</b>.`,
    branaMaloH: (b, c) => `Brána potrebuje ${c}, v batohu máš len ${b}. Chýba ešte ${c - b}.`,
    branaVela: (b, c) => `<b>Brána je zamknutá!</b> Chce presne <b>${c}</b>, ale v batohu máš už <b>${b}</b> – to je o <b>${b - c}</b> priveľa.`,
    branaVelaH: (b, c) => `Brána chce presne ${c}, v batohu máš už ${b}. To je o ${b - c} priveľa.`,
    branaOtvorena: "OTVORENÉ!",
    neciel: "<b>Program skončil, ale Bot ešte nedošiel k vlajke 🏁.</b> Skús pridať kroky alebo použiť repeat until.",
    necielH: "Bot ešte nedošiel k vlajke.",
    podmSlova: {gem:"hviezda tu", water:"voda vpredu", wall:"stena vpredu", goal:"cieľ 🏁", pile:"kôpka"},
    clap: "Čľap!", splech: "Špľach!", bum: "Bum!", fuj: "Fuj!",
    inde: `<b>Bot skončil inde.</b> Pozri sa na program ešte raz. Ťukni na iné políčko a skús znova.`, indeH: "Bot skončil inde. Skús znova.",
    znova: "Skúsiť znova",
    vysoko: `<b>Bum!</b> Cez takú vysokú prekážku Bot nepreskočí. Preskočiť sa dá voda, plot a malý kameň.`,
    naraz: kam => `<b>Bum!</b> Bot narazil ${kam}. Červený blok ukazuje, kde sa to stalo.`, narazH: "Bum! Bot narazil. Skús to opraviť.",
    voda: `<b>Špľach!</b> Bot spadol do vody. Vylovíme ho, skús inú cestu.`, vodaH: "Špľach! Bot spadol do vody.",
    prazdne: vec => `<b>Tu nič nie je.</b> Collect zoberie ${vec}, len keď na ňom Bot stojí. Na kôpke zoberie vždy len jeden kus.`, prazdneH: "Tu nič nie je.",
    jed: `<b>Fuj, muchotrávka!</b> Tá je jedovatá, tú nezbieraj. Po muchotrávke sa dá prejsť, len na nej nedávaj collect.`, jedH: "Fuj, muchotrávka! Tú nezbieraj.",
    zostali: (n, tv) => `<b>Program skončil.</b> Ale ${n === 1 ? `ostal ešte 1 kus` : `ostalo ešte ${n} ${tv}`}. Pozri aj na čísla na kôpkach.`, zostaliH: "Ešte tu niečo ostalo.",
    dlho: `<b>Bot sa unavil.</b> Program je príliš dlhý.`, dlhoH: "Bot sa unavil.",
    tipNapoveda: "Nevieš ďalej? Ťukni hore na Nápovedu.",
    /* level Vľavo, vpravo: cvičenie otočiek (druh otoc) a pomôcky left/right */
    otocNadpis: "Kam sa Bot pozrie?",
    otocText: "Bot urobí, čo je v programe. Ťukni na políčko, kam sa bude pozerať. Pomôžu ti Botove ruky:",
    otazka: (smery, pohyb) => `Bot sa otočí ${smery.map(o => o === "left" ? "doľava" : "doprava").join(" a potom ")}${pohyb ? " a urobí krok. Kam pôjde?" : ". Kam sa bude pozerať?"}`,
    otocDobre: ["Áno!", "Správne!", "Presne tak!", "Super!"],
    otocInam: "<b>Bot sa pozrel inam.</b>", otocInamH: "Bot sa pozrel inam.",
    pohlady: ["Bot sa pozerá hore, rovnako ako ty. Jeho left je aj tvoja ľavá strana.",
      "Bot sa pozerá doprava. Jeho left ruka (modrá) je hore, right ruka (oranžová) dole.",
      "Bot sa pozerá na teba, preto je to naopak: jeho left ruka (modrá) je na tvojej pravej strane, right ruka (oranžová) na tvojej ľavej.",
      "Bot sa pozerá doľava. Jeho left ruka (modrá) je dole, right ruka (oranžová) hore."],
    pravidlo: "Turn left otočí Bota k modrej ruke, turn right k oranžovej.",
    dveOtocky: "Sú tu dva bloky turn: Bot sa otočí dvakrát, jeden po druhom.",
    znackyZapnute: "Pri Botovi sa ukázali značky left a right. Pomôžu ti.",
    otocZnacky: "Pozri na farebné značky pri Botovi: modrá je left, oranžová je right.",
    otocRiesenie: "Správne políčko má žltý rámik. Ťukni naň.",
    kolOtoc: (k, n) => `Kolo ${k} z ${n}`, rukyTl: "Ukázať alebo skryť značky left a right pri Botovi",
    /* miestnosti so vzorom (vzor:true): kolá opakovania a východzia poloha */
    kolo: n => `${n}. kolo`, start: "štart",
    vzorDoRepeat: (n, tv) => `<b>Pozri: Bot sa teraz pozerá rovnako ako na štarte</b> (priesvitný Bot). Je zas vo východzej polohe, len o kúsok ďalej. Preto sa celý program môže zopakovať. ${ostava(n, tv)}: daj celý program do repeat.`,
    vzorDoRepeatH: "Bot sa pozerá rovnako ako na štarte. Celý program sa môže zopakovať. Daj ho do repeat.",
    vzorViac: (n, tv) => `<b>Každé kolo skončilo tak, ako začalo.</b> Bot môže ísť ešte ďalšie kolá. ${ostava(n, tv)}: zvýš číslo v repeat.`,
    vzorViacH: "Každé kolo skončilo dobre. Zvýš číslo v repeat.",
    kolaInak: n => `Pozri na farebné políčka kôl: v ${n}. kole sa Bot na začiatku pozeral inam než v 1. kole (oranžová). Na konci kola sa musí Bot pozerať tak ako na začiatku kola.`,
    pochvaly: ["Výborne!", "Super, Bot to zvládol!", "Paráda!", "Si programátor!"],
    celyLevel: n => `Celý level ${n} je hotový!`, hotovo: (h, c, n) => `Hotovo ${h} z ${c} miestností v leveli ${n}.`,
    dalsiLevel: "Ďalší level", dalsiaMiestnost: "Ďalšia miestnosť", levely: "Levely",
    rady: {
      postav: "Pozri, kam sa Bot pozerá, ukazuje to biela šípka. Turn left a turn right sú z pohľadu Bota. Program môžeš púšťať po jednom bloku tlačidlom Krok.",
      kompas: "Pozri na ružicu v rohu mapy: N je hore, S dole, E vpravo, W vľavo. Pri move north nezáleží, kam sa Bot pozerá.",
      oprav: "Pusti program tlačidlom Krok. Blok, pri ktorom sa to pokazí, sa zafarbí na červeno. Chyba býva v ňom alebo tesne pred ním.",
      dokonci: "Najprv pusti hotový začiatok. Kde Bot zastal? Odtiaľ pokračuj ďalšími blokmi.",
      kam: "Prst daj na Bota a choď s ním po programe políčko po políčku. Pri turn sa otoč s ním."
    },
    radaOtocky: "Turn left otočí Bota k modrej ruke, turn right k oranžovej. Pusti program tlačidlom Krok a pri každom turn sa pozri, ktorú ruku Bot zdvihne.",
    rada: "Rada:", riesenie: "Riešenie:", riesenieKam: "Bot skončí na políčku so žltým rámikom.",
    zacni: "Začni takto:", zacniH: "Začiatok programu je napísaný v nápovede.",
    celeRies: "Celé riešenie:", celeRiesH: "Celé riešenie je napísané v nápovede.", vloz: "Vložiť do programu", viac: "Ešte viac pomôcť",
    naozajVymaz: "Naozaj vymazať?",
    html: {levelyTl: "← Levely", napoveda: "Nápoveda", spusti: "Spusti", krok: "Krok", naStart: "Na štart", program: "Program", povodny: "Pôvodný program", vymaz: "Vymazať",
      tag: "Programovanie", h1: "Programko s Botom", citaj: "Prečítať zadanie", mapa: "Mapa miestnosti s Botom", zasoba: "Zásoba blokov", vyber: "Výber levelu"}
  },
  en: {
    miestnosti: (h, n) => `${h} of ${n} rooms`, miestnost: "room", hotova: ", done", z: "of",
    blokov: n => `${n} blocks`, zMax: (n, m) => `<b>${n}</b> of ${m} blocks`,
    hadanka: "Puzzle", hadankaText: "You can't change this program. Read it and tap the square where Bot stops. Then press Run.",
    bloky: "Blocks", kos: "Drop a block here to delete it", kolko: "How many times", zmen: "Change", kolkoOkno: "How many times?", smerOkno: "Choose a direction",
    podmOkno: "When to do it?", untilOkno: "Repeat until what?", opOkno: "Choose a sign", cisloOkno: "Choose a number",
    vyprava1: "Quest 1 · Basics", vyprava1Pop: "10 levels · steps, turns, repeat",
    vyprava2: "Quest 2 · Starship", vyprava2Pop: "story, if conditions and maths",
    lodNadpis: "Fix Bot's Starship!",
    lodPopis: "Bot's Starship made an emergency landing. Each finished level finds one missing part and lights up the ship.",
    lodCasti: (h, n) => `${h} of ${n} ship parts fixed`,
    coskoro: "Coming soon",
    branaMalo: (b, c) => `<b>The gate is locked!</b> It needs <b>${c}</b>, but your backpack has only <b>${b}</b>. You need <b>${c - b}</b> more.`,
    branaMaloH: (b, c) => `The gate needs ${c}, you have only ${b}. You need ${c - b} more.`,
    branaVela: (b, c) => `<b>The gate is locked!</b> It needs <b>${c}</b>, but your backpack has <b>${b}</b> – that is <b>${b - c}</b> too many.`,
    branaVelaH: (b, c) => `The gate needs ${c}, you have ${b}. That is ${b - c} too many.`,
    branaOtvorena: "OPEN!",
    neciel: "<b>The program ended, but Bot did not reach the flag 🏁 yet.</b> Try more steps or repeat until.",
    necielH: "Bot did not reach the flag yet.",
    podmSlova: {gem:"star here", water:"water ahead", wall:"wall ahead", goal:"goal 🏁", pile:"pile"},
    clap: "Squelch!", splech: "Splash!", bum: "Bump!", fuj: "Yuck!",
    inde: `<b>Bot stopped somewhere else.</b> Look at the program again. Tap a different square and try again.`, indeH: "Bot stopped somewhere else. Try again.",
    znova: "Try again",
    vysoko: `<b>Bump!</b> Bot can't jump over something so tall. Bot can jump over water, a fence or a small stone.`,
    naraz: kam => `<b>Bump!</b> Bot bumped into ${kam}. The red block shows where it happened.`, narazH: "Bump! Bot bumped into something. Try to fix it.",
    voda: `<b>Splash!</b> Bot fell into the water. We'll get Bot out. Try a different way.`, vodaH: "Splash! Bot fell into the water.",
    prazdne: vec => `<b>There is nothing here.</b> Collect takes the ${vec} only when Bot stands on it. Collect takes one from a pile.`, prazdneH: "There is nothing here.",
    jed: `<b>Yuck, a toadstool!</b> It's poisonous. Don't collect it. Bot can walk over it, but don't use collect there.`, jedH: "Yuck, a toadstool! Don't collect it.",
    zostali: (n, tv) => `<b>The program ended.</b> But there ${n === 1 ? "is still 1 left" : `are still ${n} ${tv} left`}. Look at the numbers on the piles.`, zostaliH: "Something is still here.",
    dlho: `<b>Bot is tired.</b> The program is too long.`, dlhoH: "Bot is tired.",
    tipNapoveda: "Stuck? Tap Help at the top.",
    otocNadpis: "Where will Bot look?",
    otocText: "Bot does what is in the program. Tap the square where Bot will look. Bot's hands will help you:",
    otazka: (smery, pohyb) => `Bot turns ${smery.join(" and then ")}${pohyb ? " and takes a step. Where will Bot go?" : ". Where will Bot look?"}`,
    otocDobre: ["Yes!", "That's right!", "Exactly!", "Great!"],
    otocInam: "<b>Bot looked a different way.</b>", otocInamH: "Bot looked a different way.",
    pohlady: ["Bot looks up, the same way as you. Bot's left is your left too.",
      "Bot looks right. Bot's left hand (blue) is up, and the right hand (orange) is down.",
      "Bot looks at you, so it's the other way round: Bot's left hand (blue) is on your right side, and the right hand (orange) is on your left side.",
      "Bot looks left. Bot's left hand (blue) is down, and the right hand (orange) is up."],
    pravidlo: "Turn left turns Bot to the blue hand. Turn right turns Bot to the orange hand.",
    dveOtocky: "There are two turn blocks: Bot turns two times, one after the other.",
    znackyZapnute: "Now you can see the left and right signs next to Bot. They will help you.",
    otocZnacky: "Look at the coloured signs next to Bot: blue is left, orange is right.",
    otocRiesenie: "The right square has a yellow frame. Tap it.",
    kolOtoc: (k, n) => `Round ${k} of ${n}`, rukyTl: "Show or hide the left and right signs next to Bot",
    kolo: n => `Round ${n}`, start: "start",
    vzorDoRepeat: (n, tv) => `<b>Look: Bot now looks the same way as at the start</b> (the see-through Bot). Bot is in the start position again, just a bit further on. So the whole program can repeat. There ${n === 1 ? "is" : "are"} still ${n} ${tv} left: put the whole program inside repeat.`,
    vzorDoRepeatH: "Bot looks the same way as at the start. The whole program can repeat. Put it inside repeat.",
    vzorViac: (n, tv) => `<b>Every round ended the way it started.</b> Bot can do more rounds. There ${n === 1 ? "is" : "are"} still ${n} ${tv} left: make the number in repeat bigger.`,
    vzorViacH: "Every round ended well. Make the number in repeat bigger.",
    kolaInak: n => `Look at the coloured squares of the rounds: at the start of round ${n}, Bot looked a different way than in round 1 (orange). At the end of a round, Bot must look the same way as at the start of the round.`,
    pochvaly: ["Well done!", "Great, Bot did it!", "Awesome!", "You are a coder!"],
    celyLevel: n => `The whole ${n} level is done!`, hotovo: (h, c, n) => `${h} of ${c} rooms done in ${n}.`,
    dalsiLevel: "Next level", dalsiaMiestnost: "Next room", levely: "Levels",
    rady: {
      postav: "Look where Bot is looking. The white arrow shows it. Turn left and turn right are from Bot's view. Press Step to run one block at a time.",
      kompas: "Look at the compass in the corner. N is up, S is down, E is right, W is left. With move north, it doesn't matter where Bot is looking.",
      oprav: "Run the program with Step. The block where it goes wrong turns red. The mistake is in that block or just before it.",
      dokonci: "First run the start of the program. Where did Bot stop? Go on from there with more blocks.",
      kam: "Put your finger on Bot. Follow the program one square at a time. At turn, turn with Bot."
    },
    radaOtocky: "Turn left turns Bot to the blue hand. Turn right turns Bot to the orange hand. Run the program with Step. At every turn, look which hand Bot puts up.",
    rada: "Tip:", riesenie: "Answer:", riesenieKam: "Bot stops on the square with the yellow frame.",
    zacni: "Start like this:", zacniH: "The start of the program is in the help box.",
    celeRies: "Whole answer:", celeRiesH: "The whole answer is in the help box.", vloz: "Put it in the program", viac: "More help",
    naozajVymaz: "Delete everything?",
    html: {levelyTl: "← Levels", napoveda: "Help", spusti: "Run", krok: "Step", naStart: "Reset", program: "Program", povodny: "First program", vymaz: "Delete",
      tag: "Coding", h1: "Programko with Bot", citaj: "Read the task", mapa: "Room map with Bot", zasoba: "Blocks to use", vyber: "Choose a level"}
  }
};
const tx = k => TX[en() ? "en" : "sk"][k];
const ostava = (n, tv) => `${n >= 2 && n <= 4 ? "Ostávajú" : "Ostáva"} ešte ${n} ${tv}`;

/* ---------------- zvuky (krátke tóny, nič sa nesťahuje) ---------------- */
let ac = null;
function ton(f, dlzka, typ = "sine", hlas = .18, kedy = 0, f2){
  if (nast.zvuk !== "1") return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = ac.currentTime + kedy, o = ac.createOscillator(), g = ac.createGain();
    o.type = typ; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dlzka);
    g.gain.setValueAtTime(hlas, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + dlzka);
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dlzka + .02);
  } catch(e){}
}
function sum(dlzka, hlas = .25){
  if (nast.zvuk !== "1") return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const n = Math.floor(ac.sampleRate * dlzka), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = "lowpass"; f.frequency.value = 1400; g.gain.value = hlas;
    src.buffer = buf; src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
  } catch(e){}
}
const ZVUK = {
  krok: () => ton(320, .06, "square", .05),
  otoc: () => ton(520, .08, "triangle", .08, 0, 700),
  cink: () => { ton(1320, .18, "sine", .16); ton(1760, .28, "sine", .14, .08); },
  bum: () => { ton(140, .3, "square", .2, 0, 60); sum(.15, .2); },
  splech: () => { sum(.5, .3); ton(600, .3, "sine", .08, 0, 200); },
  nic: () => { ton(400, .14, "triangle", .12); ton(300, .2, "triangle", .12, .14); },
  vyhra: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, .22, "triangle", .14, i * .11)),
  pridaj: () => ton(660, .05, "sine", .08),
  skok: () => ton(300, .3, "square", .06, 0, 900),
  fuj: () => { ton(260, .25, "sawtooth", .08, 0, 140); ton(200, .3, "sawtooth", .06, .2, 110); },
  zmaz: () => ton(220, .12, "sine", .1, 0, 120)
};

/* ---------------- hlas: slovenský alebo anglický hlas zariadenia ---------------- */
let hlasSk = null, hlasEn = null;
function vyberHlas(){
  if (!("speechSynthesis" in window)) return;
  const v = speechSynthesis.getVoices();
  hlasSk = v.find(h => /^sk(-|_|$)/i.test(h.lang)) || null;
  /* anglický: najprv známe hlasy počítača (Microsoft, Google), inak len jazyk a predvolený hlas zariadenia */
  const anj = v.filter(h => /^en(-|_|$)/i.test(h.lang));
  hlasEn = anj.find(h => /^en[-_]GB/i.test(h.lang) && /Microsoft|Google/i.test(h.name)) || anj.find(h => /Microsoft|Google/i.test(h.name)) || null;
  const maEn = anj.length > 0;
  $("hlasInfo").textContent = !v.length ? "" : en()
    ? (maEn ? "Anglický hlas: " + (hlasEn ? hlasEn.name : "predvolený hlas zariadenia") + "." : "V tomto zariadení chýba anglický hlas, zadanie si prečítajte spolu.")
    : (hlasSk ? "Hlas: " + hlasSk.name + "." : "V tomto zariadení chýba slovenský hlas, zadanie si prečítajte spolu.");
}
if ("speechSynthesis" in window){ vyberHlas(); try { speechSynthesis.addEventListener("voiceschanged", vyberHlas); } catch(e){} }
const CISLA_SK = ["nula","jeden","dva","tri","štyri","päť","šesť","sedem","osem","deväť","desať",
  "jedenásť","dvanásť","trinásť","štrnásť","pätnásť","šestnásť","sedemnásť","osemnásť","devätnásť"];
const DESIATKY_SK = ["","","dvadsať","tridsať","štyridsať","päťdesiat","šesťdesiat","sedemdesiat","osemdesiat","deväťdesiat"];
const STOVKY_SK = ["","sto","dvesto","tristo","štyristo","päťsto","šesťsto","sedemsto","osemsto","deväťsto"];
function cisloSlovomSk(n){
  n = Number(n);
  if (!Number.isInteger(n) || n < 0 || n > 999) return String(n);
  if (n < 20) return CISLA_SK[n];
  const st = Math.floor(n / 100), zv = n % 100, d = Math.floor(zv / 10), j = zv % 10;
  return STOVKY_SK[st] + (zv < 20 ? (zv ? CISLA_SK[zv] : "") : DESIATKY_SK[d] + (j ? CISLA_SK[j] : ""));
}
function upravPreHlas(text){
  let s = String(text || "").replace(/[🏁🎒]/g, "").replace(/\s*→\s*/g, ", ");
  if (en()){
    return s
      .replace(/(^|\s)>(?=\s|[.,!?]|$)/g, "$1greater than")
      .replace(/(^|\s)<(?=\s|[.,!?]|$)/g, "$1less than")
      .replace(/(^|\s)=(?=\s|[.,!?]|$)/g, "$1equals");
  }
  return s
    .replace(/\s+>\s+(?=\d)/g, " väčšie ako ")
    .replace(/\s+<\s+(?=\d)/g, " menšie ako ")
    .replace(/(^|\s)>(?=\s|[.,!?]|$)/g, "$1väčšie")
    .replace(/(^|\s)<(?=\s|[.,!?]|$)/g, "$1menšie")
    .replace(/(^|\s)=(?=\s|[.,!?]|$)/g, "$1rovná sa")
    /* slovenský TTS číta „9.“ na konci vety ako radovú číslovku („deviatej“); základnú číslovku pred bodkou prevedieme na slovo,
       ale skutočné radové číslovky („1. kolo“, „2. a 3. kolo“), za ktorými ide malé písmeno, necháme nedotknuté */
    .replace(/\b(\d{1,3})\.(?=[)"»“]?(?:\s+[A-ZÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ]|\s*$))/g, (_, c) => cisloSlovomSk(c) + ".");
}
function povedz(text){
  if (nast.hlas !== "1" || !("speechSynthesis" in window)) return;
  try {
    speechSynthesis.cancel();
    if (!hlasSk && !hlasEn) vyberHlas();
    const u = new SpeechSynthesisUtterance(upravPreHlas(text));
    if (en()){
      if (hlasEn){ u.voice = hlasEn; u.lang = hlasEn.lang; } else u.lang = "en-GB";
      u.rate = .9;
    } else {
      if (!hlasSk) return;
      u.voice = hlasSk; u.lang = hlasSk.lang; u.rate = .95;
    }
    speechSynthesis.speak(u);
  } catch(e){}
}
/* statické texty stránky podľa jazyka */
function prelozStranku(){
  const h = tx("html");
  document.documentElement.lang = en() ? "en" : "sk";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = h[e.dataset.t]; });
  document.querySelectorAll("[data-t-aria]").forEach(e => e.setAttribute("aria-label", h[e.dataset.tAria]));
  if (!$("btnVymaz").dataset.istota) $("btnVymaz").textContent = h.vymaz;
  $("btnRuky").setAttribute("aria-label", tx("rukyTl"));
}

/* ---------------- ikony blokov ---------------- */
function kompasIk(uhol){
  return `<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" opacity=".6"/><g transform="rotate(${uhol} 12 12)"><path d="M12 3 L17 11 H13.6 V18 H10.4 V11 H7 Z" fill="currentColor"/></g>`;
}
const IKONY = {
  forward: `<path d="M12 3 L19 11 H14.5 V21 H9.5 V11 H5 Z" fill="currentColor"/>`,
  backward: `<path d="M12 21 L19 13 H14.5 V3 H9.5 V13 H5 Z" fill="currentColor"/>`,
  left: `<path d="M19 20 V12 A5 5 0 0 0 14 7 H9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M10 2 L3.5 7 L10 12 Z" fill="currentColor"/>`,
  right: `<path d="M5 20 V12 A5 5 0 0 1 10 7 H15" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M14 2 L20.5 7 L14 12 Z" fill="currentColor"/>`,
  collect: `<path d="M4 9 L8 4 H16 L20 9 L12 20 Z" fill="currentColor"/><path d="M4 9 H20 M8 4 L10 9 L12 20 M16 4 L14 9 L12 20" stroke="rgba(0,0,0,.28)" stroke-width="1.4" fill="none"/>`,
  repeat: `<path d="M5 11 V9.5 A3.5 3.5 0 0 1 8.5 6 H17" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M16 2 L21 6 L16 10 Z" fill="currentColor"/><path d="M19 13 V14.5 A3.5 3.5 0 0 1 15.5 18 H7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M8 14 L3 18 L8 22 Z" fill="currentColor"/>`,
  start: `<path d="M7 4.5 L19 12 L7 19.5 Z" fill="currentColor"/>`,
  jump: `<path d="M3 19 Q12 -2 20 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M15.5 14 L21 19.5 L22.5 12 Z" fill="currentColor"/><rect x="2" y="20" width="20" height="2.5" rx="1" fill="currentColor" opacity=".55"/>`,
  collectAll: `<path d="M3 10 L7 5 H17 L21 10 L12 21 Z" fill="currentColor"/><circle cx="18.5" cy="6.5" r="4.5" fill="#fff"/><path d="M16.5 6.5 H20.5 M18.5 4.5 V8.5" stroke="#B56507" stroke-width="2" stroke-linecap="round"/>`,
  until: `<path d="M4 12 V9 A3.5 3.5 0 0 1 7.5 5.5 H14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12.5 2.5 L17 5.5 L12.5 8.5 Z" fill="currentColor"/><path d="M19 14 V15 A3.5 3.5 0 0 1 15.5 18.5 H7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M8.5 15 L4 18.5 L8.5 22 Z" fill="currentColor"/><rect x="17.5" y="4" width="2.4" height="9" fill="currentColor"/><path d="M19.5 4 H23.5 L22 6.5 L23.5 9 H19.5 Z" fill="currentColor"/>`,
  if: `<path d="M12 2.5 L21.5 12 L12 21.5 L2.5 12 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M9.6 9.6 A2.4 2.4 0 1 1 13.5 11.5 C12.5 12.1 12 12.6 12 13.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.2" fill="currentColor"/>`,
  gem: `<path d="M12 3 L14.8 8.8 L21 9.5 L16.3 13.8 L17.6 20 L12 16.8 L6.4 20 L7.7 13.8 L3 9.5 L9.2 8.8 Z" fill="currentColor"/>`,
  water: `<path d="M12 3 C12 3 5.5 10.5 5.5 14.5 A6.5 6.5 0 0 0 18.5 14.5 C18.5 10.5 12 3 12 3 Z" fill="currentColor"/>`,
  wall: `<rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M3 10 H21 M3 15 H21 M10 4 V10 M16 10 V15 M9 15 V20" stroke="currentColor" stroke-width="2"/>`,
  goal: `<rect x="5" y="3" width="2.6" height="18" rx="1" fill="currentColor"/><path d="M7.6 4 H20 L17 9 L20 14 H7.6 Z" fill="currentColor"/>`,
  north: kompasIk(0), east: kompasIk(90), south: kompasIk(180), west: kompasIk(270)
};
const ik = (k) => IKONY[k] ? `<svg class="bv-ik" viewBox="0 0 24 24" aria-hidden="true">${IKONY[k]}</svg>` : "";
const VOLBY = J.VOLBY;
const NOVY = {
  move:() => ({t:"move", o:"forward"}),
  kompas:() => ({t:"move", o:"north"}),
  turn:() => ({t:"turn", o:"left"}),
  collect:() => ({t:"collect"}),
  collectAll:() => ({t:"collect", o:"all"}),
  jump:() => ({t:"jump"}),
  repeat:() => ({t:"repeat", n:3, telo:[]}),
  until:() => ({t:"until", p:"goal", telo:[]}),
  if:() => ({t:"if", p:"gem", telo:[]}),
  ifelse:() => ({t:"if", p:"water", telo:[], inak:[]}),
  ifCislo:() => { const pr = aktL() && aktL().prahy; return {t:"if", p:"pile", op:">", n: pr ? pr[Math.min(2, pr.length - 1)] : 3, telo:[]}; }
};

/* ---------------- stav ---------------- */
const st = {level:null, prog:[], vysl:null, idx:0, bezi:false, stop:false, pokusy:0, vybrany:null, tip:null, odhad:null, nazbierane:0, batoh:0, branaOtvorena:true, zablateny:false, bot:null};
/* level Vľavo, vpravo (pomoc:true v BV_LEVELY): farebné ruky Bota a značky left/right; ruky aj v iných leveloch podľa nastavenia */
const svetPomoc = L => !!(L && (SVETY.find(s => s.id === L.level) || {}).pomoc);
const rukyFarebne = () => !!st.level && (svetPomoc(st.level) || nast.ruky === "vzdy");
const lenCitaj = L => !!L && (L.druh === "kam" || L.druh === "otoc");
/* pri cvičení otočiek má každé kolo vlastný smer Bota; pri matematických miestnostiach prepne čísla Do 10 / Do 100 */
const aktL = () => J.pripravLevel(st.kolaL || st.level, nast.mat);
const levelIdx = id => LEVELY.findIndex(l => l.id === id);

/* ================= VÝBER LEVELU ================= */
const PRIPRAVUJEME_V2 = [
  {id:"brany", n:4, sk:{nazov:"Dve brány", popis:"spínače a logika A"}, en:{nazov:"Two Gates", popis:"switches and AND logic"}},
  {id:"triky", n:5, sk:{nazov:"Dielňa trikov", popis:"vlastný príkaz (funkcia)"}, en:{nazov:"Trick Workshop", popis:"your own command (function)"}},
  {id:"rampa", n:6, sk:{nazov:"Štartovacia rampa", popis:"počítadlo a špirála"}, en:{nazov:"Launch Pad", popis:"counter and spiral"}}
];
function vykresliVyber(){
  const v = $("vyber"); v.innerHTML = "";
  const vyp = Number(nast.vyprava) === 2 ? 2 : 1;
  /* prepínač 1. výprava (Základy) / 2. výprava (Hviezdna loď) */
  const prep = document.createElement("div"); prep.className = "bv-vypravy"; prep.setAttribute("role", "group");
  prep.innerHTML = `
    <button type="button" class="bv-vyp-btn" data-vyp="1" aria-pressed="${vyp === 1}"><span class="bv-vyp-ik" aria-hidden="true">🧭</span><span><b>${tx("vyprava1")}</b><small>${tx("vyprava1Pop")}</small></span></button>
    <button type="button" class="bv-vyp-btn" data-vyp="2" aria-pressed="${vyp === 2}"><span class="bv-vyp-ik" aria-hidden="true">🚀</span><span><b>${tx("vyprava2")}</b><small>${tx("vyprava2Pop")}</small></span></button>`;
  prep.querySelectorAll("[data-vyp]").forEach(b => b.addEventListener("click", () => {
    nast.vyprava = Number(b.dataset.vyp); ulozNast(); vykresliVyber();
  }));
  v.append(prep);

  const svetyVyp = SVETY.filter(sv => (sv.vyprava || 1) === vyp);
  if (vyp === 2){
    const hotoveSvety = {};
    let pocHot = 0;
    svetyVyp.forEach(sv => {
      const lv = LEVELY.filter(l => l.level === sv.id);
      if (lv.length && lv.every(l => postup[l.id])){ hotoveSvety[sv.id] = true; pocHot++; }
    });
    const ban = document.createElement("div"); ban.className = "bv-lod-banner";
    ban.innerHTML = `<div class="bv-lod-txt"><h2>🚀 ${tx("lodNadpis")}</h2><p>${tx("lodPopis")}</p></div>
      <div class="bv-lod-obrazok">${K.lod(hotoveSvety)}<span>${tx("lodCasti")(pocHot, 6)}</span></div>`;
    v.append(ban);
  }

  const lvVyp = LEVELY.filter(l => svetyVyp.some(sv => sv.id === l.level));
  const dalsi = lvVyp.find(l => !postup[l.id]);
  svetyVyp.forEach((sv, si) => {
    const lv = LEVELY.filter(l => l.level === sv.id);
    if (!lv.length) return;
    const hotove = lv.filter(l => postup[l.id]).length;
    const k = document.createElement("div"); k.className = "bv-svet " + sv.id + (hotove === lv.length ? " cely" : "");
    k.innerHTML = `<div class="bv-svet-ik">${K.ikonaSveta(sv.id, sv.vec)}</div><div class="bv-svet-txt"><span class="bv-svet-cislo">Level ${si + 1}</span><h2>${nazovSveta(sv)}</h2><p>${popisSveta(sv)}</p>
      <div class="bv-svet-stav"><span class="bv-pruh"><i style="width:${Math.round(hotove / lv.length * 100)}%"></i></span>${tx("miestnosti")(hotove, lv.length)}</div></div><div class="bv-lvly"></div>`;
    const box = k.querySelector(".bv-lvly");
    lv.forEach((l, i) => {
      const b = document.createElement("a"); b.className = "bv-lv" + (l === dalsi ? " dalsi" : "") + (postup[l.id] ? " hotovy" : "");
      b.href = "#" + l.id;
      b.innerHTML = `<span class="c">${i + 1}</span><span class="h">${postup[l.id] ? FAJKA : DRUH_IK[l.druh || "postav"]}</span><span class="n">${txM(l, "nazov")}</span>`;
      b.setAttribute("aria-label", `Level ${si + 1} ${nazovSveta(sv)}, ${tx("miestnost")} ${i + 1}: ${txM(l, "nazov")}${postup[l.id] ? tx("hotova") : ""}`);
      box.append(b);
    });
    v.append(k);
  });

  if (vyp === 2){
    PRIPRAVUJEME_V2.forEach(c => {
      const t = en() ? c.en : c.sk;
      const k = document.createElement("div"); k.className = "bv-svet coskoro";
      k.innerHTML = `<div class="bv-svet-ik">${K.ikonaSveta("vahy", "hviezda")}</div><div class="bv-svet-txt"><span class="bv-svet-cislo">Level ${c.n}</span><h2>${t.nazov}</h2><p>${t.popis}</p><span class="bv-coskoro-stitok">${tx("coskoro")}</span></div>`;
      v.append(k);
    });
  }
}
const FAJKA = `<svg class="bv-fajka" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* malé znaky druhu úlohy na dlaždici miestnosti */
const DRUH_IK = {
  postav: `<svg class="bv-druh" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="11" height="6" rx="1.5"/><rect x="7" y="11" width="13" height="6" rx="1.5"/><rect x="4" y="18" width="8" height="3" rx="1"/></svg>`,
  oprav: `<svg class="bv-druh" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3.5a5 5 0 0 0-5.6 6.7L3.5 15.6 5 19l3.4 1.5 5.4-5.4a5 5 0 0 0 6.7-5.6l-3 3-3.2-.8-.8-3.2z"/></svg>`,
  dokonci: `<svg class="bv-druh" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="11" height="6" rx="1.5"/><rect x="7" y="12" width="13" height="6" rx="1.5" fill="none" stroke-dasharray="3 2" stroke-width="2"/></svg>`,
  otoc: `<svg class="bv-druh" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6 H6.5 A3.5 3.5 0 0 0 3 9.5 V15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M10 2.5 L14 6 L10 9.5 Z"/><path d="M14 18 H17.5 A3.5 3.5 0 0 0 21 14.5 V9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M14 14.5 L10 18 L14 21.5 Z"/></svg>`,
  kam: `<svg class="bv-druh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 5 6.5 12.5 6.5 12.5S18.5 14 18.5 9A6.5 6.5 0 0 0 12 2.5z"/><circle cx="12" cy="9" r="2.4" fill="#fff"/></svg>`
};

/* ================= OTVORENIE LEVELU ================= */
function otvorLevel(id){
  const L = LEVELY.find(l => l.id === id);
  if (!L){ ukazVyber(); return; }
  zastavBeh();
  st.level = L; st.pokusy = 0; st.vybrany = null; st.odhad = null;
  const sv = SVETY.find(s => s.id === L.level), vyp = sv.vyprava || 1;
  if (nast.vyprava !== vyp){ nast.vyprava = vyp; ulozNast(); }
  const Lr = aktL();
  st.prog = Lr.start ? J.rozober(Lr.start) : [];
  st.kolaL = null; st.kolo = 0; st.otocCaka = false;
  st.sipkyLR = svetPomoc(L) && L.pomoc !== "po-chybe";
  if (L.druh === "otoc") nastavKolo();
  const svetyVyp = SVETY.filter(s => (s.vyprava || 1) === vyp);
  const poradie = LEVELY.filter(l => l.level === L.level).indexOf(L) + 1;
  $("vyber").hidden = true; $("hra").hidden = false;
  document.body.classList.add("v-hre");
  $("lvNazov").textContent = `Level ${svetyVyp.indexOf(sv) + 1} ${nazovSveta(sv)} · ${tx("miestnost")} ${poradie} ${tx("z")} ${LEVELY.filter(l => l.level === L.level).length} · ${txM(L, "nazov")}`;
  $("matPrep").hidden = !L.mat100;
  st.napoveda = 0; $("napoveda").hidden = true; $("napoveda").innerHTML = "";
  $("ulohaText").textContent = txM(L, "uloha");
  $("avatar").innerHTML = TK ? `<svg viewBox="30 12 80 80">${TK.postava(L.kto || "ema").replace('class="kruh"', 'class="kruh" display="none"')}</svg>` : "";
  $("btnPovodny").hidden = !(L.druh === "oprav" || L.druh === "dokonci");
  $("hra").classList.toggle("kam", L.druh === "kam");
  $("hra").classList.toggle("otoc", L.druh === "otoc");
  document.body.dataset.svet = L.level;
  aktualizujRuky();
  vykresliZasobu();
  naStart();
  vykresliProgram();
  povedz(txM(L, "uloha") + (L.druh === "otoc" ? " " + otazka() : ""));
  window.scrollTo({top: 0});
  prisposobPlochu();
}
function ukazVyber(){
  zastavBeh();
  st.level = null;
  $("hra").hidden = true; $("vyber").hidden = false;
  document.body.classList.remove("v-hre", "pomoc-lr");
  $("svg").style.maxHeight = "";
  delete document.body.dataset.svet;
  vykresliVyber();
}
function podlaAdresy(){
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && LEVELY.some(l => l.id === id)) otvorLevel(id); else ukazVyber();
}
window.addEventListener("hashchange", podlaAdresy);

/* ================= MAPA ================= */
let mapa = null;
function el(meno, attr = {}, html = ""){
  const e = document.createElementNS(NS, meno);
  for (const k in attr) e.setAttribute(k, attr[k]);
  if (html) e.innerHTML = html;
  return e;
}
const vecLevelu = L => L.vec || (SVETY.find(s => s.id === L.level) || {}).vec || "diamant";
const pouzivaKompas = L => (L.bloky || []).includes("kompas") || /north|south|east|west/.test(L.start || "");
function vykresliMapu(){
  const L = st.level, m = J.nacitajMapu(aktL()), svet = L.level, sv = K.SVETY[svet], vec = vecLevelu(L);
  mapa = m;
  const svg = $("svg"), W = m.w * S, H = m.h * S + V + 34, N = K.NEBO;
  svg.setAttribute("viewBox", `0 ${-N} ${W} ${H + N}`);
  $("scena").style.background = `linear-gradient(${sv.nebo[0]}, ${sv.nebo[1]} 45%, ${sv.bok} 100%)`;
  svg.innerHTML = K.obloha(svet, m.w);
  const vysoke = p => p.stop === "naraz" && p.druh !== "plot";
  /* zem, voda, blato, kvety, tiene vysokých vecí */
  let zem = "", tiene = "";
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++){
    const p = m.pole[y][x], px = x * S, py = y * S + V;
    if (p.druh === "voda") zem += K.voda(svet, px, py, x, y);
    else { zem += K.zem(svet, px, py, x, y); if (p.druh === "blato") zem += K.blato(px, py); if (p.druh === "kvet") zem += K.kvet(px, py, x, y); }
    if (vysoke(p)){
      const dole = y + 1 < m.h && !vysoke(m.pole[y + 1][x]), vpravo = x + 1 < m.w && !vysoke(m.pole[y][x + 1]);
      tiene += K.tien(px, py, dole, vpravo);
    }
  }
  zem += K.okrajZeme(svet, m.w, m.h);
  svg.append(el("g", {class:"zem"}, zem + tiene));
  /* stopy a značka odhadu ležia na zemi */
  svg.append(el("g", {id:"stopy"}));
  /* rady: prekážky, potom Bot, potom veci (vec je pred Botom, keď na nej stojí) */
  for (let y = 0; y < m.h; y++){
    let zad = "";
    for (let x = 0; x < m.w; x++){
      const p = m.pole[y][x], px = x * S, py = y * S + V;
      if (p.druh === "prekazka") zad += sv.prekazka(px, py, x, y);
      else if (p.druh === "strom") zad += K.strom(px, py, x, y);
      else if (p.druh === "kamen") zad += K.kamen(px, py, x, y);
      else if (p.druh === "plot") zad += K.plot(px, py);
      else if (p.druh === "snehuliak") zad += K.snehuliak(px, py);
      else if (p.druh === "ciel") zad += K.cielVlajka(px, py);
      else if (p.druh === "brana" && m.brana) zad += `<g id="brana">${K.brana(px, py, m.brana.ciel, st.branaOtvorena)}</g>`;
      if (p.jed) zad += `<g id="m-${x}-${y}">${K.muchotravka(px, py)}</g>`;
    }
    const rad = el("g", {class:"rad", "data-y":y});
    rad.append(el("g", {class:"zad"}, zad));
    rad.append(el("g", {class:"pred"}));
    svg.append(rad);
  }
  for (const v of m.veci){
    const d = el("g", {class:"vec " + vec, id:"d-" + v.x + "-" + v.y, "data-pocet":v.pocet, transform:`translate(${v.x * S + S / 2} ${v.y * S + V + S / 2 - 4})`}, K.vecNaMape(vec, v.pocet));
    d.style.setProperty("--oneskor", (-K.hash(v.x, v.y, 50) * 3).toFixed(2) + "s");
    svg.querySelector(`.rad[data-y="${v.y}"] .pred`).append(d);
  }
  /* Bot */
  const bot = el("g", {id:"bot", class:"bv-bot"});
  bot.innerHTML = `<g class="bot-hyb"><g class="bot-sipka"></g><g class="bot-telo"></g><g class="bot-fx"></g></g>`;
  st.bot = bot;
  if (svet === "sneh") svg.insertAdjacentHTML("beforeend", K.vlocky(m.w, m.h));
  if (pouzivaKompas(L)) svg.append(el("g", {transform:`translate(${W - 50} ${-N + 46})`}, K.ruzica()));
  /* bubliny a efekty navrchu */
  svg.append(el("g", {id:"fx"}));
  /* ťuky na políčka pri hádanke */
  if (lenCitaj(L)){
    const tuk = el("g", {id:"tuky"});
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++){
      const p = m.pole[y][x];
      if (p.stop) continue;
      if (L.druh === "otoc" && Math.abs(x - m.bot.x) + Math.abs(y - m.bot.y) !== 1) continue;
      tuk.append(el("rect", {class:"bv-tuk", x:x * S, y:y * S + V, width:S, height:S, "data-x":x, "data-y":y}));
    }
    svg.append(tuk);
  }
}
function botNa(x, y, smer, trvanie, easing){
  const b = st.bot;
  b.style.transition = trvanie ? `transform ${trvanie}ms ${easing || "cubic-bezier(.45,.05,.4,1)"}` : "none";
  b.style.transform = `translate(${x * S + S / 2}px, ${y * S + V + S * .72}px)`;
  st.bx = x; st.by = y; st.smer = smer;
}
function botVRade(y){
  const pred = $("svg").querySelector(`.rad[data-y="${y}"] .pred`);
  if (pred && st.bot.parentNode !== pred.parentNode) pred.parentNode.insertBefore(st.bot, pred);
  else if (pred) pred.parentNode.insertBefore(st.bot, pred);
}
function botSmer(smer){
  st.bot.querySelector(".bot-telo").innerHTML = K.botTelo(smer, rukyFarebne()) + (st.zablateny ? `<g class="skvrny"><rect x="-18" y="-20" width="8" height="6" fill="#6B4A2C"/><rect x="6" y="-36" width="7" height="7" fill="#6B4A2C"/><rect x="-6" y="-58" width="9" height="5" fill="#6B4A2C"/><rect x="10" y="-14" width="6" height="6" fill="#6B4A2C"/></g>` : "");
  st.bot.querySelector(".bot-sipka").innerHTML = K.sipka(smer) + (st.sipkyLR && rukyFarebne() ? K.stranyLR(smer) : "");
}
function naStart(){
  zastavBeh();
  const m0 = J.nacitajMapu(aktL());
  st.vysl = null; st.idx = 0; st.nazbierane = 0; st.batoh = m0.startBatoh; st.branaOtvorena = !m0.brana || st.batoh === m0.brana.ciel; st.zablateny = false; st.kola = {}; st.kolaInak = 0;
  vykresliMapu();
  const b = mapa.bot;
  botVRade(b.y); botSmer(b.smer); botNa(b.x, b.y, b.smer, 0);
  if (st.level.vzor) duchBota(b.x, b.y, b.smer, "#FFD23F", tx("start"));
  if (st.odhad) ukazOdhad(st.odhad.x, st.odhad.y);
  skryjSpravu();
  oznacBlok(null);
  aktualizujPocitadlo();
  aktualizujTlacidla();
}
function aktualizujPocitadlo(){
  const elP = $("pocitadlo");
  elP.classList.remove("batoh", "otvorena");
  if (st.level && st.level.druh === "otoc"){
    const n = st.level.kola.length, k = Math.min(st.kolo, n - 1);
    elP.innerHTML = `<span class="bv-kola" role="img" aria-label="${tx("kolOtoc")(k + 1, n)}">${st.level.kola.map((_, i) => `<i class="${i < st.kolo ? "hotove" : i === st.kolo ? "teraz" : ""}"></i>`).join("")}</span>`;
    return;
  }
  if (mapa && mapa.brana){
    elP.classList.add("batoh");
    if (st.batoh === mapa.brana.ciel) elP.classList.add("otvorena");
    elP.innerHTML = `🎒 <b>${st.batoh}</b> / ${mapa.brana.ciel}`;
    return;
  }
  const n = mapa ? mapa.spolu : 0;
  elP.innerHTML = n ? `<svg viewBox="-24 -28 48 48" aria-hidden="true">${K.vec(vecLevelu(st.level))}</svg><b>${st.nazbierane}</b> ${tx("z")} ${n}` : (mapa && mapa.ciel ? "🏁" : "");
}

/* ================= BLOKY: zásoba a program ================= */
const podmText = (p) => { const m = tx("podmSlova"); return (m && m[p]) || p; };
function blokHtml(b, cesta, vZasobe){
  const d = document.createElement("div");
  const druh = J.druhBloku(b);
  d.className = `bv-blok ${b.t}` + (druh !== b.t ? " " + druh : "") + (vZasobe ? " v-zasobe" : "");
  if (cesta !== null) d.dataset.cesta = cesta;
  d.dataset.typ = druh;
  if (b.o) d.dataset.o = b.o;
  const lenText = nast.zobraz === "text";
  const vyber = (k, hod, zobraz) => {
    const lbl = zobraz !== undefined ? zobraz : hod;
    return (vZasobe || lenCitaj(st.level))
      ? `<span class="bv-volba pevna">${lbl}</span>`
      : `<button type="button" class="bv-volba" data-k="${k}" aria-haspopup="true" aria-label="${k === "n" ? tx("kolko") : tx("zmen")}: ${hod}">${lbl}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  };
  let hlava;
  if (b.t === "move" || b.t === "turn") hlava = `${lenText ? "" : ik(b.o)}<span class="slovo">${b.t}</span>${vyber("o", b.o)}`;
  else if (b.t === "jump") hlava = `${lenText ? "" : ik("jump")}<span class="slovo">jump</span>`;
  else if (b.t === "collect" && b.o === "all") hlava = `${lenText ? "" : ik("collectAll")}<span class="slovo">collect</span><span class="bv-volba pevna">all</span>`;
  else if (b.t === "collect") hlava = `${lenText ? "" : ik("collect")}<span class="slovo">collect</span>`;
  else if (b.t === "until") hlava = `${lenText ? "" : ik("until")}<span class="slovo">repeat until</span>${vyber("p", b.p, lenText ? b.p : podmText(b.p))}`;
  else if (b.t === "if" && b.p === "pile") hlava = `${lenText ? "" : ik("if")}<span class="slovo">if ${lenText ? "pile" : podmText("pile")}</span>${vyber("op", b.op)}${vyber("n", b.n)}`;
  else if (b.t === "if") hlava = `${lenText ? "" : ik("if")}<span class="slovo">if</span>${vyber("p", b.p, lenText ? b.p : podmText(b.p))}`;
  else hlava = `${lenText ? "" : ik("repeat")}<span class="slovo">repeat</span>${vyber("n", b.n)}<span class="slovo">times</span>`;

  if (b.t === "repeat" || b.t === "until"){
    d.innerHTML = `<div class="bv-hlava">${hlava}<span class="kolo" hidden></span></div><div class="bv-vnutro"></div><div class="bv-pata"></div>`;
    if (!vZasobe) d.querySelector(".bv-vnutro").append(zoznamHtml(b.telo, cesta));
  } else if (b.t === "if"){
    d.innerHTML = `<div class="bv-hlava">${hlava}</div><div class="bv-vnutro"></div>`
      + (b.inak ? `<div class="bv-else-hlava">else</div><div class="bv-vnutro inak"></div>` : "")
      + `<div class="bv-pata"></div>`;
    if (!vZasobe){
      d.querySelector(".bv-vnutro:not(.inak)").append(zoznamHtml(b.telo, cesta));
      if (b.inak) d.querySelector(".bv-vnutro.inak").append(zoznamHtml(b.inak, cesta + ".e"));
    }
  } else d.innerHTML = `<div class="bv-hlava">${hlava}</div>`;
  return d;
}
function zoznamHtml(arr, cesta){
  const z = document.createElement("div"); z.className = "bv-zoznam"; z.dataset.zoz = cesta;
  const slot = (i) => { const s = document.createElement("div"); s.className = "bv-slot"; s.dataset.zoz = cesta; s.dataset.i = i; return s; };
  z.append(slot(0));
  arr.forEach((b, i) => { z.append(blokHtml(b, cesta === "" ? String(i) : cesta + "." + i, false)); z.append(slot(i + 1)); });
  if (!arr.length && cesta !== "") z.classList.add("prazdny");
  return z;
}
function vykresliZasobu(){
  const z = $("zasoba"); z.innerHTML = "";
  const L = st.level;
  if (L.druh === "kam"){
    z.innerHTML = `<div class="bv-kam-pokyn"><b>${tx("hadanka")}</b><p>${tx("hadankaText")}</p></div>`;
    return;
  }
  if (L.druh === "otoc"){
    z.innerHTML = `<div class="bv-kam-pokyn"><b>${tx("otocNadpis")}</b><p>${tx("otocText")} <span class="lr-chip l">left</span> <span class="lr-chip r">right</span></p></div>`;
    return;
  }
  const h = document.createElement("div"); h.className = "bv-zas-nadpis"; h.textContent = tx("bloky"); z.append(h);
  for (const t of L.bloky) z.append(blokHtml(NOVY[t](), null, true));
  const kos = document.createElement("div"); kos.className = "bv-kos"; kos.id = "kos";
  kos.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7 H20 M9 7 V4.5 H15 V7 M6.5 7 L7.5 20 H16.5 L17.5 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 10.5 V16.5 M14 10.5 V16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>${tx("kos")}</span>`;
  z.append(kos);
}
function vykresliProgram(){
  const p = $("program"); p.innerHTML = "";
  const k = document.createElement("div"); k.className = "bv-klobuk"; k.innerHTML = `${ik("start")}<span class="slovo">when run</span>`;
  p.append(k);
  p.append(zoznamHtml(st.prog, ""));
  if (st.vybrany !== null){ const v = p.querySelector(`.bv-blok[data-cesta="${st.vybrany}"]`); if (v) v.classList.add("vybrany"); else st.vybrany = null; }
  p.classList.toggle("len-citat", lenCitaj(st.level));
  aktualizujPocet();
  aktualizujTlacidla();
}
function aktualizujPocet(){
  const n = J.pocetBlokov(st.prog), max = st.level.najviac;
  $("pocBlokov").innerHTML = st.level.druh === "otoc" ? "" : st.level.druh === "kam" ? tx("blokov")(`<b>${n}</b>`) : tx("zMax")(n, max);
  $("pocBlokov").classList.toggle("plny", n >= max && !lenCitaj(st.level));
  document.querySelectorAll("#zasoba .bv-blok").forEach(b => b.classList.toggle("vypnuty", n >= max));
}
function blokPodla(cesta){
  const c = String(cesta).split(".");
  let arr = st.prog, b = null;
  for (const tok of c){
    if (tok === "e"){ arr = b && b.inak; continue; }
    b = arr && arr[Number(tok)];
    arr = b && b.telo;
  }
  return b;
}
function zoznamPodla(zoz){
  if (zoz === "") return st.prog;
  if (zoz.endsWith(".e")) return blokPodla(zoz.slice(0, -2)).inak;
  return blokPodla(zoz).telo;
}
function zmenaProgramu(){ st.vysl = null; if (st.idx || st.vysledokUkazany) naStart(); vykresliProgram(); }

/* ---------- ťahanie a ťuky ---------- */
let tah = null;
/* Blok sa dá chytiť kdekoľvek, aj za slovo alebo voľbu (forward, left, číslo). Ak sa prst nepohne, je to ťuk:
   na voľbe otvorí okno s voľbami, na bloku v zásobe ho pridá. Prst má väčšiu toleranciu chvenia ako myš. */
/* Ťuk na voľbu vybavíme hneď pri pustení prsta (click po dotyku na tablete niekedy nepríde). Click, ktorý prehliadač
   pošle potom (alebo po pustení ťahaného bloku), už nič nerobí; klávesnica (Enter, medzera) ide cez click ako doteraz. */
let ignorujKlikDo = 0;
$("dielna").addEventListener("pointerdown", e => {
  ignorujKlikDo = 0;
  if (e.button > 0 || tah) return;
  const b = e.target.closest(".bv-blok");
  if (!b || lenCitaj(st.level)) return;
  if (st.bezi) return;
  const volba = e.target.closest(".bv-volba:not(.pevna)");
  tah = {el:b, zasoba:b.classList.contains("v-zasobe"), typ:b.dataset.typ, cesta:b.dataset.cesta, x0:e.clientX, y0:e.clientY, zacal:false, id:e.pointerId,
    volba, prah:e.pointerType === "mouse" ? 6 : 11};
  const r = b.getBoundingClientRect(); tah.dx = e.clientX - r.left; tah.dy = e.clientY - r.top;
  e.preventDefault();
});
document.addEventListener("pointermove", e => {
  if (!tah || e.pointerId !== tah.id) return;
  if (!tah.zacal){
    if (Math.hypot(e.clientX - tah.x0, e.clientY - tah.y0) < tah.prah) return;
    zacniTah();
  }
  tah.duch.style.transform = `translate(${e.clientX - tah.dx}px, ${e.clientY - tah.dy}px)`;
  najdiCiel(e.clientX, e.clientY);
  e.preventDefault();
}, {passive:false});
document.addEventListener("pointerup", e => {
  if (!tah || e.pointerId !== tah.id) return;
  const t = tah; tah = null;
  ignorujKlikDo = performance.now() + 700;
  if (!t.zacal){ if (t.volba) prepniVolby(t.volba); else tuk(t); return; }
  dokonciTah(t);
});
document.addEventListener("pointercancel", () => { if (tah && tah.zacal) zrusTah(tah); tah = null; });

function zacniTah(){
  tah.zacal = true;
  const d = tah.el.cloneNode(true); d.classList.add("bv-duch"); d.classList.remove("vybrany");
  d.style.width = tah.el.offsetWidth + "px";
  document.body.append(d); tah.duch = d;
  if (!tah.zasoba) tah.el.classList.add("tazeny");
  document.body.classList.add("bv-tahanie");
  $("dielna").classList.toggle("maze", !tah.zasoba);
  /* polohy slotov si zapamätáme na začiatku, aby rozšírený cieľ s nimi nehýbal */
  tah.sloty = [...document.querySelectorAll("#program .bv-slot")].filter(s => !s.closest(".tazeny")).map(s => ({s, r:s.getBoundingClientRect()}));
  tah.prog = $("program").getBoundingClientRect();
}
function najdiCiel(x, y){
  const p = tah.prog, vnutri = x > p.left - 30 && x < p.right + 30 && y > p.top - 30 && y < p.bottom + 60;
  let naj = null, d = 1e9;
  if (vnutri) for (const o of tah.sloty){
    const cy = o.r.top + o.r.height / 2, dd = Math.abs(y - cy) + Math.abs(x - (o.r.left + 40)) * .35;
    if (dd < d){ d = dd; naj = o.s; }
  }
  if (tah.ciel !== naj){
    if (tah.ciel) tah.ciel.classList.remove("ciel");
    tah.ciel = naj;
    if (naj) naj.classList.add("ciel");
  }
  const kos = $("kos");
  if (kos) kos.classList.toggle("nad", !naj && !tah.zasoba);
}
function koniecTahu(t){
  t.duch && t.duch.remove();
  t.el.classList.remove("tazeny");
  if (t.ciel) t.ciel.classList.remove("ciel");
  document.body.classList.remove("bv-tahanie");
  $("dielna").classList.remove("maze");
  const kos = $("kos"); if (kos) kos.classList.remove("nad");
}
function zrusTah(t){ koniecTahu(t); }
function dokonciTah(t){
  koniecTahu(t);
  const L = st.level, n = J.pocetBlokov(st.prog);
  if (t.zasoba){
    if (!t.ciel) return;
    if (n + 1 > L.najviac){ plnyProgram(); return; }
    zoznamPodla(t.ciel.dataset.zoz).splice(Number(t.ciel.dataset.i), 0, NOVY[t.typ]());
    ZVUK.pridaj();
  } else {
    const casti = t.cesta.split("."), i0 = Number(casti.pop()), zdroj = zoznamPodla(casti.join("."));
    const blok = zdroj[i0];
    if (!t.ciel){ zdroj.splice(i0, 1); ZVUK.zmaz(); st.vybrany = null; }
    else {
      const ciel = zoznamPodla(t.ciel.dataset.zoz);
      let i = Number(t.ciel.dataset.i);
      zdroj.splice(i0, 1);
      if (ciel === zdroj && i0 < i) i--;
      ciel.splice(i, 0, blok);
      st.vybrany = null;
      ZVUK.pridaj();
    }
  }
  zmenaProgramu();
}
function tuk(t){
  if (t.zasoba){
    if (t.el.classList.contains("vypnuty")){ plnyProgram(); return; }
    let ciel = st.prog;
    if (st.vybrany !== null){ const b = blokPodla(st.vybrany); if (b && b.telo) ciel = b.telo; }
    ciel.push(NOVY[t.typ]());
    ZVUK.pridaj();
    zmenaProgramu();
    return;
  }
  if (["repeat","until","if","ifelse","ifCislo"].includes(t.typ)){ st.vybrany = st.vybrany === t.cesta ? null : t.cesta; vykresliProgram(); }
}
function plnyProgram(){
  const p = $("pocBlokov"); p.classList.remove("trasie"); void p.offsetWidth; p.classList.add("trasie");
  ZVUK.nic();
}
/* ---------- výber voľby v bloku: veľké tlačidlá pre prst ---------- */
const volbyOkno = document.createElement("div");
volbyOkno.className = "bv-volby"; volbyOkno.id = "volby"; volbyOkno.hidden = true;
volbyOkno.setAttribute("role", "dialog");
document.body.append(volbyOkno);
let volbyPre = null;
function otvorVolby(btn){
  const blok = btn.closest(".bv-blok"), cesta = blok.dataset.cesta, b = blokPodla(cesta);
  const k = btn.dataset.k, druh = J.druhBloku(b);
  const moz = k === "n" ? (b.t === "if" ? (aktL().prahy || [1, 2, 3, 4, 5, 6, 7, 8, 9]) : [2, 3, 4, 5, 6, 7, 8, 9, 10])
    : k === "p" ? (b.t === "until" ? VOLBY.until : VOLBY.podmienka)
    : k === "op" ? VOLBY.op : VOLBY[druh];
  const hod = b[k];
  const lenText = nast.zobraz === "text";
  volbyPre = {cesta, k, btn};
  let hlbka = 0; if (druh === "repeat"){ let p = blok.parentElement; while (p){ if (p.classList && p.classList.contains("repeat")) hlbka++; p = p.parentElement; } }
  const rTrieda = druh === "repeat" && hlbka >= 2 ? " repeat3" : druh === "repeat" && hlbka === 1 ? " repeat2" : "";
  volbyOkno.className = `bv-volby ${druh}${rTrieda}` + (k === "n" || k === "op" ? " cisla" : "") + (druh === "kompas" ? " ruzica" : "");
  const nadpis = k === "n" ? (b.t === "if" ? tx("cisloOkno") : "repeat … times") : k === "op" ? tx("opOkno") : k === "p" ? (b.t === "until" ? tx("untilOkno") : tx("podmOkno")) : b.t;
  volbyOkno.setAttribute("aria-label", nadpis);
  volbyOkno.innerHTML = `<div class="bv-volby-nadpis">${nadpis}</div><div class="bv-volby-mriezka">${moz.map(m => {
    const zobraz = k === "p" && !lenText ? podmText(m) : m;
    return `<button type="button" data-hod="${m}" data-smer="${m}"${String(m) === String(hod) ? ' class="zvolena" aria-pressed="true"' : ' aria-pressed="false"'}>${k === "n" || k === "op" || lenText ? "" : ik(m)}<span>${zobraz}</span></button>`;
  }).join("")}</div>`;
  volbyOkno.hidden = false;
  umiestniVolby();
  (volbyOkno.querySelector(".zvolena") || volbyOkno.querySelector("button")).focus({preventScroll:true});
}
function umiestniVolby(){
  if (!volbyPre || volbyOkno.hidden) return;
  const r = volbyPre.btn.getBoundingClientRect(), w = volbyOkno.offsetWidth, h = volbyOkno.offsetHeight;
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  let x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
  let y = r.bottom + 8;
  if (y + h > vh - 8) y = r.top - h - 8;
  if (y < 8) y = Math.max(8, (vh - h) / 2);
  volbyOkno.style.left = x + "px"; volbyOkno.style.top = y + "px";
}
function zavriVolby(vratFokus){
  if (volbyOkno.hidden) return;
  volbyOkno.hidden = true;
  const p = volbyPre; volbyPre = null;
  if (vratFokus && p){ const b = $("program").querySelector(`.bv-blok[data-cesta="${p.cesta}"] .bv-volba[data-k="${p.k}"]`); if (b) b.focus({preventScroll:true}); }
}
$("program").addEventListener("click", e => {
  const v = e.target.closest(".bv-volba"); if (!v) return;
  if (performance.now() < ignorujKlikDo){ ignorujKlikDo = 0; return; }
  prepniVolby(v);
});
function prepniVolby(v){
  if (v.classList.contains("pevna") || st.bezi) return;
  if (volbyPre && volbyPre.btn === v && !volbyOkno.hidden){ zavriVolby(false); return; }
  otvorVolby(v);
}
volbyOkno.addEventListener("click", e => {
  const t = e.target.closest("button[data-hod]"); if (!t || !volbyPre) return;
  const cesta = volbyPre.cesta, k = volbyPre.k, b = blokPodla(cesta);
  if (k === "n") b.n = Number(t.dataset.hod); else b[k] = t.dataset.hod;
  zavriVolby(false);
  zmenaProgramu();
  const nb = $("program").querySelector(`.bv-blok[data-cesta="${cesta}"] .bv-volba[data-k="${k}"]`);
  if (nb){ nb.focus({preventScroll:true}); nb.classList.add("zmenena"); }
});
document.addEventListener("pointerdown", e => {
  if (!volbyOkno.hidden && !e.target.closest("#volby") && !e.target.closest(".bv-volba")) zavriVolby(false);
}, true);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !volbyOkno.hidden){ zavriVolby(true); e.preventDefault(); } });
window.addEventListener("resize", umiestniVolby);
window.addEventListener("scroll", umiestniVolby, true);
document.addEventListener("pointerdown", e => {
  if (st.vybrany !== null && !e.target.closest(".bv-blok") && !e.target.closest("#zasoba") && !e.target.closest("#volby")){ st.vybrany = null; vykresliProgram(); }
});

/* ================= BEH PROGRAMU ================= */
function oznacBlok(cesta, chyba){
  document.querySelectorAll("#program .bezi, #program .chyba, #program .bezi-obal, #program .if-ano, #program .if-nie").forEach(b => b.classList.remove("bezi", "chyba", "bezi-obal", "if-ano", "if-nie"));
  if (!cesta) { document.querySelectorAll("#program .kolo").forEach(k => k.hidden = true); return null; }
  /* zvýrazní aj nadradené obalové bloky (repeat, until, if), preskočí token "e" (vetva else) */
  for (let d = 1; d < cesta.length; d++){
    if (cesta[d - 1] === "e") continue;
    const o = $("program").querySelector(`.bv-blok[data-cesta="${cesta.slice(0, d).join(".")}"]`);
    if (o) o.classList.add("bezi-obal");
  }
  const b = $("program").querySelector(`.bv-blok[data-cesta="${cesta.join(".")}"]`);
  if (b){ b.classList.add(chyba ? "chyba" : "bezi"); }
  return b;
}
function aktualizujTlacidla(){
  const kam = st.level && st.level.druh === "kam";
  const koniec = st.vysl && st.idx >= st.vysl.kroky.length;
  $("btnSpusti").disabled = st.bezi || (kam && !st.odhad) || (!kam && !st.prog.length);
  $("btnKrok").disabled = st.bezi || kam || !st.prog.length || koniec;
  $("btnNaStart").disabled = st.bezi && false;
  $("hra").classList.toggle("bezi", st.bezi);
}
function zastavBeh(){ st.stop = true; st.bezi = false; }

async function spusti(poKroku){
  if (st.bezi) return;
  const L = st.level;
  if (st.vysl && st.idx >= st.vysl.kroky.length) naStart();
  if (!st.vysl){ st.vysl = J.spusti(aktL(), st.prog); st.idx = 0; }
  st.bezi = true; st.stop = false; skryjSpravu(); aktualizujTlacidla();
  const kroky = st.vysl.kroky;
  while (st.idx < kroky.length && !st.stop){
    const k = kroky[st.idx++];
    await prehraj(k);
    if (poKroku && k.akcia !== "kolo" && k.akcia !== "if") break;
  }
  if (st.stop) return;
  st.bezi = false;
  if (st.idx >= kroky.length) await koniec();
  aktualizujTlacidla();
}
/* pred otočkou Bot zdvihne ruku, ku ktorej sa otočí, a značka na tej strane zabliká */
async function mavni(o, t){
  const r = st.bot.querySelector(".ruka-" + o), z = st.bot.querySelector(".lr-" + o), d = Math.max(420, t * 1.6);
  if (r) anim(r, [{transform:"translateY(0)"}, {transform:"translateY(-10px)", offset:.3}, {transform:"translateY(-5px)", offset:.55}, {transform:"translateY(-10px)", offset:.8}, {transform:"translateY(0)"}], d);
  if (z) anim(z, [{opacity:1}, {opacity:.3}, {opacity:1}, {opacity:.3}, {opacity:1}], d);
  await cakaj(d * .85);
}
async function otocSa(smer, t){
  ZVUK.otoc();
  anim(st.bot.querySelector(".bot-hyb"), [{transform:"scale(1,1)"}, {transform:"scale(.82,1.06)"}, {transform:"scale(1,1)"}], t * .5);
  await cakaj(t * .25);
  st.smer = smer; botSmer(smer);
  await cakaj(t * .4);
}
async function prehraj(k){
  const t = T(), b = oznacBlok(k.cesta, ["naraz", "voda", "prazdne", "jed", "brana"].includes(k.akcia));
  if (k.akcia === "kolo"){
    const kolo = b && b.querySelector(":scope > .bv-hlava .kolo");
    if (b) b.querySelectorAll(".bv-vnutro .kolo").forEach(x => x.hidden = true);
    if (kolo){ kolo.hidden = false; kolo.textContent = typeof k.z === "number" ? `${k.kolo}/${k.z}` : `${k.kolo} · ${k.z}`; }
    znackaKola(k);
    await cakaj(Math.min(160, t / 3));
    return;
  }
  if (k.akcia === "if"){
    if (b) b.classList.add(k.ok ? "if-ano" : "if-nie");
    await cakaj(Math.min(200, Math.round(t * .55)));
    return;
  }
  if (k.otocil) await otocSa(k.smer, t);
  const hyb = st.bot.querySelector(".bot-hyb");
  if (k.akcia === "move" || (k.akcia === "voda" && !k.skok)){
    botVRade(Math.max(k.y, st.by));
    st.bot.classList.add("ide");
    ZVUK.krok();
    botNa(k.x, k.y, k.smer, t);
    await cakaj(t);
    st.bot.classList.remove("ide");
    if (k.akcia === "move"){
      botVRade(k.y);
      if (k.blato){ st.zablateny = true; botSmer(k.smer); fxText(tx("clap"), k.x, k.y, "#6B4A2C"); sum(.2, .15); }
      stopa(k.x, k.y);
      await cakaj(60);
      return;
    }
  }
  if (k.akcia === "jump" || (k.akcia === "voda" && k.skok)){
    const d = Math.round(t * 1.5), telo = st.bot.querySelector(".bot-telo > g");
    botVRade(Math.max(k.y, st.by));
    ZVUK.skok();
    anim(telo, [{transform:"translateY(0)"}, {transform:"translateY(-6px) scale(1.1,.85)", offset:.1}, {transform:"translateY(-64px) scale(.95,1.08)", offset:.5}, {transform:"translateY(0) scale(1.12,.86)", offset:.92}, {transform:"translateY(0) scale(1,1)"}], d, "linear");
    botNa(k.x, k.y, k.smer, d, "linear");
    await cakaj(d);
    if (k.akcia === "jump"){ botVRade(k.y); ZVUK.krok(); stopa(k.x, k.y); prach(k.x, k.y); await cakaj(80); return; }
  }
  if (k.akcia === "voda"){
    ZVUK.splech();
    kvapky(k.x, k.y);
    await anim(hyb, [{transform:"translate(0,0)", opacity:1}, {transform:"translate(0,26px) scale(1,.6)", opacity:.25}], 600);
    hyb.style.opacity = .25; hyb.style.transform = "translate(0,26px) scale(1,.6)";
    fxText(tx("splech"), k.x, k.y, "#1D6FB0");
    await cakaj(400);
    return;
  }
  if (k.akcia === "turn"){ if (rukyFarebne()) await mavni(k.o, t); await otocSa(k.smer, t); await cakaj(t * .15); return; }
  if (k.akcia === "collect"){
    const d = $("d-" + k.x + "-" + k.y);
    ZVUK.cink();
    if (d){
      const [cx, cy] = bodMapy(k.x, k.y);
      const let_ = el("g", {}, `<g>${K.vec(vecLevelu(st.level))}</g>`);
      $("fx").append(let_);
      if (k.ostava > 0){
        const o = d.querySelector(".odznak text");
        if (k.ostava === 1){ const z = d.querySelector(".odznak"); if (z) z.remove(); const kp = d.querySelector(".kopka"); if (kp) kp.remove(); }
        else if (o) o.textContent = k.ostava;
        const odz = d.querySelector(".odznak"); if (odz) anim(odz, [{transform:"translate(22px,-24px) scale(1.4)"}, {transform:"translate(22px,-24px) scale(1)"}], 300);
      } else d.remove();
      await anim(let_, [{transform:`translate(${cx}px,${cy - 4}px) scale(1)`, opacity:1}, {transform:`translate(${cx}px,${cy - 66}px) scale(1.5)`, opacity:1, offset:.6}, {transform:`translate(${cx}px,${cy - 90}px) scale(.2)`, opacity:0}], t * 1.1);
      let_.remove();
    }
    iskry(k.x, k.y);
    st.nazbierane += k.kolko || 1;
    if (k.batoh !== undefined) st.batoh = k.batoh;
    aktualizujPocitadlo();
    if (k.otvorilaBranu && mapa.brana){
      st.branaOtvorena = true;
      const g = $("brana");
      if (g) g.innerHTML = K.brana(mapa.brana.x * S, mapa.brana.y * S + V, mapa.brana.ciel, true);
      ZVUK.vyhra(); iskry(mapa.brana.x, mapa.brana.y);
      fxText(tx("branaOtvorena"), mapa.brana.x, mapa.brana.y, "#1F8A4C");
    } else if (k.zavrelaBranu && mapa.brana){
      st.branaOtvorena = false;
      const g = $("brana");
      if (g) g.innerHTML = K.brana(mapa.brana.x * S, mapa.brana.y * S + V, mapa.brana.ciel, false);
    }
    const p = $("pocitadlo"); p.classList.remove("cink"); void p.offsetWidth; p.classList.add("cink");
    await cakaj(k.otvorilaBranu ? 340 : 80);
    return;
  }
  if (k.akcia === "naraz" || k.akcia === "brana"){
    const sm = k.kam !== undefined ? k.kam : k.smer;
    if (k.o === "jump"){
      const telo = st.bot.querySelector(".bot-telo > g");
      await anim(telo, [{transform:"translateY(0)"}, {transform:"translateY(-30px)", offset:.4}, {transform:"translateY(0)"}], t);
    }
    ZVUK.bum();
    await anim(hyb, [{transform:"translate(0,0)"}, {transform:`translate(${DX[sm] * 26}px,${DY[sm] * 26}px)`, offset:.45}, {transform:`translate(${DX[sm] * 10}px,${DY[sm] * 10}px) rotate(${DX[sm] ? -DX[sm] * 8 : 6}deg)`, offset:.7}, {transform:"translate(0,0)"}], t * 1.3);
    trasMapu();
    hviezdicky(k.x, k.y);
    fxText(tx("bum"), k.x, k.y, "#C0392B");
    await cakaj(500);
    return;
  }
  if (k.akcia === "jed"){
    ZVUK.fuj();
    const m = $("m-" + k.x + "-" + k.y);
    if (m) anim(m, [{transform:"translateY(0)"}, {transform:"translateY(-10px)"}, {transform:"translateY(0)"}], 400);
    st.bot.classList.add("zeleny");
    await anim(hyb, [{transform:"rotate(0)"}, {transform:"rotate(-10deg)"}, {transform:"rotate(10deg)"}, {transform:"rotate(-6deg)"}, {transform:"rotate(0)"}], 700);
    fxText(tx("fuj"), k.x, k.y, "#2E8B3A");
    await cakaj(400);
    return;
  }
  if (k.akcia === "prazdne"){
    ZVUK.nic();
    await anim(hyb, [{transform:"rotate(0)"}, {transform:"rotate(-8deg)"}, {transform:"rotate(8deg)"}, {transform:"rotate(0)"}], 500);
    fxText("?", k.x, k.y, "#5A6676");
    await cakaj(300);
  }
}
/* ---------- kolá opakovania: kde a ako otočený Bot začal každé kolo ----------
   Len pri vonkajšom repeat s aspoň dvoma blokmi vo vnútri. Všade: políčko s číslom kola a šípkou smeru.
   V miestnostiach so vzorom aj priesvitný Bot a farba: zlatá 1. kolo, zelená = otočený ako v 1. kole, oranžová = inak. */
function znackaKola(k){
  if (k.cesta.length !== 1) return;
  const r = st.prog[k.cesta[0]];
  if (!r || r.t !== "repeat" || r.telo.length < 2) return;
  const vzor = !!st.level.vzor, kluc = k.cesta[0], x = st.bx, y = st.by, smer = st.smer;
  if (k.kolo === 1) st.kola[kluc] = {smer};
  const prve = st.kola[kluc] || {smer};
  const rovnako = smer === prve.smer;
  if (vzor && !rovnako && !st.kolaInak) st.kolaInak = k.kolo;
  const farba = !vzor ? "#FFFFFF" : k.kolo === 1 ? "#FFD23F" : rovnako ? "#3FB65A" : "#F07A3A";
  const px = x * S, py = y * S + V;
  /* na štarte už priesvitný Bot stojí, druhého netreba */
  const naStarte = vzor && x === mapa.bot.x && y === mapa.bot.y && smer === mapa.bot.smer;
  if (vzor && !naStarte) duchBota(x, y, smer, farba);
  else $("stopy").append(el("g", {class:"kolo-znacka"}, `<rect x="${px + 5}" y="${py + 5}" width="${S - 10}" height="${S - 10}" rx="10" fill="${farba}" fill-opacity=".22" stroke="${farba}" stroke-width="4"/>`
    + (vzor ? "" : `<g transform="translate(${px + S / 2} ${py + S / 2}) rotate(${smer * 90})" opacity=".85"><path d="M0 -20 L14 -4 H6 V14 H-6 V-4 H-14 Z" fill="${farba}" stroke="${K.INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`)));
  /* číslo kola v rohu políčka (navrchu, aby ho nič nezakrylo) */
  $("fx").append(el("g", {class:"kolo-cislo", transform:`translate(${px + 18} ${py + 18})`},
    `<circle r="15" fill="${farba}" stroke="${K.INK}" stroke-width="3"/><text y="7" text-anchor="middle" fill="${K.INK}" font-size="20" font-weight="800">${k.kolo}</text>`));
  if (vzor && k.kolo > 1) fxText(tx("kolo")(k.kolo), x, y, rovnako ? "#2E8B3A" : "#C2551F");
}
/* priesvitný Bot na zemi: východzia poloha (štart) alebo začiatok kola */
function duchBota(x, y, smer, farba, napis){
  const px = x * S, py = y * S + V;
  let h = `<rect x="${px + 5}" y="${py + 5}" width="${S - 10}" height="${S - 10}" rx="10" fill="${farba}" fill-opacity=".25" stroke="${farba}" stroke-width="4" stroke-dasharray="${napis ? "10 6" : "none"}"/>`
    + `<g transform="translate(${px + S / 2} ${py + S * .72})" opacity=".42">${K.sipka(smer)}${K.botTelo(smer)}</g>`;
  $("stopy").append(el("g", {class:"duch-bota"}, h));
  /* nápis navrchu, aby ho neprekryl Bot ani značka kola */
  if (napis) $("fx").append(el("g", {class:"duch-napis", transform:`translate(${px + S / 2} ${py + S - 4})`},
    `<rect x="-26" y="-13" width="52" height="22" rx="11" fill="${farba}" stroke="${K.INK}" stroke-width="2.5"/><text y="4" text-anchor="middle" fill="${K.INK}" font-size="15" font-weight="800">${napis}</text>`));
}
function prach(x, y){
  const [cx, cy] = bodMapy(x, y), fx = $("fx");
  for (let i = 0; i < 6; i++){
    const u = i < 3 ? -1 : 1, r = el("rect", {width:8, height:8, fill:"#FFFFFF", opacity:.8});
    fx.append(r);
    anim(r, [{transform:`translate(${cx}px,${cy + 22}px)`, opacity:.8}, {transform:`translate(${cx + u * (20 + (i % 3) * 12)}px,${cy + 14 - (i % 3) * 6}px)`, opacity:0}], 450).then(() => r.remove());
  }
}
function anim(elm, kf, ms, easing){
  try { const a = elm.animate(kf, {duration:ms, easing:easing || "ease-in-out"}); return a.finished.catch(() => {}); }
  catch(e){ return cakaj(ms); }
}
function bodMapy(x, y){ return [x * S + S / 2, y * S + V + S / 2]; }
function fxText(text, x, y, farba){
  const [cx, cy] = bodMapy(x, y), fx = $("fx");
  const w = Math.max(60, text.length * 22 + 26), vx = Math.max(w / 2 + 4, Math.min(mapa.w * S - w / 2 - 4, cx)), vy = Math.max(40, cy - 92);
  const g = el("g", {class:"bublina", transform:`translate(${vx} ${vy})`},
    `<rect x="${-w / 2}" y="-24" width="${w}" height="44" rx="10" fill="#FFFFFF" stroke="${farba}" stroke-width="4"/><text x="0" y="8" text-anchor="middle" fill="${farba}">${text}</text>`);
  fx.append(g);
  anim(g, [{opacity:0, transform:`translate(${vx}px,${vy + 10}px) scale(.6)`}, {opacity:1, transform:`translate(${vx}px,${vy}px) scale(1)`}], 220);
  setTimeout(() => g.remove(), 1600);
}
function hviezdicky(x, y){
  const [cx, cy] = bodMapy(x, y), fx = $("fx");
  for (let i = 0; i < 5; i++){
    const u = i / 5 * Math.PI * 2, s = el("path", {d:"M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z", fill:"#FFD23F", stroke:"#2E2B36", "stroke-width":2});
    fx.append(s);
    anim(s, [{transform:`translate(${cx}px,${cy - 60}px) scale(.3)`, opacity:1}, {transform:`translate(${cx + Math.cos(u) * 40}px,${cy - 60 + Math.sin(u) * 22}px) scale(1)`, opacity:1, offset:.5}, {transform:`translate(${cx + Math.cos(u + 1) * 40}px,${cy - 60 + Math.sin(u + 1) * 22}px) scale(.8)`, opacity:0}], 1100).then(() => s.remove());
  }
}
function kvapky(x, y){
  const [cx, cy] = bodMapy(x, y), fx = $("fx");
  for (let i = 0; i < 9; i++){
    const u = -Math.PI * (i / 8), r = el("rect", {width:8, height:8, fill:i % 2 ? "#8FD0FF" : "#3F8FD6"});
    fx.append(r);
    anim(r, [{transform:`translate(${cx}px,${cy}px)`, opacity:1}, {transform:`translate(${cx + Math.cos(u) * 50}px,${cy + Math.sin(u) * 60}px)`, opacity:1, offset:.5}, {transform:`translate(${cx + Math.cos(u) * 70}px,${cy + 10}px)`, opacity:0}], 800).then(() => r.remove());
  }
}
function iskry(x, y){
  const [cx, cy] = bodMapy(x, y), fx = $("fx");
  for (let i = 0; i < 8; i++){
    const u = i / 8 * Math.PI * 2, r = el("rect", {width:6, height:6, fill:i % 2 ? "#B8F1FF" : "#FFD23F"});
    fx.append(r);
    anim(r, [{transform:`translate(${cx}px,${cy - 40}px)`, opacity:1}, {transform:`translate(${cx + Math.cos(u) * 46}px,${cy - 40 + Math.sin(u) * 46}px)`, opacity:0}], 600).then(() => r.remove());
  }
}
function stopa(x, y){
  const [cx, cy] = bodMapy(x, y);
  $("stopy").append(el("rect", {x:cx - 5, y:cy - 5, width:10, height:10, rx:2, fill:"#FFFFFF", opacity:.45}));
}
function trasMapu(){ anim($("svg"), [{transform:"translateX(0)"}, {transform:"translateX(-6px)"}, {transform:"translateX(6px)"}, {transform:"translateX(-3px)"}, {transform:"translateX(0)"}], 300); }
function konfety(){
  const fx = $("fx"), W = mapa.w * S, farby = ["#FFD23F", "#46D3F0", "#F07A55", "#8BC34A", "#B48CF2", "#F27BB0"];
  for (let i = 0; i < 36; i++){
    const x = Math.random() * W, r = el("rect", {width:10, height:10, fill:farby[i % farby.length]});
    fx.append(r);
    anim(r, [{transform:`translate(${x}px,-20px) rotate(0deg)`}, {transform:`translate(${x + (Math.random() - .5) * 120}px,${mapa.h * S + V}px) rotate(${Math.random() * 720}deg)`}], 1400 + Math.random() * 900).then(() => r.remove());
  }
}

/* ================= KONIEC: výsledok ================= */
const NARAZ_TEXT = {strom:"do stromu", kamen:"do kameňa", plot:"do plota", snehuliak:"do snehuliaka", okraj:"do okraja mapy"};
async function koniec(){
  const L = st.level, v = st.vysl, kam = L.druh === "kam";
  if (L.druh === "otoc") return otocKoniec(v);
  const bezChybyBloku = ["vyhra", "zostali", "vaha", "neciel"].includes(v.koniec.typ) || !v.kroky.length;
  oznacBlok(bezChybyBloku ? null : v.kroky[v.kroky.length - 1].cesta, true);
  st.vysledokUkazany = true;
  if (kam){
    const ok = st.odhad && st.odhad.x === v.bot.x && st.odhad.y === v.bot.y;
    if (ok) return vyhra();
    st.pokusy++;
    return sprava(tx("inde"), [[tx("znova"), () => { st.odhad = null; naStart(); }]], "chyba", tx("indeH"));
  }
  if (v.koniec.typ === "vyhra") return vyhra();
  st.pokusy++;
  let text, hlas, druhSpravy = "chyba";
  const typ = v.koniec.typ;
  if (typ === "naraz"){
    const kam = en() ? (v.koniec.do === "prekazka" ? PREKAZKA_EN[L.level] || "something" : NARAZ_EN[v.koniec.do])
      : (v.koniec.do === "prekazka" ? K.SVETY[L.level].meno : NARAZ_TEXT[v.koniec.do]);
    text = v.koniec.vysoko ? tx("vysoko") : tx("naraz")(kam);
    hlas = tx("narazH");
  }
  else if (typ === "voda"){ text = tx("voda"); hlas = tx("vodaH"); }
  else if (typ === "prazdne"){ text = tx("prazdne")(tvarVeci(vecLevelu(L), 1)); hlas = tx("prazdneH"); }
  else if (typ === "jed"){ text = tx("jed"); hlas = tx("jedH"); }
  else if (typ === "brana" || typ === "vaha"){
    const malo = v.koniec.batoh < v.koniec.ciel;
    text = malo ? tx("branaMalo")(v.koniec.batoh, v.koniec.ciel) : tx("branaVela")(v.koniec.batoh, v.koniec.ciel);
    hlas = malo ? tx("branaMaloH")(v.koniec.batoh, v.koniec.ciel) : tx("branaVelaH")(v.koniec.batoh, v.koniec.ciel);
  }
  else if (typ === "neciel"){ text = tx("neciel"); hlas = tx("necielH"); }
  else if (typ === "zostali"){
    const n = v.koniec.pocet, tv = tvarVeci(vecLevelu(L), n), m0 = mapa.bot;
    const opak = st.prog.map((b, i) => b.t === "repeat" ? i : -1).filter(i => i >= 0), bezRepeat = !JSON.stringify(st.prog).includes('"repeat"');
    const prveKolo = opak.length === 1 ? st.kola[opak[0]] : null;
    /* vzor: Bot skončil otočený ako na štarte, ale inde, takže program sa dá zopakovať */
    if (L.vzor && bezRepeat && v.bot.smer === m0.smer && (v.bot.x !== m0.x || v.bot.y !== m0.y)){ text = tx("vzorDoRepeat")(n, tv); hlas = tx("vzorDoRepeatH"); druhSpravy = "rada"; }
    else if (L.vzor && prveKolo && !st.kolaInak && v.bot.smer === prveKolo.smer){ text = tx("vzorViac")(n, tv); hlas = tx("vzorViacH"); druhSpravy = "rada"; }
    else { text = tx("zostali")(n, tv); hlas = tx("zostaliH"); }
  }
  else { text = tx("dlho"); hlas = tx("dlhoH"); }
  let tip = L.vzor && st.kolaInak ? `<span class="bv-tip">${tx("kolaInak")(st.kolaInak)}</span>`
    : st.pokusy >= 2 && !st.napoveda ? `<span class="bv-tip">${tx("tipNapoveda")}</span>` : "";
  /* Vľavo, vpravo: po chybe sa ukážu značky left a right (pri ďalšom pokuse) */
  if (svetPomoc(L) && !st.sipkyLR){ st.sipkyLR = true; aktualizujRuky(); tip = `<span class="bv-tip">${tx("znackyZapnute")}</span>` + tip; }
  sprava(text + tip, [[tx("znova"), naStart]], druhSpravy, hlas);
}
/* ================= CVIČENIE OTOČIEK (druh otoc) ================= */
function nastavKolo(){
  const L = st.level, k = L.kola[st.kolo].trim(), znak = k[0];
  st.kolaL = Object.assign({}, L, {mapa: L.mapa.map(r => r.replace(/[\^><v]/, znak))});
  st.prog = J.rozober(k.slice(1));
  st.odhad = null; st.vysl = null; st.napoveda = 0;
  $("napoveda").hidden = true; $("napoveda").innerHTML = "";
}
function pripravKolo(){
  nastavKolo();
  vykresliProgram(); naStart(); aktualizujPocitadlo();
  povedz(otazka());
}
function otazka(){
  const smery = st.prog.filter(b => b.t === "turn").map(b => b.o);
  return tx("otazka")(smery, st.prog.some(b => b.t === "move" || b.t === "jump"));
}
function vysvetli(smer){
  const otocky = st.prog.filter(b => b.t === "turn").length;
  return `${tx("pohlady")[smer]} ${tx("pravidlo")}` + (otocky > 1 ? " " + tx("dveOtocky") : "");
}
/* políčko, na ktoré sa Bot na konci pozerá (alebo kam došiel, ak program má krok) */
function cielOtocky(v){
  const b = v.bot;
  return st.prog.some(x => x.t === "move" || x.t === "jump") ? {x:b.x, y:b.y} : {x:b.x + DX[b.smer], y:b.y + DY[b.smer]};
}
async function otocKoniec(v){
  const L = st.level, c = cielOtocky(v);
  st.vysledokUkazany = true;
  if (st.odhad && st.odhad.x === c.x && st.odhad.y === c.y){
    const p = tx("otocDobre"), slovo = p[Math.floor(Math.random() * p.length)];
    ZVUK.cink(); iskry(c.x, c.y); fxText(slovo, c.x, c.y, "#2E8B3A"); povedz(slovo);
    st.kolo++; aktualizujPocitadlo();
    st.otocCaka = true;
    await cakaj(1400);
    st.otocCaka = false;
    if (st.level !== L) return;
    if (st.kolo >= L.kola.length) return vyhra();
    return pripravKolo();
  }
  st.pokusy++;
  let tip = "";
  if (!st.sipkyLR){ st.sipkyLR = true; aktualizujRuky(); tip = `<span class="bv-tip">${tx("znackyZapnute")}</span>`; }
  else if (st.pokusy >= 2 && !st.napoveda) tip = `<span class="bv-tip">${tx("tipNapoveda")}</span>`;
  const smer = mapa.bot.smer;
  sprava(`${tx("otocInam")} ${vysvetli(smer)}${tip}`, [[tx("znova"), () => { st.odhad = null; naStart(); povedz(otazka()); }]], "chyba", `${tx("otocInamH")} ${tx("pohlady")[smer]}`);
}
/* farebné ruky, tlačidlo left/right pod mapou a farby left/right v blokoch turn */
function aktualizujRuky(){
  const on = rukyFarebne();
  document.body.classList.toggle("pomoc-lr", on);
  $("btnRuky").hidden = !on;
  $("btnRuky").setAttribute("aria-pressed", String(!!st.sipkyLR));
}
async function vyhra(){
  const L = st.level;
  ZVUK.vyhra(); konfety();
  const hyb = st.bot.querySelector(".bot-hyb");
  st.smer = 2; botSmer(2);
  anim(hyb, [{transform:"translateY(0)"}, {transform:"translateY(-26px)"}, {transform:"translateY(0)"}, {transform:"translateY(-18px)"}, {transform:"translateY(0)"}], 900);
  if (!postup[L.id]){ postup[L.id] = 1; uloz("bv-postup", postup); }
  const i = levelIdx(L.id), dalsi = LEVELY[i + 1], lv = LEVELY.filter(l => l.level === L.level);
  const hotove = lv.filter(l => postup[l.id]).length, sv = SVETY.find(s => s.id === L.level);
  const koniecLevelu = !dalsi || dalsi.level !== L.level;
  const pochvaly = tx("pochvaly"), pochvala = pochvaly[Math.floor(Math.random() * pochvaly.length)];
  const stav = hotove === lv.length ? tx("celyLevel")(nazovSveta(sv)) : tx("hotovo")(hotove, lv.length, nazovSveta(sv));
  const tl = [];
  if (dalsi) tl.push([koniecLevelu ? tx("dalsiLevel") : tx("dalsiaMiestnost"), () => { location.hash = dalsi.id; }, "hlavne"]);
  tl.push([tx("levely"), () => { location.hash = ""; }]);
  await cakaj(500);
  sprava(`<span class="bv-pohar">${FAJKA}</span><b>${pochvala}</b><span class="bv-tip">${stav}</span>`, tl, "vyhra", pochvala);
}

/* ================= NÁPOVEDA: tri kroky (rada, začiatok, celé riešenie) ================= */
function napoveda(){
  const L = aktL(), box = $("napoveda"), druh = L.druh || "postav";
  if (druh === "otoc") return napovedaOtoc();
  st.napoveda = Math.min(3, (st.napoveda || 0) + 1);
  const ries = J.rozober(L.riesenie);
  let html, hlas;
  const RADY = tx("rady"), rada = txM(st.level, "tip") || (druh === "postav" && pouzivaKompas(L) ? RADY.kompas : svetPomoc(L) ? tx("radaOtocky") : RADY[druh]);
  if (st.napoveda === 1){ html = `<b>${tx("rada")}</b> ${rada}`; hlas = rada; }
  else if (druh === "kam"){
    const v = J.spusti(L, ries);
    html = `<b>${tx("riesenie")}</b> ${tx("riesenieKam")}`; hlas = tx("riesenieKam");
    st.odhad = {x:v.bot.x, y:v.bot.y}; naStart(); st.napoveda = 3;
  }
  else if (st.napoveda === 2){
    const zac = ries.slice(0, Math.max(1, Math.ceil(ries.length / 3)));
    html = `<b>${tx("zacni")}</b> <code>${J.naText(zac)}</code> …`; hlas = tx("zacniH");
  } else {
    html = `<b>${tx("celeRies")}</b> <code>${J.naText(ries)}</code> <button type="button" class="bv-tl-mal" id="btnVlozRies">${tx("vloz")}</button>`;
    hlas = tx("celeRiesH");
  }
  box.innerHTML = `<p>${html}</p>` + (st.napoveda < 3 ? `<button type="button" class="bv-tl-mal" id="btnViac">${tx("viac")}</button>` : "");
  box.hidden = false;
  povedz(hlas);
  const viac = $("btnViac"); if (viac) viac.addEventListener("click", napoveda);
  const vloz = $("btnVlozRies"); if (vloz) vloz.addEventListener("click", () => { st.prog = J.rozober(aktL().riesenie); zmenaProgramu(); naStart(); });
}

/* nápoveda pri cvičení otočiek: 1 rada podľa toho, kam sa Bot pozerá, 2 značky left a right, 3 správne políčko */
function napovedaOtoc(){
  if (st.bezi || st.otocCaka) return;
  const L = st.level, box = $("napoveda");
  st.napoveda = Math.min(3, (st.napoveda || 0) + 1);
  let html, hlas;
  if (st.napoveda === 1){
    hlas = vysvetli(mapa.bot.smer);
    const tip = txM(L, "tip");
    html = `<b>${tx("rada")}</b> ${hlas}` + (tip ? ` ${tip}` : "");
  } else if (st.napoveda === 2){
    st.sipkyLR = true; aktualizujRuky(); naStart();
    html = `<b>${tx("rada")}</b> ${tx("otocZnacky")}`; hlas = tx("otocZnacky");
  } else {
    st.odhad = cielOtocky(J.spusti(aktL(), st.prog)); naStart();
    html = `<b>${tx("riesenie")}</b> ${tx("otocRiesenie")}`; hlas = tx("otocRiesenie");
    st.odhad = null;
  }
  box.innerHTML = `<p>${html}</p>` + (st.napoveda < 3 ? `<button type="button" class="bv-tl-mal" id="btnViac">${tx("viac")}</button>` : "");
  box.hidden = false;
  povedz(hlas);
  const viac = $("btnViac"); if (viac) viac.addEventListener("click", napoveda);
}
function sprava(html, tlacidla, druh, hlas){
  const s = $("sprava");
  s.className = "bv-sprava " + druh;
  s.innerHTML = `<div class="bv-sprava-in"><p>${html}</p><div class="bv-sprava-tl"></div></div>`;
  const box = s.querySelector(".bv-sprava-tl");
  for (const [t, f, c] of tlacidla){ const b = document.createElement("button"); b.type = "button"; b.className = "bv-tl" + (c ? " " + c : ""); b.textContent = t; b.addEventListener("click", f); box.append(b); }
  s.hidden = false;
  prisposobPlochu();
  if (hlas) povedz(hlas);
  const prvy = box.querySelector("button"); if (prvy) prvy.focus({preventScroll:true});
  const r = s.getBoundingClientRect(); if (r.bottom > innerHeight) s.scrollIntoView({block:"nearest", behavior:"smooth"});
}
function skryjSpravu(){ $("sprava").hidden = true; st.vysledokUkazany = false; prisposobPlochu(); }

/* ---------- výška mapy: Spusti, Krok a Na štart musia byť vždy na obrazovke ----------
   Mapu zmenšíme len toľko, aby sa pod ňu (pri stránke hore) zmestila správa a tlačidlá. Rátame s malou výškou okna
   (lišta prehliadača ukázaná) a so spodným pásom systému (env(safe-area-inset-bottom) pri zobrazení cez celý displej). */
const sondaSpodok = document.createElement("div");
sondaSpodok.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom, 0px);visibility:hidden;pointer-events:none";
document.body.append(sondaSpodok);
function prisposobPlochu(){
  if (!st.level || $("hra").hidden) return;
  const svg = $("svg"), plocha = svg.closest(".bv-plocha");
  const vh = document.documentElement.clientHeight || innerHeight;
  const rs = svg.getBoundingClientRect(), rp = plocha.getBoundingClientRect();
  /* poloha plochy pri stránke na začiatku (lepkavá plocha na PC a tablete začína hore v mriežke hry) */
  const hore = getComputedStyle(plocha).position === "sticky" ? $("hra").getBoundingClientRect().top : rp.top;
  const nad = hore + scrollY + (rs.top - rp.top);
  const pod = rp.bottom - rs.bottom;
  const volne = vh - nad - pod - sondaSpodok.offsetHeight - 14;
  const najmenej = Math.min(240, vh * .45);
  svg.style.maxHeight = Math.round(Math.max(najmenej, volne)) + "px";
}
if ("ResizeObserver" in window){
  const ro = new ResizeObserver(() => prisposobPlochu());
  [document.querySelector(".hl"), document.querySelector(".bv-lista"), document.querySelector(".bv-uloha"), $("napoveda"), $("sprava"), document.querySelector(".bv-ovladanie")].forEach(e => e && ro.observe(e));
}
window.addEventListener("resize", prisposobPlochu);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(prisposobPlochu);

/* „Pre rodiča“ v hre: plávajúci panel sa zavrie ťukom mimo neho */
document.addEventListener("pointerdown", e => {
  const d = $("info");
  if (d.open && document.body.classList.contains("v-hre") && !e.target.closest("#info")) d.open = false;
});

/* ---------- hádanka: ťuk na políčko ---------- */
$("svg").addEventListener("click", e => {
  const r = e.target.closest(".bv-tuk");
  if (!r || st.bezi || !lenCitaj(st.level) || st.otocCaka) return;
  if (st.vysledokUkazany || st.idx) naStart();
  st.odhad = {x:Number(r.dataset.x), y:Number(r.dataset.y)};
  ukazOdhad(st.odhad.x, st.odhad.y);
  ZVUK.pridaj();
  aktualizujTlacidla();
  /* pri cvičení otočiek sa program pustí hneď po ťuku */
  if (st.level.druh === "otoc"){ st.otocCaka = true; setTimeout(() => { st.otocCaka = false; spusti(false); }, 300); }
});
function ukazOdhad(x, y){
  const g = $("stopy"); g.querySelectorAll(".odhad").forEach(o => o.remove());
  const px = x * S, py = y * S + V;
  g.append(el("g", {class:"odhad"}, `<rect x="${px + 4}" y="${py + 4}" width="${S - 8}" height="${S - 8}" rx="8" fill="#FFD23F" opacity=".45" stroke="#C98A00" stroke-width="4" stroke-dasharray="10 7"/>
    <rect x="${px + 22}" y="${py + 14}" width="5" height="44" fill="#2E2B36"/><path d="M${px + 27} ${py + 14} H${px + 58} L${px + 50} ${py + 24} L${px + 58} ${py + 34} H${px + 27} Z" fill="#E0463F"/>`));
}

/* ================= tlačidlá a nastavenia ================= */
$("btnNapoveda").addEventListener("click", napoveda);
$("btnSpusti").addEventListener("click", () => spusti(false));
$("btnKrok").addEventListener("click", () => spusti(true));
$("btnNaStart").addEventListener("click", () => { naStart(); });
$("btnRuky").addEventListener("click", () => { st.sipkyLR = !st.sipkyLR; aktualizujRuky(); botSmer(st.smer); });
$("btnLevely").addEventListener("click", () => { location.hash = ""; });
$("btnVymaz").addEventListener("click", () => {
  const b = $("btnVymaz");
  if (!st.prog.length) return;
  if (b.dataset.istota !== "1"){ b.dataset.istota = "1"; b.textContent = tx("naozajVymaz"); setTimeout(() => { b.dataset.istota = ""; b.textContent = tx("html").vymaz; }, 2500); return; }
  b.dataset.istota = ""; b.textContent = tx("html").vymaz;
  st.prog = []; st.vybrany = null; ZVUK.zmaz(); zmenaProgramu(); naStart();
});
$("btnPovodny").addEventListener("click", () => { st.prog = J.rozober(aktL().start); zmenaProgramu(); naStart(); });
$("btnZmazPostup").addEventListener("click", () => {
  const b = $("btnZmazPostup");
  if (b.dataset.istota !== "1"){ b.dataset.istota = "1"; b.textContent = "Naozaj zmazať, čo je hotové?"; setTimeout(() => { b.dataset.istota = ""; b.textContent = "Zmazať postup"; }, 3000); return; }
  postup = {}; uloz("bv-postup", postup); b.dataset.istota = ""; b.textContent = "Zmazať postup";
  if (!st.level) vykresliVyber();
});
$("ulohaRepro").addEventListener("click", () => { if (nast.hlas !== "1"){ nast.hlas = "1"; ulozNast(); } povedz(txM(st.level, "uloha")); });
document.querySelectorAll("[data-nast]").forEach(b => b.addEventListener("click", () => {
  nast[b.dataset.nast] = b.dataset.hod; ulozNast();
  if (b.dataset.nast === "zobraz" && st.level){ vykresliZasobu(); vykresliProgram(); }
  if (b.dataset.nast === "hlas" && nast.hlas !== "1" && "speechSynthesis" in window) speechSynthesis.cancel();
  if (b.dataset.nast === "jazyk") zmenJazyk();
  if (b.dataset.nast === "ruky" && st.level){ aktualizujRuky(); botSmer(st.smer); }
  if (b.dataset.nast === "mat" && st.level && st.level.mat100){
    const Lr = aktL();
    if (Lr.start) st.prog = J.rozober(Lr.start); else st.prog = [];
    st.napoveda = 0; $("napoveda").hidden = true; $("napoveda").innerHTML = "";
    $("ulohaText").textContent = txM(st.level, "uloha");
    vykresliZasobu(); naStart(); vykresliProgram();
    povedz(txM(st.level, "uloha"));
  }
}));
function zmenJazyk(){
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  prelozStranku(); vyberHlas(); zavriVolby(false);
  if (st.level){
    const L = st.level, sv = SVETY.find(s => s.id === L.level), vyp = sv.vyprava || 1;
    const svetyVyp = SVETY.filter(s => (s.vyprava || 1) === vyp), lv = LEVELY.filter(l => l.level === L.level);
    $("lvNazov").textContent = `Level ${svetyVyp.indexOf(sv) + 1} ${nazovSveta(sv)} · ${tx("miestnost")} ${lv.indexOf(L) + 1} ${tx("z")} ${lv.length} · ${txM(L, "nazov")}`;
    $("ulohaText").textContent = txM(L, "uloha");
    if (st.napoveda){ st.napoveda--; napoveda(); }
    if (!st.bezi) naStart();
    vykresliZasobu(); vykresliProgram(); aktualizujPocitadlo();
    povedz(txM(L, "uloha"));
  } else vykresliVyber();
}
function ulozNast(){
  uloz("bv-nastavenia", nast);
  document.querySelectorAll("[data-nast]").forEach(b => b.setAttribute("aria-pressed", String(nast[b.dataset.nast] === b.dataset.hod)));
  document.body.classList.toggle("len-text", nast.zobraz === "text");
}
document.addEventListener("keydown", e => {
  if (!st.level || e.target.closest("select, button, input, #volby")) return;
  if (e.key === "Enter" && st.level.druh !== "otoc"){ spusti(false); e.preventDefault(); }
});

ulozNast();
prelozStranku();
podlaAdresy();
})();
