/* Programko s Botom – levely a miestnosti. Level (Lúka, Les, ...) má niekoľko miestností, každá miestnosť je jedna úloha.
   Nová miestnosť = skopíruj jeden blok { ... } v BV_MIESTNOSTI, zmeň mapu a texty, potom spusti
   `node kontrola-levelov.js` (overí, že riešenie funguje a zmestí sa do limitu blokov).
   Nový level = nový riadok v BV_LEVELY a miestnosti s jeho id v poli level.

   Znaky v mape:  > < ^ v  Bot a kam sa pozerá     .  zem      D  diamant
                  #  prekážka levelu (ker, strom, skala, ľad)   T  strom   K  kameň   S  snehuliak
                  W  voda (Bot spadne dnu)   B  blato (dá sa prejsť, Bot sa zašpiní)   F  kvet (dá sa prejsť)
   Vzhľad zeme a prekážky # sa berie podľa id levelu (luka, les, bana, sneh) z programuj-kresby.js.

   Polia miestnosti:
     kto        kto zadáva úlohu: "ema" alebo "ben"
     uloha      zadanie, prečíta ho hlas
     druh       "postav" (predvolené), "oprav" (pokazený program), "dokonci" (začatý program), "kam" (kde Bot skončí)
     start      hotový program pre oprav, dokonci a kam (zapísaný textom ako riesenie)
     bloky      ktoré bloky sú v zásobe
     najviac    najviac blokov v programe (krúžok má najviac 18)
     najkratsi  počet blokov riešenia (len pre kontrolu)
     riesenie   jedno správne riešenie (ukáže ho posledný krok nápovedy)
     tip        prvý krok nápovedy (nepovinné, inak sa ukáže všeobecná rada)                                  */
window.BV_LEVELY = [
  {id:"luka", nazov:"Lúka", popis:"prvé kroky"},
  {id:"les",  nazov:"Les",  popis:"opakovanie"},
  {id:"bana", nazov:"Baňa", popis:"cúvanie a hádanky"},
  {id:"sneh", nazov:"Sneh", popis:"veľké výzvy"}
];

