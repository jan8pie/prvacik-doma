/* =====================================================================
   OBSAH KARIET – Prváčik doma
   Tu sa píše len obsah. Vzhľad a správanie sú v index.html.

   Nová karta = skopíruj jeden blok { ... }, zmeň texty a dátum.
   Poradie v súbore nie je dôležité, web zoradí karty podľa dátumu.
   Týždne („Tento týždeň“, „Minulý týždeň“) a štítok DNES sa počítajú samy.
   Karty na celý týždeň (po – ne) sa ukážu naraz, už v nedeľu o 18:00 pred ním. Neskoršie sú zásoba,
   náhľad: adresa s ?nahlad. Staršie týždne sú na webe zbalené do jedného riadku.
   Po úprave spusti kontrolu: node kontrola-kariet.js
   Každá sada má vždy kartu pre Slovenčinu, Matematiku aj Angličtinu.
   Angličtina zatiaľ bez pracovných listov na tlač, len aktivity so zvukom.
   Na tlač: {typ:"tlac", urovne:3, text:"…", subor:"id-karty.pdf"} = list v 3 úrovniach
   (●○○ Ľahšie, ●●○ Bežné, ●●● Výzva). Súbory tlac/pdf/id-karty-1.pdf … -3.pdf a .png vyrobí tlac/vyrob-pdf.js.
   Píšeme (list na písané písmo, 1 strana): {typ:"tlac", nadpis:"Píšeme", text:"…", poznamka:"…", subor:"sjl-pisanie-o.pdf"}

   predmet: SJL, MAT, ANJ, CAP
   obr:     obrázok karty, jeden znak (emoji), ktorý vystihuje tému. Ak chýba, web si vezme prvý z obsahu karty.
   kod:     značka témy (predmet-komponent-číslo)
   stdn:    štandard ŠVP (citát)
   bloky:   rozhovor, aktivita, pocuvanie, hadanka, spolu, tlac
   hry (aktivita): vyber, rozklad, slabiky, poradie, sucet, porovnaj, kocky
   kocky:   rezim "kolko" (Koľko je?, Výzva = postav číslo), "spoj" (+, Výzva = najprv odhad)
            alebo "uber" (−, kocky odskočia nabok, Výzva = najprv odhad);
            pri úrovni {max:6} = čísla najviac do 6 (podľa témy), {max:20} alebo {max:100} = väčšie čísla
   pocuvanie: jazyk:"sk-SK" pre slovenčinu (inak angličtina), citanie:true = veľké slová bez obrázkov;
              anglický podpis pod obrázkom sa ukáže až po vypočutí
   slovnik:  (ANJ, pri karte) lekcia obrázkového slovníka, napr. slovnik:"u1" = Lekcia 1 Beehive,
             "start" = Úvod, "u2+" = od začiatku po lekciu 2; karta dostane tlačidlo do slovníka
   pismenka: (SJL, pri karte) písmená, ktoré trieda už pozná, napr. pismenka:"AMELIJ" alebo "AMELIJ:obrazok"
             (režim spoj | postav | obrazok); karta dostane tlačidlo do hry Písmenkové kocky už nastavenej

   Pravidlo pre text čítaný nahlas: veta, ktorá končí číslom, nemá bodku.
   ===================================================================== */
window.KARTY = [

/* =========================================================
   ZÁSOBA – karty s budúcim dátumom sa zobrazia až v ten deň.
   Vopred ich uvidíš na adrese s ?nahlad na konci.
   ========================================================= */

/* =========================================================
   VIANOČNÉ PRÁZDNINY 28. 12. 2026 – 7. 1. 2027 (škola znova od piatka 8. 1.)
   Jan 20. 12.: krátke aktivity na prázdniny a sviatky, ukážu sa až po Vianociach.
   Jedna krátka karta na deň, väčšinou bez tabletu, rodinné a sviatočné
   (Silvester, Nový rok, Traja králi). Len potvrdené učivo: čítanie z písmen po V,
   MAT do 9 (10 len pri odpočítavaní a vo výzve, Jan 20. 12.: trieda preberá 10).
   Listy Píšeme opakujú s a v (nové listy sa nerobia).
   ========================================================= */

/* ---------- 7. 1. 2027 (štvrtok, posledný deň prázdnin) ---------- */
{ id:"sjl-zajtra-do-skoly", datum:"2027-01-07", predmet:"SJL", obr:"🎒", kod:"SJL-PP-2",
  nazov:"Zajtra do školy: slovný vláčik",
  uvod:"Posledný deň prázdnin a slovný vláčik: sova – auto – oko. Každé ďalšie slovo sa začína hláskou, ktorou sa predošlé končí. Hodí sa cestou von aj pri balení aktovky, bez tabletu.",
  meta:["dieťa s rodičom","5 minút","nič"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Slovný vláčik: rodič povie sova. Posledná hláska je A, preto dieťa povie slovo, ktoré sa na A začína, napríklad auto. Auto sa končí na O, a tak rodič pokračuje: oko. Potom zase dieťa. Vláčik ide, kým niekto nezaváha. Ľahšie: stačí povedať poslednú hlásku a slovo vymyslí rodič. Ťažšie: len zvieratká alebo len veci z aktovky."},
    {typ:"rozhovor", zacni:"„Zajtra ideš do školy. Ja si z prázdnin najviac pamätám…“ (povedzte svoj zážitok)",
     otazky:["Čo bolo cez prázdniny najkrajšie?","Čo povieš zajtra v škole kamarátom ako prvé?","Keby si mohol jeden deň prázdnin zopakovať, ktorý by to bol a prečo?"],
     preteba:"Rozhovor o prázdninách pomáha tešiť sa do školy. Ak sa dieťaťu do školy nechce, je to normálne: spýtajte sa, na koho alebo na čo sa tam teší. Večer zbaľte aktovku spolu a nechajte dieťa skontrolovať, či je v nej všetko."},
    {typ:"tlac", nadpis:"Píšeme", text:"Ten istý ťažší list s v ako 2. januára: pokračujte tam, kde ste skončili. Pár riadkov rozcvičí ruku pred školou.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v-tazsie.pdf"}
  ]},

/* ---------- 6. 1. 2027 (streda, Traja králi) ---------- */
{ id:"mat-traja-krali-koruna", datum:"2027-01-06", predmet:"MAT", obr:"👑", kod:"MAT-ZV-1",
  nazov:"Traja králi: koruna so vzorom",
  uvod:"Na sviatok Troch kráľov si dieťa vyrobí papierovú korunu a ozdobí ju vzorom: hviezda, kruh, kruh, hviezda, kruh, kruh… Vydrží so vzorom až dokola?",
  meta:["dieťa s rodičom","10 minút","papier, nožnice, lepidlo, farbičky"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „identifikovanie prvkov a pravidla opakujúceho sa vzoru tvoreného znakmi, symbolmi, obrázkami, číslami, napr. typu “ab”, “abb”, “aabb”, “abc”, “abbb”“",
  bloky:[
    {typ:"spolu", text:"Z papiera vystrihnite pás okolo hlavy dieťaťa a horný okraj vystrihnite do zubov. Rodič nakreslí začiatok vzoru, napríklad hviezda, kruh, kruh, a dieťa pokračuje až dokola, na každý zub jedna značka. Potom spočítajte zuby koruny: má ich viac ako šesť? Pri večeri sú v rodine traja králi: kto bude Gašpar, kto Melichar a kto Baltazár?"},
    {typ:"rozhovor", zacni:"„Ja kreslím vzor: hviezda, kruh, hviezda, kruh. Čo príde ďalej?“",
     otazky:["Pokračuj vo vzore: červená, modrá, červená, modrá…","Vymysli vlastný vzor z dvoch farieb a nakresli ho.","Vo vzore hviezda, kruh, kruh je 9 značiek. Koľko je tam hviezd?"],
     preteba:"Ďalšia je hviezda. Vzor sa opakuje stále rovnako, to je jeho pravidlo. Pri výzve sa trojica hviezda, kruh, kruh zopakuje trikrát, takže hviezdy sú tri a kruhov je šesť. Nakreslite si to, nemusí to počítať spamäti."},
    {typ:"hadanka", text:"Nosí ju kráľ na hlave, je zlatá a má zuby, ale nehryzie. Čo je to?", odpoved:"Koruna 👑"}
  ]},

/* ---------- 5. 1. 2027 (utorok) ---------- */
{ id:"anj-find-something-red", datum:"2027-01-05", predmet:"ANJ", obr:"🖍️", kod:"ANJ-RE-1", slovnik:"u2",
  nazov:"Find something red! Farebný lov v byte",
  uvod:"Rodič povie „Find something red!“ a dieťa beží nájsť niečo červené. Pohybová hra na zimný deň doma so všetkými farbami, ktoré už poznáme. Potom dáva pokyny dieťa a beží rodič.",
  meta:["dieťa s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si pokyn a utekaj hľadať.",
     slova:[["🔴","Find something red!"],["🔵","Find something blue!"],["🟡","Find something yellow!"],["🟢","Find something green!"],["🟠","Find something orange!"],["🟣","Find something purple!"]]},
    {typ:"spolu", text:"Rodič pustí pokyn z tabletu alebo ho povie sám: „Find something blue!“ Dieťa prinesie niečo modré a povie: „Blue!“ Potom pokyny dáva dieťa a beží rodič, ktorý raz prinesie schválne zlú farbu. Výzva: dva pokyny naraz, „Find something red and something green!“ Na konci rozložte všetky veci na zem a spočítajte, koľko je ktorej farby."}
  ]},

/* ---------- 4. 1. 2027 (pondelok) ---------- */
{ id:"mat-snehuliaci-sa-topia", datum:"2027-01-04", predmet:"MAT", obr:"⛄", kod:"MAT-CO-3",
  nazov:"Snehuliaci sa topia: odčítame do 9",
  uvod:"Na dvore stojí 8 snehuliakov a vyjde slnko. Dvaja sa roztopia. Koľko ich zostalo? Dieťa uberá kocky na tablete a potom vymýšľa vlastné snehuliakové príbehy.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Z kôpky kociek niekoľko zmizne. Dieťa povie, koľko ich zostalo. Výzva ide až po desať kociek.",
     hra:{druh:"kocky", rezim:"uber", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:9}],["●●●","Výzva",{max:10}]], predvolena:1, kol:4}},
    {typ:"rozhovor", zacni:"„Vonku stálo 6 snehuliakov. Potom vyšlo slnko… Čo sa asi stalo?“",
     otazky:["Stálo 6 snehuliakov a jeden sa roztopil. Koľko ich zostalo?","Stálo 9 snehuliakov a zostali štyria. Koľko sa ich roztopilo?","Vymysli príbeh o snehuliakoch, v ktorom na konci zostanú presne traja."],
     preteba:"Zostalo päť. Roztopilo sa päť, lebo od štyroch po deväť je to päť krokov. Pri výzve je veľa správnych odpovedí, napríklad bolo sedem a štyria sa roztopili. Ak dieťa zaváha, postavte snehuliakov z hračiek alebo z vankúšov a naozaj ich odnášajte."}
  ]},

/* ---------- 3. 1. 2027 (nedeľa) ---------- */
{ id:"anj-is-it-a-cow", datum:"2027-01-03", predmet:"ANJ", obr:"🐑", kod:"ANJ-PR-1", slovnik:"u3",
  nazov:"Is it a cow? Hádaj zvieratko z farmy",
  uvod:"Rodinná pantomíma: dieťa predvádza zvieratko z farmy bez zvuku a ostatní hádajú po anglicky: „Is it a duck?“ Dieťa odpovedá „Yes!“ alebo „No!“ Kto uhádne, predvádza ďalší.",
  meta:["celá rodina","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si slová a zopakuj ich.",
     slova:[["🐄","cow"],["🐑","sheep"],["🦆","duck"],["🐴","horse"],["🐔","hen"],["❓","Is it a cow?"],["👍","Yes!"],["👎","No!"]]},
    {typ:"spolu", text:"Dieťa si vyberie zvieratko a predvádza ho bez zvuku: kačica sa kolíše, kôň cvála, sliepka zobe. Ostatní hádajú: „Is it a duck?“ Dieťa odpovie „Yes!“ alebo „No!“ Kto uhádne, predvádza. Výzva: zvieratko sa ozve viackrát, napríklad trikrát zakváka, a hádajúci povie aj počet: „Three ducks!“ Ak rodič anglicky nevie, stačí pustiť slová z tabletu."}
  ]},

/* ---------- 2. 1. 2027 (sobota) ---------- */
{ id:"sjl-pismena-v-snehu", datum:"2027-01-02", predmet:"SJL", obr:"❄️", pismenka:"AMELIJOSUV:spoj", kod:"SJL-PP-2",
  nazov:"Písmená v snehu: píšeme prstom",
  uvod:"Vonku prstom do snehu, doma na zarosené okno alebo do múky na tácke: rodič povie slabiku a dieťa ju napíše. Potom hra na tablete, v ktorej dieťa spája písmená do slabík.",
  meta:["dieťa s rodičom","5 minút","sneh, zarosené okno alebo tácka s múkou, tablet"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Rodič povie slabiku, napríklad ma, so, vu alebo le. Dieťa ju napíše prstom do snehu, na okno alebo do múky. Potom si vymeňte úlohy: dieťa diktuje a rodič píše a raz sa schválne pomýli, napríklad napíše sa namiesto so. Dieťa chybu nájde a opraví. Na koniec napíšte celé slovo: sova, osa alebo Eva."},
    {typ:"hadanka", text:"Som biely a studený. Keď svieti slnko, roztopím sa. Začínam sa na S. Čo som?", odpoved:"Sneh ❄️"},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list s v: rozcvička, slabiky, slová a veta na obťahovanie. Cez prázdniny stačí jeden riadok denne, na list sa vráťte 7. januára.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v-tazsie.pdf"}
  ]},

/* ---------- 1. 1. 2027 (piatok, Nový rok, rodinná karta) ---------- */
{ id:"cap-novy-rok-vyska", datum:"2027-01-01", predmet:"CAP", obr:"📏", kod:"CAP-EK-1",
  nazov:"Nový rok: o koľko vyrastiem?",
  uvod:"Na Nový rok si dieťa na zárubni dverí označí, aké je vysoké, a odhadne, kam dosiahne o rok. Čiaru podpíšte dátumom a o rok uvidíte, či odhad sedel.",
  meta:["celá rodina","5 minút","ceruzka alebo lepiaca páska, kniha"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"spolu", text:"Dieťa sa postaví bosé k zárubni dverí, päty pri stene. Na hlavu mu položte knihu a pod ňou urobte čiaru ceruzkou alebo nalepte pásku. Napíšte k nej dátum. Potom dieťa ukáže prstom, kam podľa neho dosiahne o rok, a tam urobte malú bodku. Odmerajte aj ostatných v rodine. Kto je najvyšší? Kto najmenší? A kto podľa dieťaťa vyrastie najviac?"},
    {typ:"rozhovor", zacni:"„Aj mne kedysi robili čiary na dverách. Uhádneš, aký veľký som bol(a) v prvej triede?“",
     otazky:["Si vyšší ako stolička? A ako stôl?","Prečo si myslíš, že o rok budeš vyšší? Ako to vieš?","Rastú aj dospelí? A rastie mačka alebo strom?"],
     preteba:"Deti v prvej triede vyrastú za rok asi o šírku troch prstov dospelého. Dospelí už nerastú. Zvieratá rastú, kým nie sú dospelé, a strom rastie celý život. Odhad dieťaťa nehodnoťte, o rok ho spolu skontrolujete."},
    {typ:"hadanka", text:"Raz do roka ich máš, vtedy fúkaš sviečky na torte. Čo je to?", odpoved:"Narodeniny 🎂"}
  ]},

/* ---------- 31. 12. 2026 (štvrtok, Silvester) ---------- */
{ id:"mat-silvester-odpocitavanie", datum:"2026-12-31", predmet:"MAT", obr:"🎆", kod:"MAT-CO-2",
  nazov:"Silvester: odpočítavame od desať do nuly",
  uvod:"Na Silvestra sa odpočítava: desať, deväť, osem… nula, hurá! Dieťa si to cez deň vyskúša so skokmi a potom odpočítava pre celú rodinu. Ktoré číslo príde po štyroch?",
  meta:["celá rodina","3 minúty","nič, len miesto na skákanie"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Rodinná raketa: všetci sa schúlia do drepu. Dieťa odpočítava nahlas od desať: desať, deväť, osem… Pri každom čísle sa všetci trochu zdvihnú a pri nule vyskočia: Šťastný nový rok! Ťažšie: dieťa začne od iného čísla, napríklad od siedmich, alebo odpočítava šeptom a pri nule kričí. O polnoci alebo pri večeri, ak ide spať skôr, odpočítava dieťa pre celú rodinu."},
    {typ:"rozhovor", zacni:"„Ja začnem a ty pokračuj: päť, štyri…“",
     otazky:["Ktoré číslo príde po štyroch, keď odpočítavame?","Ktoré číslo je pred šiestimi a ktoré po šiestich?","Odpočítaj od desať, ale preskakuj: desať, osem…"],
     preteba:"Pri odpočítavaní je každé číslo o jedno menšie. Po štyroch príde tri. Pred šiestimi je päť a po šiestich sedem. S preskakovaním: desať, osem, šesť, štyri, dva, nula. Ak dieťa zaváha, pomôžte si prstami: každý sklopený prst je o jeden menej."},
    {typ:"hadanka", text:"Bývam v kalendári a mám dvanásť mesiacov. Dnes o polnoci sa skončím a začne sa nový. Čo som?", odpoved:"Rok 📅"}
  ]},

/* ---------- 30. 12. 2026 (streda) ---------- */
{ id:"anj-how-many-red-balls", datum:"2026-12-30", predmet:"ANJ", obr:"🎄", kod:"ANJ-RE-2", slovnik:"u2+",
  nazov:"How many red balls? Rátame ozdoby na stromčeku",
  uvod:"Kým stromček ešte stojí: rodič sa pýta po anglicky „How many red balls?“ a dieťa ráta ozdoby a odpovedá číslom: „Three!“ Potom sa pýta dieťa a ráta rodič.",
  meta:["spolu s rodičom","5 minút","vianočný stromček, tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si slová a otázky a zopakuj ich.",
     slova:[["🔴","red"],["🔵","blue"],["🟡","yellow"],["🟢","green"],["❓","How many red balls?"],["❓","How many blue balls?"],["🙂","Three!"],["🎄","A Christmas tree"]]},
    {typ:"spolu", text:"Postavte sa pred stromček. Rodič sa pýta: „How many red balls?“ Dieťa ukazuje a ráta po anglicky: one, two, three… a povie výsledok. Potom sa pýta dieťa a ráta rodič, ktorý sa raz schválne pomýli. Ak sú ozdoby inej farby, pýtajte sa na tie. Ak stromček doma nie je, nakreslite ho a dieťa naň nakreslí farebné gule podľa pokynov: „Three red balls!“"},
    {typ:"hadanka", text:"Som zelený, mám ihličie a nosím gule a hviezdu. Po anglicky som Christmas tree. Akou farbou som po anglicky?", odpoved:"Green 🌲"}
  ]},

/* ---------- 29. 12. 2026 (utorok) ---------- */
{ id:"mat-kolaciky-na-tanieri", datum:"2026-12-29", predmet:"MAT", obr:"🍪", kod:"MAT-CO-3",
  nazov:"Koľko koláčikov zostalo? Počítame na tanieri",
  uvod:"Na tanieri je 9 koláčikov a babka zje dva. Koľko zostalo? Hra pri olovrante s vianočným pečivom: dieťa odhaduje, počíta a na konci jeden koláčik zje. Bez tabletu, 3 minúty.",
  meta:["dieťa s rodičom","3 minúty","tanier a vianočné pečivo, orechy alebo cukríky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"spolu", text:"Položte na tanier deväť koláčikov alebo orechov. Rodič vymyslí príbeh: Prišla babka a zjedla dva koláčiky. Koľko ich zostalo? Dieťa najprv odhadne a potom spočíta. Potom príbeh vymýšľa dieťa a počíta rodič, ktorý sa raz schválne pomýli. Na konci si každý jeden koláčik zje: koľko ich zostalo teraz?"},
    {typ:"rozhovor", zacni:"„Na tanieri bolo 7 koláčikov a teraz je ich 5. Čo sa asi stalo?“",
     otazky:["Koľko koláčikov niekto zjedol?","Na tanieri je 5 koláčikov a dáme tam ešte 3. Koľko ich bude spolu?","Šesť koláčikov si rozdelia traja. Koľko dostane každý, aby to bolo spravodlivé?"],
     preteba:"Niekto zjedol dva. Spolu ich bude osem. Pri delení dostane každý dva: rozdeľujte naozaj na tri tanieriky po jednom, dieťa nemusí počítať spamäti."}
  ]},

/* ---------- 28. 12. 2026 (pondelok) ---------- */
{ id:"sjl-co-bolo-pod-stromcekom", datum:"2026-12-28", predmet:"SJL", obr:"🎁", kod:"SJL-RV-1",
  nazov:"Čo bolo pod stromčekom? Čítame vety o darčekoch",
  uvod:"Prázdninové čítanie na päť minút: Ema má sovu. Vilo má jojo. A mama? Mama má maslo! Dieťa číta vtipné vety o darčekoch a potom hľadá darčeky, ktoré sa začínajú rovnakou hláskou ako meno.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj vetu nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","Ema má sovu."],["","Vilo má jojo."],["","Ola má malú lamu."],["","Ivo má salám."],["","Mama má maslo."],["","Aj Lea má maslo?"]]},
    {typ:"spolu", text:"Darček na prvú hlásku: rodič povie meno niekoho z rodiny alebo plyšáka a dieťa vymyslí darček, ktorý sa začína rovnakou hláskou. Mama dostane motýľa, Vilo vláčik, sova sane. Čím vtipnejší darček, tým lepšie. Potom si vymeňte úlohy."},
    {typ:"hadanka", text:"Sedí v ihličí a svieti, ale nie je to lampa. Čo je to?", odpoved:"Svetielka na stromčeku 🎄"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané s a S na opakovanie: obťahovanie, bodky, slabiky a slová. Cez prázdniny stačí jeden riadok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-s.pdf"}
  ]},

/* =========================================================
   TÝŽDEŇ 21. – 27. 12. 2026
   Jan 20. 12.: trieda sa učí N, n a číslo 10. ANJ: zaujímavé opakovanie doterajšieho (1 hodina týždenne).
   Sada: N (prvá hláska, čítanie viet, kde je N s týždenným listom), MAT číslo 10 s listom, kamaráti desiatky
   (rozklad), odpočítavanie do vrecka. ANJ opakovanie: Santa says (pokyny), robot Bip sa mýli, malý reportér.
   Piatok opakovanie SJL (U, O, S), sobota pokus: ľadová ozdoba. Od 28. 12. prázdninové karty (iné vlákno).
   Karty SJL: pondelok list sjl-pisanie-n, utorok a streda ťažší sjl-pisanie-n-tazsie, piatok sjl-pisanie-u-tazsie (opakuje U).
   ========================================================= */

/* ---------- 26. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-ladova-ozdoba", datum:"2026-12-26", predmet:"CAP", obr:"🧊", kod:"CAP-IN-2",
  nazov:"Ľadová ozdoba: zamrzne voda cez noc?",
  uvod:"Pokus na sviatočný deň: do misky nalejte vodu, vložte šípky, ihličie alebo plátky pomaranča a nechajte ju cez noc vonku alebo v mrazničke. Dieťa najprv tipne, čo sa s vodou stane, a ráno to skontroluje. Hotový ľad zaveste na strom ako ozdobu.",
  meta:["celá rodina","10 minút večer a 5 minút ráno","miska, voda, špagát, šípky, ihličie alebo pomaranč"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"hadanka", text:"Keď je teplo, tečiem. Keď je mráz, stvrdnem a kĺžeš sa po mne. Keď ma dáš do teplej ruky, zase tečiem. Čo som?", odpoved:"Voda a ľad"},
    {typ:"spolu", text:"Do plytkej misky nalejte trochu vody a dieťa do nej poukladá, čo našlo: šípky, kúsok ihličia, plátok pomaranča, kamienok. Do vody ponorte aj slučku zo špagátu. Misku dajte cez noc von na balkón alebo do mrazničky. Ráno misku na chvíľu ponorte do teplej vody, ľad vyklopte a zaveste ho za špagát na strom alebo za okno. Sledujte, ako dlho vydrží."},
    {typ:"rozhovor", zacni:"„Čo sa stane s vodou v miske, keď ju necháme cez noc vonku na mraze? Tipni si a povedz prečo.“",
     otazky:["Čo sa stalo s vodou? Mal si pravdu?","Je ľad ťažší alebo ľahší ako voda v miske? Čo myslíš, prečo sa ľadová ozdoba na slnku zmenšuje?","Kde inde v zime vidíš ľad? Ako by si zistil, či je vonku mráz, bez teplomera?"],
     preteba:"Pri mraze voda zamrzne na ľad a keď sa oteplí, ľad sa zase roztopí. Váha sa nezmení, mení sa len to, či voda tečie. Ak vonku nemrzne, skúste to v mrazničke a porovnajte. Na ľad na rybníkoch a mlákach sa nikdy nevstupuje."}
  ]},

/* ---------- 25. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"sjl-co-uz-viem-u-o", datum:"2026-12-25", predmet:"SJL", obr:"🐌", kod:"SJL-RV-1",
  nazov:"Čo už viem: čítame s U, O a S",
  uvod:"Sviatočné opakovanie písmen U, O a S z posledných týždňov. Dieťa prečíta slová a dve vety, vyrieši hádanku a odpovie na otázky k prečítanému. Stačí 5 minút, kým sa čaká na návštevu.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas sám. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","osa"],["","sova"],["","misu"],["","jamu"],["","solí"],["","Jula má malú misu."],["","Moja mama je milá."]]},
    {typ:"hadanka", text:"Mám domček na chrbte, nosím ho stále so sebou a lezem veľmi pomaly. Začínam sa na S. Kto som?", odpoved:"Slimák 🐌"},
    {typ:"rozhovor", zacni:"„Prečítaj mi ešte raz vetu o Jule. Čo má Jula?“",
     otazky:["Aká je misa, ktorú má Jula? Veľká, či malá?","Vymysli slovo, v ktorom počuješ U, a slovo, v ktorom počuješ O.","Zmeň jedno písmeno v slove osa a vymysli nové slovo. Napríklad o vymeň za i."],
     preteba:"Jula má malú misu. Slová s U: ucho, ulita, Jula, sú. Slová s O: oko, sova, Ola. Z osa vznikne isa (to nie je slovo), z osa po výmene s za k vznikne oka. Pochváľte každý pokus, aj nezmyselné slovo."},
    {typ:"tlac", nadpis:"Píšeme", text:"Opakujeme písané u: rozcvička, zatvorené slabiky um, ul, us, slová a veta Ema má malú misu.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-u-tazsie.pdf"}
  ]},

{ id:"anj-maly-reporter", datum:"2026-12-25", predmet:"ANJ", obr:"🎤", kod:"ANJ-IN-1", slovnik:"u2+",
  nazov:"Malý reportér: anglický rozhovor s rodinou",
  uvod:"Dieťa je reportér a s vareškou ako mikrofónom sa po anglicky pýta rodiny: What's your name? How old are you? What's your favourite colour? Najprv si otázky a odpovede vypočuje na tablete, potom ide na reportáž.",
  meta:["dieťa s rodinou","5 minút","tablet so zvukom, vareška ako mikrofón"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázky reportéra a odpovede. Každú vetu zopakuj nahlas.",
     slova:[["🎤","Hello! What's your name?"],["🙋","My name is Bobo."],["🎂","How old are you?"],["7️⃣","I'm seven."],["🎨","What's your favourite colour?"],["🔴","My favourite colour is red."],["🙏","Thank you!"]]},
    {typ:"spolu", text:"Reportáž: dieťa vezme varešku ako mikrofón a obíde rodinu. Každému položí jednu alebo dve otázky po anglicky. Kto vie, odpovie po anglicky, kto nevie, odpovie po slovensky a reportér skúsi odpoveď povedať po anglicky. Na konci reportér povie: Thank you! Potom sa vymeňte a reportér odpovedá."},
    {typ:"rozhovor", zacni:"„Teraz som reportér ja. Hello! What's your name?“",
     otazky:["Odpovieš mi: How old are you?","Ktorú otázku si sa pýtal najradšej? Povedz ju po anglicky.","Vymysli novú otázku pre babku alebo dedka. Môžeš použiť farby, zvieratká alebo čísla."],
     preteba:"Stačí krátka odpoveď: My name is… I'm seven. Red. Nová otázka môže byť aj jednoduchá: Is it red? What's this? Neopravujte výslovnosť, radšej vetu zopakujte správne sami. Toto je opakovanie, nie skúška."}
  ]},

/* ---------- 24. 12. 2026 (štvrtok) ---------- */
{ id:"mat-vrecko-odpocitavanie", datum:"2026-12-24", predmet:"MAT", obr:"🚀", kod:"MAT-CO-2",
  nazov:"Do vrecka: odpočítavanie od 10 do štartu",
  uvod:"10, 9, 8 … 1, 0, štart! Dieťa sa skrčí ako raketa, odpočítava od desiatich a pri nule vyskočí. Potom hádanky o susedoch čísel. Bez pomôcok a bez obrazovky, hodí sa na čakanie na Štedrý večer.",
  meta:["dieťa s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Raketa: dieťa sa skrčí na zem. Spolu nahlas odpočítavajte 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0 a pri nule dieťa vyskočí ako raketa. Potom naopak: dieťa sa pri každom čísle od 0 do 10 trochu narovná, až pri desiatke stojí na špičkách. Nakoniec skúste odpočítavať potichu, len na prstoch."},
    {typ:"hadanka", text:"Som medzi číslami 8 a 10, hneď za osmičkou. Ktoré číslo som?", odpoved:"9"},
    {typ:"hadanka", text:"Raketa odpočítava 10, 9, 8, a potom? Povedz ďalšie tri čísla.", odpoved:"7, 6, 5"},
    {typ:"rozhovor", zacni:"„Ja začnem odpočítavať a ty pokračuješ: 10, 9, 8 …“",
     otazky:["Ktoré číslo je hneď za 5? A hneď pred 5?","Odpočítaj od 10 len každé druhé číslo: 10, 8 …","Koľko čísel povieš, keď odpočítavaš od 10 až po 0? Najprv odhadni, potom spočítaj na prstoch."],
     preteba:"Za 5 je 6, pred 5 je 4. Každé druhé: 10, 8, 6, 4, 2, 0. Od 10 po 0 je 11 čísel, lebo aj nula sa počíta. Na prstoch to nevyjde, a to je dobrá otázka na rozhovor: chýba jeden prst."}
  ]},

