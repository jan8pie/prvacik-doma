/* Programko s Botom – levely a miestnosti. Level (Lúka, Les, ...) má niekoľko miestností, každá miestnosť je jedna úloha.
   Nová miestnosť = skopíruj jeden blok { ... } v BV_MIESTNOSTI, zmeň mapu a texty, potom spusti
   `node kontrola-levelov.js` (overí, že riešenie funguje a zmestí sa do limitu blokov).
   Nový level = nový riadok v BV_LEVELY a miestnosti s jeho id v poli level.

   Znaky v mape:  > < ^ v  Bot a kam sa pozerá     .  zem      D  diamant
                  #  prekážka levelu (ker, strom, skala, ľad)   T  strom   K  kameň   S  snehuliak
                  W  voda (Bot spadne dnu)   B  blato (dá sa prejsť, Bot sa zašpiní)   F  kvet (dá sa prejsť)
                  2 – 9  kôpka vecí (collect treba toľkokrát)   M  muchotrávka (nezbierať!)
                  P  plot (cez plot, vodu a kameň K sa dá preskočiť príkazom jump, cez stromy a skaly # nie)
   Čo sa zbiera, určuje vec v BV_LEVELY (diamant, jablko, krystal, minca); miestnosť ju môže zmeniť poľom vec.
   Bloky v zásobe: move (forward/backward), kompas (move north/south/east/west), turn, collect, jump, repeat.
   Vzhľad zeme a prekážky # sa berie podľa id levelu (luka, les, bana, sneh) z programuj-kresby.js.

   Polia miestnosti:
     kto        kto zadáva úlohu: "ema" alebo "ben"
     uloha      zadanie, prečíta ho hlas
     druh       "postav" (predvolené), "oprav" (pokazený program), "dokonci" (začatý program), "kam" (kde Bot skončí),
                "otoc" (cvičenie otočiek: niekoľko kôl, dieťa ťukne na políčko, kam sa Bot pozrie)
     kola       pri druh "otoc": zoznam kôl, každé = znak smeru Bota na štarte (^ > v <) a program, napr. "v turn left"
     pomoc      v leveli Vľavo, vpravo: "vzdy" (predvolené) = pri Botovi sú značky left a right,
                "po-chybe" = značky sa ukážu až po chybe (farebné ruky má Bot vždy)
     start      hotový program pre oprav, dokonci a kam (zapísaný textom ako riesenie)
     bloky      ktoré bloky sú v zásobe
     najviac    najviac blokov v programe (krúžok má najviac 18)
     najkratsi  počet blokov riešenia (len pre kontrolu)
     riesenie   jedno správne riešenie (ukáže ho posledný krok nápovedy)
     tip        prvý krok nápovedy (nepovinné, inak sa ukáže všeobecná rada)
     vzor       true = miestnosť učí, ako funguje repeat: na štarte ostane priesvitný Bot (východzia poloha),
                začiatok každého kola sa farebne označí (zelená = Bot sa pozerá ako v 1. kole, oranžová = inak)
                a hlásenia pri chybe vysvetlia, že na konci kola má byť Bot zas ako na začiatku            */
