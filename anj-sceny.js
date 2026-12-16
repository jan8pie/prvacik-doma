/* Ťukaj a povedz (ANJ) – dáta miestností. Nová miestnosť = nový záznam tu + jej kresba v tukaj-kresby.js (MIESTNOSTI, IKONY).
   Pravidlá viet: vlastné vety (nie text učebnice), bez citosloviec (hlas ich hláskuje), krátke a použiteľné doma.
   V texte: {vec} = anglický názov veci, {a_vec} = s členom (a ball), {farba}, {A_farba} = „A red“ / „An orange“, {a_farba} = „a red“ / „an orange“.
   kto: "hlavny" = kamarát, ktorého si dieťa vybralo (s ním opakuje), "druhy" = druhá postava, "bot" = robotík.
   rola: od 3. kola na tej istej veci veta najprv stíchne (bublina s otáznikom), dieťa ju skúsi povedať samo.
   poza: ukazuje / pyta / podava / mava; akcia: zvyrazni / podaj / vrat.
   druh: "skumaj" = ťuky na vec idú v pevnom poradí krokov; "otazky" = kamarát sa pýta (bublina s reproduktorom), dieťa ťukne na správnu vec.
   pokyn_sk = slovenská veta pri prvom vstupe do miestnosti ({s_kym} = „s Emou“ / „s Benom“).
   bot_poz = kde stojí robotík Bot (x, y, mierka). riekanka: id veci, ktorá pri riekanke zmení farbu; tanec: len tanec.
   Zvieratá (od 16. 12.): vec môže mať vlastné farby (farby:["brown","white"], len prirodzené), zrkadlo:true = otočená doľava.
   {a_iny} = iné zviera z tej istej miestnosti s členom (Bot sa šibalsky pomýli), {fv} / {a_fv} = farba + vec, ale farba len vtedy,
   keď je v miestnosti viac vecí toho druhu (Where is the pig? / Where is the brown dog?). pocitaj:"kura" = Bot ráta kuriatka (7 – 9),
   {Pocet} / {pocet} = koľko ich je (Eight / eight). rola_od = od ktorého kola na tej istej veci nechá kamarát odpoveď najprv na dieťa. */
