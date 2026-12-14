import type { FormatId } from '../catalog.ts';
import type { Editorial, HubCopy } from '../editorial.ts';

const BRAND = ' | MeasureOver';

export const svHub: HubCopy = {
  title: `Mått på papper för affisch och foto${BRAND}`,
  description:
    'Mått på A- och B-serien, US Letter, Legal och Tabloid, affischer (50×70, 70×100) och fotostorlekar. Millimeter, centimeter, tum och pixlar vid 300, 150 och 72 dpi.',
  h1: 'Pappersstorlekar',
  intro: [
    'Här är arken som söks i Sverige och i Spanien: A-serien, B-serien, de tre amerikanska storlekarna, affischmåtten i jämna centimeter och fotolabbets kopior. Varje sida ger millimeter, centimeter, tum och pixlar vid 300, 150 och 72 dpi, och säger vilket närliggande format den inte får blandas ihop med.',
    'A och B kommer från ISO 216:2007, de beskurna måtten i millimeter. En affisch på 50×70 är varken A2 eller B2, och ett 10×15-foto är inte 4×6 tum. Skillnaden är några millimeter, precis så mycket att pappret inte går ner i ramen. Folio är inget svenskt standardark. Ordet betyder olika saker beroende på vem som säger det.',
    'Själva verktyget MeasureOver mäter en bild mot A6 till A0 samt US Letter, Legal och Tabloid. Resten av listan är uppslagsverk för den som ska beställa papper eller ram. Det finns ingen knapp för 50×70 eller B2.',
  ],
  groups: {
    'iso-a': {
      title: 'A-serien',
      blurb: 'Från A0 till A6. Varje ark är hälften av det förra, med proportionen √2. A4 är kontorets standard.',
    },
    'iso-b': {
      title: 'B-serien',
      blurb:
        'Mellanstorlekar i ISO 216. B1 och B2 liknar 70×100 och 50×70, men de är 7 mm ifrån.',
    },
    na: {
      title: 'Letter, Legal och Tabloid',
      blurb: 'Ark som är definierade i tum. Letter är inte A4, och Legal är inte skrivarens Folio.',
    },
    poster: {
      title: 'Affischer',
      blurb: 'Jämna centimeter, de som ramarna säljs i: 30×40, 40×50, 50×70, 70×100 och 61×91.',
    },
    photo: {
      title: 'Fotostorlekar',
      blurb: 'Från 9×13 till 20×30. Laboratoriets centimeter, inte tumstorleken med liknande namn.',
    },
    folio: {
      title: 'Folio',
      blurb:
        'Inget svenskt ark. I en spansk pappershandel är det A4. I en skrivardrivrutin är det ofta 8,5 × 13 tum.',
    },
  },
  faqs: [
    {
      q: 'Är 50×70 samma sak som B2?',
      a: 'Nej. Båda är 500 mm breda. B2 är 707 mm hög och 50×70-affischen är 700 mm hög. De där 7 millimeterna är skillnaden mellan ett ark som går ner i ramen och ett som inte gör det.',
    },
    {
      q: 'Vad mäter A4 i millimeter?',
      a: '210 × 297 mm, alltså 21 × 29,7 cm. Det är standardarket i Sverige. US Letter är 215,9 × 279,4 mm och går inte att byta rakt av.',
    },
    {
      q: 'Mäter verktyget affischstorlekarna?',
      a: 'Nej. Det mäter mot A6, A5, A4, A3, A2, A1, A0, Letter, Legal och Tabloid. Sidorna för B-serien, affischer och foto är till för att beställa rätt papper.',
    },
  ],
};

