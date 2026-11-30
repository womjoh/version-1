# Plan – portfoliosajt i HTML och CSS

**Källa:** Figma-filen PORTFOLIO, ramen *START* (nod 257:7023, uppdaterad 27 november 2026, ersätter 234:6899). Bildtexten: *Frame 50* (257:7059). Före den: *Desktop - 13* (143:1090) och *Desktop - 12* (130:1028).
Mobilmenyn: *Navigation/Mobile/True* (143:1185). Footern kommer från Desktop - 13.
Komponenter (meny, länkar, textstilar) finns på sidan *Components*.

Vi jobbar i små steg. Efter varje steg gör jag en commit och skriver filerna till mappen. Sedan visar jag en skärmdump jämförd med Figma. Det du vill ändra blir nya commits innan vi går vidare.

---

## Beslut

| Fråga | Beslut |
|---|---|
| Omfång | Bara startsidan just nu. Menylänkarna går till platshållare (`#`) tills undersidorna är designade. Contact får en egen kontaktsida längre fram och länkar inte till footern under tiden. |
| Repo | Ligger lokalt i mappen `version 1`. |
| Mobilmeny | Stängd: logga + hamburgare (*Breakpoint=Mobile, Open=false logo*, 114:790). Öppen: *Navigation/Mobile/True* (143:1185), med ljusblå bakgrund `#C2D3FF`, logga och kryss överst, 100 px luft, länkarna på 40 px med 20 px mellanrum och ikoner för Instagram och LinkedIn centrerade längst ner. Den täcker hela skärmen. |
| Karusellen | **Loopar i det oändliga åt båda hållen.** Man kan scrolla med trackpad, Shift + mushjul, swipe, dra med musen och använda piltangenterna. **Bilderna glider lite i sidled i sina ramar** (parallax, högst 24 px) när man scrollar karusellen och lite när man scrollar sidan. Vid hover **zoomar bilden in 5 % i sin ram** (mjukt, 0,9 s) och **bildtexten** (namn och kategori) visas. På touchskärmar syns bildtexten alltid och bilden zoomar inte. Loop och parallax görs med ett litet JavaScript (`js/main.js`). Utan JavaScript går raden ändå att scrolla som vanligt. Parallaxen stängs av för den som valt minskad rörelse. |
| Typsnitt | **Onest** som i START: Regular i menylänkarna och bildtexterna, Medium i Contact och kategorierna i case-sektionerna. **DM Sans** i allt annat (rubriker, introtext, brödtext, footer, mobilmenyns länkar) – den ersätter Satoshi tills vidare, eftersom Satoshi-filen saknas. Den ersätter också Inter där Figma har Inter. Typsnittsfilerna ligger på sajten (`assets/fonts/`) och hämtas inte från en extern tjänst. |
| Menylänkar (desktop) | **Digital Design, Physical Design, Playground, About** i mitten och **Contact** till höger, som i START. |
| Mobilen | **Väntar.** Mobilmenyn har tills vidare kvar Cases, About och Contact. Under 1200 px staplas case-sektionerna i en enkel tillfällig version. |
| Footer | Namnet till vänster och ikoner för LinkedIn och Instagram till höger. Den finns inte i START men **behålls längst ner** på startsidan. Footern visas bara på startsidan och About-sidan. |
| Video i Volvo C40 | Den stora rutan är en video i Figma. Videofilen läggs som `assets/videos/volvo-c40.mp4`. Tills dess visas en stillbild. Videon står still för den som valt minskad rörelse. |
| Sociala ikoner | Ikonerna från Figmas mobilmeny (Feather Icons, MIT-licens), 24 px med 16 px mellanrum, i ordningen Instagram och sedan LinkedIn. Samma ikoner används i footern. |

## Antaganden – säg till om något ska ändras