{ id:"anj-bip-sa-myli", datum:"2026-12-24", predmet:"ANJ", obr:"🤖", kod:"ANJ-RE-2", slovnik:"u3+",
  nazov:"Robot Bip sa mýli: oprav ho po anglicky",
  uvod:"Robot Bip si plietol slovíčka. Ukáže na prasiatko a povie: It's a cow! Dieťa ho opraví: No! It's a pig. Opakujeme zvieratká z farmy, farby, čísla a školské veci, a dieťa je raz učiteľom ono.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"spolu", text:"Rodič je robot Bip: hovorí robotickým hlasom a ukazuje na veci okolo seba. Schválne sa mýli. Ukáže na niečo červené a povie: It's blue! Dieťa ho opraví: No! It's red. Ukáže tri prsty a povie: Five! Dieťa: No! Three. Občas Bip povie aj pravdu, a vtedy dieťa povie: Yes!"},
    {typ:"pocuvanie", text:"Bip vždy povie zlé slovo. Pozri na obrázok a povedz Bipovi, čo to naozaj je. Potom ťukni a skontroluj sa.",
     slova:[["🐷","No! It's a pig."],["🐑","No! It's a sheep."],["🦆","No! It's a yellow duck."],["🐴","No! It's a brown horse."],["✏️","No! It's a pencil."],["🐔","No! It's a hen."]]},
    {typ:"hadanka", text:"I'm white. I've got four legs. I'm on the farm. I'm not a cow. What am I?", napoveda:"Som biela, mám štyri nohy a žijem na farme. Nie som krava. Čo som?", odpoved:"A sheep – ovečka 🐑"}
  ]},

/* ---------- 23. 12. 2026 (streda) ---------- */
{ id:"sjl-vianocny-vins", datum:"2026-12-23", predmet:"SJL", obr:"🎄", styl:"vianoce", kod:"SJL-HP-5",
  nazov:"Vianočný vinš pre rodičov",
  uvod:"Milá mama, milý tato, ľúbim vás nad všetko zlato! Veselý prvácky vinš s číslami do 10 na spoločné učenie pri stromčeku. Ozdobenú farebnú kartu si môžete stiahnuť ako PDF a vytlačiť na pamiatku.",
  meta:["spolu s rodičom","5 minút","farebná karta na tlač alebo z obrazovky"],
  stdn:"ŠVP SJL, Hovorená produkcia: „príprava a prednes ústneho pozvania, privítania, rozlúčenia, blahoželania a tradičného vinša s rešpektom k rôznym zvyklostiam“",
  bloky:[
    {typ:"spolu", nadpis:"Ozdobená karta s vinšom", podnadpis:"od prváka pod stromček",
     basen:[
       ["Milá mama, milý tato,","ľúbim vás nad všetko zlato!","Stromček už tu svieti nám,","pekný vinš dnes pre vás mám."],
       ["V škole ma to baví moc,","teším sa na Štedrú noc.","1, 2, 3 – čítať viem,","5 koláčov naraz zjem!","Do 10 už rátam hravo,","tlieskajte a kričte: Bravo!"],
       ["Posielam vám pusy 3,","krásne nech sú zimné dni.","Nech sú Vianoce jak sen,","smiech nech znie nám každý deň!"]
     ],
     hlas:"Milá mama, milý tato, ľúbim vás nad všetko zlato! Stromček už tu svieti nám, pekný vinš dnes pre vás mám. V škole ma to baví moc, teším sa na Štedrú noc. 1, 2, 3 – čítať viem, 5 koláčov naraz zjem! Do 10 už rátam hravo, tlieskajte a kričte: Bravo! Posielam vám pusy 3, krásne nech sú zimné dni. Nech sú Vianoce jak sen, smiech nech znie nám každý deň!",
     text:"Prečítajte si vinš párkrát nahlas spolu – po dvoch riadkoch sa dieťaťu ľahko vryje do pamäti. Pri slove „Bravo!“ mu nezabudnite zatlieskať. Na Štedrý večer ho môže povedať pri stromčeku a podpísanú kartu darovať rodičom."},
    {typ:"tlac", nadpis:"Stiahnuť ozdobenú kartu (PDF)", text:"Farebná vianočná karta A4 s vinšom, stromčekom, darčekmi, 5 koláčikmi a riadkom na podpis prváka. Najlepšie vyzerá na hrubšom papieri.", poznamka:"A4, farebná tlač. Písmo Andika, klasický čierny text.", subor:"sjl-vianocny-vins.pdf"}
  ]},

{ id:"sjl-kde-je-n", datum:"2026-12-23", predmet:"SJL", obr:"🛷", kod:"SJL-PP-2",
  nazov:"Kde je N? Sane, sneh a melón",
  uvod:"Sane majú N v strede, melón na konci a nos na začiatku. Dieťa počúva slová a ťuká: na hlavu, na brucho, alebo na kolená. List na celý týždeň: N v slovách, čítanie viet a čarovné N.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Ťukacia hra: rodič povie slovo a dieťa ukáže, kde počuje N. Na začiatku slova sa ťukne na hlavu, v strede na brucho, na konci na kolená. Slová: nos, sane, melón, noha, sneh, balón, Vianoce, slon, nula, okno. Potom sa vymeňte: dieťa vymyslí slovo a rodič ťuká."},
    {typ:"pocuvanie", jazyk:"sk-SK", text:"Vypočuj si slovo. Kde v ňom počuješ N: na začiatku, v strede, či na konci?",
     slova:[["🛷","sane"],["❄️","sneh"],["👃","nos"],["🍉","melón"],["🎈","balón"],["🪟","okno"]]},
    {typ:"hadanka", text:"Som biely a studený, padám z neba a deti zo mňa stavajú snehuliaka. Kde vo mne počuješ N?", odpoved:"Sneh – N je v strede: s-n-e-h ❄️"},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: N v slovách, slabiky na, ne, no, nu, čítanie slov a viet, hlásky v slove. Výzva: čarovná hláska, tajnička, zlepené vety a chyták s poradím slov.", subor:"sjl-kde-je-n.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Ten istý ťažší list ako v utorok, pokračujte tam, kde ste skončili.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-n-tazsie.pdf"}
  ]},

{ id:"mat-kamarati-desiatky", datum:"2026-12-23", predmet:"MAT", obr:"🥜", kod:"MAT-CO-4",
  nazov:"Kamaráti desiatky: 10 sa dá rozložiť",
  uvod:"7 a koľko je 10? Rodič schová časť orieškov pod hrnček a dieťa háda, koľko sa ich skrylo. Na tablete potom rozkladá desať kociek na dve časti. Dvojice do 10 sa v januári zídu pri počítaní.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 10 orieškov alebo gombíkov, hrnček"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"spolu", text:"Schovávačka: dajte na stôl 10 orieškov. Dieťa zavrie oči a rodič časť schová pod hrnček. Dieťa spočíta, koľko ich ostalo, a háda, koľko je pod hrnčekom. Potom hrnček zdvihne a skontroluje. Hrajte 4 kolá a potom sa vymeňte. Kto chce, zjedzte na koniec po oriešku."},
    {typ:"aktivita", text:"Desať kociek sa rozdelí na dve časti. Koľko je v druhej časti? Ľahšia úroveň ide len do ôsmich.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",8],["●●","Bežné",10],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"rozhovor", zacni:"„Na stole je 6 orieškov. Koľko je pod hrnčekom, keď ich je dokopy 10?“",
     otazky:["Koľko je 5 a 5? Ukáž na prstoch.","Pod hrnčekom sú 3. Koľko je na stole, keď je spolu 10?","Nájdi všetky dvojice čísel, ktoré dajú spolu 10. Koľko ich je?"],
     preteba:"5 a 5 je 10, dve celé ruky. Pri 3 pod hrnčekom je 7 na stole. Dvojice: 0 a 10, 1 a 9, 2 a 8, 3 a 7, 4 a 6, 5 a 5, a potom už len naopak. Bez otočených je ich 6, s otočenými 11. Dieťa ich môže zapisovať čiarkami."}
  ]},

/* ---------- 22. 12. 2026 (utorok) ---------- */
{ id:"sjl-citame-n", datum:"2026-12-22", predmet:"SJL", obr:"🍉", kod:"SJL-RV-1",
  nazov:"Čítame s N: Ema nesie melón",
  uvod:"Dieťa číta slová a vety s N: nosí, nemá, malina, Ema nesie melón. Potom rodič napíše slová na lístočky a dieťa ich prečíta a priloží k veciam v byte. Ťažší list na písanie pokračuje až do piatka.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet so zvukom, papieriky, fixka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas sám. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","nosí"],["","nemá"],["","nové"],["","malina"],["","melón"],["","Ema nesie melón."],["","Ivana má nové sane."],["","Mama nemá sane."]]},
    {typ:"rozhovor", zacni:"„Prečítaj mi vetu o Eme. Čo nesie Ema?“",
     otazky:["Kto má nové sane?","Čo nesie Ema a čo nemá mama?","Vymysli vetu so slovom nosí. Kto čo nosí?"],
     preteba:"Ivana má nové sane. Ema nesie melón a mama nemá sane. Veta môže byť hocijaká: Ivo nosí lano, sova nosí myš. Keď dieťa vetu vymyslí, napíšte ju tlačeným písmom a nech si ju prečíta."},
    {typ:"spolu", text:"Lístočky v byte: napíšte tlačeným písmom na papieriky slová nos, lano, sane, seno, melón, mama. Dieťa lístoček prečíta a priloží ho k veci: nos si prilepí na nos, lano k šnúrke, mama mame. Kde vec doma nie je, lístoček položí na stôl a môže ju nakresliť."},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list s n: rozcvička, slabiky ni, nu, on, an, slová malina, melón, nosí, nové, veta Ema nesie malinu a prepis z tlačeného do písaného.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-n-tazsie.pdf"}
  ]},

{ id:"anj-santa-says", datum:"2026-12-22", predmet:"ANJ", obr:"🎅", kod:"ANJ-RE-1", slovnik:"start",
  nazov:"Santa says: hra na pokyny po anglicky",
  uvod:"Stand up! Sit down! Pokyn sa robí len vtedy, keď pred ním zaznie Santa says. Opakujeme pokyny z angličtiny ako zábavnú hru na pozornosť, a potom je Santom dieťa a pokyny dáva rodine.",
  meta:["dieťa s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si pokyn a hneď ho urob. Potom ho skús povedať sám.",
     slova:[["🧍","Stand up."],["🪑","Sit down."],["👏","Clap your hands."],["🔄","Turn around."],["🙈","Close your eyes."],["🦆","Show me a duck."],["🎅","Santa says: clap your hands."]]},
    {typ:"spolu", text:"Santa says: rodič dáva pokyny po anglicky. Keď povie Santa says: stand up, dieťa vstane. Keď povie len Stand up, bez Santa says, dieťa sa nesmie pohnúť. Kto sa pomýli, raz zatlieska a hrá ďalej. Hrajte pomaly a potom rýchlejšie. Potom je Santom dieťa a dáva pokyny celej rodine."},
    {typ:"rozhovor", zacni:"„Teraz si Santa ty. Daj mi pokyn po anglicky!“",
     otazky:["Ako po anglicky povieš: postav sa? A sadni si?","Ktorý pokyn znamená zatlieskaj? Ukáž ho.","Pomýlil si sa niekedy? Prečo je ťažké nepohnúť sa, keď chýba Santa says?"],
     preteba:"Postav sa je Stand up, sadni si Sit down, zatlieskaj Clap your hands. Hra cvičí počúvanie aj pozornosť: dieťa musí rozumieť pokynu a zároveň čakať na Santa says. Keď si nespomenie, ukážte pohyb a slovo povedzte spolu."}
  ]},

/* ---------- 21. 12. 2026 (pondelok) ---------- */
{ id:"mat-desat-prstov", datum:"2026-12-21", predmet:"MAT", obr:"🖐️", kod:"MAT-CO-1",
  nazov:"Číslo 10: desať prstov",
  uvod:"Desať prstov na rukách, desať na nohách. Dieťa hľadá doma desať rovnakých vecí, na tablete počíta kocky do desať a list na celý týždeň precvičí desiatku: rozklad, počítanie a prvé číslo s dvoma číslicami.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet, drobné veci na počítanie"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Lov na desiatku: dieťa má 2 minúty a nájde doma desať rovnakých vecí, napríklad 10 lyžičiek, 10 kociek alebo 10 ponožiek. Uloží ich do radu a spočíta nahlas. Potom ich rozdelí na dve kôpky po päť: jedna ruka, druhá ruka. Nakoniec spočítajte prsty na rukách aj na nohách."},
    {typ:"aktivita", text:"Koľko kociek vidíš? Dieťa najprv odhadne a potom spočíta. Bežná aj výzva idú až po desať.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:8}],["●●","Bežné",{max:10}],["●●●","Výzva",{max:10}]], predvolena:1, kol:4}},
    {typ:"rozhovor", zacni:"„Ukáž mi desať prstov. A teraz schovaj jeden. Koľko ostalo?“",
     otazky:["Koľko je 9 a ešte 1?","Desiatka sa píše dvoma číslicami. Ktorými? Napíš ju prstom do vzduchu.","Ktoré číslo je hneď pred 10? A ktoré je hneď za 10? Skús uhádnuť."],
     preteba:"9 a 1 je 10. Desiatka je 1 a 0, jednotka vľavo, nula vpravo. Pred 10 je 9, za 10 je 11. Jedenásť ešte nepreberajú, takže každý tip je dobrý, stačí, že dieťa vie, že čísla pokračujú ďalej."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: počítanie do 10, koľko chýba do 10 vo veži z kociek, číselná os, písanie desiatky, príklady, rozklad čísla 10 a porovnávanie. Výzva: rady čísel, schované čísla, kamaráti desiatky a chyták.", subor:"mat-desat-prstov.pdf"}
  ]},

{ id:"sjl-n-nos", datum:"2026-12-21", predmet:"SJL", obr:"👃", pismenka:"AMELIJOSUVN:obrazok", kod:"SJL-PP-2",
  nazov:"Písmeno N: nos, nanuk, noha",
  uvod:"Nové písmeno N: nos, nanuk, noha. Daj si prst na nos a povedz nnnos, N bzučí v nose. Dieťa prvýkrát číta slabiky na, ne, no, nu a slová nos, nula, lano, seno. Na konci hra so slovami k obrázkom.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Som studený a sladký, držíš ma za paličku a v lete ma ližeš. Začínam sa na N. Čo som?", odpoved:"Nanuk"},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas sám. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","na"],["","ne"],["","no"],["","nu"],["","ni"],["","nos"],["","nula"],["","lano"],["","seno"]]},
    {typ:"rozhovor", zacni:"„Daj si prst na nos a povedz nnnos. Cítiš, ako N bzučí v nose?“",
     otazky:["Začína sa na N slovo noha? A slovo ruka?","Vymysli tri veci, ktoré sa začínajú na N.","Keď v slove nos vymeníme n za l, vznikne nové slovo. Aké? A čo vznikne zo slova nula, keď n vymeníme za m?"],
     preteba:"Noha áno, ruka nie. Veci na N: nos, noha, nanuk, nožnice, noviny, nákladiak. Z nos vznikne los, z nula vznikne mula. Ak dieťa vymyslí slovo, kde je N v strede, napríklad sane, pochváľte ho, že N počuje, a spýtajte sa, kde je."},
    {typ:"spolu", text:"Nosová hra: rodič hovorí slová. Keď sa slovo začína na N, dieťa sa rýchlo chytí za nos. Keď nie, ruky ostanú na kolenách. Slová: nos, mlieko, noha, nanuk, lopta, nula, sane, noviny, auto, nebo. Potom sa vymeňte."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané n a N: obťahovanie, bodky a samo, potom slabiky na, ne, no, Na a slová nos, lano, nula, seno.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-n.pdf"}
  ]},


/* =========================================================
   TÝŽDEŇ 14. – 20. 12. 2026
   Jan 9. 12.: trieda preberá V, v. Číslo 10 nepotvrdené, MAT ostáva do 9.
   Sada: V (prvá hláska, čítanie viet áno či nie, hlásky v okienkach), MAT sčítanie
   do 9 s listom, vianočná reťaz (vzor), príbehy do vrecka. ANJ: darček (mini dialóg),
   zimná riekanka, piatok opakovanie ANJ, sobota príroda: najkratšie dni.
   Karty SJL: pondelok list sjl-pisanie-v, utorok a streda ťažší sjl-pisanie-v-tazsie (Jan 9. 12.: listy iných písmen nedopĺňať).
   ========================================================= */

/* ---------- 19. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-najkratsi-den", datum:"2026-12-19", predmet:"CAP", obr:"🌇", kod:"CAP-EK-1",
  nazov:"Kedy sa zotmie? Najkratšie dni v roku",
  uvod:"V decembri sa stmieva už popoludní. Dieťa ráno odhadne, kedy sa dnes zotmie, a potom to spolu sledujete z okna. Najkratší deň v roku je 21. decembra, potom sa dni zase začnú predlžovať.",
  meta:["celá rodina","pár minút počas dňa","okno, hodiny, papier a farbičky"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"spolu", text:"Ráno sa spýtajte: Kedy sa dnes zotmie? Pred obedom, po obede, alebo až pri večeri? Odhad dieťaťa si zapíšte. Popoludní sa každú chvíľu pozrite z okna a keď sa zotmie, pozrite spolu na hodiny. V decembri zapadá slnko okolo štvrtej popoludní. Dieťa potom nakreslí dve okná: jedno so svetlom pri obede a druhé s tmou pred večerou. V nedeľu to skúste znova a porovnajte."},
    {typ:"rozhovor", zacni:"„Myslíš, že sa dnes zotmie skôr ako v lete? Prečo si to myslíš?“",
     otazky:["Bolo vonku svetlo, keď si ráno vstával?","Prečo v lete chodíme spať, keď je ešte svetlo, a teraz je tma už pred večerou?","Čo robia zvieratá a ľudia, keď je deň taký krátky?"],
     preteba:"V zime je slnko na oblohe nízko a krátko, preto je deň krátky a noc dlhá. Najkratší deň je 21. decembra, potom každý deň trochu svetla pribúda. V lete zapadá slnko až okolo deviatej večer. Zvieratá v zime viac odpočívajú a ľudia si svietia lampami, sviečkami a adventným vencom."},
    {typ:"hadanka", text:"Cez deň ma skoro nevidno, v noci svietim. Raz som guľatý a raz ako rožok. Čo som?", odpoved:"Mesiac 🌙"}
  ]},

/* ---------- 18. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"anj-co-uz-viem-farma", datum:"2026-12-18", predmet:"ANJ", obr:"🐄", kod:"ANJ-RE-2", slovnik:"u3+",
  nazov:"Čo už viem: zvieratká z farmy, farby a čísla",
  uvod:"Opakovanie angličtiny z posledných týždňov: zvieratká z farmy, farby a rátanie. Dieťa najprv háda zvieratko, potom sa pozrie na obrázok a povie ho po anglicky aj s farbou. Na konci krátky rozhovor o tom, čo mu už ide.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"hadanka", text:"I've got four legs. I'm pink. I'm on the farm. What am I?", napoveda:"Mám štyri nohy, som ružové a žijem na farme. Čo som?", odpoved:"A pig – prasiatko 🐷"},
    {typ:"pocuvanie", text:"Pozri na obrázok a povedz ho po anglicky, aj s farbou. Potom ťukni a skontroluj sa.",
     slova:[["🐄","A cow."],["🐑","A white sheep."],["🐶","A brown dog."],["🦆","A yellow duck."],["🐴","A brown horse."],["🐱","A black cat."]]},
    {typ:"rozhovor", zacni:"„Teraz ja poviem po anglicky a ty ukážeš: a duck! A teraz ty mne.“",
     otazky:["Čo z dnešnej angličtiny ti išlo najľahšie?","Ktoré slovíčko si si nevedel spomenúť? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli mi hádanku po anglicky."],
     preteba:"Toto je opakovanie, nie skúška. Keď si dieťa nespomenie, povedzte prvú hlásku (c… cow) alebo pustite vetu z tabletu. Ak chce viac, otvorte slovník na lekcii 3 a rátajte zvieratká: one duck, two ducks, až po nine."}
  ]},

/* ---------- 17. 12. 2026 (štvrtok) ---------- */
{ id:"anj-snow-chant", datum:"2026-12-17", predmet:"ANJ", obr:"❄️", kod:"ANJ-PR-1", slovnik:"start",
  nazov:"Snow, snow, white snow: zimná riekanka",
  uvod:"Krátka zimná riekanka so slovami, ktoré dieťa pozná: snow, white, tree, cow, duck. Najprv háda, čo je biele a studené, potom počúva po riadkoch, opakuje a pri tom sa hýbe ako vločka.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"hadanka", text:"It's white. It's cold. It's on the tree. What is it?", napoveda:"Je biely, studený a je na strome. Čo je to?", odpoved:"Snow – sneh ❄️"},
    {typ:"pocuvanie", text:"Vypočuj si riekanku po riadkoch. Opakuj ju a ukazuj rukami.",
     slova:[["❄️","Snow, snow, white snow."],["🌲","A white tree, a white cow."],["🦆","Snow on the duck, snow on me."],["🥶","I am cold. I love snow!"]]},
    {typ:"spolu", text:"Riekanka s pohybom: pri snow, snow padajú prsty ako vločky zhora nadol. Pri white tree sa dieťa vystrie ako strom, pri cow si urobí rožky, pri duck mávne krídlami a pri I am cold sa celé trasie. Najprv len ukazujte, potom pridajte slová. Na konci povie riekanku dieťa samo a pohyby robí rodič. Ak rodič anglicky nevie, stačí pustiť riadky z tabletu."}
  ]},
{ id:"mat-vrecko-pecenie", datum:"2026-12-17", predmet:"MAT", obr:"🍪", kod:"MAT-CO-5",
  nazov:"Do vrecka: vianočné pečenie v príbehoch",
  uvod:"Príbehy s číslami do 9 na cestu autom alebo do radu v obchode: ježko Bodliak pečie medovníky a veverička ich zdobí. Dieťa počíta v hlave alebo na prstoch a nakoniec samo vymyslí príbeh pre rodiča.",
  meta:["spolu s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"rozhovor", zacni:"„Vypočuj si príbeh a povedz mi, koľko to je.“",
     otazky:["Ježko Bodliak upiekol 5 medovníkov a potom ešte 3. Koľko medovníkov upiekol?","Na tanieri bolo 9 medovníkov. Veverička 4 ozdobila. Koľko medovníkov je ešte neozdobených?","Sova Hu mala 7 orieškov. Veverička jej pridala ešte niekoľko a teraz ich má 9. Koľko orieškov jej pridala?"],
     preteba:"Riešenia: 8, 5 a 2. Pri tretej úlohe pomôže dopočítať od siedmich: osem, deväť, to sú dva prsty. Keď dieťa nevie, nakreslite príbeh prstom do dlane alebo ho ukážte na prstoch."},
    {typ:"hadanka", text:"Na plechu je 6 medovníkov. Jeden spadol a pes ho zjedol. Koľko medovníkov je ešte na plechu?", odpoved:"5 medovníkov 🍪"},
    {typ:"spolu", text:"Teraz vymýšľa dieťa: povie vám príbeh s číslami do 9, napríklad o snehuliakoch alebo o darčekoch, a vy počítate nahlas. Raz sa zámerne pomýľte. Prišlo na to? Hrá sa kdekoľvek: v aute, v rade, pri prestieraní stola."}
  ]},