/* farby zvierat na farme (prirodzené); white a black majú v bublinách obrys, aby boli čitateľné */
var FARBY_FARMA = [
  {en:"white",  hex:"#F4F4F0"},
  {en:"black",  hex:"#3A3842"},
  {en:"brown",  hex:"#9A6234"},
  {en:"grey",   hex:"#9AA1AA"},
  {en:"pink",   hex:"#F4A6B8"},
  {en:"yellow", hex:"#F6C21C"},
  {en:"orange", hex:"#F28C1E"},
  {en:"red",    hex:"#E53935"},
  {en:"blue",   hex:"#2F6FDE"},
  {en:"green",  hex:"#3DAA4E"}
];
window.ANJ_SCENY = {
  /* poradie miestností zľava doprava (tak sú vedľa seba a tak kráčajú postavy) */
  poradie: ["izba", "trieda", "farma", "luka"],
  /* lišta nad scénou: skupiny miestností podľa lekcie (popis je pre rodiča, deťom stačia obrázky) */
  skupiny: [
    {nazov: "Lekcia 1 – 2", miestnosti: ["izba", "trieda"]},
    {nazov: "Lekcia 3 · Farma", miestnosti: ["farma", "luka"]}
  ],

  izba: {
    nazov: "Detská izba", kratko: "Izba",
    druh: "skumaj",
    lekcie: "Beehive U1 + U2 (školské veci, farby)",
    pokyn_sk: "Ťukaj na veci a opakuj {s_kym}.",
    pokyn: "Ťukni na vec v izbe alebo na robotíka.",
    bot_poz: [640, 548, 1.15],
    farby: [
      {en:"red",    hex:"#E53935"},
      {en:"blue",   hex:"#2F6FDE"},
      {en:"green",  hex:"#3DAA4E"},
      {en:"yellow", hex:"#F6C21C"},
      {en:"orange", hex:"#F28C1E"},
      {en:"purple", hex:"#8E5BD1"}
    ],
    /* x, y = stred veci v scéne 1200 × 700; s = mierka kresby */
    veci: [
      {id:"chair",  en:"chair",  kresba:"stolicka", x:372, y:548, s:1.25},
      {id:"ball",   en:"ball",   kresba:"lopta",    x:560, y:622, s:1.0},
      {id:"bag",    en:"bag",    kresba:"taska",    x:810, y:600, s:1.05},
      {id:"book",   en:"book",   kresba:"kniha",    x:578, y:338, s:0.95},
      {id:"pencil", en:"pencil", kresba:"ceruzka",  x:690, y:372, s:0.92},
      {id:"crayon", en:"crayon", kresba:"pastelka", x:812, y:362, s:0.95}
    ],
    /* Ťuky na tú istú vec idú vždy v tomto poradí, potom znova od 1 (a vec zmení farbu).
       Krok 2 stavia na kroku 1: It's a book. → It's a blue book. (pribudne len farba). */
    kroky: [
      [ {kto:"hlavny", en:"It's {a_vec}.", poza:"ukazuje"} ],
      [ {kto:"hlavny", en:"It's {a_farba} {vec}.", poza:"ukazuje", akcia:"zvyrazni"} ],
      [ {kto:"druhy",  en:"What colour is it?", poza:"pyta"},
        {kto:"hlavny", en:"It's {farba}.", poza:"ukazuje", akcia:"zvyrazni", rola:true} ],
      [ {kto:"druhy",  en:"{A_farba} {vec}, please.", poza:"pyta"},
        {kto:"hlavny", en:"Here you are.", poza:"podava", akcia:"podaj"},
        {kto:"druhy",  en:"Thanks!", poza:"mava", akcia:"vrat"} ]
    ],
    /* Robotík Bot: 1. ťuk predstavenie, 2. ťuk krátka riekanka v rytme (kniha pri nej mení farbu). */
    bot: [
      [ {kto:"bot",    en:"Hello! I'm Bot. I'm a robot."},
        {kto:"hlavny", en:"Hello, Bot!", poza:"mava"} ],
      [ {kto:"bot",    en:"Look, look, a {farba} book!", riekanka:"book"},
        {kto:"bot",    en:"Look, look, a {farba} book!", riekanka:"book"},
        {kto:"hlavny", en:"Look, look, a {farba} book!", riekanka:"book"} ]
    ]
  },

  trieda: {
    nazov: "Trieda", kratko: "Trieda",
    druh: "otazky",
    lekcie: "Beehive U1 + U2 (školské veci, farby): počúvanie s porozumením",
    pokyn_sk: "Počúvaj otázku a ťukni na správnu vec.",
    pokyn: "Počúvaj otázku a ťukni na správnu vec. Reproduktor ju prečíta znova.",
    bot_poz: [112, 162, 0.95],   /* na parapete okna */
    farby: [
      {en:"red",    hex:"#E53935"},
      {en:"blue",   hex:"#2F6FDE"},
      {en:"green",  hex:"#3DAA4E"},
      {en:"yellow", hex:"#F6C21C"},
      {en:"orange", hex:"#F28C1E"},
      {en:"purple", hex:"#8E5BD1"}
    ],
    /* Veci rovnakého druhu (en) majú v každom kole rôzne farby, takže dieťa musí počuť farbu aj vec. */
    veci: [
      {id:"book1",   en:"book",   kresba:"kniha",    x:352, y:256, s:0.64},
      {id:"book2",   en:"book",   kresba:"kniha",    x:422, y:256, s:0.64},
      {id:"book3",   en:"book",   kresba:"kniha",    x:492, y:256, s:0.64},
      {id:"pencil1", en:"pencil", kresba:"ceruzka",  x:634, y:388, s:0.68},
      {id:"pencil2", en:"pencil", kresba:"ceruzka",  x:742, y:388, s:0.68},
      {id:"pencil3", en:"pencil", kresba:"ceruzka",  x:850, y:388, s:0.68},
      {id:"chair1",  en:"chair",  kresba:"stolicka", x:664, y:598, s:0.9},
      {id:"chair2",  en:"chair",  kresba:"stolicka", x:830, y:598, s:0.9},
      {id:"bag1",    en:"bag",    kresba:"taska",    x:378, y:622, s:0.8},
      {id:"bag2",    en:"bag",    kresba:"taska",    x:520, y:632, s:0.8}
    ],
    /* Otázky: pýta sa druhá postava, dieťa odpovedá ťukom a kamarát povie odpoveď (dieťa ju môže zopakovať).
       kolo = počet otázok v jednom kole, potom krátka oslava a tlačidlo na nové kolo (bez bodov). */
    otazky: {
      kolo: 6,
      kto: "druhy",
      vzory: [
        {en:"Show me the {farba} {vec}.",
         spravne:[ {kto:"hlavny", en:"It's {a_farba} {vec}.", poza:"ukazuje"} ]},
        {en:"Where is the {farba} {vec}?",
         spravne:[ {kto:"hlavny", en:"Here it is!", poza:"ukazuje"},
                   {kto:"druhy",  en:"Thank you!", poza:"mava"} ]}
      ],
      /* zlý ťuk: vec zatrasie, kamarát povie, čo to je; po druhom omyle sa správna vec jemne rozžiari */
      zle: [ {kto:"hlavny", en:"It's {a_farba} {vec}.", poza:"ukazuje"} ],
      koniec: [ {kto:"bot", en:"Well done!"},
                {kto:"hlavny", en:"Well done!", poza:"mava"} ]
    },
    /* Bot v triede: riekanka s číslami 1 – 3 (U1), všetci pri nej tancujú (farby vecí sa nemenia, aby otázky sedeli) */
    bot: [
      [ {kto:"bot",    en:"One, two, three. Look at me!", tanec:true},
        {kto:"hlavny", en:"One, two, three. Look at me!", tanec:true} ]
    ]
  },
  /* ---------------- Lekcia 3: zvieratá na farme (Beehive U3) ----------------
     Farma = najprv spoznať a opakovať (ťuky na zviera), Lúka = potom počúvať otázky a nájsť zviera.
     Farby zvierat sú len prirodzené (opakujú farby z lekcie 2: a brown horse, a white sheep, a pink pig). */
  farma: {
    nazov: "Farma", kratko: "Farma",
    druh: "skumaj",
    lekcie: "Beehive U3 (zvieratá na farme, čísla 7 – 9, opakovanie farieb)",
    pokyn_sk: "Ťukaj na zvieratká a opakuj {s_kym}.",
    pokyn: "Ťukni na zvieratko, traktor alebo na robotíka (ráta kuriatka).",
    bot_poz: [128, 128, 1],     /* na balíkoch sena */
    rola_od: 1,
    farby: FARBY_FARMA,
    veci: [
      {id:"horse",   en:"horse",   kresba:"kon",     x:420, y:436, s:.82, farby:["brown","white","black","grey"]},
      {id:"cow",     en:"cow",     kresba:"krava",   x:650, y:440, s:.8,  farby:["black","brown","white"]},
      {id:"goat",    en:"goat",    kresba:"koza",    x:870, y:438, s:.8,  farby:["white","brown","grey"]},
      {id:"sheep",   en:"sheep",   kresba:"ovca",    x:370, y:532, s:.8,  farby:["white","grey","black"]},
      {id:"pig",     en:"pig",     kresba:"prasa",   x:570, y:536, s:.8,  farby:["pink"]},
      {id:"dog",     en:"dog",     kresba:"pes",     x:764, y:530, s:.82, farby:["brown","black","white","grey"]},
      {id:"hen",     en:"hen",     kresba:"sliepka", x:410, y:614, s:.86, farby:["brown","white","black"]},
      {id:"duck",    en:"duck",    kresba:"kacica",  x:596, y:618, s:.86, farby:["white","yellow","brown"]},
      {id:"rabbit",  en:"rabbit",  kresba:"zajac",   x:826, y:612, s:.82, farby:["white","grey","brown"]},
      {id:"cat",     en:"cat",     kresba:"macka",   x:870, y:250, s:.74, farby:["black","white","grey","orange"]},
      {id:"bird",    en:"bird",    kresba:"vtak",    x:640, y:92,  s:.74, farby:["blue","red","yellow","green"]},
      {id:"tractor", en:"tractor", kresba:"traktor", x:388, y:336, s:.6,  farby:["red","green","blue","yellow"]}
    ],
    /* Ťuky na to isté zviera: It's a cow. → It's a black cow. → What is it? It's a cow. → Bot sa pomýli: Is it a horse? No! It's a cow. */
    kroky: [
      [ {kto:"hlavny", en:"It's {a_vec}.", poza:"ukazuje"} ],
      [ {kto:"hlavny", en:"It's {a_farba} {vec}.", poza:"ukazuje", akcia:"zvyrazni"} ],
      [ {kto:"druhy",  en:"What is it?", poza:"pyta"},
        {kto:"hlavny", en:"It's {a_vec}.", poza:"ukazuje", akcia:"zvyrazni", rola:true} ],
      [ {kto:"bot",    en:"Is it {a_iny}?"},
        {kto:"hlavny", en:"No! It's {a_vec}.", poza:"ukazuje", rola:true} ]
    ],
    /* Bot ráta kuriatka pred stodolou (zakaždým je ich 7, 8 alebo 9), potom otázka How many? */
    bot: [
      [ {kto:"bot",    en:"Let's count the chicks!"},
        {kto:"bot",    pocitaj:"kura"},
        {kto:"druhy",  en:"How many chicks?", poza:"pyta"},
        {kto:"hlavny", en:"{Pocet} chicks!", poza:"ukazuje", rola:true} ]
    ]
  },

  luka: {
    nazov: "Lúka", kratko: "Lúka",
    druh: "otazky",
    lekcie: "Beehive U3 (zvieratá na farme): počúvanie s porozumením",
    pokyn_sk: "Počúvaj otázku a ťukni na správne zvieratko.",
    pokyn: "Počúvaj otázku a ťukni na správne zvieratko. Reproduktor ju prečíta znova.",
    bot_poz: [990, 196, .9],    /* na plote */
    farby: FARBY_FARMA,
    /* Psy, mačky a kačice sú dve, takže pri nich treba počuť aj farbu (Where is the black cat?). Ostatné sú po jednom. */
    veci: [
      {id:"bird",    en:"bird",   kresba:"vtak",    x:226, y:128,  s:.66, farby:["blue","red","yellow"]},
      {id:"horse",   en:"horse",  kresba:"kon",     x:476, y:300, s:.64, farby:["brown","white","black","grey"]},
      {id:"cow",     en:"cow",    kresba:"krava",   x:692, y:306, s:.64, farby:["black","brown","white"]},
      {id:"goat",    en:"goat",   kresba:"koza",    x:880, y:304, s:.62, farby:["white","brown","grey"], zrkadlo:true},
      {id:"dog1",    en:"dog",    kresba:"pes",     x:390, y:418, s:.64, farby:["brown","black","white","grey"]},
      {id:"sheep",   en:"sheep",  kresba:"ovca",    x:576, y:420, s:.64, farby:["white","grey","black"]},
      {id:"dog2",    en:"dog",    kresba:"pes",     x:760, y:418, s:.64, farby:["brown","black","white","grey"], zrkadlo:true},
      {id:"cat1",    en:"cat",    kresba:"macka",   x:870, y:424, s:.62, farby:["black","white","grey","orange"], zrkadlo:true},
      {id:"pig",     en:"pig",    kresba:"prasa",   x:404, y:528, s:.64, farby:["pink"]},
      {id:"hen",     en:"hen",    kresba:"sliepka", x:576, y:524, s:.68, farby:["brown","white","black"]},
      {id:"cat2",    en:"cat",    kresba:"macka",   x:760, y:530, s:.62, farby:["black","white","grey","orange"]},
      {id:"rabbit",  en:"rabbit", kresba:"zajac",   x:420, y:636, s:.66, farby:["white","grey","brown"]},
      {id:"duck1",   en:"duck",   kresba:"kacica",  x:660, y:606, s:.6,  farby:["white","yellow","brown"]},
      {id:"duck2",   en:"duck",   kresba:"kacica",  x:800, y:614, s:.6,  farby:["white","yellow","brown"], zrkadlo:true}
    ],
    otazky: {
      kolo: 6,
      kto: "druhy",
      vzory: [
        {en:"Where is the {fv}?",
         spravne:[ {kto:"hlavny", en:"Here it is!", poza:"ukazuje"},
                   {kto:"druhy",  en:"Thank you!", poza:"mava"} ]},
        {en:"Show me the {fv}.",
         spravne:[ {kto:"hlavny", en:"It's {a_fv}.", poza:"ukazuje"} ]},
        {en:"Can you find the {fv}?",
         spravne:[ {kto:"hlavny", en:"Yes! Here it is.", poza:"ukazuje"} ]}
      ],
      zle: [ {kto:"hlavny", en:"It's {a_fv}.", poza:"ukazuje"} ],
      koniec: [ {kto:"bot", en:"Well done!"},
                {kto:"hlavny", en:"Well done!", poza:"mava"} ]
    },
    /* Bot na lúke: krátka riekanka so slovami z lekcie, všetci tancujú */
    bot: [
      [ {kto:"bot",    en:"Cows and horses, sheep and hens.", tanec:true},
        {kto:"hlavny", en:"Cows and horses, sheep and hens.", tanec:true},
        {kto:"bot",    en:"I like animals. They're my friends!", tanec:true},
        {kto:"hlavny", en:"I like animals. They're my friends!", tanec:true} ]
    ]
  }
};
