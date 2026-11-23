# Plan – portfoliosajt i HTML och CSS

**Källa:** Figma-filen PORTFOLIO, sidan *Design version1*, ramen *Desktop - 12* (nod 130:1028).
Komponenter (meny, länkar, textstilar) finns på sidan *Components*.

Vi jobbar i små steg. Efter varje steg gör jag en commit och skriver filerna till mappen. Sedan visar jag en skärmdump jämförd med Figma. Det du vill ändra blir nya commits innan vi går vidare.

---

## Beslut

| Fråga | Beslut |
|---|---|
| Omfång | Bara startsidan just nu. Menylänkarna går till platshållare (`#`) tills undersidorna är designade. |
| Repo | Ligger lokalt i mappen `version 1`. |
| Mobilmeny | Logga + hamburgare (komponenten *Breakpoint=Mobile, Open=false logo*, 114:790). Öppen meny enligt *Breakpoint=Mobile, Open=True* (35:302). |
| Bildraden | Går att scrolla i sidled. Den avskurna bilden i kanten visar att det finns fler. |
| Typsnitt | **Satoshi överallt**, även där Figma har Inter (menylänkar, Link-L). Typsnittsfilen ligger på sajten (`assets/fonts/`) och hämtas inte från en extern tjänst. |
| Menylänkar | **Cases, About, Contact** på både desktop och mobil. Selected är borttagen eftersom startsidan redan visar urvalet. ("Case" i Figmas mobilmeny tolkas som "Cases".) |

## Antaganden – säg till om något ska ändras

1. **Footertexten** "Matilda Johansson.........." används som den står tills du har den riktiga texten (till exempel mejl och LinkedIn).
2. **Fjärde bilden** är samma bild som den första, precis som i Figma. Den byts ut när du har fler bilder.
3. **Namnet "Matilda"** i mitten av desktopmenyn är dolt i Desktop - 12, så det visas inte.
4. **Hamburgermenyn** byggs utan JavaScript, med HTML:s inbyggda `popover`. Den går att använda med tangentbord och stängs med Esc.
5. **Språk:** sidan märks som engelska (`lang="en"`), eftersom menyn är på engelska.
6. **Menylänkarnas avstånd** följer Figma, där varje länk har en fast bredd (Cases 48, About 57, Contact 76 px) med texten centrerad. Därför är luften mellan About och Contact lite större. *Vill du ha jämna avstånd i stället?*
7. **Menyn i Figma** (Selected, Cases, About, Contact) skiljer sig från `struktur.md` i projektet (Digital Design, Physical Design, Archive, About). Jag följer Figma.

## Mått från Figma

| Token | Värde |
|---|---|
| Text, primär (`text/primary`) | `#000000` |
| Text, sekundär/hover (`text/secondary`) | `#484848` |
| Bakgrund | `#FFFFFF` |
| Marginal (`grid/margin`) | 48 px |
| Gutter (`grid/gap`) | 16 px, 12 kolumner |
| Avstånd mellan sektioner | 32 px |
| Länk (`Link`) | Satoshi Regular 16 px, radhöjd 1 (Inter i Figma) |
| Stor länk (`Link-L`, mobilmeny) | Satoshi Regular 64 px, radhöjd 1 (Inter i Figma) |
| Footer | Satoshi Regular 20 px |
| Logga | 87,5 × 80 px |
| Menylänkar | mellanrum 20 px, fasta bredder 48 / 57 / 76 px, vertikalt centrerade mot loggan |
| Meny, total höjd | 176 px (48 + 80 + 48) |

**Bildraden** (mellanrum 13 px, startar vid marginalen 48 px):

| Bild | Storlek | Förskjutning nedåt |
|---|---|---|
| 1 – textil | 354 × 458 | 40 px |
| 2 – bildörr | 285 × 368 | 0 |
| 3 – broschyr | 423 × 327 | 108 px |
| 4 – textil (kopia) | 354 × 458 | 40 px |

## Brytpunkter (förslag)

- **Mobil, under 768 px:** mobilmeny med hamburgare, mobila textstilar och mindre bilder i raden som man swipar.
- **Surfplatta, 768–1199 px:** desktopmenyn. Bildraden har full storlek och scrollar.
- **Desktop, 1200 px och uppåt:** exakt som Figma, där 1440 px är referensbredden.

## Filstruktur

```
version 1/
├── index.html
├── css/
│   └── style.css      (variabler, reset, meny, bildrad, footer, brytpunkter)
├── assets/
│   ├── fonts/         (Satoshi, woff2)
│   ├── icons/         (logga, hamburgare)
│   └── images/        (bilder exporterade från Figma)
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

### ☐ Steg 3 – Bildraden
- Fyra bilder med Figmas storlekar och förskjutningar.
- Raden scrollar i sidled med mus, touch och tangentbord. Scrollningen kan snäppa mot bilderna.
- Bilderna får alt-texter.

**Klart när:** första vyn vid 1440 px ser ut som Figma och raden går att scrolla.

### ☐ Steg 4 – Footer och desktopkontroll
- Footertexten med rätt typsnitt och avstånd.
- Hela sidan jämförs med Figma vid 1440 px och avvikelserna rättas.

**Klart när:** desktopversionen stämmer med Figma.

### ☐ Steg 5 – Mobil och surfplatta
- Brytpunkterna ovan.
- Mobilmeny med loggan och hamburgaren. Den öppna menyn har "Matilda" och "Stäng" överst och stora länkar under.
- Bildraden anpassas för swipe på mobil.
- Mobila textstilar från Components.

**Klart när:** sidan fungerar och ser genomarbetad ut vid 375, 768 och 1024 px. Du godkänner mobilförslaget.

### ☐ Steg 6 – Finputs och kontroll
- Jämförelse med Figma vid 375, 768, 1440 och 1920 px.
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
