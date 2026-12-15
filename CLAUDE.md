# Prezentace KGM/TGI – Vochov

Webová prezentace (Vite, vanilla JS) semestrální práce z KGM/TGI, ZČU FAV. Obsah a poznámky: `src/slides.js`, logika: `src/main.js`, vzhled: `src/style.css`.

## Pevná pravidla

- **Délka max. 10 minut.** Součet `sec` všech slidů drž pod 9:30 (`npm run scenar` vypíše celkový čas).
- **Vzhled podle dokumentace (šablona FASThesis):** bílý papír, zlatá FAV, kondenzované nadpisy, patkový text, zlaté čtverce s číslem kapitoly, tabulky ve stylu booktabs. Žádné gradienty, stíny pod kartami, zaoblené karty, emoji ani ikonové knihovny.
- **Barvy:** dekorativní zlatá `--gold` #D3A20C jen na linky, pruhy a plochy. Text ve zlaté vždy `--gold-text` #A07800 (nadpisy, velká čísla, 4,05 : 1) nebo `--gold-dark` #8A6700 (malý text, 5,2 : 1). Bílý text jen na `--gold-band` #B88B00 nebo tmavší.
- **Fonty jen s latin-ext:** Barlow Condensed, Crimson Pro, Inconsolata (balíčky @fontsource). Nový font přidej jen tehdy, pokud má české znaky.
- **Česká typografie:** řeší ji `czTypo()` v `src/main.js` automaticky (pevné mezery za k, s, v, z, o, u, a, i, mezi číslem a jednotkou, v tisících, před pomlčkou; „české uvozovky“). V textu piš „…“ a spojovník od pomlčky odlišuj (rozsah 3–7°, věta – vložka).
- **Čísla jen z dokumentace** (`claude/vochov_podklady_dokumentace.md` v projektu TGI / text dokumentace). Nic nevymýšlet.
- **Přístupnost:** každý `<img>` má `alt`, grafy v SVG mají `role="img"` a `aria-label`, titulní slide má `h1`, ostatní `h2`.
- **Obrázky** jen lokální v `public/img/` (WebP), žádné odkazy na cizí servery.

## Postup změn

1. Upravit, `npm run dev` a zkontrolovat na localhostu (`/?print` ukáže všechny slidy pod sebou).
2. Zkontrolovat screenshoty slidů (překryvy textu, zalomení, kontrast).
3. **Na GitHub pushovat až po schválení autorem.** Push do `main` se na Vercelu nasadí automaticky.
4. Do repozitáře nikdy nedávat klíče, hesla ani osobní údaje.