window.BV_LEVELY = [
  {id:"luka", nazov:"Lúka", popis:"prvé kroky"},
  {id:"otocky", nazov:"Vľavo, vpravo", popis:"turn z pohľadu Bota", pomoc:true},
  {id:"les",  nazov:"Les",  popis:"opakovanie"},
  {id:"vzory", nazov:"Vzory", popis:"ako funguje repeat"},
  {id:"bana", nazov:"Baňa", popis:"cúvanie a hádanky"},
  {id:"sneh", nazov:"Sneh", popis:"veľké výzvy"},
  {id:"hrad", nazov:"Hrad", popis:"repeat v repeat", vec:"smaragd"},
  {id:"sad",  nazov:"Sad",  popis:"kôpky jabĺk a muchotrávky", vec:"jablko"},
  {id:"hory", nazov:"Hory", popis:"nový príkaz jump", vec:"krystal"},
  {id:"ostrov", nazov:"Ostrov", popis:"svetové strany N, S, E, W", vec:"minca"}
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

/* ===================== LEVEL 2 VĽAVO, VPRAVO: turn left / right z pohľadu Bota =====================
   Deti v 6 – 7 rokoch ešte nie vždy pohotovo určia vľavo a vpravo ani zo svojho pohľadu, nieto z pohľadu postavičky.
   Pomôcky: Bot má farebné ruky (left modrá, right oranžová), pri Botovi sú značky left a right a pri každom turn
   Bot najprv zdvihne ruku, ku ktorej sa otočí. Postup: Bot sa pozerá ako dieťa (hore) → nabok → k dieťaťu (naopak!)
   → všetko zmiešané bez značiek → cesta s Botom otočeným k dieťaťu → výzva. */
{ id:"otocky-1", level:"otocky", nazov:"Ako ty", kto:"ema", druh:"otoc",
  uloha:"Bot sa pozerá hore, rovnako ako ty. Bot sa otočí. Ťukni na políčko, kam sa bude pozerať.",
  mapa:[
    "#####",
    "#F.T#",
    "#.^.#",
    "#T.F#",
    "#####"],
  kola:["^ turn right", "^ turn left", "^ turn left", "^ turn right"],
  tip:"Zdvihni ruku, ktorou píšeš. Je to tvoja pravá ruka, right. Bot sa pozerá rovnako ako ty, takže jeho right je na tej istej strane." },

{ id:"otocky-2", level:"otocky", nazov:"Bot sa pozerá nabok", kto:"ben", druh:"otoc",
  uloha:"Teraz sa Bot pozerá nabok. Pozri na jeho ruky: modrá je left, oranžová je right. Kam sa Bot pozrie?",
  mapa:[
    "#####",
    "#T.F#",
    "#.>.#",
    "#F.K#",
    "#####"],
  kola:["> turn left", "> turn right", "< turn right", "< turn left", "> turn left", "< turn right"],
  tip:"Nakloň hlavu alebo tablet tak, aby sa Bot pozeral hore, preč od teba. Potom je left vľavo a right vpravo." },

{ id:"otocky-3", level:"otocky", nazov:"Bot sa pozerá na teba", kto:"ema", druh:"otoc",
  uloha:"Bot sa pozerá na teba. Pozor, je to naopak! Botova left ruka je na tvojej pravej strane.",
  mapa:[
    "#####",
    "#F.F#",
    "#.v.#",
    "#T.T#",
    "#####"],
  kola:["v turn left", "v turn right", "v turn right", "v turn left", "v turn left", "v turn right"],
  tip:"Postav sa a otoč sa chrbtom k tabletu. Teraz sa pozeráš rovnako ako Bot. Zdvihni ľavú ruku: tam sa Bot otočí pri turn left." },

{ id:"otocky-4", level:"otocky", nazov:"Všetky strany", kto:"ben", druh:"otoc", pomoc:"po-chybe",
  uloha:"Výzva! Bot sa pozerá na všetky strany. Značky left a right sa ukážu, len keď sa pomýliš. Pomôžu ti Botove ruky.",
  mapa:[
    "#####",
    "#K.F#",
    "#.^.#",
    "#F.T#",
    "#####"],
  kola:["> turn right", "v turn left", "< turn left", "^ turn right", "v turn right", "< turn right", "> turn left", "v turn left"] },

{ id:"otocky-5", level:"otocky", nazov:"Cesta k tebe", kto:"ema",
  uloha:"Bot ide k tebe a pozerá sa na teba. Pri každom turn sa pozri na jeho ruky.",
  mapa:[
    "#######",
    "#v.F.T#",
    "#.TT.F#",
    "#..F#.#",
    "#T#D.F#",
    "#######"],
  bloky:["move","turn","collect"], najviac:12, najkratsi:8,
  riesenie:"move forward, move forward, turn left, move forward, move forward, turn right, move forward, collect",
  tip:"Bot sa pozerá na teba, takže left je na tvojej pravej strane. Pusti program tlačidlom Krok a pri každom turn sa pozri, ktorú ruku Bot zdvihne." },

{ id:"otocky-6", level:"otocky", nazov:"Kľukatá cesta späť", kto:"ben", pomoc:"po-chybe",
  uloha:"Výzva! Bot ide doľava a potom dolu. Zober oba diamanty. Značky left a right sa ukážu, keď sa niečo pokazí.",
  mapa:[
    "########",
    "#TFT..<#",
    "#FDT.TF#",
    "#F..DW.#",
    "########"],
  bloky:["move","turn","collect"], najviac:14, najkratsi:12,
  riesenie:"move forward, move forward, turn left, move forward, move forward, collect, turn right, move forward, move forward, turn right, move forward, collect",
  tip:"Na začiatku sa Bot pozerá doľava. Jeho left ruka je dolu. Diamant je dolu, preto turn left." },

/* ===================== LEVEL 3 LES: repeat ===================== */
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
  riesenie:"repeat 3 { move forward, turn left, move forward, turn right, collect }", vzor:true,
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

/* ===================== LEVEL 4 VZORY: ako funguje repeat =====================
   Krok po kroku k tomu, že kolo opakovania musí skončiť tak, ako začalo (Bot na rovnakom mieste vzoru, otočený rovnako):
   1 dlhý program bez repeat (cítiť, že sa to opakuje), 2 hotový jeden schod zabaliť do repeat, 3 prečítať repeat,
   4 opraviť kolo, ktoré nekončí vo východzej polohe, 5 najprv sa pripraviť do východzej polohy, 6 vrátiť sa po diamante. */
{ id:"vzory-1", level:"vzory", nazov:"Schod po schode", kto:"ema", vzor:true,
  uloha:"Zober tri diamanty na schodoch. Repeat tu ešte nie je. Všimni si, čo robíš stále dookola.",
  mapa:[
    "#######",
    "#>D.F.#",
    "#F.D..#",
    "#.F.D.#",
    "#######"],
  bloky:["move","turn","collect"], najviac:14, najkratsi:12,
  riesenie:"move forward, collect, turn right, move forward, turn left, move forward, collect, turn right, move forward, turn left, move forward, collect",
  tip:"Jeden schod: move forward, collect, turn right, move forward, turn left. Po schode sa Bot pozerá zas doprava, ako na začiatku. Potom urob ten istý schod znova." },

{ id:"vzory-2", level:"vzory", nazov:"Zabaľ schod do repeat", kto:"ben", druh:"dokonci", vzor:true,
  uloha:"Program na jeden schod je hotový. Pusti ho a pozri, ako Bot skončí. Potom celý program vlož do repeat.",
  mapa:[
    "########",
    "#>D.F..#",
    "#F.D..T#",
    "#.F.D..#",
    "#T...D.#",
    "#.F.T..#",
    "########"],
  start:"move forward, collect, turn right, move forward, turn left",
  bloky:["move","turn","collect","repeat"], najviac:7, najkratsi:6,
  riesenie:"repeat 4 { move forward, collect, turn right, move forward, turn left }",
  tip:"Pridaj repeat a presuň doň všetkých päť blokov. Diamanty sú štyri, tak repeat 4." },

{ id:"vzory-3", level:"vzory", nazov:"Kam zíde Bot?", kto:"ema", druh:"kam", vzor:true,
  uloha:"Bot zopakuje jeden schod trikrát. Ťukni na políčko, kde Bot skončí.",
  mapa:[
    "#######",
    "#>..F.#",
    "#.F...#",
    "#F....#",
    "#..#..#",
    "#######"],
  start:"repeat 3 { move forward, turn right, move forward, turn left }",
  bloky:[], najviac:18, najkratsi:5,
  riesenie:"repeat 3 { move forward, turn right, move forward, turn left }",
  tip:"Jedno kolo je jeden schod: o políčko doprava a o políčko dolu. Kolá sú tri, tak Bot zíde tri schody." },

{ id:"vzory-4", level:"vzory", nazov:"Oprav kolo", kto:"ben", druh:"oprav", vzor:true,
  uloha:"Prvé kolo vyjde, ale v druhom Bot narazí. Na konci kola sa Bot nepozerá tak ako na začiatku. Oprav to.",
  mapa:[
    "#######",
    "####D.#",
    "###D.F#",
    "##D..T#",
    "#>.F..#",
    "#######"],
  start:"repeat 3 { move forward, turn left, move forward, collect }",
  bloky:["move","turn","collect","repeat"], najviac:7, najkratsi:6,
  riesenie:"repeat 3 { move forward, turn left, move forward, turn right, collect }",
  tip:"Na začiatku kola sa Bot pozerá doprava. Na konci kola sa musí pozerať zas doprava. Chýba jeden turn." },

{ id:"vzory-5", level:"vzory", nazov:"Najprv sa priprav", kto:"ema", vzor:true,
  uloha:"Bot sa pozerá hore, ale schody idú doprava dolu. Najprv ho otoč do východzej polohy. Potom opakuj schod.",
  mapa:[
    "#######",
    "#^D.F.#",
    "#F.D..#",
    "#.F.D.#",
    "#T..F.#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:7, najkratsi:7,
  riesenie:"turn right, repeat 3 { move forward, collect, turn right, move forward, turn left }",
  tip:"Prvý blok je turn right, ten je mimo repeat. Až potom repeat 3 a v ňom jeden schod." },

{ id:"vzory-6", level:"vzory", nazov:"Výklenky", kto:"ben", vzor:true,
  uloha:"Výzva! Diamanty sú v malých výklenkoch. Po každom diamante sa Bot vráti a otočí, aby mohol ísť ďalej.",
  mapa:[
    "#########",
    "###D#D#D#",
    "#>......#",
    "#########"],
  bloky:["move","turn","collect","repeat"], najviac:9, najkratsi:8,
  riesenie:"repeat 3 { move forward, move forward, turn left, move forward, collect, move backward, turn right }",
  tip:"Jedno kolo: dva kroky, otoč sa doľava, krok, collect, cúvni, otoč sa doprava. Potom je Bot zas ako na začiatku kola." },

/* ===================== LEVEL 5 BAŇA: cúvanie, hádanky, dokončenie ===================== */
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
  riesenie:"repeat 4 { move forward, collect, turn right, move forward, turn left }", vzor:true,
  tip:"Jeden schod dolu: krok, zober, otoč, krok, otoč späť. Potom sa Bot pozerá zas doprava ako na začiatku a schod sa môže zopakovať." },

/* ===================== LEVEL 6 SNEH: všetko spolu ===================== */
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
  tip:"Jedna jaskynka: dva kroky, otoč, krok dnu, zober, cúvni von, otoč späť." },