/* ---------- 16. 12. 2026 (streda) ---------- */
{ id:"sjl-hlasky-v-okienkach", datum:"2026-12-16", predmet:"SJL", obr:"🪟", pismenka:"AMELIJOSUV:postav", kod:"SJL-PP-2",
  nazov:"Hlásky v okienkach: s – o – v – a",
  uvod:"Slovo sova má štyri hlásky: s – o – v – a. Dieťa za každú hlásku posunie gombík do okienka, potom číta dlhšie slová s V a skladá slová z hlások. List na celý týždeň zhrnie písmeno V, hlásky a vety.",
  meta:["spolu s rodičom","10 minút","papier, ceruzka, 5 gombíkov, tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Poviem ti hlásky a ty z nich zložíš slovo: s – l – i – v – a. Je fialová a rastie na strome. Čo je to?", odpoved:"Sliva, slivka 🟣"},
    {typ:"spolu", text:"Nakreslite na papier tri okienka vedľa seba a pripravte gombíky. Pomaly povedzte osa. Pri každej hláske dieťa posunie gombík do ďalšieho okienka: o – s – a. Potom skúste nos, dom a syr. Pri slovách sova, lama a ruka nakreslite štvrté okienko. Najťažšie je veslo, má päť hlások: v – e – s – l – o. Dlhé á je jedna hláska, preto vám má len tri."},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj slovo nahlas a potom ho povedz po hláskach. Ťukni na kartičku a skontroluj sa.",
     slova:[["","vám"],["","Eva"],["","vlas"],["","veslo"],["","sliva"],["","Vilma"],["","Eva volá: Ivo, sem!"],["","Sova sa volá Viola."]]},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: prvá hláska V, slabiky va, ve, vi, vo, slová k obrázkom, hlásky v okienkach a vety áno, či nie. Výzva: čarovná hláska, tajnička, zlepené vety a chyták so slovom je.", subor:"sjl-hlasky-v-okienkach.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list na písané v a V, ten istý ako v utorok: pokračujte tam, kde dieťa skončilo. Na konci sú dve vety na prepis z tlačeného do písaného: „Iva je veselá.“ a „Eva má sovu.“", poznamka:"A4, čiernobiele. Ťažší list na ďalšie dni týždňa, netreba ho stihnúť naraz. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v-tazsie.pdf"}
  ]},
{ id:"mat-vianocna-retaz", datum:"2026-12-16", predmet:"MAT", obr:"🔔", kod:"MAT-ZV-1",
  nazov:"Vianočná reťaz: čo príde ďalej?",
  uvod:"Hviezda, zvonček, hviezda, zvonček… čo príde ďalej? Dieťa lepí vianočnú reťaz podľa vzoru, hľadá chybu v rade a vymyslí vlastný vzor pre rodiča. Vzory sú základ matematiky aj programovania.",
  meta:["spolu s rodičom","8 minút","farebný papier, nožnice, lepidlo; alebo cestoviny a fazule"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „identifikovanie prvkov a pravidla opakujúceho sa vzoru tvoreného znakmi, symbolmi, obrázkami, číslami, napr. typu “ab”, “abb”, “aabb”, “abc”, “abbb”“",
  bloky:[
    {typ:"spolu", text:"Reťaz podľa vzoru: nastrihajte pásiky z dvoch farieb, napríklad červené a zelené. Rodič začne: červený, zelený, červený, zelený. Dieťa lepí ďalej. Potom ťažší vzor: červený, zelený, zelený. Keď má reťaz 9 článkov, dieťa ich spočíta a povie, koľko je ktorej farby. Bez papiera to ide aj s cestovinami a fazuľami na stole."},
    {typ:"hadanka", text:"Na stromčeku visí rad: hviezda, zvonček, zvonček, hviezda, zvonček, zvonček, hviezda. Čo príde ďalej?", odpoved:"Zvonček 🔔 (vzor je hviezda a dva zvončeky)"},
    {typ:"rozhovor", zacni:"„Pozri, toto je môj vzor: lyžička, vidlička, lyžička, vidlička. Čo príde ďalej?“",
     otazky:["Čo príde po lyžičke? A čo potom?","Môj nový vzor: tlesk, dup, dup, tlesk, dup, dup. Zopakuj ho a pokračuj.","V rade je chyba: hviezda, zvonček, hviezda, hviezda, zvonček. Kde je? Potom vymysli vzor ty mne."],
     preteba:"Vzor sa musí zopakovať aspoň dvakrát, až potom sa pýtajte, čo príde ďalej. Chyba je štvrtá hviezda, mal tam byť zvonček. Nech dieťa hovorí rad nahlas, chybu tak počuje. Keď vymyslí vlastný vzor, pokračujte v ňom raz zámerne s chybou a nechajte sa opraviť."}
  ]},

/* ---------- 15. 12. 2026 (utorok) ---------- */
{ id:"anj-whats-in-the-present", datum:"2026-12-15", predmet:"ANJ", obr:"🎁", kod:"ANJ-IN-1", slovnik:"u3+",
  nazov:"What is it? Čo je v darčeku?",
  uvod:"Pred Vianocami hra na darčeky: rodič zabalí do šatky hračku a povie „A present for you!“. Dieťa ju ohmatá a háda po anglicky: „A duck? A cat?“ Keď uhádne, povie „Thank you!“ a balí ono.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, šatka alebo taška, 4 malé hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si vety a zopakuj ich.",
     slova:[["🎁","A present for you!"],["❓","What is it?"],["🐄","Is it a cow?"],["🐱","It's a cat!"],["😊","Thank you!"],["🎄","Merry Christmas!"]]},
    {typ:"spolu", text:"Darčeková hra: rodič zabalí do šatky alebo vloží do tašky jednu hračku a povie: „A present for you!“ Dieťa hračku ohmatá cez látku a háda: „A duck? A cat?“ Keď uhádne, rozbalí ju a povie: „Thank you!“ Potom balí dieťa a háda rodič. Hodia sa zvieratká z farmy, lopta, pastelka alebo pero. Ak rodič anglicky nevie, stačí pustiť vety z tabletu."},
    {typ:"rozhovor", zacni:"„A present for you!“ (rodič podá dieťaťu zabalenú hračku)",
     otazky:["Dieťa povie: „Thank you!“","Rodič: „What is it?“ Dieťa rozbalí a povie: „A duck!“ alebo „It's a duck!“","Rodič: „Merry Christmas!“ Dieťa odpovie „Merry Christmas!“ a podá darček ďalej, ďalšiemu z rodiny alebo plyšákovi."],
     preteba:"Stačí jedno slovo, nemusí to byť celá veta. Chyby neopravujte, len zopakujte správne. Merry Christmas sa vyslovuje približne meri krismas."}
  ]},
{ id:"sjl-citame-v", datum:"2026-12-15", predmet:"SJL", obr:"🛶", kod:"SJL-RV-1",
  nazov:"Čítame s V: Eva volá Ivu. Áno, či nie?",
  uvod:"Druhý deň s V už čítame vety: Eva volá Ivu. Ivo má veslo. Niektoré vety sú pravdivé a niektoré hlúpe: Sova sa smeje? Dieťa číta a rozhoduje, áno, či nie. Potom vymýšľa hlúpe vety pre rodiča.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet so zvukom, papier, ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj vetu nahlas a povedz: áno, alebo nie? Môže to tak byť? Potom ťukni a skontroluj sa.",
     slova:[["","Eva volá Ivu."],["","Sova sa smeje."],["","Ivo má veslo."],["","Sliva je malá."],["","Sliva volá mamu."],["","Ema máva Ivovi."],["","Lama je sliva."],["","Iva má sovu."]]},
    {typ:"spolu", text:"Hlúpe vety: rodič napíše tlačeným písmom na papier dve vety, jednu pravdivú a jednu hlúpu, napríklad Iva je malá. a Sova má veslo. Dieťa ich prečíta a hlúpu prečiarkne. Potom vymyslí hlúpu vetu dieťa, rodič ju napíše, dieťa ju prečíta a nakreslí, ako by to vyzeralo. Smiať sa je dovolené."},
    {typ:"hadanka", text:"Poviem ti hlásky a ty z nich zložíš slovo: v – e – s – l – o. Čo je to?", odpoved:"Veslo 🛶"},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list na písané v a V: krátka rozcvička, slabiky vi, vu, ov, vá, dlhšie slová veselá, slová, mávala, vila, veta „Eva volá Ivu.“ a prepis z tlačeného písma do písaného. Kto ešte nedokončil list z pondelka, nech najprv dopíše ten.", poznamka:"A4, čiernobiele. Ťažší list na ďalšie dni týždňa, netreba ho stihnúť naraz. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v-tazsie.pdf"}
  ]},

/* ---------- 14. 12. 2026 (pondelok) ---------- */
{ id:"mat-devat-spolu", datum:"2026-12-14", predmet:"MAT", obr:"🧦", kod:"MAT-CO-3",
  nazov:"Deväť spolu: sčítame do 9",
  uvod:"Koľko je 5 a 4? Dieťa spája kôpky kociek na tablete, doma hádže ponožkové gule do dvoch košov a sčítava, koľko je v nich spolu. List na celý týždeň precvičí sčítanie a odčítanie do 9.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet, 9 ponožiek zbalených do gúľ, 2 koše alebo misky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Dve kôpky kociek sa spoja do jednej. Dieťa najprv odhadne, koľko ich bude spolu, a potom to overí. Výzva ide o krok ďalej, až po desať kociek.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:7}],["●●","Bežné",{max:9}],["●●●","Výzva",{max:10}]], predvolena:1, kol:4}},
    {typ:"rozhovor", zacni:"„V jednej ruke mám 5 gombíkov a v druhej 4. Koľko ich mám spolu?“",
     otazky:["Koľko je 5 a 4? Pomôž si prstami.","Koľko je 6 a 3? A koľko 3 a 6? Prečo je to rovnako?","Ako sa dá poskladať 9 z dvoch čísel? Nájdi aspoň tri spôsoby."],
     preteba:"5 a 4 je 9. 6 a 3 aj 3 a 6 je 9: keď čísla vymeníme, súčet sa nezmení. Deväť sa dá poskladať ako 0 a 9, 1 a 8, 2 a 7, 3 a 6, 4 a 5 a aj naopak. Na prstoch: 5 na jednej ruke a 4 na druhej."},
    {typ:"spolu", text:"Ponožkový hod: zbaľte 9 ponožiek do gúľ a postavte dva koše, jeden bližšie a druhý ďalej. Dieťa hodí všetkých 9 gúľ. Potom spolu spočítajte, koľko je v prvom koši, koľko v druhom a koľko na zemi. Dokopy je to vždy 9. Zapíšte si to čiarkami a hádžte znova. Podarí sa dostať všetkých 9 do košov?"},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: koľko chýba do 9, sčítanie s kockami, číselná os, obťahovanie deviatky, príklady, rozklad čísla 9 a porovnávanie. Výzva: rady čísel, schované čísla, delenie napoly a chyták.", subor:"mat-devat-spolu.pdf"}
  ]},
{ id:"sjl-v-veverica", datum:"2026-12-14", predmet:"SJL", obr:"🐿️", pismenka:"AMELIJOSUV:obrazok", kod:"SJL-PP-2",
  nazov:"Písmeno V: veverička, vláčik, váza",
  uvod:"Nové písmeno V: veverička, vláčik, váza. Dieťa loví doma veci, ktoré sa začínajú na V, a prvýkrát číta slabiky va, ve, vo, vu a slová Eva, Ivo, sova. Na konci hra so slabikami k obrázkom.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Lov na V: dieťa má 2 minúty a hľadá doma veci, ktoré sa začínajú na V, napríklad váza, vankúš, vidlička, voda alebo vešiak. Každé slovo povie pomaly a V na začiatku natiahne: vvváza. Potom rodič povie slovo, ktoré sa na V nezačína, napríklad lyžička, a dieťa musí rýchlo povedať: Nie!"},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas sám. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","va"],["","ve"],["","vo"],["","vu"],["","Eva"],["","Ivo"],["","sova"],["","Iva"]]},
    {typ:"hadanka", text:"Mám chvost ako štetec, skáčem po stromoch a zbieram oriešky. Začínam sa na V. Kto som?", odpoved:"Veverička 🐿️"},
    {typ:"rozhovor", zacni:"„Ja poviem slovo a ty mi povieš, či sa začína na V: vláčik!“",
     otazky:["Začína sa na V slovo voda? A slovo mlieko?","Vymysli tri zvieratká, ktoré sa začínajú na V.","Keď v slove lama vymeníme l a m, vznikne nové slovo. Aké? A čo vznikne zo slova osa, keď vymeníme o a s?"],
     preteba:"Voda áno, mlieko nie. Zvieratká na V: veverička, vlk, vrana, vydra, včela. Z lama vznikne mala (Ema mala lamu), z osa vznikne soa, to nie je slovo, a aj to je dobrá odpoveď. Pochváľte každý pokus, aj nezmyselné slovo."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané v a V: obťahovanie, bodky a samo, potom slabiky va, ve, vo, Va a slová sova, Eva, veslo, volá.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-v.pdf"}
  ]},

/* =========================================================
   TÝŽDEŇ 7. – 13. 12. 2026
   Jan 4. 12.: trieda začala U, u (Šlabikár s. 52 – 53, Písanka 2 u, U) a preberá číslo 8,
   od budúceho týždňa 9. Sada: U (prvá hláska, čítanie slov a viet, hláska v slove),
   8 v pondelok s listom, 9 v stredu, prsty do vrecka. ANJ: riekanka do 9, farby
   na stromčeku, How old are you? Piatok opakovanie MAT, sobota kniha týždňa.
   mat-skaceme-6 (do 6) vrátená na 13. 11., kam patrí učivom.
   ========================================================= */

/* ---------- 12. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"sjl-kniha-tyzdna-2", datum:"2026-12-12", predmet:"SJL", obr:"📖", kod:"SJL-RU-1",
  nazov:"Kniha týždňa: ako sa cíti ten, o kom je kniha?",
  uvod:"Zimné večery sú na knihy ako stvorené. Dieťa si vyberie akúkoľvek knihu, vy čítate a na niektorých stranách sa spýtate: Ako sa teraz cíti? Podľa čoho to vidíš? Rozprávať má hlavne dieťa.",
  meta:["spolu s rodičom","10 – 15 minút","akákoľvek kniha"],
  stdn:"ŠVP SJL, Čítanie s porozumením: „predvídanie z počutého a prečítaného umeleckého textu a z ilustrácie“",
  bloky:[
    {typ:"spolu", text:"Pred čítaním si spolu prezrite obal a hádajte, či bude kniha veselá, alebo smutná. Pri čítaní sa zastavte najviac raz na dvojstranu a položte jednu otázku z rozhovoru nižšie. Väčšinu strán len čítajte. Keď v knihe uvidíte krátke slovo len zo známych písmen (a, je, sú, má, mama), ukážte ho prstom a nechajte dieťa, nech ho prečíta. Po čítaní stačí jedna otázka: Čo sa ti páčilo najviac?"},
    {typ:"rozhovor", zacni:"„Pozri na obal. Ja si myslím, že táto kniha bude veselá. Čo myslíš ty?“",
     otazky:["Čo všetko vidíš na tomto obrázku? Ukážeš mi, kde je ten, o kom je kniha?","Ako sa teraz cíti? Podľa čoho to vidíš? Čo sa stane, keď otočíme stranu?","Komu by si túto knihu požičal a prečo?"],
     preteba:"Nie je to skúšanie: keď dieťa nevie, povedzte odpoveď sami a čítajte ďalej. Tú istú knihu pokojne čítajte znova, knihy sa dajú požičať aj v školskej alebo obecnej knižnici."}
  ]},

/* ---------- 11. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"mat-co-uz-viem-rad-nula", datum:"2026-12-11", predmet:"MAT", obr:"🐸", kod:"MAT-CO-2",
  nazov:"Čo už viem: rad čísel, nula a autobus",
  uvod:"Opakovanie z novembra: žabka vynechala kameň, nula, keď nič nezostane, a autobus, kde ľudia vystupujú a nastupujú. Tri krátke hádanky a hra na porovnávanie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Žabka skáče po kameňoch s číslami 3, 4, 5 a 7 a jeden kameň vynechala. Ktorý?", odpoved:"Kameň 6 🐸"},
    {typ:"hadanka", text:"Mám 3 jablká a všetky zjem. Koľko jabĺk mi zostane?", odpoved:"Žiadne. Nula 🍎"},
    {typ:"hadanka", text:"V autobuse sedí 5 ľudí. Na zastávke 2 vystúpia a 1 nastúpi. Koľko ľudí je teraz v autobuse?", odpoved:"4 ľudia 🚌"},
    {typ:"aktivita", text:"Porovnaj sušienky na tanieroch. Kde je viac?",
     hra:{druh:"porovnaj", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"rozhovor", zacni:"„Ja som si dnes spomenul, ako sa píše nula. A ty si si na čo spomenul?“",
     otazky:["Čo z toho ti išlo najľahšie?","Čo si musel ešte skúsiť? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli si na to úlohu pre mňa."],
     preteba:"Opakovanie je hra, nie skúška. Keď dieťa nevie, ukážte to na prstoch alebo na predmetoch a pokračujte. Riešenia hádaniek: 6, nula, 4."}
  ]},

/* ---------- 10. 12. 2026 (štvrtok) ---------- */
{ id:"anj-how-old", datum:"2026-12-10", predmet:"ANJ", obr:"🎂", kod:"ANJ-IN-1", slovnik:"u3",
  nazov:"How old are you? Koľko máš rokov?",
  uvod:"Krátky rozhovor po anglicky: „How old are you?“ „I'm six.“ Dieťa počúva, opakuje a potom sa samo pýta rodiny aj plyšákov.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, plyšák alebo bábika"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpovede. Opakuj ich a ukáž vek na prstoch.",
     slova:[["❓","How old are you?"],["🧒","I'm six."],["👧","I'm seven."],["🧸","Teddy, how old are you?"],["🎂","I'm two."]]},
    {typ:"rozhovor", zacni:"„Hello! How old are you?“ (Ahoj, koľko máš rokov?)",
     otazky:["Povedz po anglicky, koľko máš rokov: I'm …","Spýtaj sa po anglicky plyšáka alebo bábiky a odpovedz zaň.","Vymysli zvieratko z farmy a jeho vek. Ja sa spýtam How old are you? a ty odpovieš ako ono."],
     preteba:"Na How old are you? sa odpovedá I'm a číslo, napríklad I'm six. Stačí aj samotné číslo. Ak rodič anglicky nevie, pustite vety z tabletu a opakujte po nich."}
  ]},

{ id:"mat-prsty-za-chrbtom", datum:"2026-12-10", predmet:"MAT", obr:"✋", kod:"MAT-CO-3",
  nazov:"Do vrecka: koľko prstov sa skrylo?",
  uvod:"Hra na 2 minúty kdekoľvek, bez pomôcok: rodič ukáže 8 prstov a potom niektoré schová za chrbát. Dieťa háda, koľko sa skrylo. Tak sa samo učí, z čoho sa skladá 8 a 9.",
  meta:["spolu s rodičom","2 minúty","nič, len ruky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"spolu", text:"Rodič ukáže 8 prstov a povie: „Teraz mám 8.“ Ruky schová za chrbát a vytiahne len niekoľko prstov, napríklad 5. Dieťa háda, koľko prstov ostalo za chrbtom, a môže si pomôcť vlastnými prstami. Potom to isté s 9. Potom sa vymeňte. Hrá sa v rade v obchode, v autobuse aj pri čakaní na večeru."},
    {typ:"rozhovor", zacni:"„Hádaj, koľko prstov mám za chrbtom. Spolu ich je 8.“",
     otazky:["Ukazujem 6 prstov z ôsmich. Koľko je za chrbtom?","Ukazujem 4 prsty z deviatich. Koľko je za chrbtom? Ako si na to prišiel?","Teraz schovávaš ty. Ja budem hádať a ty mi povieš, či som hádal správne."],
     preteba:"Riešenia: 2 a 5. Keď dieťa nevie, nech dopočíta od ukázaného čísla: päť, šesť, sedem, osem, deväť. Nehodnoťte, len hrajte ďalej."},
    {typ:"hadanka", text:"Na stole je 9 cukríkov. Dva z nich zjem. Koľko cukríkov ostane na stole?", odpoved:"7 cukríkov 🍬"}
  ]},

/* ---------- 9. 12. 2026 (streda) ---------- */
{ id:"sjl-kde-je-u", datum:"2026-12-09", predmet:"SJL", obr:"🥒", pismenka:"AMELIJOSU:postav", kod:"SJL-PP-2",
  nazov:"Kde počuješ U: na začiatku, v strede, či na konci?",
  uvod:"Ucho má U na začiatku, ruka v strede a kakadu na konci. Dieťa počúva slová na tablete a ukazuje rukami, kde U počuje. Potom skladá slová v Písmenkových kockách a dostane list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet so zvukom, k listom ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"pocuvanie", jazyk:"sk-SK", text:"Ťukni na obrázok a počúvaj. Kde počuješ U? Ruky hore je začiatok, ruky na brucho je stred, ruky dole je koniec.",
     slova:[["👂","ucho"],["✋","ruka"],["🥒","uhorka"],["🥁","bubon"],["🔍","lupa"],["🦜","kakadu"]]},
    {typ:"hadanka", text:"Slimák nosí na chrbte domček. Ako sa volá ten domček? Začína sa na U.", odpoved:"Ulita 🐌"},
    {typ:"spolu", text:"Ozvena: rodič povie slovo a dieťa zopakuje len poslednú hlásku. Ucho – o. Mamu – u. Lama – a. Osu – u. Misu – u. Potom sa vymeňte. Napokon otvorte Písmenkové kocky (tlačidlo nižšie) a poskladajte slová zo známych písmen, aspoň jedno s U."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: kde počuješ U, slabiky s U, vety k obrázkom a dopĺňanie u. Bežné: vety s U a S, slabiky, kreslenie podľa vety. Výzva: čarovné u na konci slova, prehádzané písmená, všetky slová zo štyroch písmen a chyták.", subor:"sjl-kde-je-u.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list na písané u a U, ten istý ako v utorok: pokračujte tam, kde dieťa skončilo. Na konci sú dve vety na prepis z tlačeného do písaného: „Mama sa usmeje.“ a „Ema má malú lamu.“", poznamka:"A4, čiernobiele. Ťažší list na ďalšie dni týždňa, netreba ho stihnúť naraz. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-u-tazsie.pdf"}
  ]},

{ id:"mat-devat-ozdob", datum:"2026-12-09", predmet:"MAT", obr:"🎄", kod:"MAT-CO-4",
  nazov:"Číslo 9: deväť ozdôb na stromčeku",
  uvod:"Nové číslo 9. Na stromčeku visí 9 ozdôb, niektoré vľavo, ostatné vpravo. Koľko ich je na druhej strane? Dieťa rozkladá na tablete a doma zdobí papierový stromček gombíkmi.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 9 gombíkov, papier a ceruzka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",8],["●●","Bežné",9],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Stromček z papiera: nakreslite veľký stromček a cez stred čiaru zhora nadol. Dieťa naň zavesí 9 gombíkov ako ozdoby, niektoré vľavo, ostatné vpravo, a povie: 5 vľavo a 4 vpravo, spolu 9. Potom jeden gombík presunie na druhú stranu a povie to znova. Koľko rôznych stromčekov vymyslí?"},
    {typ:"rozhovor", zacni:"„Mám 8 gombíkov. Keď pridám ešte jeden, koľko ich bude?“",
     otazky:["Ktoré číslo je hneď za 8? Ukáž ho na prstoch.","Na stromčeku je vľavo 6 ozdôb a spolu ich je 9. Koľko ich je vpravo?","Dá sa 9 ozdôb rozdeliť tak, aby ich bolo vľavo aj vpravo rovnako? Prečo?"],
     preteba:"9 je o 1 viac ako 8. Na prstoch 5 a 4. Vpravo sú 3 ozdoby. Deväť sa na dve rovnaké kôpky rozdeliť nedá, jedna bude vždy o 1 väčšia (4 a 5). Stačí, keď to dieťa vyskúša s gombíkmi."}
  ]},

{ id:"anj-christmas-tree", datum:"2026-12-09", predmet:"ANJ", obr:"🎄", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"A green tree: farby na vianočnom stromčeku",
  uvod:"Farby z angličtiny na stromčeku: „A red ball. A yellow star.“ Dieťa počúva a ukazuje farby okolo seba. Potom hrá I spy so všetkým vianočným, čo je doma.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, stromček, veniec alebo obrázok stromčeka"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si, zopakuj a ukáž tú farbu okolo seba.",
     slova:[["🎄","A green tree."],["⭐","A yellow star."],["🔴","A red ball."],["🔵","A blue ball."],["⚪","A white ball."]]},
    {typ:"hadanka", text:"It is green. It has a yellow star on the top. What is it?", napoveda:"Je zelený a navrchu má žltú hviezdu. Čo je to?", odpoved:"A Christmas tree – vianočný stromček 🎄"},
    {typ:"spolu", text:"I spy: rodič povie „I spy something red.“ a dieťa hľadá doma niečo červené, najlepšie na stromčeku alebo na adventnom venci. Keď to nájde, ukáže a povie farbu po anglicky. Potom hľadá rodič a dieťa vyberá farbu. Ak rodič anglicky nevie, stačí pustiť vety z tabletu."}
  ]},

/* ---------- 8. 12. 2026 (utorok) ---------- */
{ id:"sjl-citame-u", datum:"2026-12-08", predmet:"SJL", obr:"🥣", kod:"SJL-RV-1",
  nazov:"Čítame s U: Jula má malú misu",
  uvod:"Druhý deň s U už čítame slová a vety: ujo, salámu, Jula je malá. Najprv kartičky na tablete, potom papieriková naháňačka po byte a hádanka zo slabík.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet so zvukom, 4 papieriky, ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas sám. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","ujo"],["","Jula"],["","salámu"],["","umelá"],["","Jula je malá."],["","Ujo Julo má salámu."],["","Ema a Jula sú milé."],["","Mama má malú misu."]]},
    {typ:"hadanka", text:"Poviem slovo po slabikách a ty ho povieš celé: u – hor – ka. Čo je to?", odpoved:"Uhorka 🥒"},
    {typ:"spolu", text:"Papieriková naháňačka: rodič napíše tlačeným písmom na štyri papieriky slová ujo, má, malú, salámu a schová ich po byte. Dieťa ich hľadá a každé nájdené slovo prečíta nahlas. Na konci z nich spolu poskladajte vetu: Ujo má malú salámu. Potom schováva dieťa a číta rodič."},
    {typ:"tlac", nadpis:"Píšeme", text:"Ťažší list na písané u a U: krátka rozcvička, slabiky um, ul, us, mú, dlhšie slová mamu, salámu, Emu, jamu, veta „Ema má malú misu.“ a prepis z tlačeného písma do písaného. Kto ešte nedokončil list z pondelka, nech najprv dopíše ten.", poznamka:"A4, čiernobiele. Ťažší list na ďalšie dni týždňa, netreba ho stihnúť naraz. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-u-tazsie.pdf"}
  ]},

{ id:"anj-count-to-nine", datum:"2026-12-08", predmet:"ANJ", obr:"🦆", kod:"ANJ-PR-1", slovnik:"u3",
  nazov:"Seven, eight, nine: riekanka o zvieratkách",
  uvod:"Riekanka s číslami až do deväť: „Seven, eight, nine. Nine yellow ducks.“ Dieťa počúva po riadkoch, tlieska a opakuje. V matematike je práve osmička a deviatka, angličtina sa pridá.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si riekanku po riadkoch. Opakuj a tlieskaj do rytmu.",
     slova:[["🐄","One, two, three. Three brown cows."],["🐔","Four, five, six. Six little hens."],["🦆","Seven, eight, nine. Nine yellow ducks."],["🐑","Count with me, one to nine."]]},
    {typ:"hadanka", text:"Seven, eight, … What comes next?", napoveda:"Sedem, osem, … Čo príde potom?", odpoved:"Nine – deväť 9️⃣"},
    {typ:"spolu", text:"Najprv len tlieskajte rytmus každého riadku. Potom dieťa vymení zvieratko alebo farbu: Three pink pigs. Six white sheep. Napokon rátajte po anglicky schody alebo kroky cestou domov, od one po nine. Ak rodič anglicky nevie, stačí pustiť riadky z tabletu."}
  ]},

/* ---------- 7. 12. 2026 (pondelok) ---------- */
{ id:"sjl-u-ucho", datum:"2026-12-07", predmet:"SJL", obr:"👂", pismenka:"AMELIJOSU:spoj", kod:"SJL-PP-2",
  nazov:"Písmeno U: ucho, ulita, uhorka",
  uvod:"Nové písmeno týždňa. U znie ako húkanie sovy: uuu. Najprv hádanka a sovia hra pre uši, potom prvé slabiky s U na čítanie: mu, lu, su, ju. K tomu nový list na písanie u, U.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Máš ich dve, na každej strane hlavy jedno. Počuješ nimi aj šepot. Začína sa na U. Čo je to?", odpoved:"Ucho 👂"},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","u"],["","mu"],["","lu"],["","su"],["","ju"],["","sú"],["","malú"],["","milú"]]},
    {typ:"spolu", text:"Sovia hra: sova Hu húka uuu. Rodič hovorí slová. Keď sa slovo začína na U, dieťa zahúka uuu a zamáva krídlami. Keď nie, sedí potichu ako sova cez deň. Slová: ucho, mama, ulica, uhorka, lopta, umývadlo, ježko, ulita. Potom sa vymeňte. Napokon otvorte Písmenkové kocky (tlačidlo nižšie) a skladajte slabiky s U."},
    {typ:"tlac", nadpis:"Píšeme", text:"Nové písané u a U na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mu, lu, sú, Ju a slová malú, milú, misu, Jula. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-u.pdf"},
    {typ:"rozhovor", zacni:"„Počúvaj, ako húka sova: uuu. Takto znie písmeno U. Počuješ ho v slove ucho?“",
     otazky:["Začína sa na U slovo ulita? A slovo sova?","Povedz dve veci, ktoré sa začínajú na U. Pomôže ti, keď sa pozrieš do kúpeľne.","Kde počuješ U v slove ruka: na začiatku, v strede, alebo na konci? A v slove iglu?"],
     preteba:"U vyslovujte čisto a dlho, s perami do krúžku. V kúpeľni je napríklad umývadlo a uterák. V slove ruka je U v strede, v slove iglu na konci. Malé písané u sa píše bez zdvihnutia ceruzky."}
  ]},