export const svCopy: Record<FormatId, Editorial> = {
  a0: {
    label: 'A0',
    h1: 'A0-storlek',
    title: `A0-mått på 841 × 1189 mm${BRAND}`,
    description:
      'A0 mäter 841 × 1189 mm (84,1 × 118,9 cm). Standarden sätter arket till 1 m²; beskuret blir ytan 999 949 mm². Pixlar vid 300, 150 och 72 dpi.',
    summary:
      'A0 mäter 841 × 1189 mm. Det är grundarket i A-serien: 1 m² före avrundning, 999 949 mm² när sidorna är hela millimeter.',
    lead: [
      'A0 mäter 841 × 1189 mm, det vill säga 84,1 × 118,9 cm eller 33,11 × 46,81 tum. ISO 216 definierar arket som 1 m² med proportionen √2. När sidorna rundas till hela millimeter blir ytan 999 949 mm², 51 mm² under den exakta kvadratmetern. Det är den siffran tryckeriet ska ha, inte "ungefär en kvadratmeter".',
      'Resten av serien kommer ur det här arket: två A1, fyra A2, åtta A3 och sexton A4. På en vägg är det en stor ritning eller en utställningsbotten. I en skrivare hemma får det inte plats, och vid 300 dpi ligger filen kring 9 933 × 14 043 pixlar.',
    ],
    uses: [
      'Ritningar i arkitektur och teknik när A1 inte räcker',
      'Mallar i full skala och skisser till en mural',
      'Utställningsbottnar och storformatsprov',
      'Grundarket: sexton A4 ryms i ett enda A0',
    ],
    watchout:
      'Det är varken affischen 70×100 cm eller B0. 70×100 mäter 700 × 1000 mm, både smalare och lägre. B0 mäter 1000 × 1414 mm och är större på båda leden. Det är en annan rad i standarden. Står det A0 i filen ska arket vara 841 × 1189 mm.',
    faqs: [
      {
        q: 'Vad mäter A0 i centimeter och tum?',
        a: '84,1 × 118,9 cm, eller 33,11 × 46,81 tum. Måttet som gäller är standardens: 841 × 1189 mm.',
      },
      {
        q: 'Hur många A4 ryms i ett A0?',
        a: 'Sexton. Varje steg halverar arket, och från A0 till A4 är det fyra steg: 2 upphöjt till 4.',
      },
      {
        q: 'Går det att exportera A0 i 300 dpi?',
        a: 'MeasureOver börjar på 300 dpi och sänker upplösningen om webbläsaren inte kan rita upp arket. På A0 händer det nästan alltid. Många tryckerier tar 150 dpi på ett ark som ses på avstånd.',
      },
    ],
  },
  a1: {
    label: 'A1',
    h1: 'A1-storlek',
    title: `A1-mått för ritningar: 594 × 841 mm${BRAND}`,
    description:
      'A1 mäter 594 × 841 mm (59,4 × 84,1 cm), hälften av ett A0. Det är inte 61×91 och inte 70×100. Pixlar vid 300, 150 och 72 dpi.',
    summary:
      'A1 mäter 594 × 841 mm, hälften av ett A0. Det är ritningens och den tekniska affischens ark, mindre än 70×100.',
    lead: [
      'A1 mäter 594 × 841 mm (59,4 × 84,1 cm, 23,39 × 33,11 tum). Det är ett A0 delat på långsidan: samma proportion, halv yta. Två A2 lagda intill varandra bygger upp det igen.',
      'I en ateljé är det ritningen som fortfarande går att hänga utan att ta hela väggen. Det är inte 61×91 och inte 70×100. De måtten är ramarnas centimeter, bredare, och 70×100 är dessutom högre.',
    ],
    uses: [
      'Ritningar som inte får plats på A2 och blir för stora på A0',
      'Konferensaffischer och presentationsblad',
      'Stora mönsterdelar i sömnad eller snickeri',
      'Blädderblock, om stället verkligen rymmer 594 mm i bredd',
    ],
    watchout:
      'En ram märkt 61×91 cm har ett hål på 610 × 910 mm. A1, 594 × 841 mm, ligger löst i den och har en annan proportion. 70×100 är ett annat ark, 700 × 1000 mm.',
    faqs: [
      {
        q: 'Vad mäter A1 i centimeter?',
        a: '59,4 × 84,1 cm. I tum, 23,39 × 33,11. Det beskurna måttet är 594 × 841 mm.',
      },
      {
        q: 'Är A1 hälften av A0?',
        a: 'Ja. A1:s långsida (841 mm) är A0:s kortsida, och A1:s kortsida är halva A0:s långsida, avrundad till millimeter.',
      },
      {
        q: 'Passar A1 i en ram på 70×100?',
        a: 'Det får plats, med mycket luft: A1 är 106 mm smalare och 159 mm lägre. Ramen är inte gjord för det arket. Ska ytan fyllas måste filen vara 700 × 1000 mm.',
      },
    ],
  },
  a2: {
    label: 'A2',
    h1: 'A2-storlek',
    title: `A2-mått i mm och pixlar: 420 × 594${BRAND}`,
    description:
      'A2 mäter 420 × 594 mm (42 × 59,4 cm). Det är mindre än en affisch på 50×70. Pixlar vid 300, 150 och 72 dpi för utskrift och vägg.',
    summary:
      'A2 mäter 420 × 594 mm. Det är det stora teckningsarket, och det är tydligt mindre än en affisch på 50×70 cm.',
    lead: [
      'A2 mäter 420 × 594 mm (42 × 59,4 cm, 16,54 × 23,39 tum). Vikt på långsidan blir det ett A3. Två A2 blir ett A1. Det är arket där en figurteckning eller en skylt fortfarande går att hantera på bordet.',
      'Den som ber om «en affisch» i en ramaffär får oftast 50×70, inte A2. 50×70 mäter 500 × 700 mm: 80 mm bredare och 106 mm högre. Det är inte en avrundning. Det är ett annat ark.',
    ],
    uses: [
      'Figurteckning och portfolioark',
      'Skyltfönster när A3 blir för litet',
      'Detaljritningar i en skala där A3 trycker ihop motivet',
      'Tryckprov innan man går upp till A1',
    ],
    watchout:
      'Varken 40×50 eller 50×70 ersätter ett A2. 40×50 (400 × 500 mm) är mindre och fyrkantigare, proportion 4:5. 50×70 är större. Är pdf:en satt till 420 × 594 mm ska tryckeriet få ett A2, inte «den vanliga affischen».',
    faqs: [
      {
        q: 'Vad mäter A2 i centimeter och tum?',
        a: '42 × 59,4 cm, eller 16,54 × 23,39 tum. I millimeter, som standarden skriver det: 420 × 594.',
      },
      {
        q: 'Hur många pixlar har A2 vid 300 dpi?',
        a: '4 961 × 7 016 px vid 300 dpi. Vid 150 dpi är talet ungefär hälften, och det är vad många tryckerier vill ha om affischen ses stående, inte i handen.',
      },
      {
        q: 'Går ett A2 ner i en ram på 50×70?',
        a: 'Ja, men det flyter: ramen är 80 mm vidare och 106 mm högre. Med en bred passepartout kan det se medvetet ut. Utan den syns kartongen.',
      },
    ],
  },
  a3: {
    label: 'A3',
    h1: 'A3-storlek',
    title: `A3-mått: 297 × 420 mm, dubbla A4${BRAND}`,
    description:
      'A3 mäter 297 × 420 mm (29,7 × 42 cm), dubbla ett A4. Det är inte Tabloid och inte 30×40. Tabell i cm, tum och pixlar.',
    summary:
      'A3 mäter 297 × 420 mm, dubbla ett A4. Det sammanfaller varken med Tabloid eller med ramen 30×40 cm.',
    lead: [
      'A3 mäter 297 × 420 mm (29,7 × 42 cm, 11,69 × 16,54 tum). Det är dubbla ett A4: A3:s kortsida är A4:s långsida. I Sverige är det arkitektens och illustratörens vardagsark ovanför A4, inte ett särskilt smeknamn.',
      'Det räcker till en teckning som blir liten på A4, en meny, en affisch vid disken eller en möbleringsritning. Det når inte A2 (420 × 594 mm) och det sammanfaller inte med de amerikanska arken eller med ramen 30×40.',
    ],
    uses: [
      'Teckningar, portfolioark och planritningar av ett rum',
      'Mindre affischer och restaurangmenyer',
      'Två A4-sidor bredvid varandra på ett ark',
      'Provtryck innan motivet går till A2 eller 50×70',
    ],
    watchout:
      'Tabloid mäter 279,4 × 431,8 mm: 17,6 mm smalare och 11,8 mm högre än A3. Ramen 30×40 cm är 300 × 400 mm, 3 mm bredare och 20 mm lägre. Ett A3 går inte ner i den ramen utan att 20 mm av höjden skärs bort. Är filen A3 ska skrivaren inte stå på Tabloid.',
    faqs: [
      {
        q: 'Vad mäter A3 i centimeter och tum?',
        a: '29,7 × 42 cm, eller 11,69 × 16,54 tum. Standardmåttet är 297 × 420 mm.',
      },
      {
        q: 'Är A3 dubbla A4?',
        a: 'Ja. Två A4 längs långsidan blir ett A3, och ett vikt A3 ger tillbaka ett A4 med samma proportion.',
      },
      {
        q: 'Hur många pixlar har A3 vid 300 dpi?',
        a: '3 508 × 4 961 px. Det är en fil en vanlig dator exporterar utan besvär. 150 dpi räcker om affischen hängs och inte läses på nära håll.',
      },
    ],
  },
  a4: {
    label: 'A4',
    h1: 'A4-storlek',
    title: `A4-mått: 210 × 297 mm exakt${BRAND}`,
    description:
      'A4 mäter 210 × 297 mm (21 × 29,7 cm). Det är svensk standard i skrivaren. US Letter är 5,9 mm bredare och 17,6 mm lägre. Inte samma ark.',
    summary:
      'A4 mäter 210 × 297 mm. Det är standardarket i Sverige, inte samma sak som US Letter eller ett foto på 20×30 cm.',
    lead: [
      'A4 mäter 210 × 297 mm (21 × 29,7 cm, 8,27 × 11,69 tum). Det är skrivarens, rapportens och kopiatorns ark. I Sverige behöver det inget annat namn. I Spanien kallas samma ark ofta folio i dagligt tal. Det äldre spanska foliomåttet, 215 × 315 mm, är ett annat ark.',
      'Två A5 kommer ur ett A4, och två A4 blir ett A3. Proportionen är seriens √2, beskuren till millimeter. Vid 300 dpi är det 2 480 × 3 508 px, den export MeasureOver gör för det här arket när webbläsaren kan rita upp arket.',
    ],
    uses: [
      'Vanlig utskrift, rapporter och blanketter',
      'Skisser, mönster och mallar som sedan ritas rent',
      'Blad som arkiveras i en vanlig pärm',
      'Jämförelsen: nästan varje «hur stort är det?» i Sverige mäts mot det här arket',
    ],
    watchout:
      'US Letter mäter 215,9 × 279,4 mm. Det är 5,9 mm bredare och 17,6 mm lägre. En pdf satt i Letter, utskriven på A4 utan skalning, tappar en kant eller krymper. Ett foto på 20×30 cm (200 × 300 mm) är inte heller A4: det saknar 10 mm i bredd och är 3 mm högre. Skrivarens Folio, 8,5 × 13 tum, är längre.',
    faqs: [
      {
        q: 'Vad mäter A4 i centimeter och tum?',
        a: '21 × 29,7 cm, eller 8,27 × 11,69 tum. I millimeter: 210 × 297. Varken 21 × 30 cm eller 8,5 × 11 tum.',
      },
      {
        q: 'Är folio samma sak som A4?',
        a: 'I dagligt tal i Spanien, ja. I en äldre tabell, nej: det traditionella folio mäter 215 × 315 mm. I en skrivardrivrutin är Folio oftast 8,5 × 13 tum (215,9 × 330,2 mm). I Sverige är ordet inget standardark. Välj A4.',
      },
      {
        q: 'Hur många pixlar har A4 vid 300 dpi?',
        a: '2 480 × 3 508 px. Vid 150 dpi ungefär hälften. Vid 72 dpi är det ett skärmmått, inte ett tryck.',
      },
    ],
  },
  a5: {
    label: 'A5',
    h1: 'A5-storlek',
    title: `A5-mått: 148 × 210 mm, halva A4${BRAND}`,
    description:
      'A5 mäter 148 × 210 mm (14,8 × 21 cm), hälften av ett A4. I Spanien kallas det ofta cuartilla i dagligt tal. Det är inte ett foto på 15×20.',
    summary:
      'A5 mäter 148 × 210 mm, hälften av ett A4. Det är häftearket, inte samma sak som ett foto på 15×20 cm.',
    lead: [
      'A5 mäter 148 × 210 mm (14,8 × 21 cm, 5,83 × 8,27 tum). Det är ett A4 delat på mitten, och två A5 bygger ett A4 igen. Det ryms i en hand, i ett häfte och i ett kuvert utan att A4 behöver vikas.',
      'I Spanien säger man ofta cuartilla om just det här arket. Den äldre cuartillan, hälften av folio 215 × 315 mm, mätte 157,5 × 215 mm. Ett foto på 15×20 cm (150 × 200 mm) är inte heller A5.',
    ],
    uses: [
      'Häften, dagböcker och skissblock',
      'Inbjudningar, flygblad och programblad',
      'Kort och halva sidor i en A4-rapport',
      'Prov av en teckning innan den går upp till A4 eller A3',
    ],
    watchout:
      'B5 (176 × 250 mm) är större och fortfarande ISO. En del böcker är B5, inte A5. Fotot 15×20 är 2 mm bredare och 10 mm lägre, proportion 3:4 i stället för seriens √2. En fotoram i 15×20 är inte en A5-ram.',
    faqs: [
      {
        q: 'Vad mäter A5 i centimeter?',
        a: '14,8 × 21 cm. I tum, 5,83 × 8,27. I millimeter, 148 × 210.',
      },
      {
        q: 'Är cuartilla ett A5?',
        a: 'I dagligt tal i Spanien, ja. Den äldre cuartillan var hälften av folio 215 × 315 mm, alltså 157,5 × 215 mm. Står det bara «cuartilla» i en beställning är det värt att fråga vilket.',
      },
      {
        q: 'Hur många A5 blir det av ett A4?',
        a: 'Två, om A4 delas på långsidan. Proportionen består, vilket är poängen med serien.',
      },
    ],
  },
  a6: {
    label: 'A6',
    h1: 'A6-storlek',
    title: `A6-mått: 105 × 148 mm, vykort${BRAND}`,
    description:
      'A6 mäter 105 × 148 mm (10,5 × 14,8 cm), hälften av ett A5. Det är det klassiska vykortet. Ett foto på 10×15 cm är 5 mm smalare.',
    summary:
      'A6 mäter 105 × 148 mm. Det är vykortet och det lilla kortet, nära ett 10×15-foto men inte samma format.',
    lead: [
      'A6 mäter 105 × 148 mm (10,5 × 14,8 cm, 4,13 × 5,83 tum). Det är ett vikt A5. Fyra A6 ryms i ett A4 och sexton i ett A2. Det får plats i en ficka och är vykortet som fortfarande trycks utan att kallas foto.',
      'Laboratoriets 10×15 cm mäter 100 × 150 mm. A6 är 5 mm bredare och 2 mm lägre. I handen ser de ut som syskon. I skärmaskinen gör de inte det.',
    ],
    uses: [
      'Vykort och korta lappar',
      'Registerkort, större etiketter och miniatyrstudier',
      'Framsidan på ett A5 vikt till ett tvåsidigt kort',
      'Prov av ett motiv innan det förstoras',
    ],
    watchout:
      'Beställ inte 10×15 om formen är satt till 105 × 148 mm, och inte tvärtom. Det är inte heller 9×13 (90 × 130 mm), den äldre kopian, som är mindre på båda leden. Nästa format i standarden, A7, mäter 74 × 105 mm. Det finns, men det är inget kontorsark och har ingen egen sida här.',
    faqs: [
      {
        q: 'Vad mäter A6 i centimeter?',
        a: '10,5 × 14,8 cm. I tum, 4,13 × 5,83. I millimeter, 105 × 148.',
      },
      {
        q: 'Är ett vykort A6?',
        a: 'Det klassiska europeiska vykortet, ja. Ett framkallat 10×15-foto är 100 × 150 mm, fem millimeter smalare och två millimeter högre.',
      },
      {
        q: 'Hur många A6 ryms i ett A4?',
        a: 'Fyra. A4 delas i två A5 och varje A5 i två A6.',
      },
    ],
  },
  b0: {
    label: 'B0',
    h1: 'B0-storlek',
    title: `B0-mått: 1000 × 1414 mm i B-serien${BRAND}`,
    description:
      'B0 mäter 1000 × 1414 mm (100 × 141,4 cm), störst i B-serien i ISO 216. Större än A0. Den beskurna ytan är 1,414 m².',
    summary:
      'B0 mäter 1000 × 1414 mm. Det är B-seriens största ark, tänkt som ett mellansteg i A-serien, och ytan är 1,414 m² beskuret.',
    lead: [
      'B0 mäter 1000 × 1414 mm (100 × 141,4 cm, 39,37 × 55,67 tum). ISO 216 tar med det i tabellen för B-serien, raden av mellanstorlekar. Det beskurna arket har 1 414 000 mm², alltså 1,414 m².',
      'Det är större än A0 (841 × 1189 mm) på båda leden. I en svensk eller spansk affär beställs det sällan under sitt namn: den stora affischen i handeln är 70×100 cm, som ryms inuti ett B0 med god marginal. B0 dyker upp i kartor, fondväggar och tryckerier som fortfarande skär hela serien.',
    ],
    uses: [
      'Väggkartor och bottnar som går förbi A0',
      'Arket som två B1 skärs ur',
      'Storformat när A0 verkligen är för litet',
      'En spärr mot att kalla ett 70×100 för B0',
    ],
    watchout:
      '70×100 cm mäter 700 × 1000 mm. Det fattas 300 mm i bredd och 414 mm i höjd mot ett B0. Det är inte «B0 avrundat». En pdf i B0 kräver papper på en meter gånger 1,414 meter.',
    faqs: [
      {
        q: 'Vad mäter B0 i centimeter?',
        a: '100 × 141,4 cm. I tum, 39,37 × 55,67. I millimeter, 1000 × 1414, siffran i ISO-tabellen.',
      },
      {
        q: 'Varför finns B-serien om A redan finns?',
        a: 'ISO 216 har den tillfällen då man behöver ett mått mitt emellan två A-ark i följd. B0 är det största i den raden, inte ett felmätt A0.',
      },
      {
        q: 'Är 300 dpi rimligt?',
        a: 'Filen vid 300 dpi passerar 11 000 × 16 000 pixlar. För en botten som ses på avstånd är 150 dpi det verkstaden oftast tar emot. MeasureOver har inte B0 som valbart pappersformat.',
      },
    ],
  },
  b1: {
    label: 'B1',
    h1: 'B1-storlek',
    title: `B1-mått: 707 × 1000 mm, inte 70×100${BRAND}`,
    description:
      'B1 mäter 707 × 1000 mm. Affischen 70×100 cm mäter 700 × 1000 mm: samma höjd, 7 mm smalare. Byt dem inte mot varandra.',
    summary:
      'B1 mäter 707 × 1000 mm. Det liknar affischen 70×100 cm, men den är 700 mm bred: sju millimeter smalare.',
    lead: [
      'B1 mäter 707 × 1000 mm (70,7 × 100 cm, 27,83 × 39,37 tum). Det är hälften av ett B0 och dubbla ett B2. I standardens avsikt hamnar det mellan A0 och A1.',
      'Affischen som faktiskt säljs i ramar, 70×100, mäter 700 × 1000 mm. Samma höjd, sju millimeter smalare. Sju millimeter syns inte på en produktbild och förstör ett utfall eller en ram.',
    ],
    uses: [
      'Affischer och omslag när beställningen säger B1 och inte «70×100»',
      'Tryckark mellan A0 och A1',
      'Dubbla ett B2, om verkstaden arbetar i B-serien',
      'Kartor och blad som inte stämmer med A1 (594 × 841 mm)',
    ],
    watchout:
      'Står det 70×100 cm på ramen eller pappret ska filen vara 700 × 1000 mm, inte 707 × 1000. Omvänt går ett B1 inte ner i en 70×100-ram utan att tappa 7 mm. A1 är dessutom klart mindre. MeasureOver mäter inte mot B1.',
    faqs: [
      {
        q: 'Är B1 och 70×100 samma affisch?',
        a: 'Nej. Båda är 1000 mm höga. B1 är 707 mm brett och 70×100 är 700 mm. De 7 millimeterna är det klassiska felet.',
      },
      {
        q: 'Vad mäter B1 i tum?',
        a: '27,83 × 39,37 tum. Det är inte 27×40 och inte 24×36.',
      },
      {
        q: 'Varifrån kommer 707?',
        a: 'Från tabellen i ISO 216, som rundar till millimeter. Det behövs ingen egen uträkning av geometriska medelvärdet: 707 × 1000 mm är arket som ska beställas.',
      },
    ],
  },
  b2: {
    label: 'B2',
    h1: 'B2-storlek',
    title: `B2-mått: 500 × 707 mm, inte 50×70${BRAND}`,
    description:
      'B2 mäter 500 × 707 mm. Affischen 50×70 cm mäter 500 × 700 mm: samma bredd, 7 mm lägre. Den skillnaden förstör ramen.',
    summary:
      'B2 mäter 500 × 707 mm. Affischen 50×70 cm mäter 500 × 700 mm: samma bredd och sju millimeter lägre.',
    lead: [
      'B2 mäter 500 × 707 mm (50 × 70,7 cm, 19,69 × 27,83 tum). Hälften av ett B1, dubbla ett B3. På pappret är det ISO-syskonet till den affisch som säljer mest.',
      '50×70 i butikerna mäter 500 × 700 mm. Samma bredd, 7 mm lägre. Den som exporterar ett B2 och skickar det till en 50×70-ram upptäcker skavet i verkstaden, inte i katalogen.',
    ],
    uses: [
      'Trycksaker som uttryckligen säger B2, inte ramhandelns affisch',
      'Ark mellan A1 och A2',
      'Arket som två B3 skärs ur',
      'En kontroll innan någon «rundar» filen till 50×70',
    ],
    watchout:
      'Runda inte 707 till 700. De 7 millimeterna är skillnaden mellan en ram som går ihop och en utfallskant som skärs bort. A2 (420 × 594 mm) är inte heller ett krympt B2: det fattas 80 mm i bredd och 113 mm i höjd. Säger kunden «den vanliga affischen» i Sverige eller Spanien är det 50×70, inte B2.',
    faqs: [
      {
        q: 'Är B2 ett 50×70?',
        a: 'Nej. Båda är 500 mm breda. B2 är 707 mm högt och 50×70 är 700 mm. Sju millimeter.',
      },
      {
        q: 'Vad mäter B2 i centimeter?',
        a: '50 × 70,7 cm. Det är sjuan efter kommatecknet som skiljer det från affischen på jämna 70 cm. I tum, 19,69 × 27,83.',
      },
      {
        q: 'Har MeasureOver B2?',
        a: 'Nej. Verktyget mäter mot A-serien och tre amerikanska ark. Den här sidan är till för att beställa papper med siffran från ISO 216.',
      },
    ],
  },
  b3: {
    label: 'B3',
    h1: 'B3-storlek',
    title: `B3-mått: 353 × 500 mm, mellan A3 och A2${BRAND}`,
    description:
      'B3 mäter 353 × 500 mm (35,3 × 50 cm). Det ligger mellan A3 och A2, och det är varken affischen 30×40 eller 40×50.',
    summary:
      'B3 mäter 353 × 500 mm. Det är ISO-måttet mellan A3 och A2, ovanligt i en ramaffär.',
    lead: [
      'B3 mäter 353 × 500 mm (35,3 × 50 cm, 13,9 × 19,69 tum). I B-serien är det hälften av ett B2 och dubbla ett B4. Ytan, 176 500 mm², hamnar mellan A3 (124 740 mm²) och A2 (249 480 mm²). Det är därför serien finns.',
      'I en pappershandel ligger det inte i hyllan med ris. Det dyker upp när en teckning inte får plats på A3 och ett A2 lämnar för mycket vitt papper, eller i häften från tryckerier som fortfarande namnger B-serien.',
    ],
    uses: [
      'Blad som går förbi A3 utan att motivera ett A2',
      'Häften och omslag i verkstäder som skär B',
      'Ett mellansteg, inte dubbla A4: dubbla A4 är A3',
      'En påminnelse om att «50 cm högt» inte i sig är ett B3',
    ],
    watchout:
      '40×50 cm mäter 400 × 500 mm: samma höjd, 47 mm bredare, och proportionen är 4:5, inte seriens. 30×40 mäter 300 × 400 mm och är mindre. Ingen av de ramarna är en B3-ram.',
    faqs: [
      {
        q: 'Vad mäter B3 i centimeter?',
        a: '35,3 × 50 cm. I tum, 13,9 × 19,69. I millimeter, 353 × 500.',
      },
      {
        q: 'Mellan vilka A-storlekar ligger B3?',
        a: 'Mellan A3 (297 × 420 mm) och A2 (420 × 594 mm). Det är inte hälften av något av dem. Hälften av A2 är A3.',
      },
      {
        q: 'Går det att köpa löst?',
        a: 'Sällan jämfört med A3 eller 40×50. Är formen satt till 353 × 500 mm ska beställningen säga just det. «En mellanstor affisch» kommer tillbaka som något annat.',
      },
    ],
  },
  b4: {
    label: 'B4',
    h1: 'B4-storlek',
    title: `B4-mått: 250 × 353 mm, mellan A4 och A3${BRAND}`,
    description:
      'B4 mäter 250 × 353 mm (25 × 35,3 cm). Det ligger mellan A4 och A3. Det är inte Letter och inte en vanlig A4-pärm.',
    summary:
      'B4 mäter 250 × 353 mm, ISO-steget mellan A4 och A3. En pärm för A4 är inte automatiskt ett B4.',
    lead: [
      'B4 mäter 250 × 353 mm (25 × 35,3 cm, 9,84 × 13,9 tum). Hälften av ett B3, dubbla ett B5. I storlek hamnar det mellan A4 (210 × 297 mm) och A3 (297 × 420 mm).',
      'Det syns i äldre tidningar, i en del häften och i kuvert som ska rymma ett A4 med marginal. Marginalen är inte given. Ett A4 i ett B4 lämnar 40 mm över i bredd (250 − 210) och 56 mm i höjd (353 − 297), delat på två kanter.',
    ],
    uses: [
      'Kuvert och mappar som ska svälja ett A4 ovikt',
      'Häften och tidskrifter i det formatet',
      'Tidningsark i den äldre benämningen',
      'Ett mellansteg när A4 är för trångt och A3 för stort',
    ],
    watchout:
      'Letter mäter 215,9 × 279,4 mm och är klart mindre. Att kalla en gaffelpärm för B4 bara för att ett A4 får plats är en genväg: många pärmar är A4 med rygg, inte 250 × 353 mm. Läs tillverkarens millimeter.',
    faqs: [
      {
        q: 'Vad mäter B4 i centimeter?',
        a: '25 × 35,3 cm. I tum, 9,84 × 13,9. I millimeter, 250 × 353.',
      },
      {
        q: 'Får ett A4 plats i ett B4?',
        a: 'Ja, med marginal: B4 är 40 mm bredare och 56 mm högre. Marginalen delas mellan kanterna. Det är inte en ram med utfall.',
      },
      {
        q: 'Är det dubbla A4?',
        a: 'Nej. Dubbla A4 är A3, 297 × 420 mm. B4 är ett annat format, B-seriens.',
      },
    ],
  },
  b5: {
    label: 'B5',
    h1: 'B5-storlek',
    title: `B5-mått: 176 × 250 mm, en bokstorlek${BRAND}`,
    description:
      'B5 mäter 176 × 250 mm (17,6 × 25 cm). Det ligger mellan A5 och A4. Ett foto på 18×24 cm liknar det och stämmer inte.',
    summary:
      'B5 mäter 176 × 250 mm. Det är ett bokformat mellan A5 och A4, inte samma sak som fotot 18×24 cm.',
    lead: [
      'B5 mäter 176 × 250 mm (17,6 × 25 cm, 6,93 × 9,84 tum). Det är hälften av ett B4. I bokhyllan är det en bok: högre än A5 (148 × 210 mm) och mindre än A4 (210 × 297 mm).',
      'Ett foto på 18×24 cm mäter 180 × 240 mm. Det är nära: 4 mm bredare och 10 mm lägre. En bok i B5 går inte ner i en 18×24-ram utan att beskäras, och fotot återskapar inte bokens höjd.',
    ],
    uses: [
      'Böcker, häften och tidskrifter i det formatet',
      'Manualer som vill ha mer luft än A5 utan att bli A4',
      'Dubbla ett B6 (125 × 176 mm), som standarden också definierar men som inte har en egen sida här',
      'Att jämföra en «boklik» beställning med fotot 18×24 innan ramen köps',
    ],
    watchout:
      'Runda det inte till 18×25 cm och inte till A5. A5 är 28 mm smalare och 40 mm lägre. Är omslaget satt till 176 × 250 mm måste pappret och ramen säga B5.',
    faqs: [
      {
        q: 'Vad mäter B5 i centimeter?',
        a: '17,6 × 25 cm. I tum, 6,93 × 9,84. I millimeter, 176 × 250.',
      },
      {
        q: 'Är B5 och 18×24 samma sak?',
        a: 'Nej. 18×24 cm mäter 180 × 240 mm: 4 mm bredare och 10 mm lägre än B5.',
      },
      {
        q: 'Var ligger det mot A5 och A4?',
        a: 'Emellan. A5 är 148 × 210 mm och A4 är 210 × 297 mm. B5 är inte hälften av något av dem.',
      },
    ],
  },
  letter: {
    label: 'US Letter',
    h1: 'US Letter-storlek',
    title: `US Letter-mått: 215,9 × 279,4 mm${BRAND}`,
    description:
      'US Letter mäter 8,5 × 11 tum, alltså 215,9 × 279,4 mm. Det är 5,9 mm bredare och 17,6 mm lägre än A4. Byt dem inte rakt av.',
    summary:
      'US Letter mäter 215,9 × 279,4 mm, det vill säga 8,5 × 11 tum. Det är inte A4: det är bredare och lägre.',
    lead: [
      'US Letter mäter 8,5 × 11 tum. Med 25,4 mm per tum, utan avrundning, blir det 215,9 × 279,4 mm (21,59 × 27,94 cm). På spanska heter samma ark carta. I Sverige möter man det mest i amerikanska mallar.',
      'Bredvid ett A4 (210 × 297 mm) är det 5,9 mm bredare och 17,6 mm lägre. En rapport satt i Letter, utskriven på A4 utan skalning, tappar en kant eller krymper sidan. MeasureOver mäter mot det här arket. Det är ett av verktygets tio format.',
    ],
    uses: [
      'Dokument som kommer från USA eller från en Letter-mall',
      'Utskrift av en pdf som redan är 8,5 × 11 tum, på riktigt Letter-papper',
      'Att jämföra en form med A4 innan man bestämmer sig för att skala',
      'Standardarket i många program när språket inte är svenska',
    ],
    watchout:
      'Kalla det inte folio. Folio i en spansk pappershandel är A4. Folio i skrivaren (8,5 × 13 tum) är längre, och det traditionella folio mäter 215 × 315 mm: nästan samma bredd som Letter (0,9 mm smalare) och 35,6 mm högre. Tre namn, tre format.',
    faqs: [
      {
        q: 'Vad mäter Letter i millimeter?',
        a: '215,9 × 279,4 mm. Det är 8,5 × 25,4 och 11 × 25,4, exakt, utan att millimetern rundas.',
      },
      {
        q: 'Kan jag skriva ut Letter på A4?',
        a: 'Bara om du skalar eller accepterar en beskärning. Det är 5,9 mm för brett och 17,6 mm för kort. «Anpassa till sida» ändrar teckningens verkliga storlek.',
      },
      {
        q: 'Hur många pixlar har det vid 300 dpi?',
        a: '2 550 × 3 300 px, jämnt, eftersom 8,5 × 300 och 11 × 300 inte behöver rundas.',
      },
    ],
  },
  legal: {
    label: 'US Legal',
    h1: 'US Legal-storlek',
    title: `US Legal-mått: 215,9 × 355,6 mm${BRAND}`,
    description:
      'US Legal mäter 8,5 × 14 tum (215,9 × 355,6 mm). Det är tre tum högre än Letter. Skrivarens Folio på 8,5 × 13 tum är ett annat ark.',
    summary:
      'US Legal mäter 215,9 × 355,6 mm (8,5 × 14 tum). Det är 25,4 mm högre än skrivarens Folio, som mäter 8,5 × 13 tum.',
    lead: [
      'US Legal mäter 8,5 × 14 tum, alltså 215,9 × 355,6 mm (21,59 × 35,56 cm). Samma bredd som Letter, 76,2 mm högre. Skillnaden är tre tum: 14 minus 11.',
      'I stora delar av Latinamerika är «oficio» ett annat ark, ofta 8,5 × 13 tum (215,9 × 330,2 mm), exakt en tum, 25,4 mm, kortare än Legal. Många skrivare kallar det arket Folio. Står det Legal i pdf:en är höjden 14 tum, inte 13.',
    ],
    uses: [
      'Avtal och långa dokument satta i USA',
      'Mallar som redan är 8,5 × 14 tum',
      'Att jämföra med Letter innan man «sparar papper»',
      'Att mäta en bild mot arket i MeasureOver, som har det',
    ],
    watchout:
      'Ersätt det inte med A4 eller A3. A4 är mycket lägre (297 mm mot 355,6). A3 är bredare (297 mm mot 215,9) och ännu högre (420 mm). Och kryssa inte i Folio i skrivaren i tron att det är Legal: då saknas 25,4 mm.',
    faqs: [
      {
        q: 'Vad mäter US Legal i millimeter?',
        a: '215,9 × 355,6 mm. Det är 8,5 × 14 tum gånger 25,4, utan avrundning.',
      },
      {
        q: 'Är Legal och oficio samma sak?',
        a: 'Inte i allmänhet. Legal i det amerikanska systemet är 8,5 × 14 tum. Oficio i många latinamerikanska länder, och Folio i många skrivare, är 8,5 × 13 tum.',
      },
      {
        q: 'Hur många pixlar har det vid 300 dpi?',
        a: '2 550 × 4 200 px. Bredden sammanfaller med Letter. Höjden är 14 × 300.',
      },
    ],
  },
  tabloid: {
    label: 'US Tabloid',
    h1: 'US Tabloid-storlek',
    title: `US Tabloid-mått: 279,4 × 431,8 mm${BRAND}`,
    description:
      'Tabloid mäter 11 × 17 tum (279,4 × 431,8 mm). Det är inte A3: 17,6 mm smalare och 11,8 mm högre. Liggande kallas samma ark ledger.',
    summary:
      'US Tabloid mäter 279,4 × 431,8 mm, eller 11 × 17 tum. Det liknar A3 och stämmer inte: annan bredd och annan höjd.',
    lead: [
      'Tabloid mäter 11 × 17 tum, det vill säga 279,4 × 431,8 mm (27,94 × 43,18 cm). Det är det stora amerikanska arket. Vänt på sidan, 17 × 11 tum, kallar många program det ledger: samma papper, annan orientering.',
      'A3 mäter 297 × 420 mm. Tabloid är 17,6 mm smalare och 11,8 mm högre. De ser utbytbara ut som miniatyrer och är det inte i skärmaskinen. MeasureOver mäter mot tabloid stående, 279,4 × 431,8 mm.',
    ],
    uses: [
      'Tidningar och häften i amerikanskt format',
      'Blad från en tabloid- eller ledger-mall',
      'Mindre affischer i det systemet, inte 30×40 cm',
      'Att kontrollera en A3-fil innan den skickas till en skrivare ställd på tabloid',
    ],
    watchout:
      'Ramen 30×40 cm mäter 300 × 400 mm. Tabloid är 20,6 mm smalare och 31,8 mm högre: höjden går inte ner. Det är inte heller «A3 i tum». Är formen 297 × 420 mm är pappret A3.',
    faqs: [
      {
        q: 'Vad mäter tabloid i millimeter?',
        a: '279,4 × 431,8 mm. Det kommer av 11 × 25,4 och 17 × 25,4, exakt.',
      },
      {
        q: 'Är tabloid och ledger olika ark?',
        a: 'Det är samma papper. Tabloid används om 11 × 17 (högre än brett) och ledger om 17 × 11. Siffrorna i tum ändras inte.',
      },
      {
        q: 'Hur många pixlar har det vid 300 dpi?',
        a: '3 300 × 5 100 px, jämnt: 11 × 300 och 17 × 300.',
      },
    ],
  },
  '30x40': {
    label: '30×40 cm',
    h1: 'Affisch 30×40 cm',
    title: `Affisch 30×40 cm: 300 × 400 mm jämnt${BRAND}`,
    description:
      '30×40 cm mäter 300 × 400 mm, proportion 3:4. Ett A3 går inte ner: det är 20 mm högre. Ett rammått, inte ett ISO-format.',
    summary:
      'Affischen 30×40 cm mäter 300 × 400 mm, proportion 3:4. Ett A3 är 20 mm högre och går inte ner i ramen.',
    lead: [
      '30×40 cm mäter 300 × 400 mm jämnt (11,81 × 15,75 tum), proportion 3:4. Det är ett ram- och bladformat, ett av dem som ligger i travar i en affischbutik, inte ett ISO-ark.',
      'A3 mäter 297 × 420 mm. Det är 3 mm för smalt och 20 mm för högt. De 20 millimeterna är det som sticker ut eller måste skäras. Ett foto på 20×30 cm, med passepartout, är det som oftast sitter i den här ramen. Själva affischpappret är 30×40.',
    ],
    uses: [
      'Mindre blad och affischer i hall eller ovanför ett skrivbord',
      'Ramen där ett 20×30 vilar med passepartout',
      'Väggserier tillsammans med 40×50 och 50×70',
      'Utskrift i 300 dpi när bladet ses på nära håll: 3 543 × 4 724 px',
    ],
    watchout:
      'Beställ det inte som A3 eller tabloid. Tabloid (279,4 × 431,8 mm) är smalare och högre. Proportionen 3:4 är inte heller A-seriens √2. En bild satt som A3, lagd här utan beskärning, får band eller tappar himmel.',
    faqs: [
      {
        q: 'Vad mäter 30×40 i millimeter och tum?',
        a: '300 × 400 mm, eller 11,81 × 15,75 tum. Det är inte 12×16 tum (304,8 × 406,4 mm).',
      },
      {
        q: 'Går ett A3 ner i en ram på 30×40?',
        a: 'Nej, på höjden. A3 mäter 420 mm och ramen 400. Det blir 20 mm över, även om bredden fattas 3 mm.',
      },
      {
        q: 'Vid hur många pixlar trycks det?',
        a: 'Vid 300 dpi, 3 543 × 4 724 px. Vid 150 dpi ungefär hälften, vilket räcker om det hängs och inte läses som brödtext.',
      },
    ],
  },
  '40x50': {
    label: '40×50 cm',
    h1: 'Affisch 40×50 cm',
    title: `Affisch 40×50 cm: 400 × 500 mm, 4:5${BRAND}`,
    description:
      '40×50 cm mäter 400 × 500 mm, proportion 4:5. Det ligger mellan 30×40 och 50×70. Det är inte A2, som mäter 420 × 594 mm.',
    summary:
      'Affischen 40×50 cm mäter 400 × 500 mm, proportion 4:5. Det är inte A2: A2 är större och mer avlångt.',
    lead: [
      '40×50 cm mäter 400 × 500 mm (15,75 × 19,69 tum), proportion 4:5. Det är ramsteget mellan 30×40 och 50×70, och måttet där ett 30×40 med passepartout ligger i mitten.',
      'A2 mäter 420 × 594 mm. Det är 20 mm bredare och 94 mm högre, och proportionen är A-seriens, inte 4:5. En fil i A2 fyller inte den här ramen utan beskärning, och ett 40×50 ersätter inte en ritning i A2.',
    ],
    uses: [
      'Väggblad i mellanstorlek',
      'Ram med passepartout för ett 30×40',
      'Fotografier som inte längre ryms i 30×40',
      'Serier om tre, med 30×40 och 50×70, i handelns egna mått',
    ],
    watchout:
      'Blanda inte ihop det med 16×20 tum (406,4 × 508 mm): det är ungefär 6 mm större på varje led. Inte heller med B3 (353 × 500 mm), som delar höjden 500 mm och är 47 mm smalare.',
    faqs: [
      {
        q: 'Vad mäter 40×50 i millimeter?',
        a: '400 × 500 mm. I tum, 15,75 × 19,69. Proportion 4:5.',
      },
      {
        q: 'Är det ett avrundat A2?',
        a: 'Nej. A2 mäter 420 × 594 mm. 40×50 är mindre och fyrkantigare.',
      },
      {
        q: 'Hur många pixlar har det vid 300 dpi?',
        a: '4 724 × 5 906 px. Vid 150 dpi väger filen klart mindre och räcker oftast på väggen.',
      },
    ],
  },
  '50x70': {
    label: '50×70 cm',
    h1: 'Affisch 50×70 cm',
    title: `Affisch 50×70 cm: mått 500 × 700 mm${BRAND}`,
    description:
      'Affischen 50×70 cm mäter 500 × 700 mm, proportion 5:7. Den är inte B2 (500 × 707 mm) och inte A2. Det är standardaffischen i Sverige och Spanien.',
    summary:
      '50×70 cm mäter 500 × 700 mm. Det är standardaffischen, 7 mm lägre än B2 och klart större än A2.',
    lead: [
      '50×70 cm mäter 500 × 700 mm (19,69 × 27,56 tum), proportion 5:7. Det är affischen man menar i en svensk ramaffär, och den vanliga affischen i Spanien: planscher, citat och fotografier på väggen.',
      'ISO:s B2 mäter 500 × 707 mm. Samma bredd, 7 mm högre. A2 mäter 420 × 594 mm och är klart mindre. Står det 50×70 i beställningen ska filen vara 500 × 700 mm, inte «vanliga A2» och inte B2.',
    ],
    uses: [
      'Vardagsaffischen ovanför soffan eller sängen',
      'Ramen där ett 40×50 får plats med passepartout',
      'Serier tillsammans med 30×40 och 70×100',
      'Tryck i 150 dpi sett stående, i 300 dpi om det finns liten text',
    ],
    watchout:
      'De 7 millimeterna mot B2 är felet som återkommer: en pdf som är 707 mm hög går inte ner i ramen på 700, eller så går den ner och bucklar. Det är inte heller 20×30 tum (508 × 762 mm). Mät ramens hål, inte listverkets yttermått.',
    faqs: [
      {
        q: 'Vad mäter en affisch på 50×70?',
        a: '500 × 700 mm, eller 19,69 × 27,56 tum. Proportion 5:7. Ingen avrundning behövs: centimeterna i namnet är redan exakta.',
      },
      {
        q: 'Är det samma sak som B2?',
        a: 'Nej. B2 mäter 500 × 707 mm. Sju millimeter högre, samma bredd.',
      },
      {
        q: 'Hur många pixlar ska tryckeriet ha?',
        a: 'Vid 150 dpi ungefär 2 953 × 4 134 px, det vanliga för en väggaffisch. Vid 300 dpi är det 5 906 × 8 268 px, värt det om texten läses på nära håll.',
      },
    ],
  },
  '70x100': {
    label: '70×100 cm',
    h1: 'Affisch 70×100 cm',
    title: `Affisch 70×100 cm: 700 × 1000 mm, inte B1${BRAND}`,
    description:
      '70×100 cm mäter 700 × 1000 mm. B1 mäter 707 × 1000 mm: samma höjd, 7 mm bredare. Det är den stora affischen i handeln.',
    summary:
      '70×100 cm mäter 700 × 1000 mm. Det är den stora affischen, 7 mm smalare än B1 och större än A1.',
    lead: [
      '70×100 cm mäter 700 × 1000 mm (27,56 × 39,37 tum), proportion 7:10. Det är den stora affischen i en planschbutik, den som inte får plats i trapphuset om man inte mäter först.',
      'B1 mäter 707 × 1000 mm: samma höjd, 7 mm bredare. A1 mäter 594 × 841 mm och är klart mindre. A0, 841 × 1189 mm, är större och har en annan proportion. Ramens namn styr: 700 × 1000 mm, inte «närmaste A».',
    ],
    uses: [
      'Stora affischer ovanför en soffa eller i en hög hall',
      'Ram med passepartout för ett 50×70',
      'Fotografier som blir för små i 50×70',
      'Tryck i 150 dpi: vid 300 dpi går filen över 8 000 × 11 000 pixlar',
    ],
    watchout:
      'Samma 7 mm som i paret B2 och 50×70, här i bredden. En fil på 707 mm går inte ner i ramen på 700. Ett A1 fyller den inte heller. Det mäter 594 × 841 mm, så det blir 106 mm över i bredd och 159 mm i höjd, totalt. Marginalen syns.',
    faqs: [
      {
        q: 'Vad mäter 70×100 i millimeter?',
        a: '700 × 1000 mm. I tum, 27,56 × 39,37. Proportion 7:10.',
      },
      {
        q: 'Är det ett B1?',
        a: 'Nej. B1 mäter 707 × 1000 mm. Sju millimeter bredare, samma höjd.',
      },
      {
        q: 'Vid vilken upplösning trycker jag det?',
        a: 'Vid 150 dpi är det 4 134 × 5 906 px, en rimlig siffra om det ses stående. Vid 300 dpi, 8 268 × 11 811 px, en tung fil som bara lönar sig om detaljen är fin.',
      },
    ],
  },
  '61x91': {
    label: '61×91 cm',
    h1: 'Affisch 61×91 cm',
    title: `Affisch 61×91 cm: 610 × 910 mm, inte 24×36${BRAND}`,
    description:
      '61×91 cm mäter 610 × 910 mm. En affisch på 24×36 tum mäter 609,6 × 914,4 mm: 0,4 mm smalare och 4,4 mm högre. Inte samma format.',
    summary:
      '61×91 cm i katalogen mäter 610 × 910 mm. Det ligger nära 24×36 tum (609,6 × 914,4 mm) och är inte samma format.',
    lead: [
      'När en katalog säger 61×91 cm är arket 610 × 910 mm (24,02 × 35,83 tum). Rektangelns proportion är 61:91, nära 2:3 men inte lika: 910 / 610 = 1,492, och 3/2 är 1,5.',
      'Affischen 24×36 tum mäter 24 × 25,4 = 609,6 mm i bredd och 36 × 25,4 = 914,4 mm i höjd. Den är 0,4 mm smalare och 4,4 mm högre än 610 × 910. Dessutom är 24×36 exakt 2:3. Den som rundar «det är samma» samlar de 4,4 millimeterna i höjden, och i en ram med utfall syns de.',
    ],
    uses: [
      'Stora affischer med nästan 2:3 i europeiska kataloger',
      'Ramar märkta 61×91, mätta i hålet och inte på listen',
      'Att jämföra en fil född som 24×36 tum innan den beskärs',
      'Ett alternativ till 50×70 när både bredd och höjd ska upp',
    ],
    watchout:
      'Det är inte A1 (594 × 841 mm), inte B1 (707 × 1000 mm) och inte 70×100. Det är inte heller den amerikanska biofilmspostern på 27×41 tum. Säger ramen 61×91 ska formatet vara 610 × 910 mm. Är filen född som 24×36 tum får man välja: skär bort 4,4 mm i höjd, eller hitta en ram som säger 24×36.',
    faqs: [
      {
        q: 'Vad mäter 61×91 i millimeter?',
        a: '610 × 910 mm. I avrundade tum, 24,02 × 35,83. Den siffran är inte längre 24 × 36.',
      },
      {
        q: 'Är det 24×36 tum?',
        a: 'Inte riktigt. 24×36 tum är 609,6 × 914,4 mm: 0,4 mm smalare och 4,4 mm högre än 610 × 910 mm.',
      },
      {
        q: 'Är proportionen 2:3?',
        a: 'För 24×36 tum, ja. För 610 × 910 mm, nej: 910/610 är 1,492, inte 1,5.',
      },
    ],
  },
  '9x13': {
    label: '9×13 cm',
    h1: 'Foto 9×13 cm',
    title: `Foto 9×13 cm: 90 × 130 mm, den äldre kopian${BRAND}`,
    description:
      'Fotot 9×13 cm mäter 90 × 130 mm. Det är den lilla kopian från tiden före 10×15, mindre på båda leden. Det är inte A6.',
    summary:
      'Fotot 9×13 cm mäter 90 × 130 mm. Det är albumkopian från före 10×15, och det stämmer inte med A6.',
    lead: [
      'Fotot 9×13 cm mäter 90 × 130 mm (3,54 × 5,12 tum). Det var den lilla kopian i många album innan laboratoriet gick över till 10×15. Måttet behövs fortfarande när ett gammalt blad ska ersättas eller en ram beställas.',
      '10×15 mäter 100 × 150 mm: 10 mm bredare och 20 mm högre. A6 mäter 105 × 148 mm och är också större. Inget av dem ersätter ett 9×13 i ett album med hörn i just det måttet.',
    ],
    uses: [
      'Att ersätta kopior i ett äldre album',
      'Ramar och albumblad märkta 9×13',
      'Det lilla måttet innan man går upp till 10×15 eller 13×18',
      'Att skanna en gammal kopia med rätt fysiskt mått',
    ],
    watchout:
      'Beställ det inte som 10×15 «lite mindre» utan att ändra filen: proportionen är inte heller densamma (130/90 = 1,444; 150/100 = 1,5). En bild i 2:3, lagd i 9×13, beskärs eller får en kant.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 9×13?',
        a: '90 × 130 mm. I tum, 3,54 × 5,12. Det är inte 3,5×5 tum (88,9 × 127 mm), även om det liknar.',
      },
      {
        q: 'Finns det kvar på laboratorier?',
        a: 'Mer sällan än 10×15. Många verkstäder gör det på beställning just för att gamla album använder det. Säg 90 × 130 mm, inte «den lilla».',
      },
      {
        q: 'Hur många pixlar krävs vid 300 dpi?',
        a: '1 063 × 1 535 px. En blygsam fil: på en kopia som ses i handen syns 300 dpi, och 150 dpi blir mjukt.',
      },
    ],
  },
  '10x15': {
    label: '10×15 cm',
    h1: 'Foto 10×15 cm',
    title: `Foto 10×15 cm: 100 × 150 mm, inte 4×6${BRAND}`,
    description:
      'Fotot 10×15 cm mäter 100 × 150 mm, proportion 2:3. 4×6 tum mäter 101,6 × 152,4 mm. Det är inte ett ID-foto och inte A6.',
    summary:
      'Fotot 10×15 cm mäter 100 × 150 mm, proportion 2:3. Det är inte 4×6 tum (101,6 × 152,4 mm) och inte ett ID-foto.',
    lead: [
      'Fotot 10×15 cm mäter 100 × 150 mm (3,94 × 5,91 tum), proportion 2:3 exakt. Det är laboratoriets standardkopia i både Sverige och Spanien, den man beställer utan att förklara mer.',
      '4×6 tum mäter 101,6 × 152,4 mm. Det är 1,6 mm bredare och 2,4 mm högre. I en billig ram avgör de millimeterna om kopian går ner eller bucklar. Fördubblas båda sidorna av 10×15 får man, exakt, 20×30 cm.',
    ],
    uses: [
      'Kopian som lämnas i ett kuvert från labbet',
      'Album och ramar märkta 10×15',
      'Originalet som i dubbel skala blir ett 20×30',
      'Färgprov innan man går upp till 13×18',
    ],
    watchout:
      'Det är inte ett passfoto. Ett passfoto är ett litet porträtt för legitimering, inte en kopia i 10×15. Det är inte heller A6 (105 × 148 mm) eller 9×13 (90 × 130 mm). I ett spanskt fotolabb betyder «tamaño postal» (ungefär vykortsformat) oftast just det här 10×15, inte ett A6-vykort. Gäller beställningen ett officiellt dokument är det kravet i ärendet som styr, inte den här sidan.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 10×15?',
        a: '100 × 150 mm. I tum, 3,94 × 5,91. Proportion 2:3.',
      },
      {
        q: 'Är det 4×6 tum?',
        a: 'Nej. 4×6 tum är 101,6 × 152,4 mm: 1,6 mm bredare och 2,4 mm högre.',
      },
      {
        q: 'Hur många pixlar vid 300 dpi?',
        a: '1 181 × 1 772 px. Det är upplösningen ett laboratorium räknar med på en kopia som ses i handen.',
      },
    ],
  },
  '13x18': {
    label: '13×18 cm',
    h1: 'Foto 13×18 cm',
    title: `Foto 13×18 cm: 130 × 180 mm, inte 5×7${BRAND}`,
    description:
      'Fotot 13×18 cm mäter 130 × 180 mm. 5×7 tum mäter 127 × 177,8 mm: centimeterkopian är 3 mm bredare och 2,2 mm högre.',
    summary:
      'Fotot 13×18 cm mäter 130 × 180 mm. Det är den vanliga förstoringen, inte samma ark som 5×7 tum (127 × 177,8 mm).',
    lead: [
      'Fotot 13×18 cm mäter 130 × 180 mm (5,12 × 7,09 tum). Det är den första riktiga förstoringen efter 10×15: den ramas, och den går fortfarande att hålla i en hand.',
      '5×7 tum mäter 127 × 177,8 mm. Centimeterkopian är 3 mm bredare och 2,2 mm högre. Ramarna görs för den ena eller den andra. Proportionen, 180/130 = 1,385, är varken 2:3 eller 3:4.',
    ],
    uses: [
      'Förstoringar av ett foto som blir för litet i 10×15',
      'Bordsramar märkta 13×18',
      'Mindre portfolioblad',
      'Steget före 15×20 eller 18×24',
    ],
    watchout:
      'Beställ inte 5×7 på ett europeiskt labb och vänta dig det här formatet, och inte tvärtom om ramen kommer från USA. Tre millimeter i bredd räcker för att kopian inte ska gå ner. 15×20 byter dessutom proportion: det är 3:4.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 13×18?',
        a: '130 × 180 mm. I tum, 5,12 × 7,09.',
      },
      {
        q: 'Är det 5×7 tum?',
        a: 'Nej. 5×7 tum är 127 × 177,8 mm. 13×18 är 3 mm bredare och 2,2 mm högre.',
      },
      {
        q: 'Vilken upplösning ska jag be om?',
        a: 'Vid 300 dpi, 1 535 × 2 126 px. På en bordskopia blir 150 dpi redan mjukt.',
      },
    ],
  },
  '15x20': {
    label: '15×20 cm',
    h1: 'Foto 15×20 cm',
    title: `Foto 15×20 cm: 150 × 200 mm, proportion 3:4${BRAND}`,
    description:
      'Fotot 15×20 cm mäter 150 × 200 mm, proportion 3:4. Det är inte A5 (148 × 210 mm): 2 mm bredare och 10 mm lägre.',
    summary:
      'Fotot 15×20 cm mäter 150 × 200 mm, proportion 3:4. Samma form som 18×24 och 30×40, och inte ett A5.',
    lead: [
      'Fotot 15×20 cm mäter 150 × 200 mm (5,91 × 7,87 tum), proportion 3:4 exakt. Det är den lilla väggförstoringen, den som redan vill ha en ram och inte bara ett album.',
      'Det delar proportion med 18×24 och med affischen 30×40: samma form, annat mått. Steget från 15×20 till 18×24 är 20 procent linjärt (180/150 = 1,2), inte en fördubbling. A5, 148 × 210 mm, är 2 mm smalare och 10 mm högre, och proportionen är A-seriens.',
    ],
    uses: [
      'Inramade foton på ett bord eller i en liten grupp',
      'Laboratoriestorleken mellan 13×18 och 18×24',
      'Blad som sedan upprepas, större, som 30×40',
      'Portfolior där A5 blir för smalt',
    ],
    watchout:
      'En A5-ram duger inte. Inte heller 5×7 tum, som är släktingen till 13×18, inte till det här. Är bilden 2:3 (som 10×15) måste ett 15×20 beskäras eller få en kant: 3:4 är inte 2:3.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 15×20?',
        a: '150 × 200 mm. I tum, 5,91 × 7,87. Proportion 3:4.',
      },
      {
        q: 'Är det dubbla 10×15?',
        a: 'Nej. Dubbla 10×15 linjärt är 20×30, som fortfarande är 2:3. 15×20 byter proportion.',
      },
      {
        q: 'Hur många pixlar vid 300 dpi?',
        a: '1 772 × 2 362 px. Samma räkning som på de andra sidorna: millimeter delat med 25,4, gånger dpi, och avrundning.',
      },
    ],
  },
  '18x24': {
    label: '18×24 cm',
    h1: 'Foto 18×24 cm',
    title: `Foto 18×24 cm: 180 × 240 mm, också 3:4${BRAND}`,
    description:
      'Fotot 18×24 cm mäter 180 × 240 mm, proportion 3:4. Det är 20 procent större på varje sida än ett 15×20. Det är inte B5.',
    summary:
      'Fotot 18×24 cm mäter 180 × 240 mm, proportion 3:4. Förstoringen mellan 15×20 och 20×30, och inte samma ark som B5.',
    lead: [
      'Fotot 18×24 cm mäter 180 × 240 mm (7,09 × 9,45 tum), proportion 3:4, samma som 15×20 och som affischen 30×40. Från 15×20 hit är faktorn 1,2 på varje sida (180/150), så ytan växer 1,44 gånger. Den fördubblas inte.',
      'B5 mäter 176 × 250 mm: 4 mm smalare och 10 mm högre. En bok i B5 och den här förstoringen delar inte ram. 20×30, nästa steg på labbet, är redan 2:3, samma form som 10×15.',
    ],
    uses: [
      'Väggförstoringar hemma, under 20×30',
      'Ramar märkta 18×24 hos labb och fotobutiker',
      'Samma komposition som ett 15×20, lite större, utan att ändra beskärningen',
      'Portfolior som inte vill ta språnget till A4 eller 20×30',
    ],
    watchout:
      'Eftersom proportionen stämmer med 15×20 och 30×40 kan man förstora utan att ombeskära. Det gäller inte mot 13×18 eller 20×30: de beskär. Och en «boksram» i B5 duger inte.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 18×24?',
        a: '180 × 240 mm. I tum, 7,09 × 9,45. Proportion 3:4.',
      },
      {
        q: 'Är det dubbla 15×20?',
        a: 'Nej. Det är 1,2 gånger på varje sida. Dubbla 15×20 linjärt vore 30×40 cm, som finns som affisch.',
      },
      {
        q: 'Vilken fil ska jag be om vid 300 dpi?',
        a: '2 126 × 2 835 px. Vid 150 dpi syns det på en kopia i den här storleken, som fortfarande ses på nära håll.',
      },
    ],
  },
  '20x30': {
    label: '20×30 cm',
    h1: 'Foto 20×30 cm',
    title: `Foto 20×30 cm: 200 × 300 mm, dubbla 10×15${BRAND}`,
    description:
      'Fotot 20×30 cm mäter 200 × 300 mm, dubbla 10×15 linjärt och samma proportion 2:3. Det är inte A4: 10 mm smalare och 3 mm högre.',
    summary:
      'Fotot 20×30 cm mäter 200 × 300 mm. Det är exakt dubbla ett 10×15 och går inte ner i en A4-ram utan en konstig glipa.',
    lead: [
      'Fotot 20×30 cm mäter 200 × 300 mm (7,87 × 11,81 tum), proportion 2:3. Det är, på millimetern, dubbla ett 10×15-foto på varje sida, och därmed fyra gånger ytan. Samma bild, samma beskärning, fyra gånger pappret.',
      'A4 mäter 210 × 297 mm. Fotot är 10 mm smalare och 3 mm högre. Det är inte «praktiskt taget A4»: i en A4-ram med utfall går de 3 millimeterna i höjd inte ner, och det blir en springa i bredd. Affischen 30×40 byter dessutom proportion till 3:4.',
    ],
    uses: [
      'Den klassiska förstoringen av en 10×15-kopia',
      'Ramar i 20×30 på laboratorier',
      'Blad som vill ha originalfotots proportion, inte A4:s',
      'Steget före en affisch på 30×40, med en ny beskärning',
    ],
    watchout:
      'Skriv inte ut det på A4 «för att det får plats» utan att titta på höjden. Blanda inte heller ihop det med 8×12 tum (203,2 × 304,8 mm), som är 3,2 mm bredare och 4,8 mm högre. Namnet i centimeter är 200 × 300 mm exakt.',
    faqs: [
      {
        q: 'Vad mäter ett foto på 20×30?',
        a: '200 × 300 mm. I tum, 7,87 × 11,81. Proportion 2:3.',
      },
      {
        q: 'Är det dubbla 10×15?',
        a: 'Ja, på varje sida. 100 × 2 = 200 och 150 × 2 = 300. Ytan blir fyra gånger så stor.',
      },
      {
        q: 'Går det ner i en A4-ram?',
        a: 'Inte med utfall. A4 mäter 210 × 297 mm: fotot vinner 3 mm i höjd och är 10 mm för smalt.',
      },
    ],
  },
  folio: {
    label: 'Folio',
    h1: 'Foliostorlek',
    title: `Folio: fyra mått, inte ett svenskt ark${BRAND}`,
    description:
      'Folio är inget svenskt standardark. I spansk butik är det A4, 210 × 297 mm. Äldre folio är 215 × 315 mm och skrivarens Folio är 8,5 × 13 tum.',
    summary:
      'Folio är inte ett ark. I butiken är det A4, det äldre måttet är 215 × 315 mm och skrivarens Folio är 215,9 × 330,2 mm.',
    lead: [
      'Folio är inget ark man köper i Sverige under det namnet. Ber man om en bunt «folios» i en spansk pappershandel får man A4: 210 × 297 mm. Det är vardagssvaret, och det är det som gäller i skrivaren hemma. Ordet släpar ändå med sig tre andra ark som inte stämmer överens.',
      'Det äldre folio, från före DIN-standarden, mäter 215 × 315 mm. Dess hälft, den tidens cuartilla, mäter 157,5 × 215 mm. En del tryckerier annonserar fortfarande «folio» som 22 × 32 cm, alltså 220 × 320 mm. Och i Windows och i många drivrutiner mäter pappret som heter Folio 8,5 × 13 tum: 215,9 × 330,2 mm. Fyra olika format. Inget av dem är ISO utom butikens A4.',
    ],
    uses: [
      'Att veta vad man kryssar i när skrivarmenyn säger Folio',
      'Att läsa en äldre spansk beställning som säger folio och inte A4',
      'Att inte köpa en ram märkt folio utan att fråga efter millimeterna',
      'Att gå tillbaka till A4, som är det MeasureOver och skrivaren använder',
    ],
    watchout:
      'Lita inte på en enda siffra. Letter (215,9 × 279,4 mm) har nästan samma bredd som det äldre folio och är 35,6 mm lägre. Legal (215,9 × 355,6 mm) har samma bredd som skrivarens Folio och är exakt 25,4 mm, en tum, högre. Den som blandar namnen skär bort sidfoten eller får för kort papper.',
    faqs: [
      {
        q: 'Vad mäter folio?',
        a: 'Det beror på vem som säger det. I butiken, 210 × 297 mm (A4). Det äldre måttet, 215 × 315 mm. Hos en del tryckerier, 220 × 320 mm. I många skrivare, 215,9 × 330,2 mm.',
      },
      {
        q: 'Och cuartilla?',
        a: 'I dag ett A5 på 148 × 210 mm. Cuartillan till det äldre folio var hälften av 215 × 315 mm, alltså 157,5 × 215 mm.',
      },
      {
        q: 'Vilket ska jag skriva ut på?',
        a: 'A4, 210 × 297 mm, om inte pdf:en redan är satt till något av de andra måtten. MeasureOver har inget format som heter folio. Är arket butikens, välj A4.',
      },
    ],
  },
};