/* ===================== LEVEL 7 HRAD: pred/za repeat a vnorené repeat =====================
   Krok po kroku k vnoreným repeat cyklom (príprava pred Sadom):
   1 čo sa deje len raz patrí ZA repeat (oprav), 2 raz PRED, opakovanie DNU, raz ZA (postav),
   3 prvý vnorený repeat bez otáčania na 3 kôpkach po 4 (dokonci), 4 čítanie vnoreného repeat + blok za ním (kam),
   5 oprava najčastejšej chyby: turn right dnu vs. za vnútorným repeat (oprav), 6 dve rovnaké cesty okolo múru s kôpkami (postav). */
{ id:"hrad-1", level:"hrad", nazov:"Len raz na konci", kto:"ema", druh:"oprav",
  uloha:"Ben dal collect dovnútra repeat, ale smaragd je až na konci cesty. Čo sa deje len raz, patrí za repeat. Oprav program!",
  mapa:[
    "########",
    "#F....F#",
    "#>....D#",
    "#.F..F.#",
    "########"],
  start:"repeat 5 { move forward, collect }",
  bloky:["move","turn","collect","repeat"], najviac:5, najkratsi:3,
  riesenie:"repeat 5 { move forward }, collect",
  tip:"Vytiahni blok collect von z oranžového repeat a polož ho až pod neho. Potom Bot najprv prejde 5 krokov a nakoniec raz zoberie smaragd." },