1. **Bilderna** är exporterade från Figma i 1–1,5x. Originalfiler i högre upplösning kan läggas in senare (steg 6).
2. **Brödtexten i case-sektionerna** är Figmas lorem ipsum tills du har riktig text.
3. **Pilarna och menylänkarna** går till platshållare (`#`) tills case-sidorna finns.
4. **Hamburgermenyn** byggs utan JavaScript, med HTML:s inbyggda `popover`. Den går att använda med tangentbord och stängs med Esc.
5. **Språk:** sidan märks som engelska (`lang="en"`), eftersom menyn är på engelska.
6. **Loggan i öppna mobilmenyn** ligger 8 px från vänsterkanten, samma som i den stängda menyn, så att den inte hoppar när menyn öppnas. I Figma ligger den 13 px in.
7. **Karusellen på mobil** visar bilderna i 60 % av desktopstorleken (tillfälligt).

## Mått från Figma (START)

| Token | Värde |
|---|---|
| Text, primär (`text/primary`) | `#000000` |
| Text, sekundär (`text/secondary`) | `#484848` |
| Text på mörk bakgrund (`background/secondary`) | `#CFCFCF` |
| Bakgrund / intro / Volvo C40 | `#FFFFFF` / `#B7C1D9` med brus / `#1F1F1F` |
| Marginal (`grid/margin`) | 48 px |
| Gutter (`grid/gap`) | 16 px, 12 kolumner |
| Avstånd mellan sektioner | 62 px |
| Meny | 28 px upptill, 8 px nertill (108 px hög), loggan 78,8 × 72 px, 28 px mellan länkarna |
| Länk (`Link`) | Onest Regular 16 px (Contact: Medium), radhöjd 20 px, 2 % spärrning, versaler, `#484848` |
| Bildtext i karusellen | 8 px padding direkt under bilden. Namn: Onest Regular 16 px, svart. Kategori: Onest Regular 12 px, radhöjd 1,4, versaler, `#484848`. |
| Rubrik (`text/heading`) | DM Sans Medium 64 px, radhöjd 1,2 (Satoshi i Figma) |
| Introsektion | 700 px hög, 100 px padding |
| Introtext | DM Sans Regular 52 px, radhöjd 1,2, 0 % spärrning (Figma: Satoshi med −2 %), centrerad, högst 849 px bred, två stycken |
| Brödtext (`text/body`) | DM Sans Regular 16 px, radhöjd 1,4 (Inter i Figma) |
| Footer | DM Sans Regular 20 px, radhöjd 24 px, 48 px padding |

**Karusellen** (520 px hög: 20 px över, 100 px under, bilderna kant i kant med 1 px överlapp, vertikalt centrerade). Raden är centrerad på skärmen från början, så den första bilden börjar på x −433,5 vid 1440 px:

| Bild | Storlek | Bildtext |
|---|---|---|
| Lomi, webbshop | 320 × 400 | Lomi – UX/UI |
| Bildörr med högtalare | 450 × 300 | Volvo EX60 – CMF / Texture |
| Löpare, SPÅR (huvudbild) | 322 × 400 | Spår – Branding |
| Instrumentpanel med ljusmönster | 450 × 300 | Volvo C40 – CMF / Deco |
| Textil | 320 × 400 | Fjäll – CMF / Textile design |
| Houdini, webbplats | 450 × 300 | Editorial – Web design |

**Case-sektionerna** (12 kolumner, 6 rader, 16 px mellanrum):

| | SPÅR (vit, padding 36 / 48, **3 rader**: småbild, småbild, resten) | Volvo C40 (mörk, padding 72 / 48, 6 rader) |
|---|---|---|
| Stor bild | kolumn 8–12, rad 1–3, 551 × 673 | video, kolumn 1–6, rad 1–6, 664 × 705 |
| Små bilder | kolumn 1–2, rad 1 och 2, kvadratiska 210,7 × 210,7 | kolumn 9–10 och 11–12, rad 1–2, 210,7 × 224,3 |
| Rubrik + kategori | kolumn 4–6, nederst i rad 2, 324 px bred (tre kolumner) | kolumn 9–11, rad 4, 391 px bred |
| Pil | kolumn 7, rad 2, 117 px ner (i höjd med rubriken) | kolumn 12, rad 3 |
| Text | kolumn 4–6, nederst i rad 3, 365 px bred | kolumn 9–11, nederst, 391 px bred |

## Brytpunkter (förslag)