{ id:"mat-osem", datum:"2026-12-07", predmet:"MAT", obr:"🕷️", kod:"MAT-CO-1",
  nazov:"Číslo 8: osem nôh pavúka",
  uvod:"Pavúk má 8 nôh a chobotnica 8 ramien. Dieťa ráta kocky na tablete, doma loví osmičky a list na celý týždeň precvičí číslo 8 zo všetkých strán.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 8 drobností (gombíky, fazule)"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek je v rámiku? Dieťa napíše číslo, žltý otáznik ukáže možnosti. Pri Výzve dieťa vidí číslo a kocky postaví samo.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:8}],["●●●","Výzva",{max:9}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Lov na osmičku: dieťa má 2 minúty a hľadá doma 8 rovnakých vecí, napríklad 8 lyžičiek, 8 kociek alebo 8 ponožiek. Každý úlovok spolu prerátajte nahlas a ukážte prstom na každú vec. Potom dieťa ukáže 8 na prstoch: 5 na jednej ruke a 3 na druhej. Dá sa to aj inak?"},
    {typ:"hadanka", text:"Mám osem nôh a pletiem sieť. Kto som?", odpoved:"Pavúk 🕷️"},
    {typ:"rozhovor", zacni:"„Ja mám dve nohy a ty máš dve nohy. Koľko nôh máme spolu? A koľko ich má pavúk?“",
     otazky:["Koľko nôh máme my dvaja spolu? Je to viac, alebo menej ako má pavúk?","Ktoré číslo je hneď pred 8 a ktoré hneď za ním?","Mačka a my dvaja: koľko nôh máme spolu? Viac, menej, alebo rovnako ako pavúk?"],
     preteba:"My dvaja máme 4 nohy, menej ako pavúk. Pred 8 je 7, za 8 je 9. Mačka má 4 nohy a my dvaja tiež 4, spolu 8, rovnako ako pavúk. Na prstoch sa dá 8 ukázať ako 5 a 3 alebo 4 a 4."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: rátanie do 8, domina so súčtom 8, číselná os, obťahovanie osmičky, príklady a porovnávanie. Výzva: pyramídy, všetky hody dvoma kockami so súčtom 8, myslím si číslo a chyták.", subor:"mat-osem.pdf"}
  ]},

/* =========================================================
   TÝŽDEŇ 30. 11. – 6. 12. 2026
   Nové písmeno ani číslo nie je potvrdené (stav.js 19. 11.), preto sada upevňuje
   O (hláska na začiatku a na konci, rýmy, čítanie slov s O) a číslo 7 (rozklad,
   príbehové úlohy, porovnávanie). ANJ: zvieratá na farme s číslami a pokynmi, 3 karty.
   Mikuláš v stredu (čižmičky), v sobotu pokus s tieňmi. mat-skaceme-6 presunutá na 9. 12.
   ========================================================= */

/* ---------- 5. 12. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-tiene-pokus", datum:"2026-12-05", predmet:"CAP", obr:"🔦", kod:"CAP-IN-2",
  nazov:"Tieňové divadlo: kedy je tieň veľký a kedy malý?",
  uvod:"Večery sú teraz dlhé, a tak je čas na tieňové divadlo. Dieťa najprv tipne: bude tieň väčší, keď je hračka blízko pri baterke, alebo ďaleko od nej? Potom to spolu skúsite na stene.",
  meta:["celá rodina","10 minút","baterka alebo lampa, svetlá stena, hračka"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"rozhovor", zacni:"„Keď dám hračku blízko k baterke, bude tieň na stene veľký, alebo malý? Tipni si a povedz prečo.“",
     otazky:["Čo vidíš na stene? Aký tvar má tieň?","Čo sa stalo s tieňom, keď sme hračku posunuli bližšie k baterke? Mal si pravdu?","Ako by si urobil tieň veľký ako obor? A malý ako myška?"],
     preteba:"Čím je vec bližšie pri svetle, tým je tieň väčší, lebo zakryje viac svetla. Netreba to vysvetľovať, stačí, keď to dieťa uvidí a povie po svojom. Na vychádzke za tmy si všimnite aj tiene od pouličných lámp."},
    {typ:"spolu", text:"Zhasnite a baterkou svieťte na svetlú stenu. Najprv tieň hračky: dieťa ju drží blízko pri baterke, potom blízko pri stene. Kedy je tieň veľký? Potom tieňové zvieratká z rúk: zajac, pes, vtáčik. Na koniec krátke divadlo: tieňový zajac a tieňový pes sa stretnú a niečo si povedia. Baterku drží dospelý a nikto nesvieti nikomu do očí."},
    {typ:"hadanka", text:"Chodím stále s tebou, keď svieti slnko. Keď zhasneš svetlo, zmiznem. Kto som?", odpoved:"Tieň"}
  ]},

/* ---------- 4. 12. 2026 (piatok, opakovanie) ---------- */
{ id:"sjl-co-uz-viem-mij", datum:"2026-12-04", predmet:"SJL", obr:"🌟", kod:"SJL-RV-1",
  nazov:"Čo už viem: M, I a J",
  uvod:"Krátke opakovanie spred mesiaca a spred dvoch týždňov: slabiky s I, slová s M a vety s J. Dieťa číta samo, rodič prečíta dve hádanky a na konci sa porozprávate, čo išlo najľahšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"hadanka", text:"Svieti v noci na oblohe a začína sa na M. Čo je to?", odpoved:"Mesiac 🌙"},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","mi"],["","lí"],["","Ema"],["","lama"],["","jama"],["","Ja jem."],["","Mama je milá."],["","Emil má malé jojo."]]},
    {typ:"hadanka", text:"Je malá a ostrá a šije sa ňou. Začína sa na I. Čo je to?", odpoved:"Ihla 🪡"},
    {typ:"rozhovor", zacni:"„Pozri, koľko písmen už poznáš: A, M, E, L, I, J, O. Pamätáš si, ktoré bolo prvé?“",
     otazky:["Čo z toho ti dnes išlo najľahšie?","Ktoré slovo si čítal dvakrát? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli pre mňa úlohu s písmenom J."],
     preteba:"Opakovanie po čase pomáha, aby sa staršie písmená nestratili. Nehodnoťte, nechajte dieťa povedať samo, čo mu ide. Keď niečo nešlo, vráťte sa k tomu o pár dní hravo, nie hneď. Prvé písmeno bolo A."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané i a I na opakovanie: obťahovanie podľa šípky, bodky, potom samo, na konci slabiky a slová. Bodku nad i dávame až po dopísaní slova.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-i.pdf"}
  ]},

/* ---------- 3. 12. 2026 (štvrtok) ---------- */
{ id:"anj-teacher-says-farm", datum:"2026-12-03", predmet:"ANJ", obr:"👏", kod:"ANJ-RE-1", slovnik:"u3",
  nazov:"Teacher says: show me a duck!",
  uvod:"Známe pokyny stand up, sit down a clap your hands dostali zvieratká: „Show me a duck!“ Dieťa ukáže kačku pohybom. Platí len pokyn, pred ktorým zaznie „Teacher says“. Potom je učiteľom dieťa.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, miesto na pohyb"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si pokyn a urob ho.",
     slova:[["🧍","Stand up."],["👏","Clap your hands."],["🦆","Show me a duck."],["🐴","Show me a horse."],["🔄","Turn around."],["🪑","Sit down."]]},
    {typ:"spolu", text:"Hra Teacher says: rodič je učiteľ a dáva pokyny. Keď povie „Teacher says: show me a cow“, dieťa ukáže kravu. Keď povie len „Show me a cow“, dieťa sa nehýbe. Kto sa pomýli, nevypadáva, ale stáva sa učiteľom. Nápady na pohyby: kačka kolíše krídlami, kôň cvála, sliepka zobe, ovečka poskakuje, prasiatko sa váľa."},
    {typ:"hadanka", text:"I am small. I can swim. I live on a farm. What am I?", napoveda:"Som malá. Viem plávať. Bývam na farme.", odpoved:"Duck – kačka 🦆"}
  ]},

{ id:"mat-pravda-7", datum:"2026-12-03", predmet:"MAT", obr:"🤔", kod:"MAT-CO-2",
  nazov:"Do vrecka: pravda, či nepravda?",
  uvod:"Rodič povie vetu s číslami a dieťa rozhodne: pravda, či nepravda? Napríklad „Sedem je viac ako päť.“ Hrá sa kdekoľvek, v aute aj v rade v obchode, bez pomôcok a bez obrazovky.",
  meta:["spolu s rodičom","2 minúty","nič"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"rozhovor", zacni:"„Teraz ťa budem chcieť nachytať. Poviem vetu a ty povieš: pravda, alebo nepravda.“",
     otazky:["Sedem je viac ako päť. Pravda, či nepravda? A šesť je menej ako štyri?","Tri a štyri je spolu šesť. Pravda, či nepravda? Ako to opravíš?","Keď od siedmich uberiem sedem, ostane jeden. Pravda, či nepravda? Vymysli chyták pre mňa."],
     preteba:"Nepravdivé vety sú schválne „skoro pravda“, o jedna vedľa. Keď dieťa povie nepravda, nech vetu aj opraví. Riešenie: pravda, nepravda · nepravda, je to 7 · nepravda, ostane 0."},
    {typ:"spolu", text:"Ďalšie vety na cestu: Päť je menej ako sedem (pravda). Dva a dva sú štyri (pravda). Sedem bez jedného je päť (nepravda, je to 6). Nula je viac ako jeden (nepravda). Šesť a jeden je sedem (pravda). Striedajte sa: raz hovorí vetu rodič, raz dieťa. Za každý odhalený chyták si tlesknite."},
    {typ:"hadanka", text:"Ježko Bodliak hovorí: „Mám 4 jablká a 3 hrušky, takže mám 7 jabĺk.“ Je to pravda?", odpoved:"Nie. Má spolu 7 kúskov ovocia, ale jabĺk má len 4."}
  ]},

/* ---------- 2. 12. 2026 (streda) ---------- */
{ id:"anj-whats-missing-farm", datum:"2026-12-02", predmet:"ANJ", obr:"🐴", kod:"ANJ-PR-1", slovnik:"u3",
  nazov:"What's missing? Ktoré zvieratko zmizlo?",
  uvod:"Pamäťová hra so zvieratkami z farmy. Na stole stoja štyri hračky, dieťa zavrie oči a jedna zmizne. Ktorá? Dieťa odpovie po anglicky: „The pig!“ Slovíčka si najprv zopakuje s tabletom.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, 4 – 6 hračiek alebo obrázkov zvieratiek"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"spolu", text:"Rodič položí na stôl 4 zvieratká alebo obrázky a dieťa ich pomenuje po anglicky. Rodič povie: „Close your eyes.“ Dieťa zavrie oči a rodič jedno zvieratko schová. „Open your eyes. What's missing?“ Dieťa odpovie: „The duck!“ Keď sa darí, pridajte piate a šieste zvieratko alebo schovajte dve naraz. Potom schováva dieťa a háda rodič."},
    {typ:"pocuvanie", text:"Zopakuj si slovíčka. Ťukni, vypočuj si a povedz nahlas.",
     slova:[["🐄","a cow"],["🐷","a pig"],["🐑","a sheep"],["🦆","a duck"],["🐴","a horse"],["🐔","a hen"],["🙈","Close your eyes."],["❓","What's missing?"]]},
    {typ:"hadanka", text:"Cow, pig, duck, hen. And now: cow, pig, hen. What's missing?", napoveda:"Najprv krava, prasiatko, kačka, sliepka. Teraz krava, prasiatko, sliepka. Čo chýba?", odpoved:"Duck – kačka 🦆"}
  ]},

{ id:"mat-mikulas-7", datum:"2026-12-02", predmet:"MAT", obr:"🥾", kod:"MAT-CO-5",
  nazov:"Mikulášske čižmičky: koľko je spolu?",
  uvod:"V sobotu večer sa čistia čižmičky pre Mikuláša. Dnes si na to zahráme: do dvoch čižmičiek dávame oriešky a mandarínky a rátame, koľko je spolu a koľko ostane. Na tablete sa kocky spájajú, doma dieťa samo vymýšľa úlohy.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 2 papuče alebo topánky, 7 orieškov"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"Mikuláš dal do jednej čižmičky 3 mandarínky a do druhej 4 mandarínky. Koľko mandarínok je v oboch čižmičkách spolu?", odpoved:"7 mandarínok (3 + 4 = 7)"},
    {typ:"hadanka", text:"V čižmičke bolo 7 orieškov. Veverička si 2 oriešky zobrala. Koľko orieškov ostalo v čižmičke?", odpoved:"5 orieškov (7 − 2 = 5)"},
    {typ:"aktivita", text:"Koľko kociek je spolu? Dve kôpky kociek sa spoja do jednej. Pri Výzve dieťa najprv odhadne.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:8}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Čižmičková hra: postavte vedľa seba dve papuče. Rodič do nich rozdelí oriešky a vymyslí príbeh: „Do jednej dal Mikuláš 2 oriešky, do druhej 5.“ Dieťa zráta, koľko je spolu, a povie príklad 2 + 5 = 7. Potom príbeh vymýšľa dieťa a ráta rodič. Spolu najviac 7 orieškov. Na koniec spolu vyčistite naozajstné čižmičky na sobotu."}
  ]},

{ id:"sjl-citame-s", datum:"2026-12-02", predmet:"SJL", obr:"🧈", pismenka:"AMELIJOS:postav", kod:"SJL-RV-1",
  nazov:"Čítame slová a vety s S: osa, maslo, salám",
  uvod:"S písmenom S pribudli slová osa, maslo, salám aj dlhšie solíme. Dieťa ich číta samo nahlas, na konci celé vety, a tablet ho skontroluje. Potom minútové hľadanie S na obaloch v kuchyni. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, 3 obaly z kuchyne"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","som"],["","osem"],["","maslo"],["","salám"],["","solíme"],["","Samo je sám."],["","Mila sa smeje."],["","Mama má maslo a salám."]]},
    {typ:"hadanka", text:"Poviem ti slovo po slabikách: mas – lo. Je žlté a mäkké a natierame ho na chlieb. Čo je to?", odpoved:"Maslo 🧈"},
    {typ:"spolu", text:"Naháňačka za S v kuchyni: dajte dieťaťu tri obaly, napríklad od soli, syra a cestovín. Za jednu minútu ukáže každé písmeno S, malé aj veľké. Potom spolu hľadajte slovo, ktoré dieťa vie prečítať celé, napríklad maslo alebo salám. Kto chce, môže skladať slová aj v Písmenkových kockách (tlačidlo nižšie)."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: kde počuješ S, rovnaké slabiky, slová k obrázkom a vety s S. Výzva: čarovné S, prehádzané písmená a chyták s hlúpou vetou.", subor:"sjl-citame-s.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané s a S, list z pondelka: dokončite ho alebo ho vytlačte znova a napíšte celý ešte raz.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-s.pdf"}
  ]},

/* ---------- 1. 12. 2026 (utorok) ---------- */
{ id:"anj-how-many-farm", datum:"2026-12-01", predmet:"ANJ", obr:"🦆", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"How many ducks? Rátame zvieratká z farmy",
  uvod:"Čísla one až six a zvieratká z farmy spolu: „Three ducks.“ Dieťa počúva, opakuje a ráta po anglicky. Zaujímavosť: ovečka sa povie sheep, jedna aj päť.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si, zopakuj a ukáž na prstoch, koľko je zvieratiek.",
     slova:[["🐄","One cow."],["🐷","Two pigs."],["🦆","Three ducks."],["🐔","Four hens."],["🐑","Five sheep."],["🐴","Six horses."]]},
    {typ:"hadanka", text:"I can see two pink pigs and one white sheep. How many animals?", napoveda:"Vidím dve ružové prasiatka a jednu bielu ovečku. Koľko je zvieratiek?", odpoved:"Three – tri 🐷🐷🐑"},
    {typ:"spolu", text:"Farma na stole: rozložte hračky alebo papieriky so zvieratkami, z každého druhu iný počet. Rodič sa pýta: „How many ducks?“ Dieťa ráta po anglicky a odpovie: „Three ducks.“ Potom sa pýta dieťa a rodič odpovedá, niekedy schválne zle, aby ho dieťa opravilo. Ak rodič anglicky nevie, stačí pustiť vety z tabletu."}
  ]},

{ id:"sjl-rymy-lama", datum:"2026-12-01", predmet:"SJL", obr:"🦙", kod:"SJL-PP-2",
  nazov:"Rýmovačky: mama, lama, jama",
  uvod:"Mama, lama, jama znejú na konci rovnako, rýmujú sa. Dieťa najprv počúva, či sa dve slová rýmujú, potom samo hľadá rým. Stačia uši, tablet netreba. K tomu list na písanie písmena L.",
  meta:["spolu s rodičom","5 minút","lopta alebo plyšák, k listu ceruzka"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"rozhovor", zacni:"„Počúvaj: mama, lama. Znie to na konci rovnako? Tak to sa rýmuje.“",
     otazky:["Rýmuje sa mama a lama? A mama a auto?","Čo sa rýmuje so slovom jama: lama, oko, alebo myš?","Vymeň prvú hlásku: z mama urob lama. Čo vznikne zo slova molo, keď namiesto m povieš s?"],
     preteba:"Rýmy deti najprv počujú, až potom vymýšľajú. Nevadí, keď dieťa vymyslí slovo, ktoré neexistuje, napríklad pama: ak sa rýmuje, je to dobre. Riešenie: áno, nie · lama · solo."},
    {typ:"hadanka", text:"Mám dlhý krk a hustú vlnu. Rýmujem sa so slovom mama. Kto som?", odpoved:"Lama 🦙"},
    {typ:"spolu", text:"Rýmovačka s loptou: rodič hodí loptu alebo plyšáka a povie slovo. Dieťa chytí a povie slovo, ktoré sa rýmuje. Začnite ľahko: mama (lama, jama), mak (rak, vlak, drak), nos (kos), les (pes), myška (šiška). Keď dieťa rým nenájde, povie ho rodič a dieťa zopakuje. Na koniec hádže dieťa a slová vymýšľa ono."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané l a L na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky a krátke slová. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-l.pdf"}
  ]},

/* ---------- 30. 11. 2026 (pondelok) ---------- */
{ id:"mat-rozklad-7", datum:"2026-11-30", predmet:"MAT", obr:"👝", kod:"MAT-CO-4",
  nazov:"Sedem do vrecúška: rozklad čísla 7",
  uvod:"Sedem gombíkov, časť je vo vrecúšku a časť vonku. Koľko sa skrýva vnútri? Dieťa rozkladá čísla na tablete, doma hrá vrecúškovú hru a list na celý týždeň precvičí sedmičku zo všetkých strán.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 7 gombíkov alebo fazúľ, vrecúško alebo ponožka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Rozlož číslo na dve časti. Koľko kociek chýba?",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",6],["●●","Bežné",7],["●●●","Výzva",8]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Vrecúšková hra: rodič má 7 gombíkov. Dieťa zavrie oči a rodič niekoľko gombíkov skryje do vrecúška alebo ponožky, ostatné nechá na stole. Dieťa spočíta gombíky na stole a háda, koľko je vo vrecúšku. Potom ich vysypete a skontrolujete. Povedzte to aj ako príklad: 4 a 3 je spolu 7. Potom skrýva dieťa a háda rodič."},
    {typ:"rozhovor", zacni:"„Mám v dlaniach 7 fazúľ. V tejto ruke sú 2. Koľko je v druhej?“",
     otazky:["Na stole je 5 gombíkov a spolu ich je 7. Koľko je vo vrecúšku?","Ako ešte sa dá rozložiť 7 na dve kôpky? Povedz aspoň tri spôsoby.","Spolu je 7 gombíkov a vo vrecúšku je o 1 viac ako na stole. Koľko je vo vrecúšku?"],
     preteba:"Kto vie, že 7 je 4 a 3, ľahko vypočíta 4 + 3 aj 7 − 4. Spôsoby rozkladu 7: 0 a 7, 1 a 6, 2 a 5, 3 a 4 a aj naopak. Riešenie tretej otázky: 4 vo vrecúšku a 3 na stole, dieťa môže skúšať s gombíkmi."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: rozklad čísla 7 na dominách, vežiach a vo vrecúšku, tabuľka rozkladov a príklady s okienkom. Výzva: všetky spôsoby, myslím si číslo a rovnováha na oboch stranách.", subor:"mat-rozklad-7.pdf"}
  ]},

{ id:"sjl-s-slnko-sova", datum:"2026-11-30", predmet:"SJL", obr:"☀️", pismenka:"AMELIJOS:obrazok", kod:"SJL-PP-2",
  nazov:"Písmeno S: slnko, sova, syr",
  uvod:"Nové písmeno týždňa. S znie ako syčanie hada: sss. Najprv hra pre uši, čo sa začína na S, potom prvé slabiky a slová s S na čítanie, hádanka a hadia hra v izbe. K tomu nový list na písanie s, S.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom, k listu ceruzka"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na S. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"S", polozky:[["☀️","slnko"],["🦉","sova"],["🍎","jablko"],["🧀","syr"],["🐝","osa"],["🐌","slimák"],["🐱","mačka"],["❤️","srdce"]]}},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","sa"],["","so"],["","se"],["","si"],["","osa"],["","misa"],["","sama"],["","Samo"]]},
    {typ:"hadanka", text:"Ráno vychádza, večer zapadá. Svieti a hreje. Začína sa na S. Čo je to?", odpoved:"Slnko ☀️"},
    {typ:"spolu", text:"Hadia hra: rodič hovorí slová. Keď sa slovo začína na S, dieťa zasyčí sss a plazí sa po zemi ako had. Keď nie, sedí ticho ako myška. Slová: sneh, mama, sane, lopta, sukňa, stôl, auto, sliepka. Potom sa vymeňte. Napokon otvorte Písmenkové kocky (tlačidlo nižšie) a skladajte slabiky k obrázkom."},
    {typ:"tlac", nadpis:"Píšeme", text:"Nové písané s a S na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky sa, se, so, Sa a slová osa, misa, Samo, sila. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-s.pdf"},
    {typ:"rozhovor", zacni:"„Počúvaj, ako syčí had: sss. Takto znie písmeno S. Počuješ ho v slove slnko?“",
     otazky:["Začína sa na S slovo sova? A slovo mama?","Povedz tri veci, ktoré sa začínajú na S. Pomôže ti, keď sa pozrieš do kuchyne.","Kde počuješ S v slove osa: na začiatku, v strede, alebo na konci? A v slove ananás?"],
     preteba:"S vyslovujte krátko a ostro ako syčanie, nie „es“. V kuchyni sú napríklad soľ, syr, stôl, sitko. V slove osa je S v strede, v slove ananás na konci. Malé písané s sa píše bez zdvihnutia ceruzky, veľké S sa začína hore slučkou."}
  ]},

/* =========================================================
   TÝŽDEŇ 23. – 29. 11. 2026
   Jan 19. 11.: SJL je ešte na J, O príde teraz, preto sme karty s O z 16. – 18. 11.
   posunuli sem (pondelok až streda). MAT: 0 a číselný rad, potom 7 a plus a mínus do 7,
   ●●● smie ísť vyššie. ANJ: farby, potom zvieratá na farme; ANJ má v škole len 1 hodinu
   týždenne, preto tento týždeň 3 karty ANJ a piatkové opakovanie ANJ (11 kariet).
   ========================================================= */

/* ---------- 28. 11. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-zvierata-v-zime", datum:"2026-11-28", predmet:"CAP", obr:"🦔", kod:"CAP-EK-1",
  nazov:"Víkendová prechádzka: kam sa schovali zvieratá pred zimou?",
  uvod:"Pred prechádzkou dieťa povie odhad: ktoré zvieratá vonku ešte stretneme a ktoré sa už schovali? Potom spolu hľadáte vtáky, stopy, hniezda a kôpky lístia. Doma porovnáte odhad s tým, čo ste naozaj videli.",
  meta:["celá rodina","prechádzka","teplé oblečenie, papier a farbičky"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"hadanka", text:"Mám pichliače a v zime spím pod kôpkou lístia. Zobudím sa až na jar. Kto som?", odpoved:"Ježko 🦔"},
    {typ:"spolu", text:"Pred odchodom si zapíšte odhad dieťaťa: koho stretneme a koho už nie. Na prechádzke hľadajte vtáky na stromoch a pri kŕmidle, stopy v blate alebo v snehu, hniezda na holých stromoch a kôpky lístia, pod ktorými by mohol spať ježko. Kôpky lístia nerozhrabávajte, niekto v nich môže spať. Doma dieťa nakreslí jedno zvieratko, ktoré ste videli, a jedno, ktoré sa už schovalo."},
    {typ:"rozhovor", zacni:"„Myslíš, že dnes uvidíme veveričku? Prečo áno alebo prečo nie?“",
     otazky:["Ktoré zvieratko si dnes videl? Kde bolo?","Prečo niektoré zvieratá v zime spia a iné nie?","Ako môžeme pomôcť zvieratkám, ktoré v zime nespia?"],
     preteba:"Ježko, medveď a netopier zimu prespia. Veverička nespí stále, veľa odpočíva a chodí si k zásobám. Vtáky, ktoré u nás ostávajú, hľadajú jedlo, preto im pomáha kŕmidlo. Hniezda je vidieť až teraz, keď stromy zhodili lístie. Ak ste minulý víkend skúšali mištičky za oknom, pozrite, či vtáčiky chodia stále."}
  ]},

/* ---------- 27. 11. 2026 (piatok, opakovanie) ---------- */
{ id:"anj-co-uz-viem", datum:"2026-11-27", predmet:"ANJ", obr:"🎒", kod:"ANJ-RE-2", slovnik:"u2+",
  nazov:"Čo už viem po anglicky? Školské veci, farby a pokyny",
  uvod:"Piatkové opakovanie bez listu: tri krátke úlohy z toho, čo sa dieťa učilo pred dvoma a pred štyrmi týždňami. Školské veci, farby, čísla a pokyny s pohybom. Na konci dieťa povie, čo mu išlo najľahšie.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Najprv povedz po anglicky, čo vidíš. Potom ťukni na obrázok a skontroluj sa.",
     slova:[["✏️","pencil"],["📕","book"],["🎒","bag"],["🔴","red"],["🔵","blue"],["🟡","yellow"],["3️⃣","three"],["5️⃣","five"]]},
    {typ:"hadanka", text:"I am in your bag. You draw and write with me. What am I?", napoveda:"Som v tvojej taške. Kreslíš a píšeš mnou.", odpoved:"Pencil – ceruzka ✏️"},
    {typ:"spolu", text:"Krátke Teacher says: rodič dáva pokyny, ale platia len vtedy, keď sa začínajú slovami „Teacher says“. „Teacher says: stand up.“ „Teacher says: touch your nose.“ „Jump!“ Pri poslednom sa neskáče, lebo chýba Teacher says. Kto sa pomýli, stáva sa učiteľom. Na koniec skúste pokyn s farbou: „Teacher says: touch something red.“"},
    {typ:"rozhovor", zacni:"„Poďme si zopakovať angličtinu. Uvidíme, čo si ešte pamätáš.“",
     otazky:["Čo z toho ti išlo najľahšie?","Na ktoré slovo si si nevedel hneď spomenúť? Čo ti pomohlo?","Ktoré anglické slovo by si chcel naučiť mňa? Vyskúšaj ma."],
     preteba:"Opakovanie po niekoľkých týždňoch pomáha, aby sa slová nestratili. Ak si dieťa slovo nespomenie, nechajte ho pár sekúnd rozmýšľať a až potom pustite slovo z tabletu. Zabudnúť a znova si spomenúť patrí k učeniu."}
  ]},