{ id:"hrad-2", level:"hrad", nazov:"Pred, dnu a za", kto:"ben",
  uloha:"Bot sa pozerá hore, ale smaragd je vpravo. Najprv sa raz otoč pred repeat, potom zopakuj kroky a nakoniec raz zober smaragd za repeat.",
  mapa:[
    "########",
    "#..F..F#",
    "#^....D#",
    "#F...F.#",
    "########"],
  bloky:["move","turn","collect","repeat"], najviac:5, najkratsi:4,
  riesenie:"turn right, repeat 5 { move forward }, collect",
  tip:"Raz PRED repeat: turn right. DNU v repeat: 5-krát move forward. Raz ZA repeat: collect." },

{ id:"hrad-3", level:"hrad", nazov:"Tri kôpky v rade", kto:"ema", druh:"dokonci",
  uloha:"Na každej kôpke sú 4 smaragdy: collect zoberie vždy jeden. Program na prvú kôpku je hotový. Zabaľ ho celý do ďalšieho repeat, nech Bot zoberie všetky tri kôpky!",
  mapa:[
    "#######",
    "#F.F.F#",
    "#>444.#",
    "#.F.F.#",
    "#######"],
  start:"move forward, repeat 4 { collect }",
  bloky:["move","turn","collect","repeat"], najviac:5, najkratsi:4,
  riesenie:"repeat 3 { move forward, repeat 4 { collect } }",
  tip:"Pridaj nový repeat 3 a vlož doň move forward aj malý repeat 4. Oranžový repeat je na 3 kôpky, tyrkysový na 4 smaragdy." },

