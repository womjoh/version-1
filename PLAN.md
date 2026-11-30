# Plan – portfoliosajt i HTML och CSS

**Källa:** Figma-filen PORTFOLIO, den slutliga desktopversionen i sektionen 333:12022 (30 november 2026):
*Start* (333:12031), *About* (333:12052) och *Playground* (333:12024). Textrutan på karusellbilderna: sektionen 333:12349.
Mobilen: sektionen *mobile* (333:11696) med *Start* (333:11697), *About* (333:11743), Playground (*Frame 95*, 333:11787) och den öppna menyn (333:11820). Komponenter (meny, länkar, textstilar) finns på sidan *Components*.

Vi jobbar i små steg. Efter varje steg gör jag en commit och skriver filerna till mappen. Sedan jämför jag med Figma. Det du vill ändra blir nya commits innan vi går vidare.

---

## Beslut

| Fråga | Beslut |
|---|---|
| Omfång | Start, About, Playground och projektsidan Volvo EX60 (`volvo-ex60.html`). Contact får en egen sida längre fram och länkar till `#` tills dess. De två EX60-bilderna i karusellen leder till projektsidan och Spår-bilden ner till Spår-sektionen. Övriga projektsidor finns inte än, så de andra karusellbilderna, Spår-pilen och Download CV länkar till platshållare (`#`). |
| Repo | Ligger lokalt i mappen `version 1`. |
| Meny | Loggan till vänster, **Cases, Playground, About** i mitten och **Contact** till höger. Cases leder till projektkorten på startsidan (`index.html#cases`). Sidan man är på är markerad för skärmläsare (`aria-current`). |
| Karusellen | Som förut: **loopar i det oändliga åt båda hållen** (trackpad, Shift + mushjul, swipe, dra med musen, piltangenter) och **bilderna glider lite i sidled** i sina ramar (parallax, högst 24 px). Vid hover blir bilden **stora pixlar** i fyra snabba steg och **textrutan** (Figma: *text/card*) visas mitt på bilden. Den ersätter den vita knappen från testsidan. Hela bilden är en länk. Med tangentbord händer samma sak vid fokus. På touchskärmar visas varken pixlar eller textruta. Vid minskad rörelse hoppar pixlarna direkt till sista steget och parallaxen är av. |
| Textrutan | Svart 15 % med oskärpa bakom (5 px), 8 px luft, namn i 20 px Bold med en vit pil till höger och kategorin i *Caption Heading* (16 px Regular, radhöjd 120 %, 2 % spärrning, versaler, `#CFCFCF`). Centrerad på bilden. **Rutan följer pixlarna:** med mus får den en storlek i hela block (40 × 40 px), minst lika bred som i Figma, och rutnätet läggs så att rutans kanter hamnar på blockens kanter. Den tonar fram utan att glida. Pilen är 16 × 16 px med 2 px linje. |
| Typsnitt | **DM Sans** överallt. Den ersätter Satoshi tills vidare, eftersom Satoshi-filen saknas. Typsnittsfilerna ligger på sajten (`assets/fonts/`) och hämtas inte från en extern tjänst. Onest används inte längre. |
| Footer | På alla tre sidorna: blågrå (`#ABB5CB`) med brus, loggan överst, namn och mejl under och ikoner för Instagram och LinkedIn i kolumn 12. Mejladressen är Figmas platshållare (`mail@......`). |
| Footern på Playground | I Figma har Playground en äldre footer (`#A6AFC4`, utan brus, 80 px luft upptill). Här används samma footer som på Start och About. Säg till om Playground ska ha den andra. |
| Mobilen | Under 768 px följer sajten mobildesignen (375 px): hamburgermeny, karusellen i mobilstorlek, Spår med bilden överst, *All Projects* med två kort per rad, About i en kolumn och Playground med två bilder per rad. På touchskärmar visas inga pixlar och ingen textruta på karusellbilderna, som i mobildesignen. |
| Mobil – innehåll | Där mobildesignen har äldre innehåll än desktop används desktopens: About har Employees, Skills, Tools och Education med desktopens listor och Download CV (mobildesignen har Clients, Tools och Education). Vattenbilden är inte med på mobil. Lorem-stycket under porträttet finns bara på mobil. Spår har samma text som på desktop. |
| Mobil – Playground | Mobilen visar de åtta bilder som finns i mobildesignen, i Figmas ordning: snö, grill, Grann-filmen, vas, instrumentpanel, textil, skedar och t-shirt. De andra döljs. |
| Mobil – footer | Mobildesignen har en ljusare blågrå (`#B4BED6`) utan brus. Här används samma footer-färg och brus som på desktop, med mobilens layout. Mobilmenyn har `#B4BED6` som i Figma. |
| Sociala ikoner | Feather Icons (MIT-licens), 24 px, Instagram och sedan LinkedIn. 32 px mellanrum i footern och 16 px i mobilmenyn. |
| Text | Figmas text används. *VOlvo* är rättat till *Volvo* och *UXIUI* till *UX/UI*. Rubriken *Employees* är kvar som i Figma (menar du *Employers*, alltså arbetsgivare?). |