/* ---------- 26. 11. 2026 (štvrtok) ---------- */
{ id:"mat-schody-7", datum:"2026-11-26", predmet:"MAT", obr:"🪜", kod:"MAT-CO-3",
  nazov:"Do vrecka: schody hore a dole",
  uvod:"Hra na schodoch alebo na dlaždiciach, bez pomôcok a bez tabletu. Krok hore je plus, krok dole je mínus. Dieťa zistí výsledok tak, že naozaj kráča, a potom ho povie ako príklad.",
  meta:["dieťa s rodičom","2 minúty","schody alebo dlaždice"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"spolu", text:"Spodný schod je nula. Rodič povie: „Vyjdi o 3 schody hore.“ Dieťa ide, nahlas počíta a povie, kde stojí. Potom: „O 2 hore.“ „O 1 dole.“ Po každom pokyne dieťa povie celý príklad, napríklad „3 a 2 je 5“. Najvyššie sa ide na schod 7. Bez schodov stačia dlaždice alebo kroky po chodbe."},
    {typ:"hadanka", text:"Stojím na piatom schode. Zídem o dva schody dole. Na ktorom schode stojím teraz?", odpoved:"Na treťom (5 − 2 = 3)"},
    {typ:"rozhovor", zacni:"„Ja stojím na nule. Keď vyjdem 4 schody, kde budem?“",
     otazky:["Stojíš na schode 2 a vyjdeš o jeden vyššie. Kde si?","Stojíš na schode 7 a zídeš o tri dole. Kde si? Ako si to vedel?","Ako sa dostaneš zo schodu 3 na schod 7? Koľko schodov musíš vyjsť?"],
     preteba:"Schody sú ten istý číselný rad ako v pondelok, len sa po ňom naozaj chodí. Tretia otázka je skrytý príklad 3 + ? = 7, dieťa môže schody prejsť a spočítať. Vonku sa dá hrať s krokmi po dlaždiciach."}
  ]},

{ id:"anj-what-is-it-farm", datum:"2026-11-26", predmet:"ANJ", obr:"🐔", kod:"ANJ-IN-1", slovnik:"u3",
  nazov:"What is it? It's a hen!",
  uvod:"Mini rozhovor so zvieratkami z farmy: rodič sa pýta „What is it?“ a dieťa odpovedá „It's a hen.“ Vzorové vety si najprv vypočujete na tablete. Potom hra Kto je za chrbtom.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpovede. Opakuj po tablete.",
     slova:[["❓","What is it?"],["🐔","It's a hen."],["🦆","It's a duck."],["🐴","It's a horse."],["🐄","Is it a cow? Yes, it is."]]},
    {typ:"rozhovor", zacni:"„Look! What is it?“ Ukážte na hračku alebo obrázok zvieratka.",
     otazky:["What is it? Dieťa odpovie jedným slovom, napríklad „Cow.“","What is it? Dieťa odpovie celou vetou, napríklad „It's a pig.“","Is it a sheep? Dieťa odpovie „Yes“ alebo „No, it's a duck.“"],
     preteba:"Stačí, keď dieťa odpovie jedným slovom, celá veta je bonus. Rodič nemusí vedieť anglicky: vety si vypočujte na tablete a opakujte ich. Chyby neopravujte, len správne slovo zopakujte sami: „Yes, a duck.“"},
    {typ:"spolu", text:"Hra Kto je za chrbtom: rodič schová za chrbát hračku alebo obrázok zvieratka a ukáže len kúsok, napríklad nohu alebo chvost. Pýta sa: „What is it?“ Dieťa háda po anglicky. Potom schováva dieťa a pýta sa ono."}
  ]},

/* ---------- 25. 11. 2026 (streda) ---------- */
{ id:"mat-autobus-7", datum:"2026-11-25", predmet:"MAT", obr:"🚌", kod:"MAT-CO-3",
  nazov:"Autobus do siedmich: kto pristúpi a kto vystúpi",
  uvod:"V autobuse je 7 miest. Na zastávke niekto pristúpi, niekto vystúpi a dieťa ráta, koľko cestujúcich je vnútri. Na tablete kocky odskakujú nabok, doma sa hráte na autobus s plyšákmi.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, 7 plyšákov alebo figúrok, krabica"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek ostane? Časť kociek odskočí nabok. Pri Výzve dieťa najprv odhadne a kocky to potom ukážu.",
     hra:{druh:"kocky", rezim:"uber", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:8}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Hra na autobus: krabica je autobus so 7 miestami. Rodič je šofér a hlási zastávky: „Pristúpili traja cestujúci.“ „Vystúpili dvaja.“ Dieťa presúva plyšáky a po každej zastávke povie, koľko ich je v autobuse, a príklad, napríklad 3 + 2 = 5. Viac ako 7 sa do autobusu nezmestí. Potom je šoférom dieťa."},
    {typ:"hadanka", text:"V autobuse sedelo sedem detí. Na zastávke tri deti vystúpili a nikto nepristúpil. Koľko detí ostalo v autobuse?", odpoved:"4 deti (7 − 3 = 4)"},
    {typ:"rozhovor", zacni:"„Hádaj, koľko ľudí sa zmestí do nášho auta. A koľko do autobusu?“",
     otazky:["V autobuse sú 4 ľudia a pristúpia 3. Koľko ich je teraz?","V autobuse je 7 ľudí a vystúpi 5. Koľko ich ostane? Ako si na to prišiel?","Vymysli zastávku, po ktorej bude autobus prázdny. Koľko ľudí musí vystúpiť?"],
     preteba:"Pristúpiť znamená plus, vystúpiť znamená mínus. Keď dieťa zaváha, nech si cestujúcich ukáže na prstoch alebo ich naozaj presúva. Tretia otázka vedie k nule: ak vystúpia všetci, ostane 0, napríklad 7 − 7 = 0."}
  ]},

{ id:"sjl-vety-j", datum:"2026-11-25", predmet:"SJL", obr:"🙋", pismenka:"AMELIJO", kod:"SJL-RV-1",
  nazov:"Čítame vety s J a O: Moja mama je milá",
  uvod:"S písmenami J a O prišli malé, ale užitočné slová: ja, je, moja. Z nich sa už dajú čítať vety, ktoré niečo hovoria: Moja mama je milá. Ema má jojo. Dieťa číta samo nahlas a tablet ho skontroluje. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","je"],["","moja"],["","jojo"],["","Ola"],["","Ja jem."],["","Ema má jojo."],["","Ola je malá."],["","Moja mama je milá."]]},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: písmená J a O, slabiky a slová, vety so slovom je, sedí veta k obrázku. Výzva: škriatok mení písmená, tajné slová a skladanie viet.", subor:"sjl-vety-j.pdf"},
    {typ:"spolu", text:"Hra „Kto je to?“: napíšte veľkými tlačenými písmenami na papieriky slová Ema, Ola, moja, mama, je, malá, milá, a. Dieťa z nich skladá vety a číta ich nahlas, napríklad „Ema je milá.“ Potom ukážte na niekoho z rodiny alebo na plyšáka a dieťa o ňom povie vetu so slovom je."}
  ]},

{ id:"anj-farm-chant", datum:"2026-11-25", predmet:"ANJ", obr:"🐑", kod:"ANJ-RE-3", slovnik:"u3",
  nazov:"Farm chant: Cow, cow, brown cow",
  uvod:"Krátka riekanka o zvieratkách z farmy a ich farbách. Dieťa ju počúva po riadkoch, opakuje a pri každom zvieratku ho napodobní pohybom. Na konci vymení farbu a vznikne nová sloha.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Reprodukovať krátku riekanku/pieseň.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si riekanku po riadkoch a opakuj. Pri každom zvieratku sprav pohyb.",
     slova:[["🐄","Cow, cow, brown cow."],["🐷","Pig, pig, pink pig."],["🐑","Sheep, sheep, white sheep."],["🚜","On the farm, on the farm."]]},
    {typ:"hadanka", text:"Which animal is white? Cow, pig or sheep?", napoveda:"Ktoré zvieratko z riekanky je biele?", odpoved:"Sheep – ovca 🐑"},
    {typ:"spolu", text:"Najprv riekanku spolu vytlieskajte: jeden tlesk na každé slovo. Potom ku každému zvieratku vymyslite pohyb: krava pomaly kráča, prasiatko sa kolíše, ovečka poskakuje. Rodič povie len zvieratko po anglicky a dieťa ukáže pohyb. Na koniec dieťa vymení farbu, napríklad „Cow, cow, black cow“, a zarecituje celú riekanku samo."}
  ]},

/* ---------- 24. 11. 2026 (utorok) ---------- */
{ id:"anj-farm-colours", datum:"2026-11-24", predmet:"ANJ", obr:"🐄", kod:"ANJ-RE-2", slovnik:"u3",
  nazov:"On the farm: a pink pig, a white sheep",
  uvod:"Farby už dieťa pozná, teraz k nim pribudnú zvieratká z farmy: cow, pig, sheep, duck, horse, hen. Najprv počúvanie na tablete, potom dve hádanky a hra s hračkami. Tlačidlo Slovník otvorí lekciu Zvieratá na farme.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom, hračky alebo obrázky zvieratiek"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si slovíčka. Opakuj po tablete a ukáž na obrázok.",
     slova:[["🐄","cow"],["🐷","pig"],["🐑","sheep"],["🦆","duck"],["🐴","horse"],["🐔","hen"],["🐷","A pink pig."],["🐑","A white sheep."]]},
    {typ:"hadanka", text:"I am pink. I live on a farm. What am I?", napoveda:"Som ružové. Bývam na farme.", odpoved:"Pig – prasiatko 🐷"},
    {typ:"hadanka", text:"I am big and brown. I live on a farm. Children ride on me. What am I?", napoveda:"Som veľký a hnedý. Bývam na farme. Deti na mne jazdia.", odpoved:"Horse – kôň 🐴"},
    {typ:"spolu", text:"Postavte farmu z hračiek alebo nakreslite zvieratká na papieriky. Rodič povie: „Show me the pig.“ Dieťa ukáže. Potom rodič ukáže na zvieratko a spýta sa: „What is it?“ Dieťa odpovie jedným slovom. Na koniec dieťa pridá farbu: „A pink pig.“ „A brown horse.“ Ak rodič anglicky nevie, stačí pustiť slovíčko z tabletu."}
  ]},

{ id:"sjl-pismenka-o", datum:"2026-11-24", predmet:"SJL", obr:"🧩", pismenka:"AMELIJO:spoj", kod:"SJL-RV-1",
  nazov:"Písmenkové kocky: skladáme slová s O",
  uvod:"Dnes hlavne hra. Tlačidlo v karte otvorí Písmenkové kocky nastavené na písmená A, M, E, L, I, J a nové O. Dieťa spája kocky so slabikami do slov a tri slová si potom zapíše na papier.",
  meta:["dieťa samo","5 minút","tablet so zvukom, papier"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Na rozcvičku prečítaj slabiky a slová nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","mo"],["","lo"],["","jo"],["","moja"],["","molo"],["","jojo"]]},
    {typ:"spolu", text:"Po hre dieťa napíše veľkými tlačenými písmenami na papier tri slová, ktoré v hre zložilo, a prečíta vám ich. Pri každom slove spolu vytlieskajte slabiky. Ak je spájanie slabík ešte pomalé, nevadí: stačí päť minút denne a ide to samo."},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané o a O, list z pondelka: dokončite ho alebo ho vytlačte znova a napíšte celý ešte raz.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-o.pdf"}
  ]},

/* ---------- 23. 11. 2026 (pondelok) ---------- */
{ id:"mat-ciselny-rad-7", datum:"2026-11-23", predmet:"MAT", obr:"🐸", kod:"MAT-CO-2",
  nazov:"Číselný rad od 0 do 7: žabka skáče po kameňoch",
  uvod:"Čísla stoja v rade ako kamene cez potok: 0, 1, 2 a ďalej až po 7. Žabka skáče dopredu a dozadu a dieťa hľadá, kto stojí pred číslom a kto za ním. Na zemi si spravíte vlastný rad z papierov. K tomu list na celý týždeň.",
  meta:["dieťa s rodičom","8 minút","8 papierov, fixka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Skákacia os: napíšte na 8 papierov čísla 0 až 7 a položte ich na zem do radu ako kamene cez potok. Dieťa je žabka a stojí na nule. Dávajte pokyny: „Skoč na tri.“ „Skoč o dva dopredu.“ „Skoč o jeden dozadu.“ Po každom skoku dieťa nahlas povie, kde stojí. Potom sa vymeňte a žabkou ste vy."},
    {typ:"hadanka", text:"V rade stojím hneď za šestkou. Kto som?", odpoved:"Sedmička 7"},
    {typ:"hadanka", text:"Stojím v rade úplne na začiatku, ešte pred jednotkou. Keď ma máš, nemáš nič. Kto som?", odpoved:"Nula 0"},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: číselný rad od 0 do 7, susedia čísel, sčítanie a odčítanie do 7, štyri príklady k jednému obrázku. Výzva: pyramída, tajné znamienko, chyba v rade a pravda alebo nie.", subor:"mat-ciselny-rad-7.pdf"},
    {typ:"rozhovor", zacni:"„Ja poviem číslo a ty povieš, kto stojí hneď za ním. Tri!“",
     otazky:["Ktoré číslo ide hneď za trojkou? A za päťkou?","Ktoré číslo stojí pred sedmičkou? A pred jednotkou?","Je nula v rade pred jednotkou, alebo za ňou? Prečo tam patrí?"],
     preteba:"V škole sa hovorí číselný rad, čísla pred a za sú susedia. Číslo za je vždy o jeden väčšie, číslo pred o jeden menšie. Ak dieťa váha, nech si rad povie od nuly nahlas a ukazuje na prstoch. Odpočítavanie dozadu od 7 je dobrá rozcvička pred odčítaním."}
  ]},

{ id:"sjl-o-zaciatok", datum:"2026-11-23", predmet:"SJL", obr:"☁️", kod:"SJL-PP-2",
  nazov:"Písmeno O: oko, oblak, opica",
  uvod:"Nové písmeno týždňa. Najprv hra pre uši: ktoré slová sa začínajú na O? Potom prvé slabiky s O na čítanie, dve hádanky a hľadanie O doma.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na O. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"O", polozky:[["👁️","oko"],["☁️","oblak"],["🚗","auto"],["🐒","opica"],["🦙","lama"],["🔥","oheň"],["🦔","ježko"],["🐑","ovca"]]}},
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Prečítaj slabiku nahlas. Potom na ňu ťukni a skontroluj sa.",
     slova:[["","o"],["","mo"],["","lo"],["","jo"],["","om"],["","ol"]]},
    {typ:"hadanka", text:"Je zo skla a je v každej izbe. Cez deň ním ide dnu svetlo. Začína sa na O. Čo je to?", odpoved:"Okno"},
    {typ:"hadanka", text:"Je biely a mäkký ako vata a pláva po oblohe. Začína sa na O. Čo je to?", odpoved:"Oblak ☁️"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané o a O na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mo, lo a slová molo, malo, lom, olej. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-o.pdf"},
    {typ:"rozhovor", zacni:"„Poviem slovo a ty mi povieš, či sa začína na O. Pozor, budem ťa chcieť nachytať.“",
     otazky:["Začína sa na O slovo oko? A slovo mama?","Povedz tri veci, ktoré sa začínajú na O. Môžeš sa poobzerať po izbe.","Kde počuješ O v slove lano: na začiatku, alebo na konci? A v slove oko?"],
     preteba:"V škole sa tomu hovorí prvá hláska slova. Hlásku vyslovujte krátko a čisto „o“, nie „ó“. V slove oko je O na začiatku aj na konci, to je pekný objav pre šikovné uši. Písmeno O sa píše ako krúžok, veľké aj malé vyzerá rovnako."}
  ]},


/* =========================================================
   TÝŽDEŇ 16. – 22. 11. 2026 (prvá sada podľa nového rytmu: 10 kariet,
   jeden list na predmet, opakovanie v piatok, rodinná karta na víkend).
   17. 11. je štátny sviatok, karty na utorok sú bez listu.
   Jan 9. 11. potvrdil: číslo 7, písmeno O, odčítanie do 6 (neskôr do 7).
   Jan 19. 11.: trieda bola ešte na J, karty s O (sjl-o-zaciatok, sjl-pismenka-o, sjl-vety-j) sú posunuté na 23. – 25. 11.
   ========================================================= */

/* ---------- 21. 11. 2026 (sobota, víkendová rodinná karta) ---------- */
{ id:"cap-co-chuti-vtacikom", datum:"2026-11-21", predmet:"CAP", obr:"🐦", kod:"CAP-EK-1",
  nazov:"Víkendový pokus: čo chutí vtáčikom?",
  uvod:"Tri mištičky za oknom: slnečnicové semienka, ovsené vločky a kúsky jablka. Dieťa najprv povie, čo podľa neho zmizne prvé a prečo. Cez víkend to spolu pozorujete a zapisujete čiarkami.",
  meta:["celá rodina","10 minút a potom pozorovanie","3 mištičky, semienka, vločky, jablko"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"hadanka", text:"Som malý vtáčik so žltým bruškom a s čiernou čiapočkou. V zime rada prídem ku kŕmidlu. Kto som?", odpoved:"Sýkorka 🐦"},
    {typ:"spolu", text:"Dajte na parapet, balkón alebo na dvor tri mištičky: do prvej slnečnicové semienka, do druhej ovsené vločky, do tretej nakrájané jablko. Skôr než ich vyložíte, dieťa povie svoj odhad: z ktorej mištičky bude ubúdať najrýchlejšie a prečo. Odhad si zapíšte. V sobotu aj v nedeľu ráno sa päť minút potichu dívajte spoza okna. Za každého vtáčika urobte čiarku k mištičke, ku ktorej priletel. V nedeľu večer porovnajte čiarky s odhadom."},
    {typ:"rozhovor", zacni:"„Ja tipujem, že vtáčikom bude najviac chutiť jablko. Čo tipuješ ty?“",
     otazky:["Ktoré vtáčiky poznáš? Ako vyzerajú?","Prečo vtáčiky v zime hľadajú jedlo ťažšie ako v lete?","Vyšiel tvoj odhad? Čo by si nabudúce skúsil inak?"],
     preteba:"Nejde o to, kto mal pravdu, ale o postup: najprv odhad, potom pozorovanie. Vtáčikom nedávajte chlieb, slané ani korenené jedlo. Kým si mištičky nájdu, môže to trvať aj pár dní. Aj „neprišiel nikto“ je výsledok, mištičky pokojne nechajte von dlhšie."}
  ]},

/* ---------- 20. 11. 2026 (piatok, opakovanie spred 2 a 4 týždňov) ---------- */
{ id:"mat-co-uz-viem", datum:"2026-11-20", predmet:"MAT", obr:"⭐", kod:"MAT-CO-2",
  nazov:"Čo už viem? Poradie, susedia a uberanie",
  uvod:"Piatkové opakovanie bez listu: štyri krátke úlohy z toho, čo sa dieťa učilo pred dvoma a pred štyrmi týždňami. Poradie v rade, susedia čísla, uberanie a porovnávanie. Na konci dieťa samo povie, čo mu išlo najľahšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Zvieratká čakajú na zmrzlinu. Prvé stojí pri stánku.",
     hra:{druh:"poradie", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:3}},
    {typ:"hadanka", text:"Ktoré číslo býva medzi číslami 4 a 6?", odpoved:"Číslo 5"},
    {typ:"hadanka", text:"Na tanieri boli 4 sušienky. Dve som zjedol. Koľko sušienok ostalo na tanieri?", odpoved:"2 sušienky 🍪 (4 mínus 2 sú 2)"},
    {typ:"hadanka", text:"Ema má 3 jablká a Emil má 5 jabĺk. Kto má viac? A o koľko?", odpoved:"Emil, o 2 jablká viac 🍎"},
    {typ:"rozhovor", zacni:"„Tieto úlohy si robil už pred pár týždňami. Som zvedavý, čo si z nich pamätáš.“",
     otazky:["Čo z toho ti išlo najľahšie?","Pri čom si musel najviac rozmýšľať? Čo ti pomohlo?","Vymysli pre mňa jednu úlohu na uberanie. Ja ju vypočítam a ty ma skontroluješ."],
     preteba:"Opakovanie s odstupom pár týždňov pomáha pamäti viac ako opakovanie hneď na druhý deň. Ak si dieťa niečo nepamätá, vráťte sa k tomu spolu na prstoch alebo s gombíkmi, bez hodnotenia."}
  ]},

/* ---------- 19. 11. 2026 (štvrtok, dve karty do vrecka) ---------- */
{ id:"mat-pribehy-7", datum:"2026-11-19", predmet:"MAT", obr:"🚌", kod:"MAT-CO-5",
  nazov:"Do vrecka: príbehy s číslom 7",
  uvod:"Karta na cestu zo školy alebo do obchodu, bez tabletu a bez papiera. Tri krátke príbehy s číslami do 7, ktoré dieťa vypočíta spamäti alebo na prstoch. Potom vymyslí jeden príbeh pre vás.",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"hadanka", text:"V autobuse sedelo 5 detí. Na zastávke pristúpili ešte dve. Koľko detí sedí v autobuse?", odpoved:"7 detí 🚌 (5 a 2 je 7)"},
    {typ:"hadanka", text:"Na plote sedelo 7 vrabcov. Tri odleteli. Koľko vrabcov ostalo na plote?", odpoved:"4 vrabce 🐦 (7 mínus 3 sú 4)"},
    {typ:"hadanka", text:"Pred domom je 7 schodov. Ježko Bodliak už vyšiel 6 schodov. Koľko schodov mu ešte chýba?", odpoved:"1 schod (6 a 1 je 7)"},
    {typ:"rozhovor", zacni:"„Poviem ti krátky príbeh s číslami a ty ho vyriešiš. Potom vymyslíš jeden ty pre mňa.“",
     otazky:["Mal som 6 orieškov a jeden som našiel. Koľko ich mám?","Mám 7 cukríkov a chcem ti dať 2. Koľko mi ostane?","Vymysli príbeh, v ktorom vyjde číslo 7. Ja ho vypočítam."],
     preteba:"Čítajte hádanky z telefónu alebo si príbehy vymýšľajte sami podľa toho, čo vidíte cestou (autá, schody, vtáky). Dieťa môže počítať na prstoch. Občas sa schválne pomýľte a nechajte sa opraviť."}
  ]},

{ id:"anj-i-spy-colours", datum:"2026-11-19", predmet:"ANJ", obr:"🔎", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"Do vrecka: I spy something red",
  uvod:"Hra na dve minúty kdekoľvek: v aute, v čakárni, cestou zo školy. Jeden povie po anglicky farbu veci, ktorú vidí, druhý háda, ktorá vec to je. Stačia názvy farieb, hádať sa dá aj po slovensky.",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"spolu", text:"Rozhliadnite sa a jeden z vás povie: „I spy something red.“ (Vidím niečo červené.) Druhý ukazuje na červené veci a háda: „Auto? Bunda?“ Odpovedajte „Yes!“ alebo „No.“ Kto uhádne, vyberá ďalšiu farbu. Začnite s farbami red, blue, green a yellow, potom pridajte orange, purple, black, white, pink a brown. Keď si dieťa na farbu nespomenie, povie ju po slovensky a vy mu pomôžete."},
    {typ:"pocuvanie", text:"Ak si nie ste istí výslovnosťou, vypočujte si vety vopred doma.",
     slova:[["🔎","I spy something red."],["🔴","Is it red?"],["👍","Yes!"],["👎","No."]]}
  ]},

/* ---------- 18. 11. 2026 (streda) ---------- */
{ id:"mat-odcitame-6", datum:"2026-11-18", predmet:"MAT", obr:"🍓", kod:"MAT-CO-3",
  nazov:"Ježko zjedol jahody: odčítame do 6",
  uvod:"Odčítanie je uberanie: niečo bolo, časť zmizla, koľko ostalo? Na tablete ježko Bodliak zje pár jahôd z taniera a dieťa dopočíta zvyšok. Potom to isté s gombíkmi a s príkladom na papieri.",
  meta:["dieťa samo aj s rodičom","7 minút","tablet, 6 gombíkov, papier"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd zostalo na tanieri? Hra je nastavená na odčítanie do 6, sčítanie je pri nižších úrovniach.",
     hra:{druh:"sucet", urovne:[["●","Plus do 4"],["●●","Plus do 6"],["●●●","Mínus do 6"]], predvolena:2, kol:4}},
    {typ:"spolu", text:"Hra „Zober a schovaj“: položte na stôl 6 gombíkov. Dieťa zavrie oči a vy zoberiete niekoľko gombíkov do dlane. Dieťa povie, koľko ste zobrali a koľko ostalo, a zapíše to ako príklad, napríklad 6 − 2 = 4. Potom sa vymeňte. Kto chce, skúsi to isté so siedmimi gombíkmi."},
    {typ:"rozhovor", zacni:"„Mal som 6 keksov a 2 som zjedol. Ako zistíš, koľko mi ostalo?“",
     otazky:["Mám 5 hrozienok a jedno zjem. Koľko mi ostane?","Mám 6 ceruziek a 4 požičiam. Koľko mi ostane? Ako si to zistil?","Vymysli príbeh k príkladu 6 − 3. Čo sa v ňom stane?"],
     preteba:"V škole sa tomu hovorí odčítanie a znak mínus. Pomáha ukázať to naozaj: zobrať, zakryť, odjesť. Kto už vie, môže počítať od väčšieho čísla dozadu: šesť, päť, štyri. Počítanie na prstoch je v poriadku."}
  ]},
/* ---------- 17. 11. 2026 (utorok, štátny sviatok) ---------- */
{ id:"anj-favourite-colour", datum:"2026-11-17", predmet:"ANJ", obr:"🌈", kod:"ANJ-IN-2", slovnik:"u2",
  nazov:"What's your favourite colour?",
  uvod:"Plyšák sa pýta po anglicky na obľúbenú farbu a dieťa odpovedá jedným slovom: „Blue!“ Vzorové vety si najprv vypočujete na tablete, potom sa plyšák pýta celej rodiny.",
  meta:["spolu s rodičom","4 minúty","tablet so zvukom, plyšák"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si otázku a odpovede. Opakuj po tablete.",
     slova:[["🌈","What's your favourite colour?"],["🔵","Blue!"],["🔴","My favourite colour is red."],["🎨","What colour is it?"],["🟢","It's green."]]},
    {typ:"spolu", text:"Vezmite plyšáka. Plyšák sa vaším hlasom pýta dieťaťa: „What's your favourite colour?“ Dieťa odpovie jedným slovom a ukáže doma jednu vec tej farby. Potom sa úlohy vymenia: dieťa s plyšákom obíde rodinu a každého sa spýta. Na konci plyšák ukazuje na veci a pýta sa: „What colour is it?“"},
    {typ:"hadanka", text:"I am a colour. The sun is this colour. A banana is this colour. What colour am I?", napoveda:"Som farba. Takú farbu má slnko aj banán.", odpoved:"Yellow – žltá 🟡"}
  ]},