{ id:"hrad-4", level:"hrad", nazov:"Kam dôjde Bot?", kto:"ben", druh:"kam",
  uloha:"Pozri na oranžový a tyrkysový repeat aj na blok za nimi. Ťukni na políčko, kde Bot skončí.",
  mapa:[
    "#######",
    "#>....#",
    "#..F..#",
    "#.K...#",
    "#.....#",
    "#######"],
  start:"repeat 2 { repeat 3 { move forward }, turn right }, move forward",
  bloky:[], najviac:18, najkratsi:5,
  riesenie:"repeat 2 { repeat 3 { move forward }, turn right }, move forward",
  tip:"1. oranžové kolo: 3 kroky doprava a otoč sa dole. 2. oranžové kolo: 3 kroky dole a otoč sa doľava. Za oranžovým repeat ešte 1 krok dopredu." },

{ id:"hrad-5", level:"hrad", nazov:"Kam patrí otočka?", kto:"ema", druh:"oprav",
  uloha:"Na každom rohu sú 3 smaragdy, ale Bot sa na kôpke točí dokola! Turn right má byť až za malým tyrkysovým repeat. Oprav to!",
  mapa:[
    "######",
    "#>..3#",
    "#.##.#",
    "#.##.#",
    "#3..3#",
    "######"],
  start:"repeat 3 { repeat 3 { move forward }, repeat 3 { collect, turn right } }",
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 3 { repeat 3 { move forward }, repeat 3 { collect }, turn right }",
  tip:"Vytiahni turn right von z malého tyrkysového repeat 3, ale nechaj ho vnútri veľkého oranžového repeat 3. Na každom rohu sa Bot otočí len raz." },

{ id:"hrad-6", level:"hrad", nazov:"Dve cesty okolo múru", kto:"ben",
  uloha:"Výzva! Horná aj dolná cesta okolo múru sú rovnaké a na konci každej sú 4 smaragdy. Zostav jednu cestu aj s otočením a zopakuj ju dvakrát!",
  mapa:[
    "######",
    "#>..4#",
    "#.##.#",
    "#4...#",
    "######"],
  bloky:["move","turn","collect","repeat"], najviac:10, najkratsi:9,
  riesenie:"repeat 2 { repeat 3 { move forward }, repeat 4 { collect }, turn right, move forward, move forward, turn right }",
  tip:"Jedna cesta: 3 kroky k smaragdom (repeat 3), zober 4 smaragdy (repeat 4), potom za nimi okolo rohu: turn right, 2 kroky, turn right. Celé to daj do oranžového repeat 2." },