## Antaganden – säg till om något ska ändras

1. **Bilderna** är exporterade från Figma i 1,6–2x för karusellen och About och 4x för Playground (de växer till 120 % vid hover). Två Playground-rutor är filmer (`assets/videos/`). Originalfiler i högre upplösning kan läggas in senare.
2. **Brödtexten i Spår** är Figmas lorem ipsum. De två första projektkorten är *Volvo EX60* (länkar till projektsidan) och *Spår* (länkar till Spår-sektionen), som i mobildesignen. De andra sex har Figmas platshållare (*Project name / CMF*).
3. **Hamburgermenyn** byggs utan JavaScript, med HTML:s inbyggda `popover`. Den går att använda med tangentbord och stängs med Esc.
4. **Språk:** sidorna är märkta som engelska (`lang="en"`), eftersom texten är på engelska.
5. **Tomma rutor i Playground** är kvar som i Figma: två helt tomma platser och en grå ruta.
6. **Radhöjder** är avrundade som Figma gör: 140 % av 16 px blir 22 px och 120 % av 32 px blir 38 px.

## Mått från Figma

| Token | Värde |
|---|---|
| Text, primär | `#000000` |
| Text, sekundär | `#484848` |
| Kategori i textrutan | `#CFCFCF` |
| Linjer runt Spår | `#989898`, 1 px utanför ramen |
| Platshållare | `#D9D9D9` |
| Footer | `#ABB5CB` med brus (monotont, 25 % svart) |
| Grid | 12 kolumner, 16 px mellanrum, 48 px marginal. Spår och projektkorten har 144 px marginal. |
| Meny | 18 px upptill, 90 px hög, loggan 78,8 × 72 px. Länkar (Figma: *Link*, Size=S): Bold 16/20, 2 % spärrning, grå `#484848`, 28 px mellanrum och 16 px luft nertill. Hover och sidan man är på: svarta och understrukna. Contact har samma stil. |
| Avstånd mellan sektioner | Start 78 px, About 40 px, Playground 48 px under menyn och 36 px ovanför footern |

**Start** (1440 × 2641): menyn, karusellen på y 168, Spår på y 746, projektkorten på y 1505 och footern på y 2405.

| Del | Mått |
|---|---|
| Karusellen | 500 px hög: 20 px över och 80 px under, bilderna kant i kant med 1 px överlapp, vertikalt centrerade. Raden är centrerad från början, så den första bilden börjar på x −433 vid 1440 px. |
| Spår | 62 px / 144 px luft, rader: färgrutornas höjd (168,1), 178,67 och 178,67 px. Färgrutor i kolumn 1 (`#142226`, `#9FF9BA`, `#CFFCDC`), rubrik i kolumn 3–5 nederst i rad 2 (Title 1: 64 px Medium + kategori 16 px versaler), pil i kolumn 7 117 px ner i rad 2, text 365 px bred nederst i rad 3, bild i kolumn 8–12 i alla rader (470,7 × 557,4). |
| Projektkort | 40 px / 28 px mellanrum, varje kort 3 kolumner (258 px), bild 258 × 322,75 med 2 px rundning, 12 px luft, namn 20 px Bold och kategori 16 px versaler. |
| Footer | 236 px hög, 48 px luft, loggan i rad 1, namn och mejl (16/22) i kolumn 1–3, ikoner nederst i kolumn 12. |

