// Study materials, exercises, and quiz questions for the Electrician/CS 01 - Electrical Fundamentals (Electrotechnology) module
// Source: 01ea-villszer-202509.pdf

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  contentPath: string; // Path to markdown file
  musicPath?: string; // Optional path to music file
  category: string; // Category ID
}

export const CATEGORIES: Category[] = [
  {
    id: "electrotechnics",
    title: "Elektrotechnikai alapok",
    description: "Alapvető villamos ismeretek, számítások és törvények",
    icon: "⚡"
  },
  {
    id: "power-design",
    title: "Teljesítmény és vezetéktervezés",
    description: "Energiaszámítások és vezetékméretezés",
    icon: "📐"
  },
  {
    id: "safety",
    title: "Villamos biztonságtechnika és érintésvédelem",
    description: "Áramütés elleni védelem, földelés, védelmi rendszerek",
    icon: "🛡️"
  },
  {
    id: "work-safety",
    title: "Munkavédelem és szakmai szabályok",
    description: "Munkavégzés során követendő biztonsági eljárások",
    icon: "⚠️"
  },
  {
    id: "power-systems",
    title: "Villamosenergia-rendszer és hálózatok",
    description: "Nagyobb léptékű energiarendszerek, infrastruktúra",
    icon: "🏭"
  },
  {
    id: "technical-drawing",
    title: "Műszaki rajz és dokumentáció",
    description: "Villamos rajzok, kapcsolási rajzok, műszaki dokumentáció olvasása és készítése",
    icon: "📐"
  },
  {
    id: "employment",
    title: "Munkaerő-piaci ismeretek",
    description: "Munkavállalás pénzügyi vonatkozásai és álláskeresés",
    icon: "💼"
  },
  {
    id: "building-electrical",
    title: "Épületvillamosság",
    description: "Gyakorlati épületvillanyszerelés, hálózatra csatlakozás, szerelési módok és berendezések",
    icon: "🏠"
  },
  {
    id: "ac-electrotechnics",
    title: "Váltakozó áramú elektrotechnika",
    description: "Kondenzátor, mágneses tér, induktivitás, váltakozó áram, RLC körök, rezonancia, teljesítmények és fázisjavítás",
    icon: "〰️"
  }
];

export interface Exercise {
  id: string;
  topic: string;
  question: string;
  answer: number;
  unit: string;
  tolerance: number;
  explanation: string;
}

// Note: QuizQuestion interface has been moved to quizData.ts

export const TOPICS: Topic[] = [
  {
    id: "units",
    title: "Mértékegységrendszer (SI)",
    summary: "Az alapmennyiségek, prefixumok és a legfontosabb származtatott villamos mértékegységek.",
    contentPath: "/src/content/topics/units.md",
    category: "electrotechnics"
  },
  {
    id: "basic-concepts",
    title: "Töltés, áram, feszültség, ellenállás",
    summary: "Az elektromos feszültség és áram fogalma, a generátorok, valamint az áramkör alapfogalmai.",
    contentPath: "/src/content/topics/basic-concepts.md",
    category: "electrotechnics"
  },
  {
    id: "ohms-law",
    title: "Ohm törvénye, az ellenállás",
    summary: "Ohm törvénye, az ellenállás és a vezetőképesség fogalma, alapszámítások.",
    contentPath: "/src/content/topics/ohms-law.md",
    category: "electrotechnics"
  },
  {
    id: "series-parallel",
    title: "Soros és párhuzamos kapcsolás",
    summary: "Ellenállások soros és párhuzamos eredőjének számítása, vegyes kapcsolások.",
    contentPath: "/src/content/topics/series-parallel.md",
    category: "electrotechnics"
  },
  {
    id: "kirchhoff",
    title: "Kirchhoff törvényei",
    summary: "A csomóponti törvény és a huroktörvény, alkalmazásuk áramkörökben.",
    contentPath: "/src/content/topics/kirchhoffs-laws.md",
    category: "electrotechnics"
  },
  {
    id: "voltage-divider",
    title: "Feszültségosztás, áramosztás",
    summary: "Terheletlen és terhelt feszültségosztó, valamint az áramosztó képlet és alkalmazása.",
    contentPath: "/src/content/topics/voltage-divider.md",
    category: "electrotechnics"
  },
  {
    id: "conductors-insulators",
    title: "Vezetők, szigetelők, félvezetők",
    summary: "Az anyagok elektromos vezetőképesség szerinti csoportosítása, sávelmélet.",
    contentPath: "/src/content/topics/conductors-insulators.md",
    category: "electrotechnics"
  },
  {
    id: "resistor-component",
    title: "Az ellenállás mint alkatrész",
    summary: "Felépítés, névleges érték, tűrés, teljesítmény, színkód, hőfokfüggés, potenciométerek.",
    contentPath: "/src/content/topics/resistor-component.md",
    musicPath: import.meta.env.BASE_URL + "music/ellenallas-dal.mp3",
    category: "electrotechnics"
  },
  {
    id: "star-delta",
    title: "Csillag–delta átalakítás",
    summary: "Háromszög (delta) és csillag (Y) kapcsolású ellenállás-hálózatok átalakítása egymásba.",
    contentPath: "/src/content/topics/star-delta.md",
    category: "electrotechnics"
  },
  {
    id: "power-energy",
    title: "Teljesítmény, munka, hatásfok",
    summary: "Villamos teljesítmény és energia számítása, hatásfok, valódi generátor.",
    contentPath: "/src/content/topics/power-energy.md",
    category: "power-design"
  },
  {
    id: "wire-sizing",
    title: "Fajlagos ellenállás, vezeték méretezése",
    summary: "A vezeték ellenállásának számítása, keresztmetszet meghatározása feszültségesésre.",
    contentPath: "/src/content/topics/wire-sizing.md",
    category: "power-design"
  },
  {
    id: "electrical-safety-basics",
    title: "A villamos áram élettani hatása",
    summary: "Áramütés veszélyei, áramerősség-határok, érintési feszültség limitek, nagyfeszültség fogalma.",
    contentPath: "/src/content/topics/electrical-safety-basics.md",
    category: "safety"
  },
  {
    id: "first-aid-electrical",
    title: "Elsősegélynyújtás villamos baleset esetén",
    summary: "Műszaki mentés, elsősegély diagnosztikai lépései, áramkörből való kiszabadítás.",
    contentPath: "/src/content/topics/first-aid-electrical.md",
    category: "safety"
  },
  {
    id: "protection-classes",
    title: "Áramütés elleni védelmi osztályok",
    summary: "Védelmi osztályok (0, I, II, III), aktív és passzív érintésvédelmi módszerek, AVK.",
    contentPath: "/src/content/topics/protection-classes.md",
    category: "safety"
  },
  {
    id: "grounding-systems",
    title: "Földelési rendszerek",
    summary: "Főföldelő sín, földelő elektródák típusai, talaj fajlagos ellenállása, potenciálkiegyenlítés.",
    contentPath: "/src/content/topics/grounding-systems.md",
    category: "safety"
  },
  {
    id: "grounding-and-protection",
    title: "Földelés és érintésvédelem",
    summary: "Közvetlen és közvetett érintés, EPH, TN/TT/IT rendszerek, védővezető méretezése, kismegszakítók.",
    contentPath: "/src/content/topics/grounding-and-protection.md",
    category: "safety"
  },
  {
    id: "avk-rcd",
    title: "Áram-védőkapcsoló (AVK/RCD)",
    summary: "AVK működési elve, típusok, telepítési követelmények, tesztelés, RCBO kombinált készülék.",
    contentPath: "/src/content/topics/avk-rcd.md",
    category: "safety"
  },
  {
    id: "protection-without-pe",
    title: "Védővezető nélküli érintésvédelem",
    summary: "Kettős szigetelés, védőelválasztás, törpefeszültség - passzív érintésvédelmi módok.",
    contentPath: "/src/content/topics/protection-without-pe.md",
    category: "safety"
  },
  {
    id: "ip-protection",
    title: "IP védettség",
    summary: "Behatolás elleni védelem, IP kód felépítése, lakásokra vonatkozó előírások, fürdőszoba zónák.",
    contentPath: "/src/content/topics/ip-protection.md",
    category: "safety"
  },
  {
    id: "de-energization",
    title: "Feszültségmentesítés",
    summary: "Az 5 lépéses feszültségmentesítési eljárás, munkavédelmi előírások villamos munkavégzéshez.",
    contentPath: "/src/content/topics/de-energization.md",
    category: "work-safety"
  },
  {
    id: "installation-steps",
    title: "Villanyszerelés 9 lépésben",
    summary: "Süllyesztett védőcsöves szerelés munkamenetének lépései az eszközök előkészítésétől az üzembe helyezésig.",
    contentPath: "/src/content/topics/installation-steps.md",
    category: "work-safety"
  },
  {
    id: "power-system",
    title: "Villamosenergia-rendszer",
    summary: "A villamos energia termelése, továbbítása és elosztása, feszültségszintek, frekvencia, MAVIR szerepe.",
    contentPath: "/src/content/topics/power-system.md",
    category: "power-systems"
  },
  {
    id: "power-plants",
    title: "Erőművek",
    summary: "Erőműtípusok: hőerőművek, atomerőművek, víz-, szél-, biomassza erőművek. Alap-, csúcs- és menetrendtartó erőművek.",
    contentPath: "/src/content/topics/power-plants.md",
    category: "power-systems"
  },
  {
    id: "network-topology",
    title: "Hálózatok topológiája",
    summary: "Sugaras, gyűrűs, íves, hurkolt hálózatok, állomások típusai, kisfeszültségű hálózat jellemzői.",
    contentPath: "/src/content/topics/network-topology.md",
    category: "power-systems"
  },
  {
    id: "poles-lines",
    title: "Oszlopok és vezetékek",
    summary: "Vezetéktartó oszlopok típusai, anyagok, alapozás, földelés, szigetelők, szabadvezetékek.",
    contentPath: "/src/content/topics/poles-lines.md",
    category: "power-systems"
  },
  {
    id: "technical-documentation-basics",
    title: "Műszaki dokumentáció alapjai",
    summary: "Rajzlapok, vonaltípusok, vetületek, méretezés, felületi érdesség és műszaki rajzolás szabványai.",
    contentPath: "/src/content/topics/technical-documentation-basics.md",
    category: "technical-drawing"
  },
  {
    id: "electrical-system-drawings",
    title: "Villamos rendszerek rajzai",
    summary: "Tömbvázlat, kapcsolási rajz, elvi rajz, huzalozási rajz, NYÁK rajz és egyéb villamos dokumentáció típusok.",
    contentPath: "/src/content/topics/electrical-system-drawings.md",
    category: "technical-drawing"
  },
  {
    id: "employment-basics",
    title: "Munkaerő-piaci ismeretek",
    summary: "Bruttó és nettó bér, munkavállalói adó és járulékok, motivációs levél készítése.",
    contentPath: "/src/content/topics/employment-basics.md",
    category: "employment"
  },
  {
    id: "grid-connection",
    title: "Hálózatra csatlakozás",
    summary: "Csatlakozás célja, követelményei, szabadvezetékes és földkábeles csatlakozás, első túláramvédelmi eszköz, TN rendszer.",
    contentPath: "/src/content/topics/grid-connection.md",
    category: "building-electrical"
  },
  {
    id: "electrical-terminology",
    title: "Villamos szakfogalmak",
    summary: "Hálózati, csatlakozási, elosztási és vezetékhálózati fogalmak szakmai szótára.",
    contentPath: "/src/content/topics/electrical-terminology.md",
    category: "building-electrical"
  },
  {
    id: "energy-meters",
    title: "Fogyasztásmérők",
    summary: "Analóg, elektronikus és smart mérők, fogyasztásmérőhely kialakítása, áramváltós mérés.",
    contentPath: "/src/content/topics/energy-meters.md",
    category: "building-electrical"
  },
  {
    id: "fire-emergency-switch",
    title: "Tűzeseti főkapcsoló",
    summary: "Tűzeseti főkapcsoló célja, elhelyezése, működési követelmények családi házban és társasházban.",
    contentPath: "/src/content/topics/fire-emergency-switch.md",
    category: "building-electrical"
  },
  {
    id: "consumption-types",
    title: "Általános és vezérelt fogyasztás",
    summary: "Vezérelt fogyasztók (bojler, hőtárolós kályha), tarifák, hálózati terhelés kiegyenlítése.",
    contentPath: "/src/content/topics/consumption-types.md",
    category: "building-electrical"
  },
  {
    id: "apartment-distribution",
    title: "Lakás elosztótábla",
    summary: "Elosztótábla tartalma, típusai, moduláris felépítés, áramkörök kialakítása, feliratoz ás.",
    contentPath: "/src/content/topics/apartment-distribution.md",
    category: "building-electrical"
  },
  {
    id: "building-wiring-design",
    title: "Épület villanyszerelés tervezése",
    summary: "Fogyasztók teljesítményigénye, lakás méretezése, egyidejűségi tényező, áramkörök kialakítása, szelektivitás.",
    contentPath: "/src/content/topics/building-wiring-design.md",
    category: "building-electrical"
  },
  {
    id: "overcurrent-protection",
    title: "Túláramvédelem",
    summary: "Kismegszakító felépítése, kioldási jelleggörbék (B, C, D), olvadóbiztosító, védelmi koordináció.",
    contentPath: "/src/content/topics/overcurrent-protection.md",
    category: "building-electrical"
  },
  {
    id: "building-installation-methods",
    title: "Épületvillamossági szerelési módok",
    summary: "Védőcsöves szerelés (Mü I, II, III), MM falvezeték, kábelszerű vezeték, vezetékcsatornás, kábeltálcás szerelés.",
    contentPath: "/src/content/topics/building-installation-methods.md",
    category: "building-electrical"
  },
  {
    id: "switches-and-sockets",
    title: "Kapcsolók és dugaszolóaljzatok",
    summary: "Kapcsolófajták (101, 102, 105, 106, 107), dugaljak típusai, ipari csatlakozók, szerelési magasságok.",
    contentPath: "/src/content/topics/switches-and-sockets.md",
    category: "building-electrical"
  },
  {
    id: "bathroom-electrical",
    title: "Fürdőszoba zónák",
    summary: "Fürdőszoba zónabeosztás (0, 1, 2, 3), IP védettségi követelmények, AVK használat, potenciálkiegyenlítés.",
    contentPath: "/src/content/topics/bathroom-electrical.md",
    category: "building-electrical"
  },
  {
    id: "special-locations",
    title: "Speciális helyek",
    summary: "Építési területek, padló- és mennyezetfűtés, szabadtéri dugaljak, garázsok, mezőgazdasági létesítmények.",
    contentPath: "/src/content/topics/special-locations.md",
    category: "building-electrical"
  },
  {
    id: "building-electrical-formulas",
    title: "Épületvillamosság képletek",
    summary: "Képletek összefoglaló: hálózati csatlakozás, földelés, teljesítmény, méretezés, túláramvédelem.",
    contentPath: "/src/content/topics/building-electrical-formulas.md",
    category: "building-electrical"
  },
  {
    id: "capacitor-basics",
    title: "Villamos tér és a kondenzátor",
    summary: "Töltés, térerősség, kapacitás, síkkondenzátor, dielektrikum, kondenzátortípusok és rajzjelek.",
    contentPath: "/src/content/topics/capacitor-basics.md",
    category: "ac-electrotechnics"
  },
  {
    id: "capacitor-circuits",
    title: "Kondenzátorok kapcsolása, töltés és kisütés",
    summary: "Soros és párhuzamos eredő kapacitás, feszültségmegoszlás, energia, RC időállandó, viselkedés egyenáramon.",
    contentPath: "/src/content/topics/capacitor-circuits.md",
    category: "ac-electrotechnics"
  },
  {
    id: "magnetic-field",
    title: "A mágneses tér",
    summary: "Indukcióvonalak, gerjesztés, térerősség, indukció, fluxus, elektromágnes, erőhatás vezetőre, hiszterézis.",
    contentPath: "/src/content/topics/magnetic-field.md",
    category: "ac-electrotechnics"
  },
  {
    id: "induction-inductance",
    title: "Indukció és induktivitás",
    summary: "Indukciótörvény, önindukció, tekercs induktivitása, kapcsolásuk, be- és kikapcsolás egyenáramú körben.",
    contentPath: "/src/content/topics/induction-inductance.md",
    category: "ac-electrotechnics"
  },
  {
    id: "ac-basics",
    title: "Váltakozó feszültség és áram",
    summary: "Szinuszos jel jellemzői: csúcsérték, effektív érték, periódusidő, frekvencia, körfrekvencia, fázis, vektorábra.",
    contentPath: "/src/content/topics/ac-basics.md",
    category: "ac-electrotechnics"
  },
  {
    id: "reactance-impedance",
    title: "Tekercs és kondenzátor váltakozó áramon",
    summary: "Fáziseltérés, induktív és kapacitív reaktancia, impedancia fogalma, meddő jelleg.",
    contentPath: "/src/content/topics/reactance-impedance.md",
    category: "ac-electrotechnics"
  },
  {
    id: "rl-circuits",
    title: "Soros és párhuzamos RL kapcsolás",
    summary: "Szögfüggvények, impedancia háromszög, fázisszög, határfrekvencia, párhuzamos RL, valódi tekercs.",
    contentPath: "/src/content/topics/rl-circuits.md",
    category: "ac-electrotechnics"
  },
  {
    id: "rc-circuits",
    title: "Soros és párhuzamos RC kapcsolás",
    summary: "RC tag impedanciája és fázisszöge a frekvencia függvényében, határfrekvencia, párhuzamos RC.",
    contentPath: "/src/content/topics/rc-circuits.md",
    category: "ac-electrotechnics"
  },
  {
    id: "rlc-resonance",
    title: "RLC körök és rezonancia",
    summary: "Soros és párhuzamos RLC kör, feszültség- és áramrezonancia, Thomson-képlet, rezonanciakori túlfeszültség.",
    contentPath: "/src/content/topics/rlc-resonance.md",
    category: "ac-electrotechnics"
  },
  {
    id: "ac-power",
    title: "Teljesítmények váltakozó áramú körben",
    summary: "Hatásos, meddő és látszólagos teljesítmény, teljesítmény háromszög, teljesítménytényező.",
    contentPath: "/src/content/topics/ac-power.md",
    category: "ac-electrotechnics"
  },
  {
    id: "power-factor-correction",
    title: "Fázisjavítás",
    summary: "Miért káros a kis cos φ, a fázisjavító kondenzátor méretezése, központi és helyi kompenzálás.",
    contentPath: "/src/content/topics/power-factor-correction.md",
    category: "ac-electrotechnics"
  }
];