/* ===================== LEVEL 8 SAD: kôpky a muchotrávky ===================== */
{ id:"sad-1", level:"sad", nazov:"Kôpka jabĺk", kto:"ema",
  uloha:"Na kôpke sú štyri jablká. Collect zoberie vždy len jedno.",
  mapa:[
    "#######",
    "#F..F.#",
    "#>..4.#",
    "#.F...#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:4,
  riesenie:"repeat 3 { move forward }, repeat 4 { collect }",
  tip:"Číslo na kôpke hovorí, koľkokrát treba collect. Skús repeat 4 a dovnútra collect." },

{ id:"sad-2", level:"sad", nazov:"Dve kôpky", kto:"ben",
  uloha:"Zober jablká z oboch kôpok. Za plot Bot nevojde.",
  mapa:[
    "#######",
    "#>.3.P#",
    "#PP.PP#",
    "#F.2.F#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:11, najkratsi:9,
  riesenie:"move forward, move forward, repeat 3 { collect }, turn right, move forward, move forward, repeat 2 { collect }" },

{ id:"sad-3", level:"sad", nazov:"Pozor, muchotrávka!", kto:"ema",
  uloha:"Jablká zober, ale muchotrávky nie! Po muchotrávke sa dá prejsť.",
  mapa:[
    "########",
    "#F.F..F#",
    "#>DMDMD#",
    "#..F.F.#",
    "########"],
  bloky:["move","turn","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 2 { move forward, collect, move forward }, move forward, collect",
  tip:"Na muchotrávke collect nedávaj. Krok, zober, krok bez zbierania, a znova." },

{ id:"sad-4", level:"sad", nazov:"Po dvoch", kto:"ben",
  uloha:"Na každom políčku sú dve jablká. Dá sa to so štyrmi blokmi.",
  mapa:[
    "#######",
    "#.F.F.#",
    "#>2222#",
    "#F.F.F#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:6, najkratsi:4,
  riesenie:"repeat 4 { move forward, repeat 2 { collect } }",
  tip:"Do repeat môžeš dať aj ďalší repeat." },

{ id:"sad-5", level:"sad", nazov:"Oprav program", kto:"ema", druh:"oprav",
  uloha:"Bot prišiel ku kôpke, ale jedno jablko tam nechal. Oprav program.",
  mapa:[
    "#######",
    "#>...P#",
    "#PPP.P#",
    "#F.P5.#",
    "#######"],
  start:"repeat 3 { move forward }, turn right, repeat 2 { move forward }, repeat 4 { collect }",
  bloky:["move","turn","collect","repeat"], najviac:9, najkratsi:7,
  riesenie:"repeat 3 { move forward }, turn right, repeat 2 { move forward }, repeat 5 { collect }",
  tip:"Pozri sa na číslo na kôpke." },

{ id:"sad-6", level:"sad", nazov:"Veľký zber", kto:"ben",
  uloha:"Výzva! Obíď plot, zober všetky jablká a vyhni sa muchotrávkam.",
  mapa:[
    "#######",
    "#>3M3.#",
    "#.PPP.#",
    "#.3M3.#",
    "#######"],
  bloky:["move","turn","collect","repeat"], najviac:16, najkratsi:13,
  riesenie:"repeat 2 { move forward, repeat 3 { collect }, move forward, move forward, repeat 3 { collect }, move forward, turn right, move forward, move forward, turn right }",
  tip:"Horná a dolná cesta sú rovnaké. Poskladaj jednu cestu aj s otočením a daj ju do repeat 2." },

/* ===================== LEVEL 9 HORY: jump ===================== */
{ id:"hory-1", level:"hory", nazov:"Hop cez potok", kto:"ema",
  uloha:"Nový blok jump! Bot skočí o dve políčka a preskočí potok.",
  mapa:[
    "#######",
    "#..W..#",
    "#>.W.D#",
    "#..W..#",
    "#######"],
  bloky:["move","turn","collect","jump"], najviac:8, najkratsi:4,
  riesenie:"move forward, jump, move forward, collect",
  tip:"Postav Bota tesne pred potok a daj jump." },

{ id:"hory-2", level:"hory", nazov:"Kamene v ceste", kto:"ben",
  uloha:"Cez malé kamene sa dá skákať. Máš najviac šesť blokov.",
  mapa:[
    "##########",
    "#..F..F..#",
    "#>K.K.K.D#",
    "#F..F..F.#",
    "##########"],
  bloky:["move","turn","collect","jump","repeat"], najviac:6, najkratsi:4,
  riesenie:"repeat 3 { jump }, move forward, collect" },

{ id:"hory-3", level:"hory", nazov:"Skok a zober", kto:"ema",
  uloha:"Za každým potokom sú dva krystály.",
  mapa:[
    "#########",
    "#.W.W.W.#",
    "#>W2W2W2#",
    "#.W.W.W.#",
    "#########"],
  bloky:["move","turn","collect","jump","repeat"], najviac:6, najkratsi:4,
  riesenie:"repeat 3 { jump, repeat 2 { collect } }" },

{ id:"hory-4", level:"hory", nazov:"Cez skalu nie", kto:"ben",
  uloha:"Cez vysokú skalu Bot nepreskočí, cez plot áno. Nájdi cestu.",
  mapa:[
    "########",
    "#..P..D#",
    "#>.#...#",
    "#..#...#",
    "########"],
  bloky:["move","turn","collect","jump","repeat"], najviac:10, najkratsi:8,
  riesenie:"move forward, turn left, move forward, turn right, jump, move forward, move forward, collect",
  tip:"Najprv hore k plotu, potom skok cez plot." },

{ id:"hory-5", level:"hory", nazov:"Dokonči program", kto:"ema", druh:"dokonci",
  uloha:"Bot už preskočil prvý potok. Dokonči program, nech zoberie krystál.",
  mapa:[
    "#######",
    "#>.W.##",
    "####.##",
    "#.DW.##",
    "#######"],
  start:"move forward, jump, turn right",
  bloky:["move","turn","collect","jump","repeat"], najviac:10, najkratsi:8,
  riesenie:"move forward, jump, turn right, move forward, move forward, turn right, jump, collect" },

{ id:"hory-6", level:"hory", nazov:"Horské jazero", kto:"ben",
  uloha:"Výzva! Na každej strane je potok a kôpka krystálov. Stačí sedem blokov.",
  mapa:[
    "#######",
    "#>.W2.#",
    "#2###.#",
    "#W###W#",
    "#.###2#",
    "#.2W..#",
    "#######"],
  bloky:["move","turn","collect","jump","repeat"], najviac:9, najkratsi:7,
  riesenie:"repeat 4 { move forward, jump, repeat 2 { collect }, move forward, turn right }",
  tip:"Každá strana je rovnaká: krok, skok, zober dvakrát, krok, otoč sa." },

/* ===================== LEVEL 10 OSTROV: svetové strany ===================== */
{ id:"ostrov-1", level:"ostrov", nazov:"Kompas", kto:"ema",
  uloha:"Nový blok: move north ide na sever, hore na mape. Nezáleží, kam sa Bot pozerá.",
  mapa:[
    "#######",
    "#W.D.W#",
    "#.....#",
    "#W.>.W#",
    "#######"],
  bloky:["kompas","collect"], najviac:6, najkratsi:3,
  riesenie:"move north, move north, collect",
  tip:"N je north, sever, hore. S je south, juh, dole. E je east, východ, vpravo. W je west, západ, vľavo." },

{ id:"ostrov-2", level:"ostrov", nazov:"Na východ a na juh", kto:"ben",
  uloha:"Choď na východ a potom na juh ku kôpke mincí.",
  mapa:[
    "#######",
    "#v...W#",
    "#WWW.W#",
    "#W..3W#",
    "#######"],
  bloky:["kompas","collect","repeat"], najviac:8, najkratsi:6,
  riesenie:"repeat 3 { move east }, repeat 2 { move south }, repeat 3 { collect }" },

{ id:"ostrov-3", level:"ostrov", nazov:"Štyri strany", kto:"ema",
  uloha:"Mince sú na sever, juh, východ aj západ od Bota. Zober všetky štyri.",
  mapa:[
    "#######",
    "#W.#.W#",
    "#..D..#",
    "#.D^D.#",
    "#..D..#",
    "#W.#.W#",
    "#######"],
  bloky:["kompas","collect","repeat"], najviac:14, najkratsi:11,
  riesenie:"move north, collect, move south, move east, collect, move west, move south, collect, move north, move west, collect" },

{ id:"ostrov-4", level:"ostrov", nazov:"Kam pôjde Bot?", kto:"ben", druh:"kam",
  uloha:"Pozri na kompas a ťukni, kde Bot skončí.",
  mapa:[
    "#######",
    "#W...W#",
    "#.....#",
    "#...#.#",
    "#>....#",
    "#######"],
  start:"repeat 2 { move east, move north }, move west",
  bloky:[], najviac:18, najkratsi:4,
  riesenie:"repeat 2 { move east, move north }, move west" },

{ id:"ostrov-5", level:"ostrov", nazov:"Oprav program", kto:"ema", druh:"oprav",
  uloha:"Bot ide zlým smerom a narazí do palmy. Oprav jednu svetovú stranu.",
  mapa:[
    "#######",
    "#vDDD.#",
    "#WWW.W#",
    "#WW.2W#",
    "#######"],
  start:"repeat 3 { move east, collect }, repeat 2 { move north }, repeat 2 { collect }",
  bloky:["kompas","collect","repeat"], najviac:9, najkratsi:7,
  riesenie:"repeat 3 { move east, collect }, repeat 2 { move south }, repeat 2 { collect }" },

{ id:"ostrov-6", level:"ostrov", nazov:"Pirátsky poklad", kto:"ben",
  uloha:"Výzva! Po schodoch z mincí až k veľkému pokladu.",
  mapa:[
    "########",
    "#>.WWWW#",
    "#WD.WWW#",
    "#WWD.WW#",
    "#WWWD.W#",
    "#WWWWD5#",
    "########"],
  bloky:["kompas","collect","repeat"], najviac:9, najkratsi:7,
  riesenie:"repeat 4 { move east, move south, collect }, move east, repeat 5 { collect }",
  tip:"Jeden schod: na východ, na juh, zober. Na konci je kôpka piatich mincí." }
];
