/* Ťukaj a povedz (ANJ) – dáta miestností. Nová miestnosť = nový záznam tu + jej kresba v tukaj-kresby.js (MIESTNOSTI, IKONY).
   Pravidlá viet: vlastné vety (nie text učebnice), bez citosloviec (hlas ich hláskuje), krátke a použiteľné doma.
   V texte: {vec} = anglický názov veci, {a_vec} = s členom (a ball), {farba}, {A_farba} = „A red“ / „An orange“, {a_farba} = „a red“ / „an orange“.
   kto: "hlavny" = kamarát, ktorého si dieťa vybralo (s ním opakuje), "druhy" = druhá postava, "bot" = robotík.
   rola: od 3. kola na tej istej veci veta najprv stíchne (bublina s otáznikom), dieťa ju skúsi povedať samo.
   poza: ukazuje / pyta / podava / mava; akcia: zvyrazni / podaj / vrat.
   druh: "skumaj" = ťuky na vec idú v pevnom poradí krokov; "otazky" = kamarát sa pýta (bublina s reproduktorom), dieťa ťukne na správnu vec.
   pokyn_sk = slovenská veta pri prvom vstupe do miestnosti ({s_kym} = „s Emou“ / „s Benom“).
   bot_poz = kde stojí robotík Bot (x, y, mierka). riekanka: id veci, ktorá pri riekanke zmení farbu; tanec: len tanec. */
window.ANJ_SCENY = {
  /* poradie miestností zľava doprava (šípky vľavo/vpravo hore) */
  poradie: ["izba", "trieda"],

  izba: {
    nazov: "Detská izba",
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
    nazov: "Trieda",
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
  }
};