// OLD HTML CONTENT BELOW - TO BE REMOVED AFTER ALL TOPICS ARE CONVERTED
/*
const OLD_TOPICS_HTML = [
  {
    id: "mertekegysegek",
    content: `
<p>A nemzetközi mértékegységrendszer (<b>SI</b>) alapegységekből, kiegészítő egységekből és származtatott egységekből áll.</p>
<h4>SI alapegységek</h4>
<table>
<tr><th>Mennyiség</th><th>Jele</th><th>Mértékegység</th><th>Jele</th></tr>
<tr><td>hosszúság</td><td>l</td><td>méter</td><td>m</td></tr>
<tr><td>tömeg</td><td>m</td><td>kilogramm</td><td>kg</td></tr>
<tr><td>idő</td><td>t</td><td>másodperc</td><td>s</td></tr>
<tr><td>elektromos áramerősség</td><td>I</td><td>amper</td><td>A</td></tr>
<tr><td>abszolút hőmérséklet</td><td>T</td><td>kelvin</td><td>K</td></tr>
<tr><td>anyagmennyiség</td><td>n</td><td>mól</td><td>mol</td></tr>
<tr><td>fényerősség</td><td>Iv</td><td>kandela</td><td>cd</td></tr>
</table>
<h4>Prefixumok (10 hatványai)</h4>
<table>
<tr><th>Szorzószám</th><th>Név</th><th>Jel</th></tr>
<tr><td>10<sup>18</sup></td><td>exa</td><td>E</td></tr>
<tr><td>10<sup>15</sup></td><td>peta</td><td>P</td></tr>
<tr><td>10<sup>12</sup></td><td>tera</td><td>T</td></tr>
<tr><td>10<sup>9</sup></td><td>giga</td><td>G</td></tr>
<tr><td>10<sup>6</sup></td><td>mega</td><td>M</td></tr>
<tr><td>10<sup>3</sup></td><td>kilo</td><td>k</td></tr>
<tr><td>10<sup>-3</sup></td><td>milli</td><td>m</td></tr>
<tr><td>10<sup>-6</sup></td><td>mikro</td><td>µ</td></tr>
<tr><td>10<sup>-9</sup></td><td>nano</td><td>n</td></tr>
<tr><td>10<sup>-12</sup></td><td>piko</td><td>p</td></tr>
<tr><td>10<sup>-15</sup></td><td>femto</td><td>f</td></tr>
<tr><td>10<sup>-18</sup></td><td>atto</td><td>a</td></tr>
</table>
<h4>Fontosabb villamos származtatott egységek</h4>
<table>
<tr><th>Mennyiség</th><th>Egység neve</th><th>Jele</th><th>SI alapegységekkel</th></tr>
<tr><td>frekvencia</td><td>hertz</td><td>Hz</td><td>s<sup>-1</sup></td></tr>
<tr><td>elektromos töltés</td><td>coulomb</td><td>C</td><td>A·s</td></tr>
<tr><td>feszültség</td><td>volt</td><td>V</td><td>m²·kg·s<sup>-3</sup>·A<sup>-1</sup></td></tr>
<tr><td>ellenállás</td><td>ohm</td><td>Ω</td><td>m²·kg·s<sup>-3</sup>·A<sup>-2</sup></td></tr>
<tr><td>vezetőképesség</td><td>siemens</td><td>S</td><td>Ω<sup>-1</sup></td></tr>
<tr><td>teljesítmény</td><td>watt</td><td>W</td><td>J·s<sup>-1</sup></td></tr>
<tr><td>energia, munka</td><td>joule</td><td>J</td><td>N·m</td></tr>
</table>
<p class="tip"><b>Fontos:</b> a hatványokkal való szorzás/osztás szabálya: 10<sup>a</sup>·10<sup>b</sup>=10<sup>a+b</sup>, 10<sup>a</sup>:10<sup>b</sup>=10<sup>a-b</sup>, (10<sup>a</sup>)<sup>b</sup>=10<sup>a·b</sup>.</p>
`
  },
  {
    id: "alapfogalmak",
    title: "2. Töltés, áram, feszültség, ellenállás",
    summary: "Az elektromos feszültség és áram fogalma, a generátorok, valamint az áramkör alapfogalmai.",
    content: `
<h4>Elektromos feszültség</h4>
<p>Elektromos mezőben két pont között az <b>elektromos feszültség</b> megadja, hogy mennyi munkát végez a mező egységnyi töltésen, míg a töltés az egyik pontból elmozdul a másikba. Mértékegysége a joule/coulomb, amit <b>voltnak</b> neveznek (V).</p>
<h4>Elektromos áram</h4>
<p>Az <b>elektromos áram</b> az elektromos töltéssel rendelkező részecskék (töltéshordozók) sokaságának elektromos mező hatására kialakuló rendezett mozgása. Az áram irányát a pozitív töltéshordozók mozgásának irányával definiáljuk. Mértékegysége az amper (A).</p>
<p>Áramlás irányának váltakozása alapján beszélhetünk <b>váltakozó</b>, vagy áramlás irányának állandósága esetén <b>egyenáramról</b>.</p>
<h4>Generátorok</h4>
<p>A generátorok villamos energia előállítására alkalmas készülékek (vegyi energia: galvánelemek, akkumulátorok; fényenergia: napelemek; mechanikai energia: generátorok).</p>
<ul>
<li><b>Ideális feszültséggenerátor:</b> kapcsai közötti feszültség a rá kapcsolt fogyasztóktól függetlenül állandó.</li>
<li><b>Ideális áramgenerátor:</b> árama a rá kapcsolt fogyasztóktól függetlenül állandó.</li>
</ul>
<h4>Rövidzár és szakadás</h4>
<p>Rövidzár esetén R=0, a feszültség nulla. Szakadás esetén R=∞, az áram nulla. Áram csak <b>zárt áramkörben</b> folyik.</p>
`
  },
  {
    id: "ohm-torveny",
    title: "3. Ohm törvénye, az ellenállás",
    summary: "Ohm törvénye, az ellenállás és a vezetőképesség fogalma, alapszámítások.",
    content: `
<p>Ohm törvénye kimondja, hogy az elektromosan vezető anyagok a bennük áramló töltések mozgásával szemben a közegellenálláshoz hasonlítható <b>elektromos ellenállással</b> rendelkeznek.</p>
<p>Az áramerősség a vezeték két rögzített pontja között mérhető feszültséggel egyenesen arányos:</p>
<p class="formula">R = U / I</p>
<p>Az <b>UIR-háromszög</b> segít megjegyezni az átrendezéseket: U = I·R, I = U/R, R = U/I.</p>
<h4>Vezetőképesség</h4>
<p>Azt, hogy a testek mennyire jó vezetők, az <b>elektromos vezetőképességgel</b> jellemezzük, jele: G. A vezetőképesség az ellenállás reciproka: G = 1/R. Mértékegysége a siemens (S).</p>
<h4>Példák</h4>
<p class="example"><b>Példa:</b> Egy 12V-os akkumulátorra egy 20 ohmos ellenállást kapcsolunk. Mekkora áram folyik?<br>
I = U/R = 12/20 = 0,6 A</p>
<p class="example"><b>Példa:</b> 1,5A folyik a 10 ohmos ellenálláson. Mekkora a tápfeszültség?<br>
U = R·I = 10·1,5 = 15 V</p>
<p class="example"><b>Példa:</b> Mekkora az ismeretlen ellenállás értéke, ha 20V-ra kapcsolva 2A folyik az áramkörben?<br>
R = U/I = 20/2 = 10 Ω</p>
`
  },
  {
    id: "soros-parhuzamos",
    title: "4. Soros és párhuzamos kapcsolás",
    summary: "Ellenállások soros és párhuzamos eredőjének számítása, vegyes kapcsolások.",
    content: `
<h4>Soros kapcsolás</h4>
<p>Soros kapcsolásban nincs elágazás, ezért ugyanakkora áram folyik át minden ellenálláson. Az eredő ellenállás:</p>
<p class="formula">Re = R1 + R2 + R3 + ...</p>
<p>A feszültségek összeadódnak: U = U1 + U2 + U3 + ...</p>
<h4>Párhuzamos kapcsolás</h4>
<p>Párhuzamosan kapcsolt ellenállások eredője mindig kisebb a kapcsolást alkotó legkisebb ellenállásnál is. Két ellenállás esetén:</p>
<p class="formula">R = R1 × R2 = (R1·R2) / (R1+R2)</p>
<p>A "×" (replusz) jel csak <b>két tagra</b> érvényes egyszerre — ha 3 vagy több ellenállás van párhuzamosan, párban kell számolni!</p>
<p>Több egyforma R ellenállás párhuzamos eredője: R/n (n = darabszám).</p>
<h4>Vegyes kapcsolás — módszer</h4>
<p>Bonyolultabb hálózatoknál mindig a "legmélyebb" (áramkör belsejében lévő) egyszerű soros vagy párhuzamos részt vonjuk össze eredőbe, majd kifelé haladva ismételjük, amíg egyetlen eredő ellenállás nem marad.</p>
<p class="example"><b>Példa:</b> R1=20Ω, R2=R3=16Ω (párhuzamos), R4=12Ω sorba az előzővel, mindez párhuzamos R1-gyel.<br>
R2×R3 = 16·16/32 = 8Ω<br>
8Ω + R4 = 8+12 = 20Ω<br>
Re = R1×20 = 20·20/40 = 10Ω</p>
<p class="example"><b>Példa:</b> R1=10Ω sorban, majd R2=60Ω, R3=40Ω, R4=24Ω mind párhuzamosan egymással.<br>
R2×R3 = 40·60/100 = 24Ω<br>
24Ω×R4 = 24·24/48 = 12Ω<br>
Re = R1+12 = 10+12 = 22Ω</p>
`
  },
  {
    id: "kirchhoff",
    title: "5. Kirchhoff törvényei",
    summary: "A csomóponti törvény és a huroktörvény, alkalmazásuk áramkörökben.",
    content: `
<h4>Kirchhoff I. törvénye (csomóponti törvény)</h4>
<p>Párhuzamos (elágazó) áramkörökre vonatkozik. A törvény szerint <b>a csomópontba befolyó áramok összege megegyezik az onnan elfolyó áramok összegével</b>, mert egy villamos hálózat csomópontjaiban nincs töltésfelhalmozódás.</p>
<p class="formula">ΣI = 0</p>
<h4>Kirchhoff II. törvénye (huroktörvény)</h4>
<p>Sorosan kapcsolt áramköri elemekre vonatkozik. A törvény szerint <b>bármely zárt hurokban a feszültségek előjeles összege nulla</b>. Egy tetszőleges körüljárási irányt véve fel, a feszültségforrások összege megegyezik a feszültségesések összegével.</p>
<p class="formula">ΣU = 0</p>
<p class="tip">Ezek a törvények minden összetett hálózat elemzésének alapját adják — ezekből vezethető le a soros/párhuzamos eredő, a feszültség- és áramosztó képlete is.</p>
`
  },
  {
    id: "feszultsegosztas",
    title: "6. Feszültségosztás, áramosztás",
    summary: "Terheletlen és terhelt feszültségosztó, valamint az áramosztó képlet és alkalmazása.",
    content: `
<h4>Feszültségosztó (terheletlen)</h4>
<p>Két sorba kötött ellenállás (R1, R2) esetén a kimeneti feszültség:</p>
<p class="formula">Uki = Ube · R2 / (R1+R2)</p>
<p class="example"><b>Példa:</b> R1=200Ω, R2=300Ω, Ube=12V. Uki = 12·300/500 = 7,2V</p>
<h4>Terhelt feszültségosztó</h4>
<p>Ha a kimenetre egy Rt terhelést kapcsolunk, az megváltoztatja az osztásarányt, mert R2 és Rt párhuzamos eredőjével kell számolni:</p>
<p class="formula">Uki = Ube · (R2×Rt) / (R1 + (R2×Rt))</p>
<h4>Áramosztó</h4>
<p>Egy áramkör párhuzamosan kapcsolt ágainak áramai fordítottan arányosak az egyes ágak ellenállásaival. A párhuzamos ágakon eső feszültségek megegyeznek:</p>
<p class="formula">I1 = I · R2/(R1+R2) &nbsp;&nbsp; I2 = I · R1/(R1+R2)</p>
<p>Két ellenállás esetén: I1/I2 = R2/R1 — tehát a <b>kisebb ellenálláson folyik a nagyobb áram</b>.</p>
<p class="example"><b>Példa:</b> AB pontok közé 100V, R1=22Ω (sorban), R2=10Ω, R3=15Ω (párhuzamos). Mekkora áram folyik R2-n?<br>
Re = R1+(R2×R3) = 22+(150/25) = 28Ω<br>
Főági áram: I = U/Re = 100/28 = 3,57A<br>
I2 = I·R3/(R2+R3) = 3,57·15/25 = 2,142A</p>
`
  },
  {
    id: "vezetok-szigetelok",
    title: "7. Vezetők, szigetelők, félvezetők",
    summary: "Az anyagok elektromos vezetőképesség szerinti csoportosítása, sávelmélet.",
    content: `
<h4>Vezetők</h4>
<p>A vezető anyagok kristályos szerkezetűek, sok szabad elektront tartalmaznak, ezért jó vezetőképességűek. Elsőrendű vezetőknek a tiszta fémeket tekintjük (pl. ezüst, réz, alumínium, arany). A vezetőknél a <b>tiltott sáv</b> kicsi vagy nincs (átfedés van a valencia- és vezetési sáv között).</p>
<h4>Szigetelők</h4>
<p>A tiltott sáv szélessége nagy (>3 eV), amit szobahőmérsékleten csak nagyon kevés elektron tud átugrani. Kevés a szabad elektron, az anyag gyakorlatilag nem vezet. Példák: gázok, olajok, üveg, műanyagok, kerámiák, csillám.</p>
<h4>Félvezetők</h4>
<p>A tiltott sáv szélessége kicsi (3 eV alatt), ezért szobahőmérsékleten már viszonylag sok elektron jut a vezetési sávba. Az anyag gyengén vezet. Félvezető tulajdonságokkal rendelkezik nagy tisztaságú állapotban a germánium (Ge), a szilícium (Si), a szelén (Se).</p>
`
  },
  {
    id: "ellenallas-alkatresz",
    title: "8. Az ellenállás mint alkatrész",
    summary: "Felépítés, névleges érték, tűrés, teljesítmény, színkód, hőfokfüggés, potenciométerek.",
    content: `
<h4>Felépítés és fajták</h4>
<p>Az ellenállás fém sapkából, vezető rétegből (huzal vagy réteg: szén/fém) és kerámia hordozóból épül fel.</p>
<h4>Névleges érték és E-sorok</h4>
<p>Az értékeket úgy választották meg, hogy relatív eltérésük mindenhol azonos legyen (mértani sor): E6 (±20%), E12 (±10%), E24 (±5%), és pontosabb sorozatok: E48, E96.</p>
<h4>Színkód</h4>
<p>Az ellenállás értékét és tűrését színes gyűrűkkel jelölik. Négysávos jelölésnél: 1-2. gyűrű az értékjegyek, 3. gyűrű a szorzó, 4. gyűrű a tűrés. Ötsávos jelölésnél 3 értékjegy van.</p>
<table>
<tr><th>Szín</th><th>Érték</th><th>Szorzó</th><th>Tűrés</th></tr>
<tr><td>Fekete</td><td>0</td><td>×10⁰</td><td>-</td></tr>
<tr><td>Barna</td><td>1</td><td>×10¹</td><td>±1%</td></tr>
<tr><td>Piros</td><td>2</td><td>×10²</td><td>±2%</td></tr>
<tr><td>Narancs</td><td>3</td><td>×10³</td><td>-</td></tr>
<tr><td>Sárga</td><td>4</td><td>×10⁴</td><td>-</td></tr>
<tr><td>Zöld</td><td>5</td><td>×10⁵</td><td>±0,5%</td></tr>
<tr><td>Kék</td><td>6</td><td>×10⁶</td><td>±0,25%</td></tr>
<tr><td>Lila</td><td>7</td><td>×10⁷</td><td>±0,1%</td></tr>
<tr><td>Szürke</td><td>8</td><td>×10⁸</td><td>-</td></tr>
<tr><td>Fehér</td><td>9</td><td>×10⁹</td><td>-</td></tr>
<tr><td>Arany</td><td>-</td><td>×10⁻¹</td><td>±5%</td></tr>
<tr><td>Ezüst</td><td>-</td><td>×10⁻²</td><td>±10%</td></tr>
</table>
<p class="example"><b>Példa:</b> Vörös-Fekete-Zöld-Vörös-Vörös → 2-0-5-×10²-±2% → 20500Ω = 20,5 kΩ ±2%</p>
<h4>Teljesítmény</h4>
<p>Az ellenállásnak a névleges érték mellett fontos adata a tűrése és a teljesítménye (P=U·I=U²/R=I²·R). Ha a szükségesnél kisebb teljesítményű ellenállást használunk, túlmelegszik és tönkremehet — mindig hagyjunk tartalékot (kb. 30-50%-kal nagyobb teljesítményűt válasszunk).</p>
<h4>Hőfokfüggés</h4>
<ul>
<li><b>PTK (PTC):</b> az ellenállás névleges értéke növekvő hőmérséklettel nő.</li>
<li><b>NTK (NTC):</b> az ellenállás növekvő hőmérséklettel csökken. Kiválóan használhatók hőmérséklet érzékelésére, olcsók, de pontatlanok.</li>
<li><b>VDR:</b> feszültségfüggő ellenállás — bizonyos feszültségig nem változik, aztán hirtelen lecsökken.</li>
<li><b>Fotoellenállás (LDR):</b> fény hatására meredeken csökken az ellenállása.</li>
<li>Az izzólámpa izzószálának ellenállása hidegen kicsi, melegen akár 10-szeres is lehet.</li>
</ul>
<h4>Potenciométerek</h4>
<p>A feszültségosztók gyakorlati alkalmazása a változtatható értékű ellenállás (potenciométer, "poti"). A potenciométer osztásarányát egy csúszóérintkező mozgatásával változtatjuk. Az ellenálláspálya anyaga lehet szén, fém, huzal, cermet. A trimmer potméterek csak gyártáskor/szervizeléskor hozzáférhető beállító elemek.</p>
`
  },
  {
    id: "teljesitmeny-energia",
    title: "9. Teljesítmény, munka, hatásfok",
    summary: "Villamos teljesítmény és energia számítása, hatásfok, valódi generátor.",
    content: `
<h4>Villamos teljesítmény</h4>
<p class="formula">P = U · I &nbsp;&nbsp; [P] = W (watt)</p>
<p>Mivel U=IR, a teljesítmény háromféleképpen is számítható, aszerint, hogy a három jellemző mennyiség közül melyik kettőt ismerjük:</p>
<p class="formula">P = U·I = U²/R = I²·R</p>
<h4>Villamos energia (munka)</h4>
<p class="formula">W = P · t = U·I·t</p>
<p>SI mértékegysége a joule (J = W·s), de a gyakorlatban a villanyszerelők a <b>kWh</b>-t használják: 1 kWh = 1000 Wh = 3 600 000 Ws.</p>
<h4>Hatásfok</h4>
<p>Ha egy villamos hálózatban megkülönböztethető a hasznos és az összes teljesítmény, akkor a hatásfok (η, "éta"):</p>
<p class="formula">η = Phasznos / Pösszes &nbsp; (mindig kisebb mint 1, azaz &lt;100%)</p>
<h4>Valódi (nem ideális) generátor</h4>
<p>Minden valóságos feszültséggenerátor egy ideális feszültséggenerátorból és a vele sorba kapcsolódó belső ellenállásából (Rb) áll. Ezen belső ellenálláson veszteség keletkezik.</p>
<p class="example"><b>Alappélda:</b> U0=24V generátor, Rb=2Ω belső ellenállás, Rt=10Ω terhelés.<br>
I = U0/(Rb+Rt) = 24/12 = 2A<br>
Uk (kapocsfeszültség) = I·Rt = 20V<br>
P0 (összes) = U0·I = 48W<br>
Ph (hasznos) = Uk·I = 40W, Pv (veszteség) = 8W<br>
η = Ph/P0 = 40/48 = 0,833 → 83,3%</p>
<p class="tip">Ez egy alapvető, sokszor visszatérő példatípus — érdemes jól átgondolni és begyakorolni!</p>
<h4>Generátorok kapcsolása (telepek)</h4>
<ul>
<li><b>Soros kapcsolás:</b> a feszültségek összeadódnak (Ue=U1+U2+U3), a belső ellenállások is (Rbe=Rb1+Rb2+Rb3).</li>
<li><b>Párhuzamos kapcsolás:</b> csak azonos feszültségű generátorok kapcsolhatók így! Az eredő feszültség nem változik (Ue=U0), de a belső ellenállások eredője kisebb lesz (n db azonos elemnél Rbe=Rb/n) — nagyobb árammal terhelhető telepet kapunk.</li>
</ul>
`
  },
  {
    id: "vezetek-meretezes",
    title: "10. Fajlagos ellenállás, vezeték méretezése",
    summary: "A vezeték ellenállásának számítása, keresztmetszet meghatározása feszültségesésre.",
    content: `
<p>Egy anyagi rendszer (pl. huzal) ellenállása egyenesen arányos a hosszával, és fordítottan arányos a keresztmetszetével, továbbá függ az anyagától és a hőmérséklettől:</p>
<p class="formula">R = ρ · l / A</p>
<p>ahol ρ (ró) az anyag <b>fajlagos ellenállása</b>, l a vezető hossza, A a keresztmetszete. A fajlagos ellenállás az egységnyi hosszúságú és egységnyi keresztmetszetű anyag ellenállását mutatja meg — adott anyagra jellemző állandó.</p>
<p>Mértékegysége Ωm, de a gyakorlatban praktikusabb Ωmm²/m-ben számolni (mivel a keresztmetszetet mm²-ben mérjük).</p>
<table>
<tr><th>Anyag</th><th>ρ (Ωmm²/m)</th></tr>
<tr><td>Ezüst</td><td>0,016</td></tr>
<tr><td>Réz</td><td>0,0175</td></tr>
<tr><td>Arany</td><td>0,023</td></tr>
<tr><td>Alumínium</td><td>0,028</td></tr>
<tr><td>Vas</td><td>0,13</td></tr>
<tr><td>Ólom</td><td>0,208</td></tr>
<tr><td>Manganin</td><td>0,43</td></tr>
<tr><td>Kanthal</td><td>1,39</td></tr>
</table>
<h4>Kör keresztmetszet</h4>
<p>Vezetékeknél az átmérőt (d) szokás megadni, mert könnyebben mérhető. A keresztmetszet:</p>
<p class="formula">A = d²·π / 4</p>
<h4>Áramsűrűség</h4>
<p>Az áramsűrűség (jele J) a vezeték egységnyi keresztmetszetére jutó áramerősség: J = I/A, mértékegysége A/mm². A kedvező értékek 2-8 A/mm² között vannak, de erősen függ a környezettől (hány vezeték megy egymás mellett, szellőzés, vakolat alatt/földben fut-e).</p>
<h4>Vezeték méretezése feszültségesésre</h4>
<p>A vezetéken is P=I²·Rv teljesítmény (hőveszteség) keletkezik, emiatt feszültség esik rajta, és a fogyasztóra kevesebb feszültség jut. A megengedett feszültségesés jellemzően <b>2%</b> világítási hálózaton.</p>
<p class="example"><b>Példa:</b> Garázs világítás 4×60W izzó + 1,2kW motor, 18m-re a leágazási doboztól, réz vezeték (ρ=0,0175), max 2% feszültségesés.<br>
P összes = 240+1200 = 1440W → I = P/U = 1440/230 = 6,26A<br>
Max feszültségesés: 230·0,02 = 4,6V<br>
Max ellenállás: R = U/I = 4,6/6,26 = 0,735Ω<br>
A = ρ·l/R = 0,0175·36/0,735 = 0,857mm² (l=36m, mert oda-vissza számít!)<br>
→ Felfelé kerekítve legalább 1mm², de gyakorlatban 1,5mm²-nél kisebbet nem használunk.</p>
`
  },
  {
    id: "csillag-delta",
    title: "11. Csillag–delta átalakítás",
    summary: "Háromszög (delta) és csillag (Y) kapcsolású ellenállás-hálózatok átalakítása egymásba.",
    content: `
<p>Bonyolultabb hálózatoknál előfordul, hogy a részek nem tisztán sorosak vagy párhuzamosak — ilyenkor <b>csillag-delta</b>, vagy <b>delta-csillag</b> átalakítást kell végezni, hogy lássuk, mi van sorban, mi párhuzamosan.</p>
<h4>Csillag → Delta (Y→Δ)</h4>
<p class="formula">R1 = Ra·Rc / RY &nbsp;&nbsp; R2 = Rb·Rc / RY &nbsp;&nbsp; R3 = Ra·Rb / RY</p>
<p>ahol RY = Ra+Rb+Rc.</p>
<h4>Delta → Csillag (Δ→Y)</h4>
<p class="formula">Ra = R1·R3 / RΔ &nbsp;&nbsp; Rb = R2·R3 / RΔ &nbsp;&nbsp; Rc = R1·R2 / RΔ</p>
<p>ahol RΔ = R1+R2+R3.</p>
<h4>Speciális eset: egyenlő ellenállások</h4>
<ul>
<li>Egy <b>R</b> ellenállásokból álló <b>delta</b> kapcsolás egyenértékű egy <b>R/3</b> nagyságú ellenállásokból álló <b>csillag</b> kapcsolással.</li>
<li>Egy <b>R</b> ellenállásokból álló <b>csillag</b> kapcsolás egyenértékű egy <b>3R</b> nagyságú ellenállásokból álló <b>delta</b> kapcsolással.</li>
</ul>
<p class="tip">Ez a "szorzat/3" illetve "×3" szabály gyors fejszámolásra is alkalmas, ha a hálózat szimmetrikus (minden ellenállás egyforma).</p>
`
  }
];
*/