/* ---------- 16. 11. 2026 (pondelok) ---------- */
{ id:"mat-7", datum:"2026-11-16", predmet:"MAT", obr:"🌈", kod:"MAT-CO-1",
  nazov:"Sedem: číslo, ktoré má každý týždeň",
  uvod:"Týždeň má 7 dní a dúha 7 farieb. Dieťa počíta kocky do sedem na tablete, potom doma loví sedmičky a zisťuje, ktoré čísla bývajú hneď vedľa. K tomu list na celý týždeň.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, drobnosti z domu"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek je v rámiku? Dieťa napíše číslo, žltý otáznik ukáže možnosti. Pri Výzve dieťa vidí číslo a kocky postaví samo.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:6}],["●●","Bežné",{max:7}],["●●●","Výzva",{max:7}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Lov na sedmičku: nájdite doma sedem rovnakých vecí (lyžičky, kocky, ponožky) a uložte ich do radu. Dieťa ich spočíta a potom ich rozdelí na dve kôpky. Povedzte spolu dni v týždni a pri každom vystrite jeden prst. Na konci má byť vystretých sedem prstov."},
    {typ:"tlac", urovne:3, text:"List na celý týždeň: písanie sedmičky, koľko je, číselný rad, odčítanie do 6 a do 7, rozklad sedmičky. Výzva: všetky rozklady, myslené číslo a tri sčítance.", subor:"mat-7.pdf"},
    {typ:"rozhovor", zacni:"„Vieš, že týždeň má presne 7 dní? Skúsme ich spolu spočítať na prstoch.“",
     otazky:["Ukáž mi 7 prstov. Koľko ich je na jednej ruke a koľko na druhej?","Ktoré číslo je hneď pred sedmičkou a ktoré hneď za ňou?","Dnes je pondelok. Koľko dní ešte príde do konca týždňa?"],
     preteba:"Pri čísle 7 pomáha predstava „päť a dva“: celá ruka a dva prsty. Tretia otázka má odpoveď 6, lebo pondelok už beží. Nechajte dieťa, nech si dni vymenuje a počíta na prstoch."}
  ]},

/* ---------- 13. 11. 2026 (piatok) ---------- */
{ id:"sjl-co-uz-viem", datum:"2026-11-13", predmet:"SJL", obr:"⭐", pismenka:"AMELIJ", kod:"SJL-RV-1",
  nazov:"Čo už viem? Slová, slabiky a hádanky",
  uvod:"Týždenné opakovanie: dieťa si prečíta pár starších slov a slabík, potom hádá, čo je to, podľa písmena, na ktoré sa slovo začína. Na konci samo povie, čo mu išlo najlepšie.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj slabiku alebo slovo nahlas. Potom naň ťukni a skontroluj sa.",
     slova:[["","mi"],["","lá"],["","mama"],["","Ela"],["","lama"],["","malé"],["","Emil"],["","ale"]]},
    {typ:"hadanka", text:"Je to zviera s dlhým chvostom. Rada sa schováva v diere a rada jedáva syr. Začína sa na M. Čo je to?", odpoved:"Myš 🐭"},
    {typ:"hadanka", text:"Je to chlpaté zviera s dlhým krkom. Žije vysoko v horách. Začína sa na L. Čo je to?", odpoved:"Lama 🦙"},
    {typ:"hadanka", text:"Má štyri kolesá a vozí ľudí. Začína sa na A. Čo je to?", odpoved:"Auto 🚗"},
    {typ:"tlac", urovne:3, text:"Zhrnutie všetkých písmen: zmiešané úlohy, tajné slová a obrázok bez písmena A. Dole sa dieťa samo ohodnotí. Výzva: ťažšie tajné slová a nájdenie chyby.", subor:"sjl-co-uz-viem.pdf"},
    {typ:"rozhovor", zacni:"„Tento týždeň sme sa naučili veľa nových vecí. Povedz mi, čo ti išlo najlepšie.“",
     otazky:["Čo z toho ti išlo najľahšie?","Čo si musel ešte skúsiť viackrát? Čo ti pomohlo?","Čo by si chcel ešte trénovať? Vymysli si na to vlastnú úlohu."],
     preteba:"Nejde o známku. Dieťa samo povie, čo mu ide. Ak povie „neviem“, pripomeňte jednu vec, ktorá sa mu tento týždeň podarila."}
  ]},

{ id:"mat-rozklad-6", datum:"2026-11-13", predmet:"MAT", obr:"🌰", kod:"MAT-CO-4",
  nazov:"Šesť orieškov pod hrnčekom: rozklad čísla 6",
  uvod:"Šestka sa dá rozložiť na dve časti rôznymi spôsobmi: 1 a 5, 2 a 4, 3 a 3. Veverička schová časť orieškov do vrecúška a dieťa háda, koľko ich tam je. Potom si to skúsite s hrnčekom.",
  meta:["dieťa samo aj s rodičom","8 minút","tablet, hrnček, 6 gombíkov"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",5],["●●","Bežné",6],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Hra „Pod hrnčekom“: vezmite 6 gombíkov. Dieťa zavrie oči a vy časť gombíkov skryjete pod hrnček. Dieťa otvorí oči, spočíta tie, ktoré vidí, a povie, koľko je ich pod hrnčekom. Potom hrnček zodvihnite a skontrolujte spolu. Vymeňte sa."},
    {typ:"tlac", urovne:3, text:"Číslo 6 na dve časti: domino, jablká na tanieroch, domčeky a spájanie dvojíc. Výzva: tri časti, všetky rozklady a chyták.", subor:"mat-rozklad-6.pdf"},
    {typ:"rozhovor", zacni:"„Mám 6 jahôd a chcem ich rozdeliť na dva taniere. Ako to môžem urobiť?“",
     otazky:["Na prvý tanier dáme 2 jahody. Koľko dáme na druhý?","Nájdeš aj iný spôsob, ako rozdeliť 6 jahôd na dva taniere? A ešte iný?","Je 4 a 2 to isté ako 2 a 4? Ako by si to vysvetlil plyšákovi?"],
     preteba:"V škole sa tomu hovorí rozklad čísla. Obe časti spolu dajú vždy celé číslo a poradie častí nevadí."}
  ]},

{ id:"anj-chant-colours", datum:"2026-11-13", predmet:"ANJ", obr:"🎨", kod:"ANJ-RE-3", slovnik:"u2",
  nazov:"Red, red, red: riekanka o farbách",
  uvod:"Krátka riekanka o farbách, ktorú sa dá tlieskať ako rytmus. Dieťa opakuje po tablete riadok po riadku a potom vymení jednu farbu za inú.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Ústny prejav: „Reprodukovať krátku riekanku/pieseň.“",
  bloky:[
    {typ:"pocuvanie", text:"Vypočuj si riekanku riadok po riadku a opakuj po tablete.",
     slova:[["🔴","Red, red, red."],["🎒","My bag is red."],["🟢","Green, green, green."],["✏️","My pencil is green."]]},
    {typ:"spolu", text:"Zatlieskajte rytmus riekanky: pri „Red, red, red“ trikrát tlesknite. Rodič tlieska rytmus a dieťa ho zopakuje (ozvena rytmu). Potom vymeňte jednu farbu: „Blue, blue, blue. My bag is blue.“ Dieťa povie, ktorú vec z izby chce do riekanky pridať."}
  ]},

/* ---------- 12. 11. 2026 (štvrtok) ---------- */
{ id:"sjl-vety-mama", datum:"2026-11-12", predmet:"SJL", obr:"👩", kod:"SJL-RV-1",
  nazov:"Čítame spojenia a vety: malá lama, Mama má Emila",
  uvod:"Z písmen M, A, E, L, I sa dajú čítať už aj spojenia a prvé krátke vety. Dieťa ich najprv prečíta samo nahlas, potom ťukne a tablet mu ich prečíta, aby sa skontrolovalo.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni na kartičku a skontroluj sa.",
     slova:[["","malá lama"],["","milá mama"],["","Ema a mama"],["","Emil a Ela"],["","Mama má Emila."],["","Mama mala Emila."]]},
    {typ:"tlac", urovne:3, text:"Spojenia a vety z písmen M, A, E, L, I: čítaj, nájdi slovo, ktoré nepatrí, zmeň písmeno, pravda alebo nepravda podľa obrázka. Výzva: obrátené slová a skladanie viet.", subor:"sjl-vety-mama.pdf"},
    {typ:"spolu", text:"Lov slov: nájdite doma 5 vecí, ktoré sa začínajú na M alebo na L (napríklad mačka, lyžica, mydlo), a zapíšte ich čiarkami. Potom napíšte spolu veľkými tlačenými písmenami na papierik jedno spojenie, napríklad „malá lama“. Dieťa ho prečíta a nakreslí k nemu obrázok."}
  ]},

{ id:"mat-ciarky", datum:"2026-11-12", predmet:"MAT", obr:"📊", kod:"MAT-ZV-2",
  nazov:"Čiarky a tabuľka: čoho je najviac?",
  uvod:"Čiarky sú najstarší spôsob počítania: za každú vec jedna čiarka a piata sa napíše naprieč cez štyri. Dieťa zapisuje čiarkami, čo vidí z okna alebo doma, a potom zisťuje, čoho je najviac.",
  meta:["spolu s rodičom","10 minút","papier, ceruzka, okno"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „zber, triedenie, usporiadanie a zaznamenávanie údajov graficky – tabuľka, graf, diagram, piktogram, početnosti vyjadrené sčítacími čiarkami a numericky“",
  bloky:[
    {typ:"spolu", text:"Tri minúty sa dívajte z okna alebo z auta a čiarkami zapisujte autá podľa farby (biele, červené, iné). Dieťa zapisuje, vy ukazujete. Piatu čiarku napíšte naprieč cez štyri. Na konci sa spýtajte: Akých áut bolo najviac?"},
    {typ:"spolu", text:"Lov doma: nájdite vo všetkých izbách okná, dvere a stoličky. Každú nájdenú vec zapíšte čiarkou do tabuľky na papieri. Na konci: čoho je najviac a čoho najmenej?"},
    {typ:"tlac", urovne:3, text:"Spočítaj obrázky, zapíš ich čiarkami a vyfarbi stĺpce. Výzva: obrázky, ktoré znamenajú dva kusy, hod kockou a chyták s chybou v zápise.", subor:"mat-ciarky.pdf"}
  ]},

{ id:"anj-hello-this", datum:"2026-11-12", predmet:"ANJ", obr:"✏️", kod:"ANJ-IN-2", slovnik:"u1",
  nazov:"What's this? It's a pencil",
  uvod:"Rodič s plyšákom ukazuje na vec a pýta sa po anglicky: „What's this?“ Dieťa odpovedá aspoň jedným slovom. Vzorové vety si najprv vypočujete na tablete.",
  meta:["spolu s rodičom","5 minút","plyšák, školské veci"],
  stdn:"ŠVP ANJ, Ústny prejav: „Na niečo ukázať a opýtať sa, čo to je.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si otázku a odpoveď.",
     slova:[["👋","Hello"],["❓","What's this?"],["✏️","It's a pencil"],["📏","It's a ruler"]]},
    {typ:"rozhovor", zacni:"„Hello! (plyšák pozdraví) Pozri, čo mám v tašičke. What's this?“",
     otazky:["Hello! Pozdrav plyšáka po anglicky.","What's this? Ukáž na ceruzku. Povieš po anglicky, čo to je?","What colour is it? Povedz farbu a ukáž na vec."],
     preteba:"Stačí jedno slovo, nemusí to byť celá veta. Chyby neopravuj, len zopakuj správne."}
  ]},

/* ---------- 11. 11. 2026 (streda) ---------- */
{ id:"sjl-slabiky-dlhe", datum:"2026-11-11", predmet:"SJL", obr:"🦙", kod:"SJL-PP-2",
  nazov:"Krátke a dlhé slabiky: ma – má, li – lí",
  uvod:"Hlas povie slabiku, napríklad „ma“ alebo „má“, a dieťa ťukne na tú správnu. Dlhá slabika trvá dlhšie a má dĺžeň. Slabiky môžete čítať aj vy sami (prepínač „Kto číta: Rodič“).",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Počúvaj a ťukni na slabiku, ktorú počuješ.",
     hra:{druh:"slabiky", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:5, rodic:true}},
    {typ:"tlac", urovne:3, text:"Krátke a dlhé slabiky: spájanie slabík, slová z dvoch slabík a prvá krížovka z lama, mama a Ema. Výzva: rýchle čítanie a vzory.", subor:"sjl-slabiky-dlhe.pdf"},
    {typ:"rozhovor", zacni:"„Povedz po slabikách slovo ma-ma. Počuješ, ktorá slabika je dlhšia?“",
     otazky:["Počuješ rozdiel medzi ma a má? Zahraj ho tleskaním: krátky a dlhý tlesk.","V slove lama sú dve slabiky. Ktorá je kratšia a ktorá dlhšia?","Vymysli slovo s dlhou slabikou. Ja uhádnem, kde je dlhá."],
     preteba:"Dĺžeň je čiarka nad samohláskou (á). Dlhú slabiku vyslovte natiahnuto („máá“). V šlabikári sú krátke a dlhé slabiky zvlášť."}
  ]},

{ id:"mat-skaceme-6", datum:"2026-11-13", predmet:"MAT", obr:"🐰", kod:"MAT-CO-3",
  nazov:"Zajko skáče po číselnej osi do 6",
  uvod:"Sčítanie je skok doprava, odčítanie skok doľava. Dieťa najprv sčíta jahody na tablete a potom skáče po číslach 0 až 6 na zemi ako zajko po číselnej osi.",
  meta:["dieťa samo aj s rodičom","10 minút","tablet, papiere s číslami"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „znalosť a používanie statických a dynamických modelov sčítania a odčítania“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Skákacia os: na zem položte papiere s číslami 0 až 6 v rade. Dieťa stojí na dvojke a skočí o tri dopredu. Na ktorom čísle pristane? Potom skočí o dva dozadu. Spolu povedzte, ako sa to zapíše: dva plus tri je päť. Potom vymeňte úlohy: dieťa zadáva, kam skáčete vy."},
    {typ:"tlac", urovne:3, text:"Zajko skáče po číselnej osi: oblúky, nakresli skok a koľko skokov chýba. Výzva: dva skoky za sebou, všetky cesty z 0 na 6 a chyták o skoku dozadu.", subor:"mat-skaceme-6.pdf"}
  ]},

{ id:"anj-teacher-says", datum:"2026-11-11", predmet:"ANJ", obr:"🤸", kod:"ANJ-RE-1",
  nazov:"Teacher says: jump, turn around, touch your nose",
  uvod:"Nové anglické pokyny s pohybom. Dieťa ich najprv počuje na tablete a potom ich robí. Hra „Teacher says“ platí len vtedy, keď pred pokynom zaznie „Teacher says“.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok, vypočuj si pokyn a urob ho!",
     slova:[["🦘","jump"],["🔄","turn around"],["👃","touch your nose"],["🚪","point to the door"],["🙋","hands up"],["👋","wave"]]},
    {typ:"spolu", text:"Hra „Teacher says“: rodič dáva pokyny po anglicky a dieťa ich robí len vtedy, keď pred pokynom povie „Teacher says“. Kto sa pomýli, nevypadáva, ale stáva sa učiteľom. Keď to ide ľahko, dávajte dva pokyny naraz („Teacher says: stand up and clap“) alebo nech je učiteľom dieťa."}
  ]},

/* ---------- 10. 11. 2026 (utorok) ---------- */
{ id:"sjl-j-zaciatok", datum:"2026-11-10", predmet:"SJL", obr:"🍎", kod:"SJL-PP-2",
  nazov:"Čo sa začína na J? Jablko, jahoda, ježko",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou J. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu. Písmeno J zatiaľ len počúvame a rozoznávame, nečítame.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na J. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"J", polozky:[["🍎","jablko"],["🍓","jahoda"],["🦔","ježko"],["🦌","jeleň"],["🦙","lama"],["🐭","myš"],["🚗","auto"],["🍉","melón"]]}},
    {typ:"tlac", urovne:3, text:"Písmeno J: obtiahni, nájdi J medzi podobnými písmenami, zakrúžkuj obrázky na J a odhaľ skrytý obrázok. Výzva: slovný vláčik, hádanka s nápovedami a vzory.", subor:"sjl-j-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané j a J na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky ja, je, ji a slová jeme, jama, máj, jej. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-j.pdf"},
    {typ:"rozhovor", zacni:"„Jjj… ako jablko. Uhádneš, čo ešte začína na jjj?“",
     otazky:["Čo v kuchyni sa začína na J?","Čím sa začína jablko a čím jahoda? Čo majú rovnaké na začiatku?","Vymysli zvieratko, ktoré sa začína na J. Koľko slabík má jeho meno?"],
     preteba:"J vyslovuj krátko, ako „j“ (jjj), nie „dže“. Tablet povie písmeno ako názov (jé), hlásku vyslovte vy. Čítať s J budete až podľa šlabikára."}
  ]},

{ id:"mat-vzory", datum:"2026-11-10", predmet:"MAT", obr:"🔶", kod:"MAT-ZV-1",
  nazov:"Vzory: čo príde ďalej?",
  uvod:"Vzor je rad, ktorý sa stále opakuje: červený, modrý, červený, modrý… Dieťa z gombíkov skladá vzor, hľadá, čo príde ďalej, a nájde chybu, ktorú rodič schválne urobí.",
  meta:["spolu s rodičom","5 minút","gombíky alebo kocky"],
  stdn:"ŠVP MAT, Závislosti, vzťahy a práca s údajmi: „identifikovanie prvkov a pravidla opakujúceho sa vzoru tvoreného znakmi, symbolmi, obrázkami, číslami, napr. typu “ab”, “abb”, “aabb”, “abc”, “abbb”“",
  bloky:[
    {typ:"spolu", text:"Vezmite gombíky alebo kocky dvoch farieb. Poukladajte vzor: červený, modrý, červený, modrý. Dieťa ho predĺži o tri. Potom skúste ťažší vzor: dva červené, jeden modrý, dva červené, jeden modrý. Nech dieťa vzor povie nahlas ako riekanku."},
    {typ:"spolu", text:"Ozvena rytmu: rodič zatlieska krátky rytmus (tlesk, tlesk, dupot) a dieťa ho zopakuje. Potom ho predĺži a vymyslí vlastný rytmus pre vás."},
    {typ:"tlac", urovne:3, text:"Vzory z obrázkov a čísel: pokračuj v rade a doplň, čo chýba. Výzva: nájdi chybu vo vzore, vzor, ktorý rastie, a čísla v rade.", subor:"mat-vzory.pdf"},
    {typ:"rozhovor", zacni:"„Poukladal som gombíky: červený, modrý, červený, modrý, červený. Čo príde ďalej?“",
     otazky:["Aký gombík príde ďalej? Ako to vieš?","Aké pravidlo má tento vzor? Povedz ho nahlas ako riekanku.","Ja urobím vzor a schválne v ňom spravím chybu. Nájdeš ju a povieš, čo tam má byť?"],
     preteba:"V škole sa tomu hovorí vzor a jeho pravidlo. Rytmom (tlesk, dupot) sa to deti učia ľahšie ako z obrázkov."}
  ]},

{ id:"anj-riddles-colours", datum:"2026-11-10", predmet:"ANJ", obr:"🍓", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"What am I? Hádanky a I spy",
  uvod:"Tri krátke anglické hádanky o jahode, čísle a žabke. Potom si zahrajte „I spy“: rodič povie „I spy something blue“ a dieťa hľadá v izbe niečo modré.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"hadanka", text:"I am small and red. I am a fruit. What am I?", napoveda:"Som malá a červená. Som ovocie.", odpoved:"A strawberry – jahoda 🍓"},
    {typ:"hadanka", text:"I am a number. I am after five. What am I?", napoveda:"Som číslo. Idem po päťke.", odpoved:"Six – šesť 6️⃣"},
    {typ:"hadanka", text:"I am green. I can jump. What am I?", napoveda:"Som zelená. Viem skákať.", odpoved:"A frog – žaba 🐸"},
    {typ:"spolu", text:"Hra „I spy“: rodič povie „I spy something blue“ a dieťa hľadá v izbe niečo modré a ukáže. Potom sa vymeňte: dieťa povie „I spy something red“ a vy hľadáte. Keď to ide ľahko, povedzte „I spy a book“."}
  ]},

/* ---------- 9. 11. 2026 (pondelok) ---------- */
{ id:"sjl-kniha-tyzdna-1", datum:"2026-11-09", predmet:"SJL", obr:"📚", kod:"SJL-RU-1",
  nazov:"Kniha týždňa: o čom asi bude?",
  uvod:"Dieťa si samo vyberie akúkoľvek knihu z domu alebo z knižnice. Najprv podľa obalu spolu hádate, o čom bude. Potom čítate vy a občas sa zastavíte pri obrázku alebo pri otázke, čo bude ďalej. Rozprávať má hlavne dieťa.",
  meta:["spolu s rodičom","10 – 15 minút","akákoľvek kniha"],
  stdn:"ŠVP SJL, Čítanie s porozumením: „predvídanie z počutého a prečítaného umeleckého textu a z ilustrácie“",
  bloky:[
    {typ:"spolu", text:"Pred čítaním si spolu prezrite obal. Najprv hádate vy, o čom kniha bude, potom dieťa. Pri čítaní sa zastavte len na niektorých dvojstranách, najviac raz na dvojstranu, a položte jednu otázku z rozhovoru nižšie. Odpoveď dieťaťa zopakujte a pridajte k nej jedno slovo („Aha, pes. Veľký chlpatý pes.“). Ak dieťa knihu pozná, občas nedočítajte vetu do konca a nechajte ho ju dopovedať. Po čítaní stačí jedna otázka: Čo sa ti páčilo najviac? Alebo: Bolo tam slovo, ktorému si nerozumel?"},
    {typ:"rozhovor", zacni:"„Dnes vyberáš knihu ty. Ja podľa obalu hádam, že bude o… A čo myslíš ty?“",
     otazky:["Kto je na tomto obrázku? Čo práve robí?","Čo sa stane, keď otočíme stranu? Prečo si to myslíš?","Keby si bol v tejto knihe ty, čo by si urobil? Čo podobné si už zažil?"],
     preteba:"Nie je to skúšanie: keď dieťa nevie, povedzte odpoveď sami a čítajte ďalej. Tú istú knihu pokojne čítajte znova, vtedy nechajte rozprávať viac dieťa."}
  ]},

{ id:"mat-pribehy-6", datum:"2026-11-09", predmet:"MAT", obr:"🐦", kod:"MAT-CO-5",
  nazov:"Príbehy s číslami do 6",
  uvod:"„Na strome sedeli 4 vtáčiky. Priletel ešte jeden. Koľko vtáčikov je na strome?“ Tri krátke príbehy na počítanie spamäti alebo na prstoch.",
  meta:["spolu s rodičom","5 minút","bez pomôcok"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „analyzovanie a navrhovanie metód riešenia jednoduchých slovných úloh na sčítanie a odčítanie – zväčšenie/zmenšenie čísla o niekoľko jednotiek“",
  bloky:[
    {typ:"aktivita", text:"Príbeh na kockách: k jednej skupine kociek pribudnú ďalšie. Koľko ich je spolu? Pri Výzve dieťa najprv odhadne a až potom sa kocky spoja.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:5}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"hadanka", text:"Na strome sedeli 4 vtáčiky. Priletel ešte jeden. Koľko vtáčikov je na strome?", odpoved:"5 vtáčikov 🐦 (4 a 1 je 5)"},
    {typ:"hadanka", text:"Na tanieri bolo 5 jahôd. Ježko Bodliak zjedol dve. Koľko jahôd zostalo?", odpoved:"3 jahody 🍓 (5 mínus 2 sú 3)"},
    {typ:"hadanka", text:"Veverička mala v jednej labke 3 oriešky a v druhej labke tiež tri. Koľko orieškov mala spolu?", odpoved:"6 orieškov 🌰 (3 a 3 je 6)"},
    {typ:"tlac", urovne:3, text:"Príbehy s obrázkami a príkladmi: dopíš výsledok, spoj príbeh s príkladom, nakresli vlastný príbeh. Výzva: nájdi všetky spôsoby, ako rozdeliť 6 jabĺk, a chytáky.", subor:"mat-pribehy-6.pdf"},
    {typ:"spolu", text:"Teraz vymyslí príbeh dieťa a vy počítate. Raz sa schválne pomýľte o jeden. Dieťa vás opraví a ukáže na prstoch, ako to má byť."}
  ]},

{ id:"anj-co-zmizlo", datum:"2026-11-09", predmet:"ANJ", obr:"🎒", kod:"ANJ-PR-1", slovnik:"u1",
  nazov:"What's missing? Čo zmizlo z tašky?",
  uvod:"Na stole sú štyri školské veci. Dieťa zavrie oči, vy jednu schováte a dieťa háda po anglicky, čo zmizlo: pencil, book, ruler alebo crayon?",
  meta:["spolu s rodičom","5 minút","školské veci"],
  stdn:"ŠVP ANJ, Ústny prejav: „Zrozumiteľne vysloviť jednotlivé hlásky a obmedzený počet naučených slov a slovných spojení.“",
  bloky:[
    {typ:"pocuvanie", text:"Najprv si slovíčka vypočujte. Ťukni na vec a zopakuj po tablete.",
     slova:[["✏️","pencil"],["📕","book"],["📏","ruler"],["🖍️","crayon"],["🎒","bag"]]},
    {typ:"spolu", text:"Položte na stôl ceruzku, knihu, pravítko a voskovku. Dieťa ich pomenuje po anglicky. Potom zavrie oči, vy jednu vec schováte do tašky a dieťa háda: „Pencil?“ Keď uhádne, vymeňte sa. Keď to ide ľahko, pridajte piatu vec alebo schovajte dve."}
  ]},

/* ---------- 6. 11. 2026 (piatok) ---------- */
{ id:"sjl-citame-slova", datum:"2026-11-06", predmet:"SJL", obr:"📖", kod:"SJL-RV-1",
  nazov:"Čítame prvé slová: mama, lama, Ema",
  uvod:"Slová sú len z písmen, ktoré už dieťa pozná (M, A, E, L, I). Dieťa najprv prečíta slovo samo nahlas a potom naň ťukne, aby si vypočulo, či ho prečítalo rovnako.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj slovo nahlas. Potom naň ťukni a skontroluj sa.",
     slova:[["","mama"],["","lama"],["","Ema"],["","Ela"],["","Emil"],["","malá"],["","milá"],["","mám"]]},
    {typ:"tlac", urovne:3, text:"Prvé slová a vety z písmen M, A, E, L, I: spoj s obrázkom, nájdi rovnaké slovo, prečítaj a nakresli. Výzva: prvá krížovka a zlepené slová.", subor:"sjl-citame-slova.pdf"},
    {typ:"spolu", text:"Napíšte spolu jedno z týchto slov veľkými tlačenými písmenami na papierik. Dieťa ho večer prečíta niekomu z rodiny ako prekvapenie."}
  ]},

{ id:"mat-susedia", datum:"2026-11-06", predmet:"MAT", obr:"🏠", kod:"MAT-CO-2",
  nazov:"Kto býva vedľa? Číslo pred a za",
  uvod:"Čísla 0 až 6 bývajú na ulici v rade. Dieťa hľadá susedov: ktoré číslo býva hneď pred štyrkou a ktoré hneď za ňou? V škole sa im hovorí predchodca a nasledovník.",
  meta:["spolu s rodičom","5 minút","papier, fixka"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"spolu", text:"Nakreslite ulicu so siedmimi domčekmi a napíšte na ne čísla 0 až 6. Jeden domček prikryte papierikom. Dieťa háda, ktoré číslo je schované, a povie, kto sú jeho susedia. Potom skrýva dieťa a hádate vy."},
    {typ:"tlac", urovne:3, text:"Čísla pred a za: ulica s domčekmi, žabka na číselnej osi, raketa odpočítava. Výzva: hádanky, skoky po dvoch až po 30, párne a nepárne domy.", subor:"mat-susedia.pdf"},
    {typ:"rozhovor", zacni:"„Na schodoch stojím na treťom schode. Na ktorý stúpim, keď pôjdem o jeden vyššie?“",
     otazky:["Ktoré číslo príde hneď po 5?","Ktoré číslo je hneď pred 3?","Ja poviem číslo a ty mi povieš oboch susedov. Potom sa vymeníme."],
     preteba:"Číslo hneď pred sa v škole volá predchodca, číslo hneď za nasledovník. Doma stačí „sused pred“ a „sused za“."}
  ]},

