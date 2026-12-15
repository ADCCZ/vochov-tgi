# Analýza obce Vochov s využitím GIS – prezentace

Prezentace semestrální práce z předmětu **KGM/TGI – Technologie tvorby GIS** (ZČU FAV, Katedra geomatiky), max. 10 minut (plán 8:55).
Vzhled: švýcarská mřížka ze stejné rodiny jako dokumentace (FASThesis) – slonovinový papír, 1px linky, zlatá FAV jako jediný akcent, Instrument Serif + JetBrains Mono, zlaté čtverce s číslem kapitoly.
13 slidů, krokované odhalování, animované grafy a čísla, režim řečníka s textem k přednesu.

Autor: Oldřich Jan Švehla.

Text k přednesu: [`SCENAR.md`](SCENAR.md) (generuje se z poznámek ve `src/slides.js`).

## Ovládání

| Klávesa | Akce |
| --- | --- |
| → / mezerník / Enter / PgDn | další krok |
| ← / PgUp / Backspace | předchozí krok |
| Home / End | první / poslední slide |
| F | celá obrazovka |
| N | poznámky přímo pod slidem |
| P | režim řečníka v novém okně (poznámky, časovač, náhled dalšího kroku) |

Klik do pravé části slidu = dál, do levé třetiny = zpět. URL nese pozici (`#/6/1` = slide 6, krok 1).

**PDF / záloha bez internetu:** otevři `/?print` a dej Ctrl+P → Uložit jako PDF, okraje „žádné“, zapnutá grafika na pozadí.

## Vývoj

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # výstup do dist/
npm run scenar   # přegeneruje SCENAR.md z poznámek
```

Obsah a poznámky: `src/slides.js` · logika: `src/main.js` · vzhled: `src/style.css` · obrázky: `public/img/` (mapy z ArcGIS Pro, WebP).

## Nasazení na Vercel

1. Na [vercel.com/new](https://vercel.com/new) zvol **Import Git Repository** a vyber tenhle repozitář.
2. Framework se rozpozná sám (**Vite**): build `npm run build`, výstup `dist`.
3. **Deploy.** Každý další `git push` do `main` se nasadí automaticky.

## Zdroje dat

ČÚZK – ISKN (katastrální mapa SHP), RÚIAN (SHP, VFR), ZABAGED® (polohopis, DMR 5G); VÚV TGM – DIBAVOD (D03 záplavová území Q100, D05 aktivní zóny). Logo a podkladová grafika titulního slidu pocházejí ze šablony FASThesis (FAV ZČU).

Engine prezentace převzatý z [coordinated-omission](https://github.com/ADCCZ/coordinated-omission).
