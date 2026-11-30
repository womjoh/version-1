# Typsnitt

Sajten använder **DM Sans** överallt. Den är gratis (SIL Open Font License) och ligger här som woff2-filer, så att inget hämtas från en extern tjänst.

- Variabel fil med alla vikter och optisk storlek, så att bokstäverna blir lite tätare i stora storlekar (`dm-sans-latin-opsz-normal.woff2`, och `dm-sans-latin-ext-opsz-normal.woff2` för fler bokstäver).

Licensen finns i `dm-sans-OFL-LICENSE.txt`.

## Byta tillbaka till Satoshi

DM Sans ersätter Satoshi tills vidare. För att använda Satoshi:

1. Ladda ner Satoshi från https://www.fontshare.com/fonts/satoshi med knappen *Download family*. Den är gratis.
2. Kopiera `Fonts/WEB/fonts/Satoshi-Variable.woff2` från zip-filen hit.
3. Lägg till en `@font-face` för Satoshi i `css/style.css` och ändra `--font-base` till `"Satoshi"`.