{ id:"anj-bag", datum:"2026-11-06", predmet:"ANJ", obr:"📏", kod:"ANJ-RE-2", slovnik:"u1",
  nazov:"What's in my bag? Hádanky o školských veciach",
  uvod:"„I am long and I have numbers. I help you draw straight lines. What am I?“",
  meta:["spolu s rodičom","3 minúty","školská taška"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"hadanka", text:"I am long and I have numbers. I help you draw straight lines. What am I?", napoveda:"Som dlhé, mám čísla a pomáham kresliť rovné čiary.", odpoved:"A ruler – pravítko 📏"},
    {typ:"hadanka", text:"I have pages and pictures. You can read me. What am I?", napoveda:"Mám strany a obrázky, môžeš si ma prečítať.", odpoved:"A book – kniha 📕"},
    {typ:"hadanka", text:"I am colourful. Children draw with me. What am I?", napoveda:"Som farebná, deti so mnou kreslia.", odpoved:"A crayon – voskovka 🖍️"},
    {typ:"spolu", text:"Zbaľte spolu tašku po anglicky. Rodič povie napríklad „Put the book in the bag“ a dieťa vec vloží. Potom dieťa vybaľuje: „Take out the ruler.“"}
  ]},

/* ---------- 5. 11. 2026 (štvrtok) ---------- */
{ id:"sjl-a-zaciatok", datum:"2026-11-05", predmet:"SJL", obr:"🚗", kod:"SJL-PP-2",
  nazov:"Čo sa začína na A? Auto, ananás, autobus",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou A. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na A. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"A", polozky:[["🚗","auto"],["🍍","ananás"],["🍎","jablko"],["🚌","autobus"],["🐒","opica"],["🥑","avokádo"],["⚓","kotva"],["✈️","lietadlo"]]}},
    {typ:"tlac", urovne:3, text:"Čo patrí do aktovky, tajné auto z písmen, kde počuješ A, krátke a a dlhé á, čítanie po schodoch. Výzva: tajné zvieratká a objav pravidlo.", subor:"sjl-a-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané a a A na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci aj dlhé á a spojenia Aa, Aá. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-a.pdf"},
    {typ:"rozhovor", zacni:"„Ááá, zívam. Ááá… a na A sa začína aj auto! Čo ešte?“",
     otazky:["Čo okolo nás sa začína na A?","Je v slove mama tiež A? Koľkokrát?","Nájdeš slovo, ktoré sa na A končí?"],
     preteba:"Krátke a a dlhé á sú v šlabikári zvlášť. Pri hre nevadí, ak dieťa povie aj slovo s á."}
  ]},

{ id:"mat-kocka", datum:"2026-11-05", predmet:"MAT", obr:"🎲", kod:"MAT-CO-3",
  nazov:"Kocka a súčet do 6",
  uvod:"Každý hodí kockou dvakrát a dieťa spočíta bodky z oboch hodov. Ak je súčet viac ako 6, hádže sa znova, takže zostávate pri číslach, ktoré sa práve preberajú.",
  meta:["spolu s rodičom","5 minút","hracia kocka, fazuľky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Na tablete sú dve skupiny kociek. Dieťa ich spojí a spočíta, koľko je spolu. Pri Výzve najprv odhadne výsledok a až potom sa kocky spoja.",
     hra:{druh:"kocky", rezim:"spoj", urovne:[["●","Ľahšie",{max:4}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Striedajte sa. Kto má v kole väčší súčet, dostane fazuľku. Ak je súčet rovnaký, fazuľku dostanú obaja. Vyhráva ten, kto má prvý päť fazuliek."},
    {typ:"tlac", urovne:3, text:"Bodky na kocke, súčet dvoch kociek, hra pre dvoch a kockové bingo. Výzva: tajomstvo protiľahlých stien a všetky spôsoby, ako hodiť 6.", subor:"mat-kocka.pdf"},
    {typ:"rozhovor", zacni:"„Padla mi trojka a potom dvojka. Koľko to je spolu?“",
     otazky:["Ako si to spočítal? Ukážeš mi to na prstoch?","Prvá padla štvorka. Čo musí padnúť, aby bol súčet 6?","Ktoré dva hody dajú spolu 6? Nájdeš všetky?"],
     preteba:"Výsledok sčítania sa v škole volá súčet. Bodky je dobré najprv spočítať; časom ich dieťa začne poznávať naraz."}
  ]},

{ id:"anj-commands", datum:"2026-11-05", predmet:"ANJ", obr:"🙋", kod:"ANJ-RE-1",
  nazov:"Stand up, sit down! Pokyny po anglicky",
  uvod:"Krátke anglické pokyny, ktoré deti počujú v triede: stand up, sit down, clap your hands. Najprv si ich vypočujte na tablete, potom sa zahrajte na učiteľa.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si pokyn. Potom ho urob!",
     slova:[["🧍","stand up"],["🪑","sit down"],["👏","clap your hands"],["👋","wave"],["🙋","hands up"],["🤫","be quiet"]]},
    {typ:"spolu", text:"Hra „Teacher says“: rodič dáva pokyny po anglicky a dieťa ich robí. Platí to len vtedy, keď pred pokynom poviete „Teacher says“. Kto sa pomýli, stáva sa učiteľom."}
  ]},

/* ---------- 4. 11. 2026 (streda) ---------- */
{ id:"sjl-spoj-slabiky", datum:"2026-11-04", predmet:"SJL", obr:"🍉", kod:"SJL-PP-2",
  nazov:"Spoj slabiky a uhádni slovo",
  uvod:"„Ma – li – na. Čo vznikne, keď slabiky spojíš?“ Rodič hovorí slovo po slabikách s krátkymi pauzami a dieťa ho skladá dokopy.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Ma – li – na. Čo je to?", odpoved:"Malina"},
    {typ:"hadanka", text:"Me – lón. Čo je to?", odpoved:"Melón 🍉"},
    {typ:"hadanka", text:"Lí – zan – ka. Čo je to?", odpoved:"Lízanka 🍭"},
    {typ:"hadanka", text:"La – vi – ca. Čo je to?", odpoved:"Lavica"},
    {typ:"tlac", urovne:3, text:"Tlieskanie slabík, vláčiky so slabikami, chýbajúca slabika. Výzva: slová z prvých slabík, slabikový reťaz a chyták, ktoré slovo je dlhšie.", subor:"sjl-spoj-slabiky.pdf"},
    {typ:"spolu", text:"Vymeňte si úlohy: dieťa povie slovo po slabikách a vy hádate. Na každú slabiku môžete tlesknúť alebo poskočiť."}
  ]},

{ id:"mat-porovnaj", datum:"2026-11-04", predmet:"MAT", obr:"⚖️", kod:"MAT-CO-2",
  nazov:"Viac, menej, alebo rovnako? Znaky <, >, =",
  uvod:"Na dvoch tanieroch sú sušienky. Dieťa porovná, kde je viac, a vyberie správny znak. Na úrovni Výzva porovnáva už len čísla bez obrázkov.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"aktivita", text:"Porovnaj sušienky na tanieroch.",
     hra:{druh:"porovnaj", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Viac, menej, rovnako: taniere, myšky a syry, znaky <, >, =. Výzva: najprv vypočítaj, potom porovnaj, váhy a oprava zlých znakov.", subor:"mat-porovnaj.pdf"},
    {typ:"rozhovor", zacni:"„Ty máš na tanieri 4 kúsky jablka a ja 3. Kto má viac?“",
     otazky:["Kto má viac? Ako si to zistil?","Čo urobíme, aby sme mali rovnako?","Nakresli mi znak „menší ako“. Ako si pamätáš, na ktorú stranu sa otvára?"],
     preteba:"Pomôcka, ktorú deti poznajú: znak sa otvára ako hladné ústa k väčšiemu číslu. V škole hovoria „je väčší ako“, „je menší ako“, „rovná sa“."}
  ]},

{ id:"anj-colours", datum:"2026-11-04", predmet:"ANJ", obr:"🌈", kod:"ANJ-RE-2", slovnik:"u2",
  nazov:"Colours: red, blue, yellow, green",
  uvod:"Štyri farby po anglicky. Dieťa ťukne na farbu a vypočuje si ju, potom uhádne vec z krátkej anglickej hádanky. Na záver sa môžete zahrať „I spy“.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na farbu a vypočuj si, ako sa povie po anglicky.",
     slova:[["🔴","red"],["🔵","blue"],["🟡","yellow"],["🟢","green"]]},
    {typ:"hadanka", text:"I am yellow and I am in the sky. What am I?", napoveda:"Som žlté a som na oblohe.", odpoved:"The sun – slnko ☀️"},
    {typ:"spolu", text:"Hra „I spy“: povedzte „I spy something red“ a dieťa hľadá v izbe niečo červené. Potom sa vymeňte."}
  ]},

/* ---------- 3. 11. 2026 (utorok) ---------- */
{ id:"sjl-m-zaciatok", datum:"2026-11-03", predmet:"SJL", obr:"🐭", kod:"SJL-PP-2",
  nazov:"Čo sa začína na M? Myš, melón, mesiac",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou M. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na M. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"M", polozky:[["🐭","myš"],["🍉","melón"],["🚲","bicykel"],["🌙","mesiac"],["🐝","včela"],["🥛","mlieko"],["🍋","citrón"],["🐻","medveď"]]}},
    {typ:"tlac", urovne:3, text:"Balóny s obrázkami na M, bludisko z písmen, kde počuješ M (začiatok, stred, koniec). Výzva: tajné slová, počítanie hlások a čarovanie mama – lama.", subor:"sjl-m-zaciatok.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané m a M na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky ma, am a slová mama, mám. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-m.pdf"},
    {typ:"rozhovor", zacni:"„Mňam, mám chuť na niečo, čo sa začína na Mmm… Uhádneš, na čo?“",
     otazky:["Čo v kuchyni sa začína na M?","Počuješ M na začiatku alebo na konci slova dom?","Vymysli slovo, v ktorom je M dvakrát."],
     preteba:"M vyslovuj ako dlhé „mmm“, nie „em“. Keď dieťa nájde M v strede slova, spýtaj sa, kde presne ho počuje."}
  ]},

{ id:"mat-6-okolo", datum:"2026-11-03", predmet:"MAT", obr:"🔍", kod:"MAT-CO-1",
  nazov:"Kde sa skrýva číslo 6?",
  uvod:"Šesť vajíčok v krabičke, šesť nôh má mravec, šesť bodiek na kocke. Skúste spolu nájsť doma alebo vonku čo najviac vecí, ktorých je presne šesť.",
  meta:["spolu s rodičom","10 minút","doma alebo vonku"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Koľko kociek je v rámiku? Dieťa napíše číslo, žltý otáznik ukáže možnosti. Pri Výzve dieťa vidí číslo a kocky postaví samo.",
     hra:{druh:"kocky", rezim:"kolko", urovne:[["●","Ľahšie",{max:5}],["●●","Bežné",{max:6}],["●●●","Výzva",{max:6}]], predvolena:1, kol:4}},
    {typ:"spolu", text:"Lov na šestky: každú nájdenú šestku (6 lyžičiek, 6 gombíkov, 6 bodiek) si zapíšte čiarkou alebo nakreslite. Keď sa vec nedá spočítať naraz, ukladajte ju po jednej do radu."},
    {typ:"tlac", urovne:3, text:"Šestka v krabičke vajec, na krídlach motýľa, na domine aj doma. Výzva: nohy zvieratiek, spravodlivé delenie orieškov a hádanky.", subor:"mat-6-okolo.pdf"},
    {typ:"rozhovor", zacni:"„V krabičke je 6 vajíčok. Myslíš, že by sa tam zmestilo aj siedme?“",
     otazky:["Koľko vajíčok zostane, keď 1 použijeme na palacinky?","Ako ukážeš 6 na prstoch? Dá sa to aj inak?","Mravec má 6 nôh. Koľko nôh majú 2 mravce? Skús to nakresliť."],
     preteba:"Nevadí, ak dieťa ráta po jednom. Pomáha, keď pri každom predmete ukáže prstom."}
  ]},

{ id:"anj-numbers", datum:"2026-11-03", predmet:"ANJ", obr:"🔢", kod:"ANJ-RE-2", slovnik:"u2+",
  nazov:"Numbers one to six",
  uvod:"Anglické čísla od one po six. Dieťa si ich vypočuje ťuknutím na kartičku a potom háda, ktoré číslo nasleduje po five. Hodí sa k matematike, kde sa práve preberá šestka.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na číslo a vypočuj si, ako sa povie po anglicky.",
     slova:[["1️⃣","one"],["2️⃣","two"],["3️⃣","three"],["4️⃣","four"],["5️⃣","five"],["6️⃣","six"]]},
    {typ:"hadanka", text:"One, two, three, four, five… What comes next?", napoveda:"Čo nasleduje po päť?", odpoved:"Six – šesť 6️⃣"}
  ]},


/* ---------- 2. 11. 2026 ---------- */
{ id:"sjl-slabiky-i", datum:"2026-11-02", predmet:"SJL", obr:"🍭", kod:"SJL-PP-2",
  nazov:"Slabiky s novým písmenom I: mi, li, mí, lí",
  uvod:"Hlas povie slabiku, napríklad „mi“ alebo „lá“, a dieťa ťukne na správnu kartičku. Slabiky môžete čítať aj vy sami (prepínač „Kto číta: Rodič“) a tablet ich len zopakuje.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Počúvaj a ťukni na slabiku, ktorú počuješ.",
     hra:{druh:"slabiky", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:5, rodic:true}},
    {typ:"tlac", urovne:3, text:"Slabiky mi, li, mí, lí: húsenica, bludisko zo slabík, krátke i a dlhé í. Výzva: tajný obrázok len z dlhých í a skladanie slov.", subor:"sjl-slabiky-i.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané i a I na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky mi, mí, li a slová milá, mali, lial, milé. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-i.pdf"},
    {typ:"rozhovor", zacni:"„Viem slovo, ktoré sa začína na mi: mi-mi-no. Vymyslíš iné?“",
     otazky:["Čo v kuchyni sa začína na ma alebo me?","Počuješ v slove lístok krátke i alebo dlhé í? A v slove list?","Povedz mi slovo po slabikách a ja budem hádať, čo to je."],
     preteba:"Slabiky čítaj ťahavo a spolu („mmmi“), nie po písmenách („em-í“). Dlhé í sa v škole volá í s dĺžňom."}
  ]},

{ id:"mat-poradie", datum:"2026-11-02", predmet:"MAT", obr:"🐻", kod:"MAT-CO-2",
  nazov:"Kto je v rade tretí? Poradie do 6",
  uvod:"Zvieratká stoja v rade na zmrzlinu. Dieťa počúva, ktoré je prvé, tretie alebo posledné, a ťukne naň. Precvičuje slová, ktorými sa v škole označuje poradie.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"aktivita", text:"Zvieratká čakajú na zmrzlinu. Prvé stojí pri stánku.",
     hra:{druh:"poradie", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Rad na zmrzlinu, vláčik a preteky: kto je prvý, tretí, posledný. Výzva: detektívka, kto stojí kde, a vzor korálok až po 10.", subor:"mat-poradie.pdf"},
    {typ:"rozhovor", zacni:"„Pozri, pri pokladni sú pred nami traja ľudia. Koľkí v rade sme my?“",
     otazky:["Kto je v rade prvý a kto posledný?","Keď jeden človek zaplatí a odíde, koľkí budeme potom?","Postav hračky do radu a daj mi úlohu: ktorá je piata?"],
     preteba:"V škole sa tomu hovorí poradie. Zapisuje sa číslom s bodkou (3. = tretí). Ukážte si vždy, odkiaľ rad začína."}
  ]},

{ id:"mat-sucet-6", datum:"2026-11-02", predmet:"MAT", obr:"🍓", kod:"MAT-CO-3",
  nazov:"Koľko je spolu? Súčet do 6",
  uvod:"Na dvoch tanieroch sú jahody a dieťa zisťuje, koľko ich je spolu. Výsledok sčítania sa v škole volá súčet. Na úrovni Výzva ježko jahody zjedá a počíta sa, koľko zostalo.",
  meta:["dieťa samo","2 – 3 minúty","tablet alebo skutočné ovocie"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:1, kol:4}},
    {typ:"tlac", urovne:3, text:"Súčet do 6 s jahodami, korálkami a ježkom. Výzva: jahody pod obrúskom, číselné pyramídy a všetky spôsoby, ako rozdeliť 6 jabĺk.", subor:"mat-sucet-6.pdf"},
    {typ:"spolu", text:"Hra „Dve ruky“: dajte do jednej dlane 1 až 3 gombíky a do druhej tiež 1 až 3. Otvorte najprv jednu ruku, potom druhú. Dieťa povie, koľko je spolu, a potom si vymeníte úlohy."},
    {typ:"rozhovor", zacni:"„Kúpil som 3 rožky a ty si do košíka pridal ešte 2. Koľko ich nesieme domov?“",
     otazky:["Koľko rožkov je spolu? Ako si to zistil?","Keď 2 rožky zjeme cestou, koľko ich ostane?","Vymysli úlohu ty mne a ja ti ju zapíšem ako príklad."],
     preteba:"Výsledok sčítania sa v škole volá súčet. Nevadí, ak dieťa ešte ráta po jednom na prstoch."}
  ]},

/* ---------- 27. – 31. 10. 2026 ---------- */
{ id:"sjl-l", datum:"2026-10-31", predmet:"SJL", obr:"🦁", kod:"SJL-PP-2",
  nazov:"Písmeno L: lev, lopta, list",
  uvod:"Dieťa hľadá veci, ktorých názov sa začína na hlásku L, napríklad lev alebo lopta. Hodí sa na pár minút pri tablete aj na hru „vidím niečo na L“ cestou zo školy.",
  meta:["dieťa samo aj s rodičom","5 minút","tablet aj papier"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na L. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"L", polozky:[["🦁","lev"],["⚽","lopta"],["🐱","mačka"],["🍃","list"],["🥄","lyžica"],["🚗","auto"],["🐟","ryba"],["🦊","líška"]]}},
    {typ:"rozhovor", zacni:"„Vidím niečo, čo sa začína na Lll… Uhádneš?“",
     otazky:["Čo ešte okolo nás sa začína na L?","Počuješ L na začiatku alebo na konci slova stôl?","Vymysli ty slovo na L a ja budem hádať."],
     preteba:"Hovor „hláska“, keď ide o zvuk, a „písmeno“, keď ide o to, čo píšeme. L vyslovuj krátko: „lll“, nie „el“."},
    {typ:"tlac", urovne:3, text:"Obťahovanie L, čo sa začína na lll, malá a veľká lama, L alebo M. Výzva: otočené slabiky la – al, slová s viacerými riešeniami a rýchločítanie.", subor:"sjl-l.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané l a L na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky la, le, al a slová lama, mala, mele, malé. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-l.pdf"}
  ]},

{ id:"mat-6", datum:"2026-10-29", predmet:"MAT", obr:"🐿️", kod:"MAT-CO-4",
  nazov:"Koľko orieškov má veverička vo vrecúšku? Rozklad čísla 6",
  uvod:"Veverička schovala časť orieškov do vrecúška. Dieťa zisťuje, koľko chýba do celku, a tak si precvičuje rozklad čísla. Obťažnosť zvolíte podľa toho, ako sa darí.",
  meta:["dieťa samo","3 – 5 minút","tablet alebo skutočné oriešky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",5],["●●","Bežné",6],["●●●","Výzva",10]], predvolena:1, kol:3}},
    {typ:"rozhovor", zacni:"„Na stole je 6 lyžičiek, ale budeme jesť štyria. Zostane nejaká navyše?“",
     otazky:["Koľko lyžičiek zostane? Ako si na to prišiel?","Mám v ruke 2 oriešky. Koľko ich treba, aby bolo 6?","Teraz zadaj úlohu ty mne. Možno sa schválne pomýlim."],
     preteba:"V škole sa tomu hovorí rozklad čísla. Prsty a predmety sú v poriadku, nemusí to byť spamäti."},
    {typ:"tlac", urovne:3, text:"Koľko chýba do šiestich: vrecúško s orieškami, veže zo 6 kociek, zajace a mrkvy a hra pre dvoch Schovávačka. Výzva: dve vrecúška, tajný kód so zvieratkami a úloha, ktorú zadá dieťa.", subor:"mat-6.pdf"}
  ]},

{ id:"anj-school", datum:"2026-10-27", predmet:"ANJ", obr:"🏫", kod:"ANJ-RE-2", slovnik:"u1",
  nazov:"School things: pencil, book, bag",
  uvod:"Päť anglických slov o školských veciach: pencil, book, bag, ruler, crayon. Dieťa si ich vypočuje a potom uhádne vec z krátkej anglickej hádanky.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na vec a vypočuj si, ako sa povie po anglicky.",
     slova:[["✏️","pencil"],["📕","book"],["🎒","bag"],["📏","ruler"],["🖍️","crayon"]]},
    {typ:"hadanka", text:"I am long and thin. I can write and draw. What am I?", napoveda:"Som dlhá a tenká, píšem a kreslím.", odpoved:"A pencil – ceruzka ✏️"}
  ]},

/* ---------- 20. – 26. 10. 2026 ---------- */
{ id:"cap-mlaka", datum:"2026-10-24", predmet:"CAP", obr:"💧", kod:"CAP-ZE-2",
  nazov:"Kam zmizne mláka?",
  uvod:"Po daždi sa mláky pomaly zmenšujú. Kam sa podela voda? Porozprávajte sa o tom a vyskúšajte spolu, ako rýchlo sa kocka ľadu zmení na vodu.",
  meta:["10 minút + čakanie","kocka ľadu, tanierik"],
  stdn:"ŠVP Človek a príroda, cieľ 1: „Formulovať predpoklad a zdôvodniť ho skúsenosťou.“",
  bloky:[
    {typ:"rozhovor", zacni:"„Pozri, včera tu bola veľká mláka a dnes je menšia. Kam sa podela?“",
     otazky:["Kde všade vidíš vodu, keď prší?","Čím sa líši dážď, sneh a ľad?","Môžeme piť vodu z mláky? Odkiaľ je voda z kohútika?"],
     preteba:"Nemusíš vysvetľovať vyparovanie. Stačí, keď dieťa háda a pozoruje."},
    {typ:"spolu", text:"Dajte kocku ľadu na tanierik. Najprv hádajte, za ako dlho sa roztopí, potom kontrolujte každých 10 minút. Kto bol bližšie?"}
  ]},

/* =========================================================
   OD ZAČIATKU ŠKOLSKÉHO ROKA (september – október 2026)
   Doplnené 3. 11. 2026 dodatočne. Poradie je odhad podľa postupu v učebniciach;
   karty SJL sú v týždňoch podľa poradia písmen a každá má pracovný list
   v 3 úrovniach (tlac/sjl-*.html).
   Jedna karta na predmet a týždeň, dátum = streda daného týždňa.
   ========================================================= */

/* ---------- 19. – 23. 10. 2026 ---------- */
{ id:"sjl-e", datum:"2026-10-21", predmet:"SJL", obr:"🚋", kod:"SJL-RV-1",
  nazov:"Písmeno E: Ema a mama",
  uvod:"S písmenami M, A a E sa už dajú čítať prvé slová a vety: Ema, mama, Ema má. Dieťa prečíta slabiku alebo slovo nahlas a ťuknutím si skontroluje, či ho prečítalo dobre.",
  meta:["dieťa samo","3 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","me"],["","mé"],["","Ema"],["","mama"],["","Ema má"],["","mama a Ema"]]},
    {typ:"hadanka", text:"Jazdí po koľajniciach cez mesto a zvoní cink, cink. Čo je to?", odpoved:"Električka 🚋 (začína sa na E)"},
    {typ:"rozhovor", zacni:"„Eee… keď rozmýšľam, hovorím eee. Počuješ, ako znie hláska E?“",
     otazky:["Poznáš meno, ktoré sa začína na E?","Počuješ E v slove mesto? Kde?","Je E na konci slova Ema, alebo na začiatku?"],
     preteba:"Krátke e a dlhé é sú v šlabikári zvlášť. Dieťa číta slabiku naraz („me“), nie po písmenách („em-e“)."},
    {typ:"tlac", urovne:3, text:"Obťahovanie E, kde počuješ e, veľké a malé písmená, húsenica slabík a prvé vety o Eme a mame. Výzva: tajný kód a čítanie odzadu.", subor:"sjl-e.pdf"},
    {typ:"tlac", nadpis:"Píšeme", text:"Písané e a E na jednej strane. Najprv obťahovanie sivých písmen podľa šípky, potom bodky, potom samo. Na konci slabiky me, em, mé a slová máme, mama, mám. Stačí kúsok denne.", poznamka:"A4, čiernobiele. Zhora nadol je pomoc čoraz menšia. Píšte mäkkou ceruzkou.", subor:"sjl-pisanie-e.pdf"}
  ]},

{ id:"mat-nula", datum:"2026-11-11", predmet:"MAT", obr:"🍽️", kod:"MAT-CO-1",
  nazov:"Nula: keď nie je nič",
  uvod:"Na tanieri boli tri piškóty, zjedli sme ich a teraz je tam nula. Nula je číslo pre „nič“. Hľadajte spolu, čoho je doma práve nula.",
  meta:["spolu s rodičom","5 minút","tanier, drobnosti"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko slonov je v našej kuchyni?", odpoved:"Nula! Ani jeden 🐘"},
    {typ:"hadanka", text:"Mám v ruke dva gombíky. Jeden dám tebe a jeden schovám do vrecka. Koľko mi ostalo v ruke?", odpoved:"Nula"},
    {typ:"spolu", text:"Dajte na stôl tri taniere. Dieťa dá na prvý dve fazuľky, na druhý jednu a tretí nechá prázdny. Povedzte, koľko je na ktorom tanieri. Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Koľko dinosaurov dnes chodí do tvojej triedy?“",
     otazky:["Čoho je u nás doma nula?","Je nula viac, alebo menej ako jedna?","Ako by si nakreslil nulu jabĺk?"],
     preteba:"Pri nule pomáha prázdny tanier alebo prázdna krabička. Na číselnom rade stojí nula pred jednotkou."},
    {typ:"tlac", urovne:3, text:"Písanie nuly, prázdny tanier a číselný rad od nuly. Počítanie s nulou, porovnávanie a odpočítavanie rakety. Výzva: pravda alebo nie, hádanky na myslené číslo a všetky príklady s výsledkom 0.", subor:"mat-nula.pdf"}
  ]},

{ id:"anj-autumn", datum:"2026-10-21", predmet:"ANJ", obr:"🍂", kod:"ANJ-RE-2",
  nazov:"Autumn: leaf, apple, tree, pumpkin",
  uvod:"Jesenné slová po anglicky: leaf, apple, tree, pumpkin, rain. Dieťa si ich vypočuje a na prechádzke ich potom hľadá a pomenúva.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si, ako sa povie po anglicky.",
     slova:[["🍂","leaf"],["🍎","apple"],["🌳","tree"],["🎃","pumpkin"],["🌧️","rain"]]},
    {typ:"hadanka", text:"I am big, round and orange. What am I?", napoveda:"Som veľká, okrúhla a oranžová.", odpoved:"A pumpkin – tekvica 🎃"},
    {typ:"spolu", text:"Na prechádzke ukazujte a pomenúvajte: „Look, a tree! A leaf!“ Doma môžete z lístkov poskladať obrázok a počítať ich po anglicky."}
  ]},

/* ---------- 12. – 16. 10. 2026 ---------- */
{ id:"sjl-m-hadanky", datum:"2026-10-14", predmet:"SJL", obr:"🌙", kod:"SJL-PP-2",
  nazov:"Hádanky na písmeno M",
  uvod:"„Svieti v noci na oblohe, raz je okrúhly a raz ako rožok. Čo je to?“",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Svieti v noci na oblohe, raz je okrúhly a raz ako rožok. Čo je to?", odpoved:"Mesiac 🌙"},
    {typ:"hadanka", text:"Je malá a sivá, má dlhý chvost a bojí sa mačky. Čo je to?", odpoved:"Myš 🐭"},
    {typ:"hadanka", text:"Je biele, pije sa a dávajú ho kravy. Čo je to?", odpoved:"Mlieko 🥛"},
    {typ:"rozhovor", zacni:"„Mmm, to je dobré! Keď niečo chutí, hovoríme mmm. Tak znie hláska M.“",
     otazky:["Kto v rodine má meno na M?","Počuješ M v slove dom? Na začiatku, alebo na konci?","Vymysli hádanku na M ty mne."],
     preteba:"M vyslovujte dlho „mmm“, nie „em“. Pri hádankách netreba ponáhľať, napovedať môžete prvou hláskou."},
    {typ:"tlac", urovne:3, text:"Hádanky na M, jedlo na mmm, hľadanie slova mama a obťahovanie M. Slabika ma v oblúčikoch a prvé vety. Výzva: detektívne hádanky a slovná pyramída.", subor:"sjl-m-hadanky.pdf"}
  ]},