**Karusellens bilder:**

| Bild | Storlek | Textruta |
|---|---|---|
| Baksäte, bilinteriör | 320 × 400 | EX60 Volvo Cars – CMF |
| Bildörr med högtalare | 450 × 300 | EX60 Volvo Cars – CMF |
| Grann | 320 × 400 | Grann – Service |
| Instrumentpanel med ljusmönster | 450 × 300 | Volvo Cars – CMF |
| Löpare, Spår | 320 × 400 | Spår – Branding |
| Houdini på en laptop | 450 × 300 | Folder – Editorial |

**About** (1440 × 1719): introtext 32 px Medium i kolumn 5–9 med 48 px luft. Bilder med 60 px luft: vattnet i kolumn 2–4 och porträttet i kolumn 5–6, båda 271 px höga. Listorna Employees och Skills i kolumn 5–7 och 8–10, Tools och Education under dem med 60 px mellanrum. Rubriker 20 px Bold, listor 16/22 med 2 px mellanrum. *Download CV →* 16 px Bold längst ner till höger i kolumn 11–12.

**Playground** (1440 × 1145): 22 kolumner med 2 px mellanrum och 48 px marginal. Sex bilder per rad (kolumn 1, 5, 9, 13, 17 och 21), varje bild 2 kolumner bred i 4:5, och 141,62 px mellan raderna.

## Brytpunkter

- **Desktop, 1200 px och uppåt:** som Figma, där 1440 px är referensbredden. Mellan 1200 och 1440 px krymper kolumnerna.
- **Bredare än 1440 px:** innehållet är lika brett som vid 1440 px och centrerat. Bakgrunderna, linjerna och karusellen går kant i kant.
- **1024–1199 px:** Spår och projektkorten får 48 px marginal i stället för 144 px.
- **768–1023 px:** 24 px marginal och tätare meny. Spår staplas (bild och färgrutor, sedan rubrik, pil och text). About-sidans block flyttas till vänster.
- **Mobil, under 768 px:** enligt mobildesignen. 6 kolumner med 8 px mellanrum och 16 px marginal. Måtten stämmer vid 375 px och kolumnerna växer upp till 767 px.

## Filstruktur

```
version 1/
├── index.html         (Start)
├── about.html
├── playground.html
├── css/
│   └── style.css      (variabler, meny, karusell, sektioner, footer, mobilmeny, brytpunkter)
├── js/
│   ├── main.js        (oändlig karusell och parallax)
│   └── pixel-hover.js (pixlar vid hover i karusellen)
├── assets/
│   ├── fonts/         (DM Sans, woff2, med licens)
│   ├── icons/         (logga, hamburgare, licens för ikoner)
│   └── images/        (bilder exporterade från Figma, pg-* är Playground)
├── PLAN.md
├── README.md
└── .gitattributes
```

---

## Steg

### ✅ Slutlig desktopversion (333:12022)
- **Start:** ny meny, karusellen med sex nya bilder, pixlar och textruta vid hover, Spår-sektionen, åtta projektkort och den nya footern.
- **About:** introtext, två bilder, fyra listor och Download CV.
- **Playground:** gridet med 22 kolumner och 18 platser.
- Kontrollerat vid 1440 px mot Figma: menyn, karusellen, Spår, projektkorten, About-sidans block, Playground-gridet och footern ligger på Figmas pixlar (avvikelser under 1 px). Textrutan ligger centrerad med Figmas mått. Kontrollerat vid 390, 800, 1024, 1280 och 1920 px att inget blir bredare än skärmen.
- Testsidorna (`index-pixlar.html`, `variant.html`) och bilder och typsnitt som inte används längre är borttagna. De finns kvar i git-historiken.