- **Mobil, under 768 px:** mobilmeny med hamburgare. Resten är tillfälligt tills mobilen är designad.
- **Surfplatta, 768–1199 px:** desktopmenyn (mellan 768 och 1023 px med 24 px marginal och tätare länkar). Case-sektionerna staplas tillfälligt.
- **Desktop, 1200 px och uppåt:** exakt som Figma, där 1440 px är referensbredden. Mellan 1200 och 1440 px krymper gridet och textblocken i samma takt.
- **Bredare än 1440 px:** innehållet i menyn, case-sektionerna och footern är högst 1440 px brett och centrerat, så att det ser ut exakt som i Figma. Bakgrunderna och karusellen går kant i kant.

## Filstruktur

```
version 1/
├── index.html
├── css/
│   └── style.css      (variabler, reset, meny, bildrad, footer, brytpunkter)
├── js/
│   └── main.js        (oändlig karusell, video vid minskad rörelse)
├── assets/
│   ├── fonts/         (DM Sans och Onest, woff2, med licenser)
│   ├── icons/         (logga, hamburgare, licenser för ikoner)
│   ├── images/        (bilder exporterade från Figma)
│   └── videos/        (videon till Volvo C40 läggs här)
├── PLAN.md
├── README.md
└── .gitattributes
```

---

## Steg

### ✅ Steg 0 – Plan och repo
Planen skrivs och repot skapas.
*Commit:* "Lägg till plan för portfoliosajten"

### ✅ Steg 1 – Grund
- Skapa filstrukturen och HTML-skelettet (`header`, `nav`, `main`, `footer`).
- Lägg in CSS-variabler för måtten ovan, en enkel reset och typsnitten.
- Exportera logga och bilder från Figma till `assets/`.

**Klart när:** sidan öppnas i webbläsaren med rätt typsnitt och alla bilder finns lokalt.

### ✅ Steg 2 – Meny (desktop)
- Logga till vänster och tre länkar till höger, med exakta mått och avstånd från Figma.
- Hover byter färg till `#484848`, och det finns en tydlig fokusmarkering för tangentbord.

**Klart när:** menyn ligger på samma pixlar som i Figma vid 1440 px.

### ✅ Steg 3 – Bildraden
- Fyra bilder med Figmas storlekar och förskjutningar.
- Raden scrollar i sidled med trackpad, Shift + mushjul, swipe och piltangenter (när raden har fokus). Scrollningen snäpper mjukt mot bilderna.
- Scrollbaren är dold, som i Figma. Den avskurna bilden i kanten visar att det finns mer.
- Bilderna får alt-texter.

**Klart när:** första vyn vid 1440 px ser ut som Figma och raden går att scrolla.

### ✅ Steg 4 – Footer och desktopkontroll
- Namnet till vänster och ikoner för LinkedIn och Instagram till höger (ikonerna kom i steg 5), med rätt typsnitt och avstånd.
- Kontrollerat vid 1440 px: sidan är 1440 × 861 som Desktop - 12, och loggan, bildraden och footern ligger på Figmas pixlar.
- Hela sidan jämförs med Figma vid 1440 px och avvikelserna rättas.

**Klart när:** desktopversionen stämmer med Figma.

### ✅ Steg 5 – Mobil och surfplatta
- Brytpunkt vid 768 px. Under den används mobilens grid-marginal (8 px) och Link-L på 40 px.
- Mobilmeny med mobilloggan (40 × 35) och hamburgaren. Den öppna menyn har "Matilda" och "Stäng" överst, 64 px luft och länkar på 40 px med 8 px mellanrum. Den byggs med popover, utan JavaScript, och stängs med "Stäng" eller Esc.
- Bildraden skalas till 70 % och swipas i sidled.
- Ikoner för LinkedIn och Instagram i footern, med klickytor på 40 px.
- Kontrollerat vid 375, 768, 1024 och 1440 px: ingen sida blir bredare än skärmen, mobilmenyn ligger på Figmas pixlar och desktop är oförändrad.

**Klart när:** sidan fungerar och ser genomarbetad ut vid 375, 768 och 1024 px. Du godkänner mobilförslaget.