// Practice exercises - numerical input exercises with instant validation
export const EXERCISES: Exercise[] = [
  // --- Unit conversions ---
  { id: "e1", topic: "units", question: "Váltsd át: 1500 µV = ? mV", answer: 1.5, unit: "mV", tolerance: 0.01, explanation: "1500 µV = 1500 / 1000 mV = 1,5 mV (µ→m: osztás 1000-rel)." },
  { id: "e2", topic: "units", question: "Váltsd át: 1,5 kV = ? V", answer: 1500, unit: "V", tolerance: 1, explanation: "1,5 kV = 1,5 · 1000 V = 1500 V." },
  { id: "e3", topic: "units", question: "Váltsd át: 50 V = ? mV", answer: 50000, unit: "mV", tolerance: 1, explanation: "50 V = 50 · 1000 mV = 50 000 mV." },
  { id: "e4", topic: "units", question: "Váltsd át: 5000 mA = ? A", answer: 5, unit: "A", tolerance: 0.01, explanation: "5000 mA = 5000/1000 A = 5 A." },
  { id: "e5", topic: "units", question: "Váltsd át: 2000 µA = ? mA", answer: 2, unit: "mA", tolerance: 0.01, explanation: "2000 µA = 2000/1000 mA = 2 mA." },
  { id: "e6", topic: "units", question: "Váltsd át: 10 A = ? mA", answer: 10000, unit: "mA", tolerance: 1, explanation: "10 A = 10 · 1000 mA = 10 000 mA." },
  { id: "e7", topic: "units", question: "Váltsd át: 1 MΩ = ? kΩ", answer: 1000, unit: "kΩ", tolerance: 1, explanation: "1 MΩ = 1 · 1000 kΩ = 1000 kΩ." },
  { id: "e8", topic: "units", question: "Váltsd át: 30 kΩ = ? Ω", answer: 30000, unit: "Ω", tolerance: 1, explanation: "30 kΩ = 30 · 1000 Ω = 30 000 Ω." },
  { id: "e9", topic: "units", question: "Váltsd át: 3 Ω = ? mΩ", answer: 3000, unit: "mΩ", tolerance: 1, explanation: "3 Ω = 3 · 1000 mΩ = 3000 mΩ." },
  { id: "e10", topic: "units", question: "Váltsd át: 4 mS = ? Ω (Tipp: G=1/R, mS-t S-re válts előbb!)", answer: 250, unit: "Ω", tolerance: 1, explanation: "4 mS = 0,004 S. R = 1/G = 1/0,004 = 250 Ω." },
  { id: "e11", topic: "units", question: "Számítsd ki: 10² · 10⁵ = 10^?", answer: 7, unit: "(kitevő)", tolerance: 0, explanation: "Szorzásnál a kitevők összeadódnak: 2+5=7, tehát 10⁷." },
  { id: "e12", topic: "units", question: "Számítsd ki: 10⁸ : 10³ = 10^?", answer: 5, unit: "(kitevő)", tolerance: 0, explanation: "Osztásnál a kitevők kivonódnak: 8-3=5, tehát 10⁵." },
  { id: "e13", topic: "units", question: "Számítsd ki: (10²)³ = 10^?", answer: 6, unit: "(kitevő)", tolerance: 0, explanation: "Hatványozásnál a kitevők szorzódnak: 2·3=6, tehát 10⁶." },

  // --- Ohm's law ---
  { id: "e14", topic: "ohms-law", question: "Egy 9V-os elemre 45Ω-os ellenállást kapcsolunk. Mekkora áram folyik? (A)", answer: 0.2, unit: "A", tolerance: 0.01, explanation: "I = U/R = 9/45 = 0,2 A." },
  { id: "e15", topic: "ohms-law", question: "2A folyik egy ellenálláson, rajta 30V esik. Mekkora az ellenállás? (Ω)", answer: 15, unit: "Ω", tolerance: 0.1, explanation: "R = U/I = 30/2 = 15 Ω." },
  { id: "e16", topic: "ohms-law", question: "Egy 100Ω-os ellenálláson 0,5A folyik. Mekkora a feszültség rajta? (V)", answer: 50, unit: "V", tolerance: 0.5, explanation: "U = R·I = 100·0,5 = 50 V." },

  // --- Series/parallel equivalents ---
  { id: "e17", topic: "series-parallel", question: "R1=5Ω, R2=10Ω, R3=15Ω sorba kapcsolva. Mekkora az eredő? (Ω)", answer: 30, unit: "Ω", tolerance: 0.1, explanation: "Soros eredő: Re = R1+R2+R3 = 5+10+15 = 30 Ω." },
  { id: "e18", topic: "series-parallel", question: "R1=6Ω és R2=3Ω párhuzamosan. Mekkora az eredő? (Ω)", answer: 2, unit: "Ω", tolerance: 0.05, explanation: "R = R1·R2/(R1+R2) = 6·3/9 = 18/9 = 2 Ω." },
  { id: "e19", topic: "series-parallel", question: "R1=R2=R3=30Ω mind párhuzamosan. Mekkora az eredő? (Ω)", answer: 10, unit: "Ω", tolerance: 0.1, explanation: "Egyforma ellenállásoknál Re = R/n = 30/3 = 10 Ω." },
  { id: "e20", topic: "series-parallel", question: "R1=4Ω sorban van a (R2=6Ω és R3=3Ω párhuzamos eredőjével). Mekkora a teljes eredő? (Ω)", answer: 6, unit: "Ω", tolerance: 0.1, explanation: "R2×R3 = 6·3/9 = 2Ω. Teljes eredő = R1+2 = 4+2 = 6Ω." },

  // --- Kirchhoff / voltage divider / current divider ---
  { id: "e21", topic: "voltage-divider", question: "R1=100Ω, R2=400Ω sorba kötve, Ube=10V. Mekkora Uki (R2 kimeneti feszültsége)? (V)", answer: 8, unit: "V", tolerance: 0.1, explanation: "Uki = Ube·R2/(R1+R2) = 10·400/500 = 8 V." },
  { id: "e22", topic: "voltage-divider", question: "Egy hurokban U1=5V és U2=7V esik két ellenálláson sorosan. Ha a generátor Ug feszültsége ezekkel egyenlő az összeg szerint, mekkora Ug? (V)", answer: 12, unit: "V", tolerance: 0.1, explanation: "Kirchhoff II. törvénye: ΣU=0, tehát Ug = U1+U2 = 5+7 = 12V." },
  { id: "e23", topic: "voltage-divider", question: "Egy csomópontba 3A és 2A folyik be, és 4A folyik ki egy ágon. Mennyi folyik ki a másik ágon? (A)", answer: 1, unit: "A", tolerance: 0.05, explanation: "Kirchhoff I. törvénye: befolyó=elfolyó. 3+2=5A folyik be, ebből 4A egy ágon folyik ki, a másikon 5-4=1A." },
  { id: "e24", topic: "voltage-divider", question: "R1=10Ω és R2=40Ω párhuzamos ágon 5A folyik be összesen. Mekkora áram jut R1-re? (A) (Tipp: a kisebb ellenálláson folyik a nagyobb áram)", answer: 4, unit: "A", tolerance: 0.1, explanation: "I1 = I·R2/(R1+R2) = 5·40/50 = 4A." },

  // --- Specific resistance / wire sizing ---
  { id: "e25", topic: "wire-sizing", question: "Számítsd ki egy 50m hosszú réz vezeték ellenállását, ha keresztmetszete 2,5mm² (ρ_Cu=0,0175 Ωmm²/m). (Ω)", answer: 0.35, unit: "Ω", tolerance: 0.02, explanation: "R = ρ·l/A = 0,0175·50/2,5 = 0,35 Ω." },
  { id: "e26", topic: "wire-sizing", question: "Mekkora egy 4mm² átmérőjű kör keresztmetszete? (mm², kerekítve 2 tizedesre)", answer: 12.57, unit: "mm²", tolerance: 0.1, explanation: "A = d²·π/4 = 16·3,1416/4 = 12,57 mm²." },

  // --- Power / energy / efficiency ---
  { id: "e27", topic: "power-energy", question: "Egy 230V-os hálózatról 8A-t felvevő fogyasztó teljesítménye? (W)", answer: 1840, unit: "W", tolerance: 5, explanation: "P = U·I = 230·8 = 1840 W." },
  { id: "e28", topic: "power-energy", question: "Egy 3kW teljesítményű fűtőtest mekkora áramot vesz fel 230V-on? (A, 2 tizedesre kerekítve)", answer: 13.04, unit: "A", tolerance: 0.1, explanation: "I = P/U = 3000/230 = 13,04 A." },
  { id: "e29", topic: "power-energy", question: "Egy 1500W-os hősugárzót naponta 4 órán át használnak. Hány kWh energiát fogyaszt egy nap alatt?", answer: 6, unit: "kWh", tolerance: 0.1, explanation: "W = P·t = 1,5kW·4h = 6 kWh." },
  { id: "e30", topic: "power-energy", question: "Egy generátor U0=12V, Rb=1Ω belső ellenállással, Rt=5Ω terheléssel. Mekkora az áram a körben? (A)", answer: 2, unit: "A", tolerance: 0.05, explanation: "I = U0/(Rb+Rt) = 12/6 = 2A." },
  { id: "e31", topic: "power-energy", question: "Az előző generátornál (U0=12V, Rb=1Ω, Rt=5Ω, I=2A) mekkora a hatásfok százalékban? (kerekítve egész %-ra)", answer: 83, unit: "%", tolerance: 1, explanation: "Uk=I·Rt=10V, Ph=Uk·I=20W, P0=U0·I=24W. η=20/24=0,833 → 83%." },

  // --- Star-delta transformation ---
  { id: "e32", topic: "star-delta", question: "Egy delta kapcsolásban minden ellenállás 9Ω. Mekkora lesz az egyenértékű csillag kapcsolás minden ága? (Ω)", answer: 3, unit: "Ω", tolerance: 0.1, explanation: "Delta→csillag egyenlő ellenállásoknál: RY = R/3 = 9/3 = 3Ω." },
  { id: "e33", topic: "star-delta", question: "Egy csillag kapcsolásban minden ág 4Ω. Mekkora lesz az egyenértékű delta kapcsolás minden oldala? (Ω)", answer: 12, unit: "Ω", tolerance: 0.1, explanation: "Csillag→delta egyenlő ellenállásoknál: RΔ = 3R = 3·4 = 12Ω." },

  // --- TT system calculations ---
  { id: "e34", topic: "grounding-and-protection", question: "TT rendszerben U₀=230V, Rcs=8Ω, Ra=12Ω. Mekkora a zárlati áram Iz? (A, kerekítve 2 tizedesre)", answer: 11.5, unit: "A", tolerance: 0.1, explanation: "Iz = U₀/(Rcs+Ra) = 230/(8+12) = 230/20 = 11,5 A." },
  { id: "e35", topic: "grounding-and-protection", question: "TT rendszerben Iz=15A és Ra=3Ω. Mekkora az érintési feszültség UL? (V)", answer: 45, unit: "V", tolerance: 0.5, explanation: "UL = Iz × Ra = 15 × 3 = 45 V. Ez kisebb 50V-nál, tehát megengedett." },
  { id: "e36", topic: "grounding-and-protection", question: "TT rendszerben U₀=230V, Rcs=10Ω, Ra=5Ω. Az érintési feszültség UL megengedett-e? (1=igen, 0=nem)", answer: 1, unit: "(1/0)", tolerance: 0, explanation: "Iz=230/15=15,33A → UL=15,33×5=76,67V. Ez nagyobb 50V-nál, NEM megengedett! Válasz: 0 (nem)." },

  // --- Protection conductor sizing ---
  { id: "e37", topic: "grounding-and-protection", question: "Ha a fázisvezető 10 mm², mekkora legyen a PE vezető? (mm²)", answer: 10, unit: "mm²", tolerance: 0, explanation: "16 mm² alatt a PE azonos a fázisvezetővel: 10 mm²." },
  { id: "e38", topic: "grounding-and-protection", question: "Ha a fázisvezető 25 mm², mekkora legyen a PE vezető? (mm²)", answer: 16, unit: "mm²", tolerance: 0, explanation: "16-35 mm² között a PE mindig 16 mm²." },
  { id: "e39", topic: "grounding-and-protection", question: "Ha a fázisvezető 50 mm², mekkora legyen a PE vezető? (mm²)", answer: 25, unit: "mm²", tolerance: 0, explanation: "35 mm² felett a PE = fázisvezető / 2 = 50/2 = 25 mm²." },

  // --- Loop impedance calculations (MCB protection) ---
  { id: "e40", topic: "grounding-and-protection", question: "B10 kismegszakító esetén (α=5) mekkora lehet max. a hurokimpedancia (Zs)? U₀=230V. (Ω, 1 tizedesre)", answer: 4.6, unit: "Ω", tolerance: 0.1, explanation: "Zs < U₀/(α×Iₙ) = 230/(5×10) = 230/50 = 4,6 Ω." },
  { id: "e41", topic: "grounding-and-protection", question: "C16 kismegszakító esetén (α=10) mekkora lehet max. a hurokimpedancia (Zs)? U₀=230V. (Ω, 2 tizedesre)", answer: 1.44, unit: "Ω", tolerance: 0.02, explanation: "Zs < U₀/(α×Iₙ) = 230/(10×16) = 230/160 = 1,4375 ≈ 1,44 Ω." },
  { id: "e42", topic: "grounding-and-protection", question: "D20 kismegszakító esetén (α=20) mekkora lehet max. a hurokimpedancia (Zs)? U₀=230V. (Ω, 2 tizedesre)", answer: 0.58, unit: "Ω", tolerance: 0.02, explanation: "Zs < U₀/(α×Iₙ) = 230/(20×20) = 230/400 = 0,575 ≈ 0,58 Ω." },

  // --- Grounding electrode resistance calculation ---
  { id: "e43", topic: "grounding-systems", question: "Függőleges földelő rúd: ρ=100Ωm, L=2m, d=0,016m. ln(500)≈6,21. Mekkora Ra? (Ω, egész számra kerekítve)", answer: 49, unit: "Ω", tolerance: 2, explanation: "Ra = ρ/(2πL) × ln(4L/d) = 100/12,57 × 6,21 = 7,96 × 6,21 ≈ 49,4 Ω." },
  { id: "e44", topic: "grounding-systems", question: "Ha egy földelő elektróda Ra=60Ω, és 3 darabot kapcsolunk párhuzamosan (η=1 ideális esetben), mekkora lesz az összes Ra? (Ω)", answer: 20, unit: "Ω", tolerance: 1, explanation: "Ra(összes) = Ra/n = 60/3 = 20 Ω (ideális esetben η=1)." },
  { id: "e45", topic: "grounding-systems", question: "Homokos talaj fajlagos ellenállása tipikusan melyik tartományba esik? Válaszd: 1=10-40, 2=100-200, 3=200-2000. (1/2/3)", answer: 3, unit: "(szám)", tolerance: 0, explanation: "Homok fajlagos ellenállása: 200-2000 Ωm, tehát a válasz 3." },

  // --- EPH conductor cross-sections ---
  { id: "e46", topic: "grounding-and-protection", question: "Mekkora a réz EPH-gerincvezető minimális keresztmetszete? (mm²)", answer: 6, unit: "mm²", tolerance: 0, explanation: "Réz EPH-gerincvezető: 6 mm²." },
  { id: "e47", topic: "grounding-and-protection", question: "Mekkora az alumínium EPH-összekötő (mechanikai védelemmel) minimális keresztmetszete? (mm²)", answer: 16, unit: "mm²", tolerance: 0, explanation: "Alumínium EPH-összekötő mechanikai védelemmel: 16 mm²." },
  { id: "e48", topic: "grounding-and-protection", question: "Mekkora a réz EPH-összekötő (mechanikai védettség nélkül) minimális keresztmetszete? (mm²)", answer: 4, unit: "mm²", tolerance: 0, explanation: "Réz EPH-összekötő mechanikai védettség nélkül: 4 mm²." },

  // --- Electrical safety basics ---
  { id: "e49", topic: "electrical-safety-basics", question: "50 Hz-es váltakozó áram esetén mekkora az érzékelési küszöb? (mA)", answer: 1, unit: "mA", tolerance: 0, explanation: "50 Hz-es váltakozó áram esetén általában 1 mA az érzékelési küszöb." },
  { id: "e50", topic: "electrical-safety-basics", question: "Mekkora az elengedési áramerősség felső határa? (mA)", answer: 15, unit: "mA", tolerance: 0, explanation: "10-15 mA az elengedési áramerősség, fölötte az áramütött nem tudja a megszorított tárgyat elengedni." },
  { id: "e51", topic: "electrical-safety-basics", question: "AC esetén hány V-nál nagyobb feszültség minősül nagyfeszültségnek? (V)", answer: 1000, unit: "V", tolerance: 0, explanation: "AC esetén 1000 V-nál nagyobb feszültség minősül nagyfeszültségnek." },
  { id: "e52", topic: "electrical-safety-basics", question: "DC esetén hány V-nál nagyobb feszültség minősül nagyfeszültségnek? (V)", answer: 1500, unit: "V", tolerance: 0, explanation: "DC esetén 1500 V-nál nagyobb feszültség minősül nagyfeszültségnek." },
  { id: "e53", topic: "electrical-safety-basics", question: "Mekkora a megengedett érintési feszültség limitje normál körülmények között AC esetén? (V)", answer: 50, unit: "V", tolerance: 0, explanation: "AC esetén normál körülmények között a megengedett érintési feszültség limitje 50 V." },

  // --- Protection classes ---
  { id: "e54", topic: "protection-classes", question: "Hány védelmi osztály létezik? (0, I, II, III - összesen hány?)", answer: 4, unit: "db", tolerance: 0, explanation: "Négy védelmi osztály létezik: 0, I, II, III." },
  { id: "e55", topic: "protection-classes", question: "Mekkora a törpefeszültség felső határa AC esetén? (V)", answer: 50, unit: "V", tolerance: 0, explanation: "A törpefeszültség AC esetén maximum 50 V." },
  { id: "e56", topic: "protection-classes", question: "Mekkora a törpefeszültség felső határa DC esetén? (V)", answer: 120, unit: "V", tolerance: 0, explanation: "A törpefeszültség DC esetén maximum 120 V." },

  // --- AVK / RCD ---
  { id: "e57", topic: "avk-rcd", question: "Lakásokban jellemzően hány mA érzékenységű AVK-t alkalmaznak? (mA)", answer: 30, unit: "mA", tolerance: 0, explanation: "Lakásokban jellemzően 30 mA érzékenységű AVK-t alkalmaznak." },
  { id: "e58", topic: "avk-rcd", question: "TN rendszerben lakás elosztón In=25A AVK van, Iᐃ=30mA. Mekkora a max hurokimpedancia? U₀=230V. (kΩ, 2 tizedesre)", answer: 7.67, unit: "kΩ", tolerance: 0.05, explanation: "Zs = U₀/Iᐃ = 230/0,03 = 7666,67 Ω = 7,67 kΩ." },
  { id: "e59", topic: "avk-rcd", question: "Az S típusú (szelektív) AVK meg nem szólalási időhatára minimum hány ms? (ms)", answer: 130, unit: "ms", tolerance: 0, explanation: "Az S típusú (szelektív) AVK meg nem szólalási időhatára minimum 130 ms." },

  // --- Protection without PE ---
  { id: "e60", topic: "protection-without-pe", question: "Elválasztótranszformátor áttétele mennyi (primer:szekunder)? Válasz: például 2:1 esetén 2", answer: 1, unit: "(arány)", tolerance: 0, explanation: "Az elválasztótranszformátor 1:1 áttételű." },
  { id: "e61", topic: "protection-without-pe", question: "Hány fogyasztó működtethető egy elválasztótranszformátorról? (db)", answer: 1, unit: "db", tolerance: 0, explanation: "Egy elválasztótranszformátorról csak egy fogyasztó működtethető." },

  // --- IP protection ---
  { id: "e62", topic: "ip-protection", question: "Lakásban a villamos eszközök védettsége minimum IP2X. Az első számjegy (2) mit jelent? Válasz: hány mm-nél nagyobb testek ellen véd?", answer: 12.5, unit: "mm", tolerance: 0.1, explanation: "IP2X esetén védett a 12,5 mm-nél nagyobb átmérőjű szilárd testek behatolása ellen (ujjal nem érinthető)." },
  { id: "e63", topic: "ip-protection", question: "Fürdőszoba 0. zónájában (kád belseje) minimum milyen IP védettség szükséges? Csak a második számjegy (vízvédelem).", answer: 7, unit: "(szám)", tolerance: 0, explanation: "A 0. zónában (kád/zuhanytálca belseje) IPX7 védettség szükséges (időszakos vízbemerítés elleni védelem)." },
  { id: "e64", topic: "ip-protection", question: "IP44 védettség esetén a második számjegy (4) mit jelent? 1=csöpögő, 2=permetező, 3=eső, 4=fröccsenő víz", answer: 4, unit: "(szám)", tolerance: 0, explanation: "IP44 esetén a 4-es szám bármilyen irányból fröcskölő víz elleni védelmet jelent." },

  // --- De-energization ---
  { id: "e65", topic: "de-energization", question: "A feszültségmentesítés hány lépésből áll? (db)", answer: 5, unit: "lépés", tolerance: 0, explanation: "A feszültségmentesítés 5 lépésből áll, amelyek sorrendje fel nem cserélhető." },
  { id: "e66", topic: "de-energization", question: "Melyik lépés a földelés és rövidzárás? (1-5 között)", answer: 4, unit: "(sorszám)", tolerance: 0, explanation: "A 4. lépés a földelés, rövidzárás és töltések kisütése." },

  // --- Power system ---
  { id: "e67", topic: "power-system", question: "Mekkora a kisfeszültség felső határa AC esetén? (V)", answer: 1000, unit: "V", tolerance: 0, explanation: "Kisfeszültség AC esetén maximum 1000 V." },
  { id: "e68", topic: "power-system", question: "Mekkora a hálózati frekvencia Európában? (Hz)", answer: 50, unit: "Hz", tolerance: 0, explanation: "Európában a hálózati frekvencia 50 Hz." },
  { id: "e69", topic: "power-system", question: "A közcélú elosztóhálózat fázisfeszültsége mennyi? (V)", answer: 230, unit: "V", tolerance: 0, explanation: "A közcélú elosztóhálózat fázisfeszültsége 230 V (fázis-nulla között)." },
  { id: "e70", topic: "power-system", question: "A közcélú elosztóhálózat vonali feszültsége mennyi? (V)", answer: 400, unit: "V", tolerance: 0, explanation: "A közcélú elosztóhálózat vonali feszültsége 400 V (fázisok között)." },

  // --- Power plants ---
  { id: "e71", topic: "power-plants", question: "Magyarország 2024-es villamosenergia termelésében az atomenergia hány %-ot tesz ki? (%)", answer: 42.8, unit: "%", tolerance: 0.5, explanation: "2024-ben Magyarország villamosenergia termelésében az atomenergia 42,8%-ot tett ki." },
  { id: "e72", topic: "power-plants", question: "1 gramm uránból hány MW teljesítmény nyerhető 1 napig? (MW)", answer: 1, unit: "MW", tolerance: 0, explanation: "1 gramm uránból 1 MW teljesítmény nyerhető 1 napig." },
  { id: "e73", topic: "power-plants", question: "Szélerőműveknél az átlagos szélsebesség legalább hány m/s legyen a működéshez? (m/s)", answer: 5, unit: "m/s", tolerance: 0, explanation: "Szélerőműveknél az átlagos szélsebesség legalább 5 m/s legyen." },
  { id: "e74", topic: "power-plants", question: "HMKE max. csatlakozási teljesítménye mennyi? (kVA)", answer: 50, unit: "kVA", tolerance: 0, explanation: "Háztartási méretű kiserőmű (HMKE) max. csatlakozási teljesítménye 50 kVA." },

  // --- Network topology ---
  { id: "e75", topic: "network-topology", question: "Hány vezetős a kisfeszültségű hálózat? (L1, L2, L3, PEN - összesen?)", answer: 4, unit: "db", tolerance: 0, explanation: "A kisfeszültségű hálózat négyvezetős: L1, L2, L3, PEN." },
  { id: "e76", topic: "network-topology", question: "Sugaras hálózatnál hány úton kaphat energiát egy fogyasztó? (db)", answer: 1, unit: "db", tolerance: 0, explanation: "Sugaras hálózatnál a fogyasztó egyetlen vezetéken, egy úton kap energiát." },
  { id: "e77", topic: "network-topology", question: "Hurkolt hálózat esetén minimum hány táppontról látják el a fogyasztókat? (db)", answer: 2, unit: "db", tolerance: 0, explanation: "Hurkolt hálózat esetén egyidejűleg több (minimum 2) tápponton keresztül látják el a fogyasztókat." },

  // --- Poles and lines ---
  { id: "e78", topic: "poles-lines", question: "Kisfeszültségen az oszlopköz körülbelül hány m? (m)", answer: 30, unit: "m", tolerance: 5, explanation: "Kisfeszültségen az oszlopköz körülbelül 30 m, de függ a terepviszonyoktól." },
  { id: "e79", topic: "poles-lines", question: "Oszlop alapozási mélysége minimum hány m? (m)", answer: 1.5, unit: "m", tolerance: 0.1, explanation: "Az alapozási mélység minimum 1,5 m (vagy az oszlop 1/6-od része, ha az nagyobb)." },
  { id: "e80", topic: "poles-lines", question: "Kisfeszültségű hálózaton hány méterenként kell földelést alkalmazni? (m)", answer: 250, unit: "m", tolerance: 50, explanation: "Kisfeszültségű hálózaton 200-300 méterenként kell földelést alkalmazni." },
  { id: "e81", topic: "poles-lines", question: "B12/4 jelölésű betonoszlop törőereje hány kN? (kN)", answer: 40, unit: "kN", tolerance: 0, explanation: "B12/4 jelölésű betonoszlop törőereje 40 kN (a 4-es szám 4×10 kN-t jelent)." },

  // --- More star-delta transformations with different resistances ---
  { id: "e82", topic: "star-delta", question: "Csillag kapcsolásban R1=6Ω, R2=3Ω, R3=6Ω. Mekkora a delta kapcsolás R12 oldala? (Ω)", answer: 12, unit: "Ω", tolerance: 0.1, explanation: "Csillag→delta: R12 = R1 + R2 + (R1×R2)/R3 = 6 + 3 + (6×3)/6 = 6 + 3 + 3 = 12Ω." },
  { id: "e83", topic: "star-delta", question: "Csillag kapcsolásban R1=10Ω, R2=5Ω, R3=10Ω. Mekkora a delta kapcsolás R23 oldala? (Ω)", answer: 20, unit: "Ω", tolerance: 0.1, explanation: "Csillag→delta: R23 = R2 + R3 + (R2×R3)/R1 = 5 + 10 + (5×10)/10 = 5 + 10 + 5 = 20Ω." },
  { id: "e84", topic: "star-delta", question: "Delta kapcsolásban R12=12Ω, R23=6Ω, R31=12Ω. Mekkora a csillag kapcsolás R1 ága? (Ω, 1 tizedesre)", answer: 4.8, unit: "Ω", tolerance: 0.1, explanation: "Delta→csillag: R1 = (R12×R31)/(R12+R23+R31) = (12×12)/(12+6+12) = 144/30 = 4,8Ω." },
  { id: "e85", topic: "star-delta", question: "Delta kapcsolásban R12=15Ω, R23=10Ω, R31=15Ω. Mekkora a csillag kapcsolás R2 ága? (Ω, 2 tizedesre)", answer: 3.75, unit: "Ω", tolerance: 0.05, explanation: "Delta→csillag: R2 = (R23×R12)/(R12+R23+R31) = (10×15)/(15+10+15) = 150/40 = 3,75Ω." },
  { id: "e86", topic: "capacitor-basics", question: "Egy kondenzátort 250 mA árammal 2 percig töltünk. Mekkora töltés kerül rá? (C)", answer: 30, unit: "C", tolerance: 1, explanation: "Q = I·t = 0,25 A · 120 s = 30 C." },
  { id: "e87", topic: "capacitor-basics", question: "Két fémlemez távolsága 2 mm, közöttük 400 V feszültség van (homogén tér). Mekkora a villamos térerősség? (kV/m)", answer: 200, unit: "kV/m", tolerance: 1, explanation: "E = U/d = 400 / 0,002 = 200000 V/m = 200 kV/m." },
  { id: "e88", topic: "capacitor-basics", question: "Egy kondenzátorra 22 V feszültségnél 2,2 mC töltés kerül. Mekkora a kapacitása? (µF)", answer: 100, unit: "µF", tolerance: 1, explanation: "C = Q/U = 2,2·10⁻³ / 22 = 1·10⁻⁴ F = 100 µF." },
  { id: "e89", topic: "capacitor-basics", question: "Síkkondenzátor: fegyverzet felülete 50 cm², távolságuk 0,5 mm, a dielektrikum ε_r = 5. Mekkora a kapacitás? (pF, egészre kerekítve)", answer: 443, unit: "pF", tolerance: 2, explanation: "C = ε₀·ε_r·A/d = 8,86·10⁻¹² · 5 · 0,005 / 0,0005 = 443,0 pF ≈ 443 pF." },
  { id: "e90", topic: "capacitor-circuits", question: "Három kondenzátor párhuzamosan: 10 µF, 22 µF és 47 µF. Mekkora az eredő kapacitás? (µF)", answer: 79, unit: "µF", tolerance: 1, explanation: "Párhuzamos kapcsolásnál a kapacitások összeadódnak: 10 + 22 + 47 = 79 µF." },
  { id: "e91", topic: "capacitor-circuits", question: "Egy 10 µF-os és egy 40 µF-os kondenzátort sorba kötünk. Mekkora az eredő kapacitás? (µF)", answer: 8, unit: "µF", tolerance: 0.1, explanation: "Soros kapcsolás, replusz: C = C₁·C₂/(C₁+C₂) = 10·40/50 = 8 µF." },
  { id: "e92", topic: "capacitor-circuits", question: "Egy 100 µF-os kondenzátor 400 V-ra van feltöltve. Mekkora a tárolt energia? (J)", answer: 8, unit: "J", tolerance: 0.1, explanation: "W = C·U²/2 = 10⁻⁴ · 400² / 2 = 8,0 J." },
  { id: "e93", topic: "capacitor-circuits", question: "Egy 10 µF-os és egy 40 µF-os kondenzátor sorosan van kötve 100 V-ra. Mekkora feszültség esik a 10 µF-os kondenzátoron? (V)", answer: 80, unit: "V", tolerance: 1, explanation: "C_e = 8 µF, Q = C_e·U = 800 µC (mindkét kondenzátoron azonos). U₁ = Q/C₁ = 800/10 = 80 V. (A kisebb kapacitású kondenzátorra jut a nagyobb feszültség; U₂ = 20 V.)" },
  { id: "e94", topic: "capacitor-circuits", question: "Egy 220 µF-os kondenzátort 47 kΩ-os ellenálláson át sütünk ki. Körülbelül mennyi idő múlva tekinthető kisütöttnek (5τ)? (s, 1 tizedesre)", answer: 51.7, unit: "s", tolerance: 0.2, explanation: "τ = R·C = 47 000 · 220·10⁻⁶ = 10,34 s. 5τ = 51,7 s." },
  { id: "e95", topic: "magnetic-field", question: "Egy tekercs 500 menetes, 0,2 m hosszú, árama 0,4 A. Mekkora a mágneses térerősség a tekercsben? (A/m)", answer: 1000, unit: "A/m", tolerance: 1, explanation: "H = N·I/l = 500 · 0,4 / 0,2 = 1000 A/m." },
  { id: "e96", topic: "magnetic-field", question: "Vasmagos tekercsben H = 1000 A/m, a vasmag μ_r = 400. Mekkora az indukció? (mT, 1 tizedesre)", answer: 502.7, unit: "mT", tolerance: 0.5, explanation: "B = μ₀·μ_r·H = 4π·10⁻⁷ · 400 · 1000 = 0,5027 T = 502,7 mT." },
  { id: "e97", topic: "magnetic-field", question: "Egy 20 cm² keresztmetszetű vasmagban az indukció 0,5 T. Mekkora a fluxus? (mWb)", answer: 1, unit: "mWb", tolerance: 0.1, explanation: "Φ = B·A = 0,5 · 20·10⁻⁴ = 0,0010 Wb = 1,0 mWb." },
  { id: "e98", topic: "magnetic-field", question: "Egy 0,25 m hosszú vezetőn 15 A áram folyik, merőleges 0,8 T-s mágneses térben. Mekkora erő hat rá? (N)", answer: 3, unit: "N", tolerance: 0.1, explanation: "F = B·I·l = 0,8 · 15 · 0,25 = 3,0 N." },
  { id: "e99", topic: "induction-inductance", question: "Egy 0,5 m hosszú vezetőt 12 m/s sebességgel mozgatunk merőlegesen egy 0,8 T-s térben. Mekkora feszültség indukálódik? (V)", answer: 4.8, unit: "V", tolerance: 0.1, explanation: "U_i = B·l·v = 0,8 · 0,5 · 12 = 4,8 V." },
  { id: "e100", topic: "induction-inductance", question: "Egy 0,2 H-s tekercsben az áram 5 ms alatt 3 A-rel változik. Mekkora az önindukciós feszültség? (V)", answer: 120, unit: "V", tolerance: 1, explanation: "U_i = L·ΔI/Δt = 0,2 · 3 / 0,005 = 120 V." },
  { id: "e101", topic: "induction-inductance", question: "Egy szolenoid adatai: N = 100, l = 0,1 m, A = 4 cm², μ_r = 200. Mekkora az induktivitása? (mH, 1 tizedesre)", answer: 10.1, unit: "mH", tolerance: 0.2, explanation: "L = μ₀·μ_r·N²·A/l = 4π·10⁻⁷ · 200 · 100² · 4·10⁻⁴ / 0,1 = 10,05 mH ≈ 10,1 mH." },
  { id: "e102", topic: "induction-inductance", question: "Egy valós tekercs induktivitása 2 H, ellenállása 40 Ω. Mekkora az időállandó? (ms)", answer: 50, unit: "ms", tolerance: 1, explanation: "τ = L/R = 2 / 40 = 0,05 s = 50 ms." },
  { id: "e103", topic: "induction-inductance", question: "Két tekercs párhuzamosan: 30 mH és 60 mH (nincs csatolás). Mekkora az eredő induktivitás? (mH)", answer: 20, unit: "mH", tolerance: 1, explanation: "Replusz: L = 30·60/(30+60) = 20 mH." },
  { id: "e104", topic: "induction-inductance", question: "Egy 0,5 H-s tekercsben 2 A áram folyik. Mekkora a mágneses energiája? (J)", answer: 1, unit: "J", tolerance: 0.1, explanation: "W = L·I²/2 = 0,5 · 2² / 2 = 1,0 J." },
  { id: "e105", topic: "ac-basics", question: "Egy váltakozó feszültség frekvenciája 400 Hz. Mekkora a periódusideje? (ms)", answer: 2.5, unit: "ms", tolerance: 0.1, explanation: "T = 1/f = 1/400 = 0,0025 s = 2,5 ms." },
  { id: "e106", topic: "ac-basics", question: "Mekkora a 400 V-os (effektív) vonali feszültség csúcsértéke? (V, egészre kerekítve)", answer: 566, unit: "V", tolerance: 1, explanation: "U_p = U_eff·√2 = 400 · 1,414 = 565,7 V ≈ 566 V." },
  { id: "e107", topic: "ac-basics", question: "Egy szinuszos áram csúcsértéke 14,14 A. Mekkora az effektív értéke? (A)", answer: 10, unit: "A", tolerance: 0.1, explanation: "I_eff = I_p/√2 = 14,14/1,414 = 10,0 A ≈ 10 A." },
  { id: "e108", topic: "ac-basics", question: "A 230 V / 50 Hz hálózati feszültség pillanatértéke mennyi a t = 1/300 s időpillanatban (a nulla átmenettől számítva)? (V, egészre kerekítve)", answer: 282, unit: "V", tolerance: 1, explanation: "U_p = 230·√2 = 325,27 V, ωt = 2π·50/300 = 60° = 1,047 rad. u = 325,27·sin 60° = 281,7 V ≈ 282 V." },
  { id: "e109", topic: "ac-basics", question: "50 Hz-en az áram 2,5 ms-ot késik a feszültséghez képest. Mekkora a fáziseltérés? (°)", answer: 45, unit: "°", tolerance: 1, explanation: "T = 20 ms. φ = 360° · Δt/T = 360° · 2,5/20 = 45°." },
  { id: "e110", topic: "ac-basics", question: "230 V-os hálózatra kötött 46 Ω-os fűtőellenállás teljesítménye? (W)", answer: 1150, unit: "W", tolerance: 1, explanation: "I = U/R = 5 A, P = U·I = 230 · 5 = 1150 W (ohmos fogyasztón a fázisszög 0)." },
  { id: "e111", topic: "reactance-impedance", question: "Mekkora egy L = 50 mH-s tekercs induktív reaktanciája 50 Hz-en? (Ω, 1 tizedesre)", answer: 15.7, unit: "Ω", tolerance: 0.1, explanation: "X_L = 2π·f·L = 2π·50·0,05 = 15,71 Ω." },
  { id: "e112", topic: "reactance-impedance", question: "Mekkora egy C = 10 µF-os kondenzátor kapacitív reaktanciája 50 Hz-en? (Ω, 1 tizedesre)", answer: 318.3, unit: "Ω", tolerance: 0.2, explanation: "X_C = 1/(2π·f·C) = 1/(2π·50·10⁻⁵) = 318,31 Ω." },
  { id: "e113", topic: "reactance-impedance", question: "Egy ideális (ellenállás nélküli) 0,1 H-s tekercset 230 V / 50 Hz hálózatra kötünk. Mekkora áram folyik? (A, 2 tizedesre)", answer: 7.32, unit: "A", tolerance: 0.03, explanation: "X_L = 2π·50·0,1 = 31,42 Ω, I = U/X_L = 230/31,42 = 7,32 A. Az áram 90°-ot késik." },
  { id: "e114", topic: "reactance-impedance", question: "Egy 4 µF-os kondenzátort 230 V / 50 Hz hálózatra kötünk. Mekkora áram folyik? (mA, egészre kerekítve)", answer: 289, unit: "mA", tolerance: 2, explanation: "X_C = 1/(2π·50·4·10⁻⁶) = 795,8 Ω, I = U/X_C = 289,0 mA. Az áram 90°-ot siet." },
  { id: "e115", topic: "reactance-impedance", question: "Milyen frekvencián lesz egy 100 mH-s tekercs reaktanciája 100 Ω? (Hz, 1 tizedesre)", answer: 159.2, unit: "Hz", tolerance: 0.3, explanation: "X_L = 2π·f·L ⇒ f = X_L/(2π·L) = 100/(2π·0,1) = 159,15 Hz." },
  { id: "e116", topic: "reactance-impedance", question: "Mekkora egy 100 nF-os kondenzátor reaktanciája 1 kHz-en? (Ω, egészre kerekítve)", answer: 1592, unit: "Ω", tolerance: 2, explanation: "X_C = 1/(2π·1000·10⁻⁷) = 1591,5 Ω ≈ 1592 Ω." },
  { id: "e117", topic: "rl-circuits", question: "Soros RL kör: R = 100 Ω, L = 100 mH, f = 1 kHz. Mekkora az impedancia? (Ω, egészre kerekítve)", answer: 636, unit: "Ω", tolerance: 2, explanation: "X_L = 2π·1000·0,1 = 628,3 Ω. Z = √(R² + X_L²) = √(100² + 628²) = 636,2 Ω." },
  { id: "e118", topic: "rl-circuits", question: "Ugyanennek a soros RL körnek (R = 100 Ω, X_L = 628 Ω) mekkora a fázisszöge? (°, 1 tizedesre)", answer: 80.95, unit: "°", tolerance: 0.2, explanation: "tg φ = X_L/R = 628/100 = 6,28 ⇒ φ = 80,95°. Az áram késik a feszültséghez képest." },
  { id: "e119", topic: "rl-circuits", question: "Soros RL kör: R = 60 Ω, X_L = 80 Ω, U = 230 V. Mekkora feszültség esik a tekercsen? (V)", answer: 184, unit: "V", tolerance: 1, explanation: "Z = √(60² + 80²) = 100 Ω, I = 230/100 = 2,3 A. U_L = I·X_L = 2,3·80 = 184 V. (U_R = 138 V, √(138²+184²) = 230 V.)" },
  { id: "e120", topic: "rl-circuits", question: "Soros RL kör: R = 100 Ω, L = 100 mH. Mekkora a határfrekvencia? (Hz, 1 tizedesre)", answer: 159.2, unit: "Hz", tolerance: 0.3, explanation: "f_h = R/(2π·L) = 100/(2π·0,1) = 159,15 Hz. Itt X_L = R, φ = 45°." },
  { id: "e121", topic: "rl-circuits", question: "Párhuzamos RL kör: R = 300 Ω, X_L = 400 Ω. Mekkora az eredő impedancia? (Ω)", answer: 240, unit: "Ω", tolerance: 1, explanation: "Z = R·X_L/√(R² + X_L²) = 300·400/500 = 240 Ω. (Mindig kisebb a kisebb tagnál: 240 < 300.)" },
  { id: "e122", topic: "rl-circuits", question: "Párhuzamos RL kör: R = X_L = 100 Ω, U = 230 V. Mekkora az eredő (főági) áram? (A, 2 tizedesre)", answer: 3.25, unit: "A", tolerance: 0.03, explanation: "I_R = 2,3 A, I_L = 2,3 A, I = √(I_R² + I_L²) = 3,253 A ≈ 3,25 A (nem 4,6 A!)." },
  { id: "e123", topic: "rl-circuits", question: "Egy tekercsen 12 V egyenfeszültségnél 60 mA, 12 V / 50 Hz váltakozó feszültségnél 15 mA áram folyik. Mekkora az induktivitása? (H, 2 tizedesre)", answer: 2.47, unit: "H", tolerance: 0.03, explanation: "R = 12/0,06 = 200 Ω (DC), Z = 12/0,015 = 800 Ω (AC). X_L = √(800² − 200²) = 774,6 Ω. L = X_L/(2π·50) = 2,466 H ≈ 2,47 H." },
  { id: "e124", topic: "rc-circuits", question: "Soros RC kör: R = 1 kΩ, C = 10 nF, f = 1 kHz. Mekkora az impedancia? (kΩ, 2 tizedesre)", answer: 15.95, unit: "kΩ", tolerance: 0.03, explanation: "X_C = 1/(2π·1000·10⁻⁸) = 15,92 kΩ. Z = √(1² + 15,92²) = 15,95 kΩ." },
  { id: "e125", topic: "rc-circuits", question: "Ugyanennek a soros RC körnek (R = 1 kΩ, C = 10 nF) mekkora a fázisszög nagysága 10 kHz-en? (°, 1 tizedesre)", answer: 57.9, unit: "°", tolerance: 0.3, explanation: "X_C = 1,592 kΩ. tg φ = X_C/R = 1,592 ⇒ |φ| = 57,86°. Az áram siet a feszültséghez képest." },
  { id: "e126", topic: "rc-circuits", question: "Mekkora a határfrekvenciája egy R = 1 kΩ, C = 10 nF soros RC tagnak? (kHz, 2 tizedesre)", answer: 15.92, unit: "kHz", tolerance: 0.05, explanation: "f_h = 1/(2π·R·C) = 1/(2π·1000·10⁻⁸) = 15,92 kHz." },
  { id: "e127", topic: "rc-circuits", question: "Párhuzamos RC kör: R = 1 kΩ, C = 1 µF, U = 230 V, f = 50 Hz. Mekkora az eredő áram? (mA, egészre kerekítve)", answer: 241, unit: "mA", tolerance: 2, explanation: "X_C = 3183 Ω. I_R = 230 mA, I_C = 230/3183 = 72,3 mA. I = √(I_R² + I_C²) = 241,1 mA." },
  { id: "e128", topic: "rc-circuits", question: "Soros RC kör: R = 1 kΩ, C = 1 µF, U = 230 V, f = 50 Hz. Mekkora feszültség esik a kondenzátoron? (V, egészre kerekítve)", answer: 219, unit: "V", tolerance: 2, explanation: "X_C = 3183 Ω, Z = 3336 Ω, I = 230/3336 = 68,9 mA. U_C = I·X_C = 219 V. (U_R = 68,9 V, √(U_R² + U_C²) = 230 V.)" },
  { id: "e129", topic: "rlc-resonance", question: "Mekkora a rezonanciafrekvencia, ha L = 1 mH és C = 3,3 nF? (kHz, 1 tizedesre)", answer: 87.6, unit: "kHz", tolerance: 0.2, explanation: "f₀ = 1/(2π√(L·C)) = 1/(2π·√(10⁻³·3,3·10⁻⁹)) = 87,61 kHz." },
  { id: "e130", topic: "rlc-resonance", question: "Mekkora a rezonanciafrekvencia, ha L = 10 mH és C = 1 µF? (Hz, egészre kerekítve)", answer: 1592, unit: "Hz", tolerance: 2, explanation: "f₀ = 1/(2π√(0,01·10⁻⁶)) = 1591,5 Hz ≈ 1592 Hz." },
  { id: "e131", topic: "rlc-resonance", question: "Soros RLC kör: R = 100 Ω, X_L = 628 Ω, X_C = 482 Ω. Mekkora az impedancia? (Ω, egészre kerekítve)", answer: 177, unit: "Ω", tolerance: 1, explanation: "Z = √(R² + (X_L − X_C)²) = √(100² + 146²) = 177,0 Ω ≈ 177 Ω." },
  { id: "e132", topic: "rlc-resonance", question: "Soros rezgőkör rezonancián: R = 10 Ω, X_L = X_C = 100 Ω, a generátor 10 V. Mekkora feszültség esik a tekercsen? (V)", answer: 100, unit: "V", tolerance: 1, explanation: "Rezonancián Z = R = 10 Ω, I = U/R = 1 A. U_L = I·X_L = 1 · 100 = 100 V: a generátorfeszültség tízszerese (feszültségtúllendülés). U_C is ugyanennyi." },
  { id: "e133", topic: "rlc-resonance", question: "Párhuzamos RLC kör: R = 100 Ω, X_L = 50 Ω, X_C = 100 Ω. Mekkora az eredő impedancia? (Ω, 1 tizedesre)", answer: 70.7, unit: "Ω", tolerance: 0.2, explanation: "Y = √(G² + (B_L − B_C)²) = √(0,01² + (0,02 − 0,01)²) = 0,01414 S. Z = 1/Y = 70,7 Ω." },
  { id: "e134", topic: "rlc-resonance", question: "Mekkora induktivitás kell egy 10 µF-os kondenzátor mellé, hogy a rezonanciafrekvencia 50 Hz legyen? (H, 2 tizedesre)", answer: 1.01, unit: "H", tolerance: 0.02, explanation: "f₀ = 1/(2π√(LC)) ⇒ L = 1/((2π·f₀)²·C) = 1/(314,16²·10⁻⁵) = 1,013 H." },
  { id: "e135", topic: "ac-power", question: "Egy villanymotor adatai: 230 V, 5,8 A, cos φ = 0,62. Mekkora a látszólagos teljesítménye? (VA)", answer: 1334, unit: "VA", tolerance: 1, explanation: "S = U·I = 230 · 5,8 = 1334 VA." },
  { id: "e136", topic: "ac-power", question: "Ugyanennek a motornak (230 V, 5,8 A, cos φ = 0,62) mekkora a hatásos teljesítménye? (W, 1 tizedesre)", answer: 827.1, unit: "W", tolerance: 0.5, explanation: "P = S·cos φ = 1334 · 0,62 = 827,08 W." },
  { id: "e137", topic: "ac-power", question: "Ugyanennek a motornak (S = 1334 VA, P = 827,08 W) mekkora a meddő teljesítménye? (VAr, egészre kerekítve)", answer: 1047, unit: "VAr", tolerance: 2, explanation: "Q = √(S² − P²) = √(1334² − 827,08²) = 1046,7 VAr ≈ 1047 VAr (vagy Q = S·sin φ, φ = 51,68°)." },
  { id: "e138", topic: "ac-power", question: "Egy fogyasztó 230 V-on 7,5 A-t vesz fel, a wattmérő 1,2 kW-ot mutat. Mekkora a teljesítménytényező? (3 tizedesre)", answer: 0.696, unit: "", tolerance: 0.005, explanation: "S = 230 · 7,5 = 1725 VA. cos φ = P/S = 1200/1725 = 0,696." },
  { id: "e139", topic: "ac-power", question: "Egy generátor hatásos teljesítménye 46 kW, meddő teljesítménye 34,5 kVAr. Mekkora a látszólagos teljesítménye? (kVA)", answer: 57.5, unit: "kVA", tolerance: 0.1, explanation: "S = √(P² + Q²) = √(46² + 34,5²) = 57,5 kVA. (cos φ = 46/57,5 = 0,8)" },
  { id: "e140", topic: "ac-power", question: "Soros RL kör: R = 30 Ω, X_L = 40 Ω, U = 100 V. Mekkora a hatásos teljesítmény? (W)", answer: 120, unit: "W", tolerance: 1, explanation: "Z = 50 Ω, I = 2 A. P = I²·R = 4 · 30 = 120 W. (Q = I²·X_L = 160 VAr, S = 200 VA, cos φ = 0,6.)" },
  { id: "e141", topic: "power-factor-correction", question: "Egy 5 kW hatásos teljesítményű fogyasztó cos φ-je 0,7. Mekkora párhuzamos kondenzátor kell a 230 V / 50 Hz hálózaton cos φ = 0,95-re javításhoz? (µF, egészre kerekítve)", answer: 208, unit: "µF", tolerance: 2, explanation: "tg φ₁ = 1,020, tg φ₂ = 0,3287. Q_C = 5000·(1,020 − 0,3287) = 3458 VAr. C = Q_C/(ω·U²) = 3458/(314,16·230²) = 208,1 µF ≈ 208 µF." },
  { id: "e142", topic: "power-factor-correction", question: "Egy motor: 230 V, 4,8 A, cos φ = 0,62. Mekkora kondenzátor viszi cos φ = 1-re? (µF, 1 tizedesre)", answer: 52.1, unit: "µF", tolerance: 0.5, explanation: "S = 1104 VA, P = 684,5 W, Q = √(S² − P²) = 866,2 VAr. C = Q/(ω·U²) = 866,2/(314,16·230²) = 52,12 µF." },
  { id: "e143", topic: "power-factor-correction", question: "Egy 5 kW-os fogyasztó cos φ-jét 0,7-ről 0,95-re javítjuk (230 V). Mekkora lesz a felvett áram a javítás után? (A, 1 tizedesre)", answer: 22.9, unit: "A", tolerance: 0.2, explanation: "I = P/(U·cos φ) = 5000/(230·0,95) = 22,88 A (a javítás előtt 5000/(230·0,7) = 31,1 A volt)." },
  { id: "e144", topic: "power-factor-correction", question: "Egy 2 kW hatásos teljesítményű fogyasztó cos φ-jét 0,6-ról 0,9-re javítjuk. Mekkora meddő teljesítményt kell a kondenzátornak kompenzálnia? (VAr, egészre kerekítve)", answer: 1698, unit: "VAr", tolerance: 3, explanation: "Q_C = P·(tg φ₁ − tg φ₂) = 2000·(1,3333 − 0,4843) = 1698,0 VAr ≈ 1698 VAr." },
  { id: "e145", topic: "power-factor-correction", question: "Hányszoros a vezetékveszteség cos φ = 0,7-nél ugyanakkora hatásos teljesítmény mellett, mint cos φ = 1-nél? (2 tizedesre)", answer: 2.04, unit: "", tolerance: 0.02, explanation: "I = P/(U·cos φ), a veszteség I²·R_v-vel arányos, ezért a viszony (1/0,7)² = 2,04." }
];