window.BV_MIESTNOSTI = [
/* ===================== LEVEL 1 LÚKA: poradie príkazov ===================== */
{ id:"luka-1", level:"luka", nazov:"Prvé kroky", kto:"ema",
  uloha:"Bot, choď k diamantu a zober ho!",
  mapa:[
    "#######",
    "#F.F..#",
    "#>..D.#",
    "#..F.F#",
    "#######"],
  bloky:["move","collect"], najviac:8, najkratsi:4,
  riesenie:"move forward, move forward, move forward, collect",
  tip:"Spočítaj políčka po diamant. Toľkokrát daj move forward a potom collect." },

{ id:"luka-2", level:"luka", nazov:"Za roh", kto:"ben",
  uloha:"Diamant je za rohom. Bot sa musí otočiť.",
  mapa:[
    "#######",
    "#>...F#",
    "#TTT.T#",
    "#F.WD.#",
    "#######"],
  bloky:["move","turn","collect"], najviac:10, najkratsi:7,
  riesenie:"move forward, move forward, move forward, turn right, move forward, move forward, collect",
  tip:"Turn right otočí Bota na mieste. Potom znova move forward." },

{ id:"luka-3", level:"luka", nazov:"Dva diamanty", kto:"ema",
  uloha:"Zober oba diamanty.",
  mapa:[
    "########",
    "#.F..F.#",
    "#>D..D.#",
    "#..F...#",
    "########"],
  bloky:["move","turn","collect"], najviac:10, najkratsi:6,
  riesenie:"move forward, collect, move forward, move forward, move forward, collect" },

{ id:"luka-4", level:"luka", nazov:"Okolo jazierka", kto:"ben",
  uloha:"Pozor na vodu! Obíď jazierko. Blato nevadí.",
  mapa:[
    "#######",
    "#..B.D#",
    "#>.WW.#",
    "#F.WW.#",
    "#######"],
  bloky:["move","turn","collect"], najviac:12, najkratsi:8,
  riesenie:"move forward, turn left, move forward, turn right, move forward, move forward, move forward, collect",
  tip:"Najprv krok, potom hore cez turn left, a ďalej doprava." },

{ id:"luka-5", level:"luka", nazov:"Cúvaj!", kto:"ema",
  uloha:"Diamant je za Botom. Skús cúvať: move backward.",
  mapa:[
    "#######",
    "#F..F.#",
    "#.D.>T#",
    "#.F...#",
    "#######"],
  bloky:["move","turn","collect"], najviac:8, najkratsi:3,
  riesenie:"move backward, move backward, collect",
  tip:"V bloku move ťukni na forward a vyber backward." },

{ id:"luka-6", level:"luka", nazov:"Kľukatá cesta", kto:"ben",
  uloha:"Výzva! Prejdi kľukatú cestu a zober dva diamanty.",
  mapa:[
    "#######",
    "#>.D#F#",
    "#TT.#.#",
    "#F#..D#",
    "#######"],
  bloky:["move","turn","collect"], najviac:14, najkratsi:10,
  riesenie:"move forward, move forward, collect, turn right, move forward, move forward, turn left, move forward, move forward, collect" },

/* ===================== LEVEL 2 LES: repeat ===================== */
{ id:"les-1", level:"les", nazov:"Dlhá cesta", kto:"ema",
  uloha:"Cesta je dlhá a blokov je málo. Skús repeat: zopakuje, čo dáš dovnútra.",
  mapa:[
    "#########",
    "#..F...F#",
    "#>.....D#",
    "#.F..F..#",
    "#########"],
  bloky:["move","turn","collect","repeat"], najviac:4, najkratsi:3,
  riesenie:"repeat 6 { move forward }, collect",
  tip:"Daj repeat, do neho move forward a v repeat nastav, koľkokrát." },

{ id:"les-2", level:"les", nazov:"Diamant za diamantom", kto:"ben",
  uloha:"Na každom políčku je diamant. Krok a zober, krok a zober…",
  mapa:[
    "########",
    "#.F..F.#",
    "#>DDDDD#",
    "#F..F..#",
    "########"],
  bloky:["move","turn","collect","repeat"], najviac:5, najkratsi:3,
  riesenie:"repeat 5 { move forward, collect }",
  tip:"Do repeat sa zmestia aj dva bloky naraz." },

{ id:"les-3", level:"les", nazov:"Roh v lese", kto:"ema",
  uloha:"Choď lesom až k diamantu. Repeat ti ušetrí bloky.",
  mapa:[
    "########",
    "#>....##",
    "##F#T.##",
    "#F##..F#",
    "#.F##.##",
    "#####D##",
    "########"],
  bloky:["move","turn","collect","repeat"], najviac:7, najkratsi:6,
  riesenie:"repeat 4 { move forward }, turn right, repeat 4 { move forward }, collect" },

{ id:"les-4", level:"les", nazov:"Schody", kto:"ben",
  uloha:"Diamanty sú na schodoch. Jeden schod: krok, otoč, krok, otoč, zober.",
  mapa:[
    "#######",
    "####FF#",
    "####D.#",
    "###D.F#",
    "##D.###",
    "#>.####",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 3 { move forward, turn left, move forward, turn right, collect }",
  tip:"Najprv poskladaj jeden schod. Potom ho celý vlož do repeat." },

{ id:"les-5", level:"les", nazov:"Oprav program", kto:"ema", druh:"oprav",
  uloha:"Ben poskladal program, ale Bot narazí do stromu. Nájdi chybu a oprav ju.",
  mapa:[
    "#######",
    "#>..#F#",
    "#F#.#.#",
    "#..D..#",
    "#######"],
  start:"repeat 2 { move forward }, turn left, repeat 2 { move forward }, collect",
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 2 { move forward }, turn right, repeat 2 { move forward }, collect",
  tip:"Pusti program po krokoch. Kde sa Bot otočí zle?" },

{ id:"les-6", level:"les", nazov:"Okolo jazera", kto:"ben",
  uloha:"Výzva! Obíď celé jazero a zober štyri diamanty.",
  mapa:[
    "#######",
    "#>.D..#",
    "#.WWW.#",
    "#DWWWD#",
    "#.WWW.#",
    "#..D..#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:9, najkratsi:7,
  riesenie:"repeat 4 { move forward, move forward, collect, move forward, move forward, turn right }",
  tip:"Každá strana jazera je rovnaká. Poskladaj jednu stranu a daj ju do repeat 4." },

/* ===================== LEVEL 3 BAŇA: cúvanie, hádanky, dokončenie ===================== */
{ id:"bana-1", level:"bana", nazov:"Kam pôjde Bot?", kto:"ema", druh:"kam",
  uloha:"Prečítaj program. Ťukni na políčko, kde Bot skončí.",
  mapa:[
    "#######",
    "#K....#",
    "#>....#",
    "#....K#",
    "#######"],
  start:"move forward, move forward, turn right, move forward",
  bloky:[], najviac:18, najkratsi:4,
  riesenie:"move forward, move forward, turn right, move forward" },

{ id:"bana-2", level:"bana", nazov:"Tam a späť", kto:"ben",
  uloha:"Jeden diamant je pred Botom, druhý za ním.",
  mapa:[
    "#########",
    "###K#K###",
    "#.D.>.D.#",
    "###K#K###",
    "#########"],
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 2 { move forward }, collect, repeat 4 { move backward }, collect" },

{ id:"bana-3", level:"bana", nazov:"Dokonči program", kto:"ema", druh:"dokonci",
  uloha:"Začiatok programu je hotový. Dokonči ho, aby Bot zobral diamant.",
  mapa:[
    "#######",
    "####D##",
    "#K##.K#",
    "#>...##",
    "#..K..#",
    "#######"],
  start:"repeat 3 { move forward }, turn left",
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 3 { move forward }, turn left, repeat 2 { move forward }, collect" },

{ id:"bana-4", level:"bana", nazov:"Diamantová žila", kto:"ben",
  uloha:"Diamanty sú v rade a za rohom. Zober všetkých šesť.",
  mapa:[
    "#######",
    "#>DDDK#",
    "#K##D##",
    "#.#.D.#",
    "#...D.#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:7,
  riesenie:"repeat 3 { move forward, collect }, turn right, repeat 3 { move forward, collect }" },

{ id:"bana-5", level:"bana", nazov:"Kam pôjde Bot s repeat?", kto:"ema", druh:"kam",
  uloha:"Aj tu je repeat. Ťukni na políčko, kde Bot skončí.",
  mapa:[
    "#######",
    "#>....#",
    "#...K.#",
    "#.....#",
    "#K....#",
    "#######"],
  start:"repeat 2 { move forward, move forward, turn right }",
  bloky:[], najviac:18, najkratsi:4,
  riesenie:"repeat 2 { move forward, move forward, turn right }" },

{ id:"bana-6", level:"bana", nazov:"Úzky tunel", kto:"ben",
  uloha:"Výzva! Tunel ide šikmo dolu. Máš najviac sedem blokov.",
  mapa:[
    "########",
    "#>D#####",
    "##.D####",
    "###.D###",
    "####.D##",
    "#####.##",
    "########"],
  bloky:["move","turn","collect","repeat"], najviac:7, najkratsi:6,
  riesenie:"repeat 4 { move forward, collect, turn right, move forward, turn left }",
  tip:"Jeden schod dolu: krok, zober, otoč, krok, otoč späť." },

/* ===================== LEVEL 4 SNEH: všetko spolu ===================== */
{ id:"sneh-1", level:"sneh", nazov:"Snehová cesta", kto:"ema",
  uloha:"Zober tri diamanty medzi snehuliakmi.",
  mapa:[
    "#######",
    "#D..DS#",
    "#.#S.##",
    "#^##D.#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:14, najkratsi:11,
  riesenie:"repeat 2 { move forward }, collect, turn right, repeat 3 { move forward }, collect, turn right, repeat 2 { move forward }, collect" },

{ id:"sneh-2", level:"sneh", nazov:"Repeat v repeat", kto:"ben",
  uloha:"Bonus! Každá strana má dva diamanty. Dá sa to aj so šiestimi blokmi.",
  mapa:[
    "######",
    "#>DD.#",
    "#D##D#",
    "#D##D#",
    "#.DD.#",
    "######"],
  bloky:["move","turn","collect","repeat"], najviac:9, najkratsi:6,
  riesenie:"repeat 4 { repeat 2 { move forward, collect }, move forward, turn right }",
  tip:"Repeat sa dá vložiť aj do iného repeat." },

{ id:"sneh-3", level:"sneh", nazov:"Oprav program", kto:"ema", druh:"oprav",
  uloha:"Bot sa otočí priskoro a narazí. Oprav jedno číslo.",
  mapa:[
    "#######",
    "#>DDDD#",
    "#.S##D#",
    "#..S#D#",
    "#######"],
  start:"repeat 3 { move forward, collect }, turn right, repeat 2 { move forward, collect }",
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:7,
  riesenie:"repeat 4 { move forward, collect }, turn right, repeat 2 { move forward, collect }",
  tip:"Spočítaj diamanty v hornom rade." },

{ id:"sneh-4", level:"sneh", nazov:"Kam pôjde Bot?", kto:"ben", druh:"kam",
  uloha:"Pozor, Bot na konci cúva. Ťukni, kde skončí.",
  mapa:[
    "########",
    "#......#",
    "#.S....#",
    "#......#",
    "#.>....#",
    "########"],
  start:"move forward, turn left, repeat 3 { move forward }, turn right, move backward, move backward",
  bloky:[], najviac:18, najkratsi:7,
  riesenie:"move forward, turn left, repeat 3 { move forward }, turn right, move backward, move backward" },

{ id:"sneh-5", level:"sneh", nazov:"Okolo snehuliakov", kto:"ema",
  uloha:"Choď okolo snehuliakov a zober oba diamanty.",
  mapa:[
    "#######",
    "#>...D#",
    "#SSSS.#",
    "#D....#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:12, najkratsi:10,
  riesenie:"repeat 4 { move forward }, collect, turn right, repeat 2 { move forward }, turn right, repeat 4 { move forward }, collect" },

{ id:"sneh-6", level:"sneh", nazov:"Veľká výprava", kto:"ben",
  uloha:"Posledná výzva! Diamanty sú v malých jaskynkách. Bez repeat sa to nezmestí.",
  mapa:[
    "#########",
    "#########",
    "##.D#D#D#",
    "#>......#",
    "#########"],
  bloky:["move","turn","collect","repeat"], najviac:10, najkratsi:8,
  riesenie:"repeat 3 { move forward, move forward, turn left, move forward, collect, move backward, turn right }",
  tip:"Jedna jaskynka: dva kroky, otoč, krok dnu, zober, cúvni von, otoč späť." }
];