### ✅ Uppdatering – Desktop - 13
- Menyn är 140 px hög och avståndet mellan sektionerna är 40 px.
- Bildraden har sex bilder med 24 px mellanrum och marginal. Färgprover, strumpor och bilinteriör är nya.
- Footern har namnet i 20 px med radhöjd 24 px.
- Kontrollerat vid 1440 px: menyn, alla sex bilderna och footern ligger på Figmas pixlar. Mobil och surfplatta är kontrollerade vid 375 och 768 px.

### ✅ Uppdatering – ny mobilmeny
- Öppna menyn enligt Figma 143:1185: ljusblå, logga och grått kryss överst, länkar på y 124 / 184 / 244 och ikoner längst ner.
- Ikonerna i både menyn och footern är nu Feather-ikonerna från Figma.
- Kontrollerat vid 375 × 660: länkarna, ikonerna och krysset ligger på Figmas pixlar.

### ✅ Uppdatering – ny startsida (START)
- Ny meny med Onest: Digital Design, Physical Design, Playground, About och Contact.
- Karusell med sex bilder som loopar i det oändliga åt båda hållen, med trackpad, swipe, mus och tangentbord.
- Introtext på blågrå bakgrund med brus, case-sektionerna SPÅR och Volvo C40, och footern kvar längst ner.
- Kontrollerat vid 1440 px: menyn, alla karusellbilderna, introsektionen, case-sektionernas bilder, rubriker och pilar ligger på Figmas pixlar. Bruset har samma ljushet och kornighet som i Figma. Loopen är testad med 24 000 px scroll åt båda hållen, drag och piltangenter, och hoppet syns inte (0 % pixelskillnad).
- Kontrollerat vid 375, 768 och 1024 px: ingen sida blir bredare än skärmen och menyn krockar inte.

### ✅ Uppdatering – DM Sans i stället för Satoshi
- Satoshi-filen fanns inte, så rubriker, introtext och brödtext är nu i DM Sans (variabel, lokal fil). Onest är kvar i menyn och kategorierna.
- DM Sans används med optisk storlek, vilket gör bokstäverna lite tätare i stora storlekar. Introtexten har därför 0 % spärrning i stället för Figmas −2 %, så att orden inte flyter ihop. Den blir sex rader, som i Figma.
- Figmas textstilar bör också bytas till DM Sans, så att designen och koden stämmer.

### ✅ Rättning – bredare skärmar
- Case-sektionerna såg konstiga ut på skärmar bredare än 1440 px (till exempel 1536 px, som är vanligt på bärbara Windows-datorer). Bilderna växte med skärmen medan text och pil hade fasta storlekar, så texten blev liten och pilen gled upp ovanför rubriken.
- Nu har innehållet en maxbredd på 1440 px och centreras, och menyn och footern linjerar med det. Textblockens bredd följer kolumnerna när skärmen är smalare än 1440 px.
- Kontrollerat vid 1280, 1440, 1536 och 1920 px. Vid 1440 px är allt oförändrat.

### ✅ Uppdatering – START 257:7023, bildtexter och parallax
- Menylänkarna i Onest Regular (Contact i Medium). 62 px mellan sektionerna.
- Mindre bilder i karusellen (320 × 400 och 450 × 300). Introsektionen är 700 px hög.
- SPÅR i ett förenklat grid med tre rader och kvadratiska småbilder. Rubriken och pilen ligger i samma höjd.
- Bildtext under varje bild i karusellen som visas vid hover (Figma: Frame 50).
- Parallax: bilderna glider upp till 24 px i sidled i sina ramar när man scrollar. Loopens hopp syns fortfarande inte (0 % pixelskillnad).
- Kontrollerat vid 1440 px mot Figma, och vid 375–1920 px att inget blir bredare än skärmen.