### ✅ Mobilversion (333:11696)
- **Meny:** 67 px hög med loggan (40 × 35) och hamburgaren. Öppen meny: blågrå, loggan och ett streck som stänger, länkar i 40 px Medium (Title 1, −1 % spärrning) med 16 px mellanrum och ikonerna längst ner.
- **Start:** karusellen med stående 260 × 325 och liggande 300 × 200, 60 px över och 80 px under. Raden börjar med bildörren, så att instrumentpanelen och löparen syns först, som i Figma. Spår med bilden överst, rubrik i 32 px, pil, text och färgrutorna nere till höger. *All Projects* med kvadratiska bilder två och två. 28 px mellan sektionerna (uppdaterat i Figma 30 nov).
- **About:** introtexten i 20 px, porträttet till höger och listorna i två kolumner: Employees och Skills, sedan Tools och Education, och Download CV längst ner till höger (Figma 30 nov). På mobil visas inte skolornas namn i Education, så att listan får plats bredvid Tools. *Colour consult certificate* blir två rader, eftersom DM Sans är bredare än Satoshi och raden annars går utanför skärmen. 58 px mellan sektionerna.
- **Playground:** två bilder per rad med 16 px mellanrum.
- **Footer:** 195 px hög med loggan, namn och mejl och ikonerna nere till höger.
- Kontrollerat vid 375 px mot Figma: menyn, karusellen, Spår, projektkorten, About, Playground, footern och den öppna menyn ligger på Figmas pixlar. Kontrollerat vid 320, 414, 600 och 767 px att inget blir bredare än skärmen, och att desktop är oförändrad.

### ✅ Projektsidan Volvo EX60 (mobil: Project 333:11716)
- Film överst (skärminspelningen av baksätet), hel och utan beskärning: i hela bredden på mobil och centrerad på desktop. Sedan rubriken *Volvo EX60* med *CMF / Forest Light*, en rad med tre bilder som scrollas i sidled (baksätet, filmen med lövskuggor och skogen, ordning enligt Figma 30 nov), citatet från Volvo Cars, texten om lövmönstret och bilden vid sjön.
- Mobilen följer Figma: kontrollerat vid 375 px. Desktop är en tillfällig version i samma ordning tills den är designad.
- Bild 2 och 3 i slidern (skogen och baksätet) är exporterade från Figma via en tillfällig kopia som togs bort direkt, eftersom originalen ligger utanför telefonramen.

### Tidigare versioner (i git-historiken)
Desktop - 12 och 13, START 234:6899 och 257:7023 med intro och Volvo C40-sektion, DM Sans i stället för Satoshi, rättning för breda skärmar, och testsidorna med fjällbild och pixlar.

### ☐ Nästa steg
- En desktopdesign för projektsidan.
- Kontaktsidan och projektsidorna. Då byts länkarna med `#` mot riktiga sidor.
- Riktig mejladress i footern, riktig text i Spår och riktiga projektkort.
- CV-filen till *Download CV*.
- Bilderna optimeras med rätt storlek och WebP.
- Validering av HTML och CSS, och en sista kontroll av tillgänglighet.
- README med instruktioner för att publicera sajten.

---

## Så fungerar repot

Repot ligger på GitHub (`womjoh/version-1`) och publiceras med GitHub Pages på https://womjoh.github.io/version-1/. Sajten visar `index.html` i rotmappen.

- Jag skriver de ändrade filerna direkt till mappen `version 1`. Jag kan inte skriva in i `.git`-mappen eller ta bort filer, så filer som ska bort tar du bort själv.
- Du committar och pushar i GitHub Desktop: skriv ett meddelande, klicka *Commit to main* och sedan *Push origin*. Efter någon minut syns ändringarna på sajten.
- Kör inte `git-sync.cmd`. Ditt GitHub-repo har sin egen historik, och skriptet skulle byta ut den mot min lokala kopia, så att det inte går att pusha. `git-sync.cmd` och `portfolio.bundle` står i `.gitignore` och kan tas bort.
- Om du ändrar en fil själv, säg till så hämtar jag in ändringen först och skriver inte över den.
