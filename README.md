# ARKON — Motion Edition / CMS
Ukážkový web GLSTK Studio. Fiktívna spoločnosť, ilustračné vizualizácie. Formulár neodosiela údaje.

## GitHub Pages
1. Rozbaľ ZIP. Nahraj **obsah** priečinka ARKON-CMS (vrátane skrytých `.pages.yml` a `.nojekyll`) do koreňa repozitára, nie celý vnorený priečinok.
2. GitHub → Settings → Pages → Deploy from a branch → main → / (root) → Save.
3. Otvor adresu z GitHub Pages. Web funguje aj v podpriečinku repozitára.

## CMS
1. Otvor https://app.pagescms.org/ a prihlás sa cez GitHub.
2. Povoľ aplikácii prístup k repozitáru ARKON. Vyber vetvu main.
3. Vyber sekciu (Úvod a značka, Služby, Projekty, O spoločnosti, Postup realizácie, Kontakt), zmeň text alebo fotografiu a ulož.
4. Zmena sa uloží do repozitára; po publikovaní sa prejaví na webe. Obrázky sa ukladajú do assets/images.
5. Adresa webu + /admin/ obsahuje odkaz na správu obsahu. Samotné prihlásenie a autorizáciu musíš dokončiť v Pages CMS.

## Lokálne
Dvojklik na index.html zobrazí pôvodný statický obsah aj animácie. Na náhľad úprav JSON spusti v tomto priečinku `python -m http.server 8000` a otvor http://localhost:8000. Pri `file://` sa JSON nenačítava z bezpečnostných dôvodov prehliadača.

## Súbory
- index.html — štruktúra a záložný obsah
- assets/css/style.css — dizajn a animácie
- assets/js/main.js — interakcie
- assets/js/content.js — prepojenie obsahu JSON s webom
- assets/images/ — obrázky v pôvodnom WebP rozlíšení
- content/ — editovateľné JSON súbory
- .pages.yml — konfigurácia Pages CMS
- admin/index.html — vstup do CMS

CMS umožňuje editovať pripravené polia (4 služby, 2 projekty, 4 kroky); počet položiek, navigácia a rozloženie sa menia v HTML. Formulár je demo. Fotografie sú ilustračné. Na prevádzku nie sú potrebné balíčky npm ani externé knižnice.