### 🧪 Test – variant.html (pixlar och färg)
En separat testsida som visar en annan riktning för startsidan. `index.html` är orörd.
- **Fjällbild som blir till pixlar:** Överst ligger Matildas eget fjällfoto. Där musen eller fingret rör sig blir bilden till pixelblock i bildens egna färger, som löses upp igen efter knappt två sekunder. När sidan laddas börjar bilden i pixlar och klarnar. Natur som blir digital knyter an till att röra sig mellan det fysiska och det digitala. Vid minskad rörelse syns bara fotot. Blockstorlek, pensel och tid styrs av `FADE` och `RADIUS` i `js/variant.js`.
- **Ett projekt per helsida:** Fem projekt, ett per skärm. Bakgrunden tonar över till en färg ur varje projekts egen bild (C40 `#1B222B`, Fjäll `#CFD0CF`, Spår `#3E5466`, EX60 `#CBBCB6`, Lomi `#D6E5E0`), och texten byter färg i samma takt.
- **Översikt:** Alla projekt i ett grid med filter (All / Digital / Physical). Spår ligger i båda kategorierna.
- Filer: `variant.html`, `css/variant.css`, `js/variant.js`. Meny, mobilmeny, typsnitt och footer delas med `style.css`.
- Första versionen hade ett ljus som följde musen över en quiltad textil (`hero-quilt.jpg`, används inte längre).

### 🧪 Test – index-pixlar.html (pixlar vid hover)
Samma startsida som `index.html`, men karusellen beter sig annorlunda. Matilda kör vidare på START-varianten (karusellen) och testar detta som alternativ.
- När man hovrar över en bild blir den till stora, tydliga pixlar i fyra snabba steg (6 → 12 → 22 → 40 px block, 55 ms per steg). Pixlarna har bildens egna färger, lite förstärkta. När musen lämnar bilden går det baklänges till fotot.
- Mitt på bilden visas namnet och en pil i en vit knapp. Hela bilden är en länk. Spår och Volvo C40 leder ner till sina case-sektioner, de andra till platshållare (`#`).
- Med tangentbord händer samma sak när länken får fokus. På touchskärmar visas inga pixlar, men namnet och pilen syns alltid i bildens nedre hörn.
- Filer: `index-pixlar.html`, `css/pixel-hover.css`, `js/pixel-hover.js`. Blockstorlekar och tempo ändras i `STEPS` och `STEP_TIME`.
- *Alternativ som inte är byggt än:* namnet med en pil alltid synligt under varje bild, som i Figma.
- Dragfunktionen i `js/main.js` är ändrad så att länkar i karusellen går att klicka på. Dragningen börjar först efter 5 px, och ett klick efter en dragning räknas inte. Detta gäller båda sidorna.

### ☐ Steg 6 – Finputs och kontroll
- Mobilversionen av START när den är designad.
- Jämförelse med Figma vid 375, 768, 1440 och 1920 px.
- Gamla bilder från Desktop - 12/13 som inte längre används rensas bort.
- Tillgänglighet: alt-texter, fokus, kontrast och tangentbordsnavigering.
- Validering av HTML och CSS.
- Bilderna optimeras med rätt storlek och WebP.
- README med instruktioner för att öppna sajten och publicera den senare.

**Klart när:** allt ovan är gjort och committat.

---

## Så fungerar repot

Jag kan skriva vanliga filer till mappen `version 1`, men inte in i `.git`-mappen. Därför gör jag så här:

- Jag gör commits i en kopia av repot hos mig. Efter varje godkänt steg skriver jag de ändrade filerna till mappen tillsammans med hela commit-historiken i filen `portfolio.bundle`.
- Du kör `git-sync.cmd` i mappen, antingen genom att dubbelklicka på den eller genom att skriva `.\git-sync.cmd` i terminalen i VS Code. Första gången skapar den repot. Därefter hämtar den in de nya commitsen. Den rör inte dina filer, bara historiken.
- Sedan ser du historiken under *Source Control* i VS Code.
- `portfolio.bundle` och `git-sync.cmd` står i `.gitignore`, så de hamnar inte i repot.
- Gör helst inga egna commits medan vi jobbar. Om du ändrar en fil själv, säg till så hämtar jag in ändringen först och skriver inte över den.
- Det krävs att Git for Windows är installerat. Om du senare vill ha repot på GitHub kan du pusha det därifrån som vanligt.