{ id:"mat-rozklad-5", datum:"2026-10-28", predmet:"MAT", obr:"🖐️", kod:"MAT-CO-4",
  nazov:"Päť prstov, päť orieškov: rozklad čísla 5",
  uvod:"Päť sa dá rozdeliť rôzne: 4 a 1, 3 a 2, 5 a 0. Veverička schová časť orieškov do vrecúška a dieťa háda, koľko ich tam je. Stačí si pomôcť prstami jednej ruky.",
  meta:["dieťa samo","3 minúty","tablet alebo prsty"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „modelovanie a využívanie rôznych rozkladov čísel“",
  bloky:[
    {typ:"aktivita", text:"Veverička si schovala oriešky do vrecúška.",
     hra:{druh:"rozklad", urovne:[["●","Ľahšie",4],["●●","Bežné",5],["●●●","Výzva",6]], predvolena:1, kol:3}},
    {typ:"spolu", text:"Hra „Schovaj prsty“: rodič ukáže päť prstov a niekoľko z nich schová za chrbát druhej ruky. Dieťa povie, koľko je schovaných. Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Mám päť ceruziek a dve ti požičiam. Koľko mi zostane?“",
     otazky:["Ako sa dá rozdeliť päť jabĺk medzi dvoch?","Ukáž päť na dvoch rukách inak ako 5 a 0.","Je to spravodlivé, keď má jeden 4 a druhý 1?"],
     preteba:"V škole sa tomu hovorí rozklad čísla. Obe časti spolu dajú vždy celé číslo."},
    {typ:"tlac", urovne:3, text:"Päť na dve časti: vrecúško s orieškami, veže z kociek, domček čísla 5 a pravda alebo nepravda. Výzva: všetky náramky po poradí, bludisko súčtov a prečo sa 5 nedá rozdeliť napoly.", subor:"mat-rozklad-5.pdf"}
  ]},

{ id:"anj-classroom", datum:"2026-10-14", predmet:"ANJ", obr:"🚪", kod:"ANJ-RE-1", slovnik:"u1",
  nazov:"Touch the door! Slová v triede",
  uvod:"Door, window, chair, table, board. Dieťa si slová vypočuje a potom ich hľadá doma: rodič povie „Touch the door!“ a dieťa beží a dotkne sa dverí.",
  meta:["spolu s rodičom","5 minút","tablet so zvukom"],
  stdn:"ŠVP ANJ, cieľ pre 1. cyklus: „Rozumieť krátkym inštrukciám.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si, ako sa povie po anglicky.",
     slova:[["🚪","door"],["🪟","window"],["🪑","chair"],["🍽️","table"],["🖼️","board"]]},
    {typ:"spolu", text:"Hra „Touch the…“: rodič povie po anglicky, čoho sa má dieťa dotknúť (door, window, chair, table). Potom dieťa dáva pokyny rodičovi. Kto sa pomýli, urobí drep."}
  ]},

/* ---------- 5. – 9. 10. 2026 ---------- */
{ id:"sjl-a-ma", datum:"2026-10-07", predmet:"SJL", obr:"👩‍👧", kod:"SJL-RV-1",
  nazov:"Písmeno A a prvé slabiky: ma, má, mama",
  uvod:"Keď sa M a A spoja, vznikne slabika ma, a z dvoch slabík prvé slovo: mama. Dieťa prečíta slabiku nahlas a ťuknutím si skontroluje, či ju prečítalo dobre.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Elementárne čítanie: „čítanie slabík, slov, viet a krátkych textov s postupne sa zvyšujúcou náročnosťou“",
  bloky:[
    {typ:"pocuvanie", citanie:true, jazyk:"sk-SK", text:"Najprv prečítaj nahlas. Potom ťukni a skontroluj sa.",
     slova:[["","A"],["","ma"],["","má"],["","mama"],["","mám"],["","Mama má"]]},
    {typ:"spolu", text:"Slabikový vláčik: napíšte na dva papieriky M a A. Dieťa ich posúva k sebe a pritom ťahá hlásky „mmm… aaa“, až splynú do „ma“. Potom skúste „má“ s dlhým á."},
    {typ:"rozhovor", zacni:"„Aaa, ako u lekára! Na A sa začína aj ananás. Vieš ešte niečo na A?“",
     otazky:["Kde počuješ A v slove mama? Koľkokrát?","Znie rovnako ma a má?","Vymysli slovo, ktoré sa končí na A."],
     preteba:"Slabiku čítajte naraz a ťahavo („mmma“), nie „em-a“. Dlhé á sa v škole volá á s dĺžňom."},
    {typ:"tlac", urovne:3, text:"Mmm a aaa je ma: obťahovanie slabík, čo sa začína na ma, prečítaj a nakresli MAMA a MÁM. Výzva: škriatok poplietol písmená, koľko písmen a koľko slabík.", subor:"sjl-a-ma.pdf"}
  ]},

{ id:"mat-uberame", datum:"2026-10-21", predmet:"MAT", obr:"➖", kod:"MAT-CO-3",
  nazov:"Uberáme: koľko zostalo?",
  uvod:"Na stole sú štyri sušienky a dve zjeme. Koľko zostalo? Pri uberaní dieťa najprv počíta, čo bolo, potom čo zmizlo, a nakoniec to, čo zostalo.",
  meta:["spolu s rodičom","5 minút","fazuľky, hrnček"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"spolu", text:"Hra „Čo zmizlo pod hrnček“: dajte na stôl 3 až 5 fazuliek a spolu ich spočítajte. Dieťa zatvorí oči a vy niekoľko schováte pod hrnček. Koľko zostalo na stole? Koľko je pod hrnčekom? Potom sa vymeňte."},
    {typ:"rozhovor", zacni:"„Na strome boli tri vtáčiky a jeden odletel. Koľko ich tam ostalo?“",
     otazky:["Ako si to zistil? Ukážeš mi to na prstoch?","Čo by sa stalo, keby odleteli všetky?","Vymysli ty mne príbeh, v ktorom niečo ubudne."],
     preteba:"Pri uberaní sa dobre hodia skutočné veci, ktoré môžu naozaj zmiznúť. Príklad sa dá zapísať napríklad 4 − 2 = 2"},
    {typ:"tlac", urovne:3, text:"Uberanie: prečiarkni, čo zjedol ježko, vtáčiky odleteli, kocky a pravda alebo nepravda. Výzva: čo zmizlo, plus alebo mínus, chytáky a vláčik počítania.", subor:"mat-uberame.pdf"}
  ]},

{ id:"anj-please", datum:"2026-10-07", predmet:"ANJ", obr:"🙏", kod:"ANJ-IN-2", slovnik:"start",
  nazov:"Please, thank you! Hra na obchod",
  uvod:"„An apple, please.“ – „Here you are.“ – „Thank you!“ Zahrajte sa na obchod, v ktorom sa nakupuje len po anglicky a slušne.",
  meta:["spolu s rodičom","5 minút","ovocie alebo hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si zdvorilé slová po anglicky.",
     slova:[["🙏","please"],["😊","thank you"],["🤲","here you are"],["😔","sorry"],["👍","yes"],["👎","no"]]},
    {typ:"spolu", text:"Rozložte na stôl jablko, banán a hračky. Dieťa je predavač, vy nakupujete: „A banana, please.“ Dieťa podá vec a vy poďakujete „Thank you!“. Potom sa vymeňte."}
  ]},

/* ---------- 28. 9. – 2. 10. 2026 ---------- */
{ id:"sjl-tlieskame", datum:"2026-09-30", predmet:"SJL", obr:"👏", kod:"SJL-PP-2",
  nazov:"Vytlieskaj slovo: ma-ma, lo-pta, ba-na-na",
  uvod:"„Ba – na – na: tlesk, tlesk, tlesk. Koľko tlesknutí má slovo banán?“ Dieťa delí slová na slabiky tlieskaním a zisťuje, ktoré slovo je dlhšie.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Koľkokrát tlesneš pri slove mama?", odpoved:"Dvakrát: ma – ma"},
    {typ:"hadanka", text:"Koľkokrát tlesneš pri slove čokoláda?", odpoved:"Štyrikrát: čo – ko – lá – da 🍫"},
    {typ:"hadanka", text:"Ktoré slovo je dlhšie: pes, alebo papagáj?", odpoved:"Papagáj: pa – pa – gáj má tri slabiky, pes len jednu"},
    {typ:"spolu", text:"Cestou zo školy vytlieskavajte alebo vyskakujte mená ľudí v rodine a veci, ktoré vidíte. Kto nájde najdlhšie slovo?"},
    {typ:"tlac", urovne:3, text:"Oblúčiky pod obrázky, hra na robota, triedenie podľa počtu slabík a pokusné čítanie MA-MA, SO-VA. Výzva: slabikové schody a prečo má malá rybička dlhšie slovo.", subor:"sjl-tlieskame.pdf"}
  ]},

{ id:"mat-pridavame", datum:"2026-10-14", predmet:"MAT", obr:"➕", kod:"MAT-CO-3",
  nazov:"Pridávame: koľko je spolu?",
  uvod:"Na jednom tanieri sú dve jahody, na druhom jedna. Koľko je spolu? Dieťa počíta jahody na tablete na úrovni Ľahšie, kde súčet nepresiahne štyri.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie pojmov sčítanec, súčet, menšenec, menšiteľ, rozdiel“",
  bloky:[
    {typ:"aktivita", text:"Koľko jahôd je spolu?",
     hra:{druh:"sucet", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:4}},
    {typ:"rozhovor", zacni:"„Na lavičke sedeli dve deti a prišlo ešte jedno. Koľko ich sedí teraz?“",
     otazky:["Ako si to spočítal?","Koľko by ich bolo, keby prišli ešte dvaja?","Vymysli príbeh s pridávaním ty mne."],
     preteba:"Pridávanie je v škole začiatok sčítania. Nevadí, ak dieťa ráta všetko znova od jedna."},
    {typ:"tlac", urovne:3, text:"Pridávanie do 4: obťahovanie 1, 2, 3 a plus, jahody na tanieroch, veže z kociek a príbehy. Výzva: koľko treba pridať, domino so 4 bodkami a objav, že 1 + 3 je to isté ako 3 + 1.", subor:"mat-pridavame.pdf"}
  ]},

{ id:"anj-feelings", datum:"2026-09-30", predmet:"ANJ", obr:"😀", kod:"ANJ-PR-2",
  nazov:"How are you? I'm happy!",
  uvod:"„How are you?“ – „I'm happy!“ Dieťa sa naučí povedať, ako sa cíti: happy, sad, tired, hungry. Ťuknutím si slová vypočuje a potom ich ukazuje tvárou.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na tvár a vypočuj si, ako sa to povie po anglicky.",
     slova:[["😀","I'm happy"],["😢","I'm sad"],["😴","I'm tired"],["😋","I'm hungry"]]},
    {typ:"spolu", text:"Hra na tváre: rodič povie „Show me happy!“ a dieťa sa usmeje, pri „sad“ sa zamračí. Potom dieťa ukáže tvár a rodič háda po anglicky."}
  ]},

/* ---------- 21. – 25. 9. 2026 ---------- */
{ id:"sjl-rymy", datum:"2026-09-23", predmet:"SJL", obr:"🐱", kod:"SJL-PP-2",
  nazov:"Rýmy: mačka – kačka, myš – ...?",
  uvod:"„Mačka a kačka znejú na konci rovnako. Čo sa rýmuje so slovom les?“ Pri rýmoch sa dieťa učí počúvať koniec slova.",
  meta:["spolu s rodičom","3 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Čo sa rýmuje so slovom les? Štekne a vrtí chvostom.", odpoved:"Pes 🐶"},
    {typ:"hadanka", text:"Čo sa rýmuje so slovom ruka? Je biela a pečie sa z nej chlieb.", odpoved:"Múka"},
    {typ:"hadanka", text:"Čo sa rýmuje so slovom domček? Cinká na bicykli.", odpoved:"Zvonček 🔔"},
    {typ:"rozhovor", zacni:"„Mačka, kačka, ... vymyslíš ešte jedno slovo, ktoré tak znie?“",
     otazky:["Rýmuje sa auto a lopta?","Vymysli rým na slovo myš.","Povieš mi básničku, ktorú poznáš zo školy?"],
     preteba:"Ak dieťa vymyslí slovo, ktoré neexistuje (napríklad „tačka“), je to v poriadku. Dôležité je, že počuje rovnaký koniec."},
    {typ:"tlac", urovne:3, text:"Spoj dvojice, ktoré sa rýmujú, čo sa nerýmuje, básničky bez posledného slova a hra na robota. Výzva: všetky rýmy na mak a čarovanie s prvou hláskou.", subor:"sjl-rymy.pdf"}
  ]},

{ id:"mat-4-5", datum:"2026-09-23", predmet:"MAT", obr:"✋", kod:"MAT-CO-1",
  nazov:"Čísla 4 a 5: kolesá a prsty",
  uvod:"Auto má štyri kolesá, ruka päť prstov. Dieťa hľadá veci, ktorých je štyri alebo päť, a počíta ich po jednej s ukazovaním prstom.",
  meta:["spolu s rodičom","5 minút","doma alebo vonku"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko kolies má auto?", odpoved:"Štyri 🚗"},
    {typ:"hadanka", text:"Koľko prstov máš na jednej ruke?", odpoved:"Päť ✋"},
    {typ:"hadanka", text:"Koľko nôh má stolička?", odpoved:"Väčšinou štyri 🪑"},
    {typ:"spolu", text:"Hľadajte spolu doma štvorice a pätice: 4 nohy stola, 5 lyžičiek v zásuvke, 4 rohy na okne. Za každú nájdenú vec dá dieťa fazuľku do misky. Koľko ich máte na konci?"},
    {typ:"tlac", urovne:3, text:"Štyri a päť: kocka, prsty, obkreslená ruka, veža z kociek a zvieratká so štyrmi nohami. Výzva: chyták s piatimi, prečo vidíme len dve kolesá a náramky s piatimi korálkami.", subor:"mat-4-5.pdf"}
  ]},

{ id:"anj-yes-no", datum:"2026-09-23", predmet:"ANJ", obr:"👍", kod:"ANJ-IN-2",
  nazov:"Yes or no? Is it a ball?",
  uvod:"Rodič ukáže vec a spýta sa po anglicky, napríklad „Is it a ball?“. Dieťa odpovie „Yes!“ alebo „No!“ a kývne alebo pokrúti hlavou.",
  meta:["spolu s rodičom","3 minúty","hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si slová po anglicky.",
     slova:[["👍","yes"],["👎","no"],["⚽","ball"],["🧸","teddy"],["🚗","car"]]},
    {typ:"hadanka", text:"Is it a ball? 🧸", napoveda:"Je to lopta?", odpoved:"No! It's a teddy – nie, je to macko"},
    {typ:"spolu", text:"Ukazujte hračky a pýtajte sa „Is it a car?“. Občas sa schválne pomýľte, deti to milujú. Potom sa pýta dieťa a odpovedáte vy."}
  ]},

/* ---------- 14. – 18. 9. 2026 ---------- */
{ id:"sjl-s-zaciatok", datum:"2026-09-16", predmet:"SJL", obr:"☀️", kod:"SJL-PP-2",
  nazov:"Prvá hláska: čo sa začína na S? Sss ako had",
  uvod:"Dieťa ťuká na obrázky, ktorých názov sa začína hláskou S, napríklad slon alebo sova. Každý obrázok sa po ťuknutí ozve, takže dieťa počuje, či má pravdu.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"aktivita", text:"Ťukni na obrázky, ktoré sa začínajú na S. Keď ťukneš, obrázok sa ozve.",
     hra:{druh:"vyber", spravne:"S", polozky:[["☀️","slnko"],["🐘","slon"],["🍎","jablko"],["🦉","sova"],["🐶","pes"],["🧀","syr"],["🐟","ryba"],["🛷","sánky"]]}},
    {typ:"rozhovor", zacni:"„Sss, sss… kto takto syčí? Had! A na S sa začína aj slnko.“",
     otazky:["Čo okolo nás sa začína na S?","Počuješ S na začiatku alebo na konci slova pes?","Aká je prvá hláska v tvojom mene?"],
     preteba:"V prvých týždňoch sa deti učia počuť prvú hlásku slova. Písmeno ešte netreba poznať, stačí počuť zvuk."},
    {typ:"tlac", urovne:3, text:"Čo sa začína na sss, hadík a ulita na obťahovanie, hľadanie písmena S, sss alebo mmm. Výzva: sss na začiatku či na konci a hadia minúta.", subor:"sjl-s-zaciatok.pdf"}
  ]},

{ id:"mat-1-2-3", datum:"2026-09-16", predmet:"MAT", obr:"🐥", kod:"MAT-CO-1",
  nazov:"Jeden, dva, tri: koľko ich je?",
  uvod:"Jeden nos, dve oči, tri kolieska na trojkolke. Dieťa počíta malé skupinky vecí a ukazuje počet na prstoch. Pri malých počtoch sa časom naučí vidieť ich naraz.",
  meta:["spolu s rodičom","5 minút","drobnosti, lyžičky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „porozumenie a modelovanie čísel ako počtu prvkov množiny, ako poradie, ako predchodcu alebo nasledovníka“",
  bloky:[
    {typ:"hadanka", text:"Koľko nosov máš?", odpoved:"Jeden 👃"},
    {typ:"hadanka", text:"Koľko uší má zajačik?", odpoved:"Dve 🐰"},
    {typ:"hadanka", text:"Koľko kolies má trojkolka?", odpoved:"Tri – už to hovorí aj jej meno"},
    {typ:"spolu", text:"Hra „Blesk“: na chvíľu ukážte dlaň s jedným, dvoma alebo troma gombíkmi a zatvorte ju. Dieťa povie, koľko ich videlo, a ukáže to na prstoch."},
    {typ:"tlac", urovne:3, text:"Jeden, dva, tri: kocky, vyfarbovanie, čiarky a dvojice. Výzva: presne tri v rôznych podobách, uši a nohy, tvar s tromi rohmi a čo nepatrí.", subor:"mat-1-2-3.pdf"}
  ]},

{ id:"anj-toys", datum:"2026-09-16", predmet:"ANJ", obr:"🧸", kod:"ANJ-RE-2",
  nazov:"Toys: ball, doll, car, teddy",
  uvod:"Štyri hračky po anglicky: ball, doll, car, teddy. Dieťa si ich vypočuje a potom podáva hračky, ktoré rodič pomenuje po anglicky.",
  meta:["dieťa samo aj s rodičom","3 minúty","tablet so zvukom, hračky"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na hračku a vypočuj si, ako sa povie po anglicky.",
     slova:[["⚽","ball"],["🪆","doll"],["🚗","car"],["🧸","teddy"],["🪁","kite"]]},
    {typ:"spolu", text:"Rozložte hračky na koberec. Rodič povie „Give me the car, please“ a dieťa ju podá. Keď to ide, môžete pridať „Where is the teddy?“."}
  ]},

/* ---------- 7. – 11. 9. 2026 ---------- */
{ id:"sjl-i", datum:"2026-09-09", predmet:"SJL", obr:"🔤", kod:"SJL-PP-2",
  nazov:"Hádanky na hlásku I",
  uvod:"„Je tenká a ostrá, má očko, ale nevidí. Čo je to?“",
  meta:["spolu s rodičom","2 minúty","bez pomôcok"],
  stdn:"ŠVP SJL, Písaná produkcia: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"hadanka", text:"Je tenká a ostrá, má očko, ale nevidí. Čo je to?", odpoved:"Ihla"},
    {typ:"hadanka", text:"Domček zo snehu a ľadu, bývajú v ňom ľudia na severe. Čo je to?", odpoved:"Iglu"},
    {typ:"hadanka", text:"Je malá a horúca, vyskočí z ohňa a hneď zhasne. Čo je to?", odpoved:"Iskra"},
    {typ:"rozhovor", zacni:"„Ja viem jedno slovo na I: ihrisko. Poznáš ešte iné?“",
     otazky:["Nájdeš slovo, kde je I na začiatku?","Je I aj v slove lipa? Kde?","Vymysli hádanku ty mne."],
     preteba:"V septembri ide len o hlásku, ktorú počujeme. Písmeno I deti ešte nemusia poznať. Nič neopravuj, len zopakuj slovo správne."},
    {typ:"tlac", urovne:3, text:"Hádanky, čo patrí k sebe, cestičky na uvoľnenie ruky, prvá hláska a koľko slov má veta. Výzva: i na konci slova a slovný vláčik.", subor:"sjl-i.pdf"}
  ]},

{ id:"mat-najvacsi", datum:"2026-09-09", predmet:"MAT", obr:"☕", kod:"MAT-CO-2",
  nazov:"Najväčší a najmenší: zoraď hrnčeky",
  uvod:"Dieťa zoradí hrnčeky, topánky alebo plyšáky od najmenšieho po najväčší. Pritom používa slová väčší, menší, najväčší a najmenší.",
  meta:["spolu s rodičom","5 minút","hrnčeky, topánky, hračky"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"spolu", text:"Postavte na stôl štyri rôzne hrnčeky alebo topánky celej rodiny. Dieťa ich zoradí od najmenšej po najväčšiu. Potom jednu vec schovajte a dieťa uhádne, ktorá chýba a kam patrila."},
    {typ:"rozhovor", zacni:"„Čia topánka je najväčšia? A čia najmenšia?“",
     otazky:["Ktorá vec je väčšia ako tvoja topánka?","Je niečo, čo je väčšie ako ocko?","Ako zistíš, ktorá ceruzka je najdlhšia?"],
     preteba:"Pri porovnávaní je dobré postaviť veci vedľa seba na jednu čiaru. Slovo „najväčší“ patrí vždy k celej skupine."},
    {typ:"tlac", urovne:3, text:"Najväčší a najmenší: lopty, domy, misky pre tri macky, pastelky a snehuliak. Výzva: pastelky, ktoré nezačínajú na jednom mieste, a prečo je macko raz veľký a raz malý.", subor:"mat-najvacsi.pdf"}
  ]},

{ id:"anj-name", datum:"2026-09-09", predmet:"ANJ", obr:"🏷️", kod:"ANJ-IN-1", slovnik:"start",
  nazov:"What's your name? My name is…",
  uvod:"„Hello! What's your name?“ – „My name is Bobo.“ Plyšák sa predstaví po anglicky a pýta sa dieťaťa na meno. Potom sa predstavia všetky hračky.",
  meta:["spolu s rodičom","3 minúty","plyšák alebo bábka"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Porozumieť krátkym, veľmi jednoduchým otázkam a vetám za predpokladu, že sú povedané pomaly a zreteľne a sú sprevádzané vizuálnymi prostriedkami alebo gestami.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni a vypočuj si otázku a odpoveď.",
     slova:[["❓","What's your name?"],["🙋","My name is Bobo"],["👋","Hello"],["😊","Nice to meet you"]]},
    {typ:"spolu", text:"Plyšák (napríklad medvedík Bobo) sa predstaví: „Hello, my name is Bobo. What's your name?“ Dieťa odpovie celou vetou. Potom dieťa vedie rozhovor za plyšáka a vy odpovedáte."}
  ]},

/* ---------- 2. – 4. 9. 2026 (začiatok školského roka) ---------- */
{ id:"sjl-zvuky", datum:"2026-09-02", predmet:"SJL", obr:"👂", kod:"SJL-PP-2",
  nazov:"Čo to šuchoce? Hra na zvuky",
  uvod:"Dieťa zavrie oči a háda, čo počuje: zvonenie kľúčov, šuchot papiera, kvapkanie vody. Na začiatku prvej triedy sa deti učia pozorne počúvať, z toho neskôr vyrastie počúvanie hlások.",
  meta:["spolu s rodičom","5 minút","kľúče, papier, lyžička, pohár"],
  stdn:"ŠVP SJL, Elementárne čítanie: „sluchové identifikovanie a rozlišovanie zvukov, slov, slabík, hlások“",
  bloky:[
    {typ:"spolu", text:"Dieťa zavrie oči. Vy urobíte zvuk: zacinkáte kľúčmi, pokrčíte papier, ťuknete lyžičkou o pohár, zatlieskate. Dieťa háda, čo to bolo. Potom robí zvuky dieťa a hádate vy."},
    {typ:"rozhovor", zacni:"„Pst, buďme na chvíľu úplne ticho. Čo všetko počuješ?“",
     otazky:["Ktorý zvuk bol najtichší a ktorý najhlasnejší?","Aký zvuk robí had? A včela?","Počuješ rozdiel medzi „mak“ a „pak“?"],
     preteba:"Táto hra pripravuje na čítanie: kto vie dobre počúvať zvuky, ľahšie potom počuje hlásky v slovách."},
    {typ:"tlac", urovne:3, text:"Zvieratká a ich zvuky, čo je hlasnejšie, rovnaký obrázok, tlieskanie a rozdiely. Výzva: zvuková pamäť a od najtichšieho po najhlasnejšie.", subor:"sjl-zvuky.pdf"}
  ]},

{ id:"mat-viac-menej", datum:"2026-09-02", predmet:"MAT", obr:"🍪", kod:"MAT-CO-2",
  nazov:"Kde je viac? Porovnávame sušienky",
  uvod:"Na dvoch tanieroch sú sušienky. Dieťa porovná, kde je viac, a vyberie znak. Ak znaky ešte nepozná, stačí, keď povie viac, menej alebo rovnako, a znak mu ukážete vy.",
  meta:["dieťa samo","2 minúty","tablet so zvukom"],
  stdn:"ŠVP MAT, Čísla a operácie s číslami: „aplikovanie metód porovnávania – väčší, menší, rovný, najväčší, najmenší“",
  bloky:[
    {typ:"aktivita", text:"Porovnaj sušienky na tanieroch.",
     hra:{druh:"porovnaj", urovne:[["●","Ľahšie"],["●●","Bežné"],["●●●","Výzva"]], predvolena:0, kol:4}},
    {typ:"spolu", text:"Prestierame: dieťa dá ku každému tanieru jednu lyžičku. Zostali lyžičky navyše, alebo nejaká chýba? Takto sa dá porovnať aj bez počítania, len priraďovaním."},
    {typ:"tlac", urovne:3, text:"Kde je viac, menej a rovnako, bez počítania: priraďovanie zajkov a mrkiev, prestieranie, hore a dole. Výzva: chyták s veľkými a malými balónmi a tretí spôsob, ako urobiť rovnako.", subor:"mat-viac-menej.pdf"}
  ]},

{ id:"anj-hello", datum:"2026-09-02", predmet:"ANJ", obr:"👋", kod:"ANJ-IN-1", slovnik:"start",
  nazov:"Hello! Goodbye! Prvé anglické slová",
  uvod:"Hello, goodbye, good morning, good night. Dieťa si pozdravy vypočuje a celý deň ich môže používať: ráno „Good morning!“, večer „Good night!“.",
  meta:["dieťa samo aj s rodičom","2 minúty","tablet so zvukom"],
  stdn:"ŠVP ANJ, Počúvanie s porozumením: „Rozoznať bežné, známe slová za predpokladu, že sú vyslovené zreteľne a pomaly v známom kontexte.“",
  bloky:[
    {typ:"pocuvanie", text:"Ťukni na obrázok a vypočuj si pozdrav po anglicky.",
     slova:[["👋","hello"],["🌅","good morning"],["🌙","good night"],["🚪","goodbye"]]},
    {typ:"spolu", text:"Celý deň sa zdravte po anglicky: pri raňajkách „Good morning!“, pri odchode „Goodbye!“, pred spaním „Good night!“. Kto si spomenie prvý, má bod."}
  ]}

];
