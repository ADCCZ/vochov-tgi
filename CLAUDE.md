# Prezentace KGM/TGI – Vochov

Webová prezentace (Vite, vanilla JS) semestrální práce z KGM/TGI, ZČU FAV. Obsah a poznámky: `src/slides.js`, logika: `src/main.js`, vzhled: `src/style.css`.

## Pevná pravidla

- **Délka max. 10 minut.** Součet `sec` všech slidů drž pod 9:30 (`npm run scenar` vypíše celkový čas).
- **Vzhled: švýcarská mřížka ze stejné rodiny jako dokumentace.** Slonovinový papír #F6F4EF s jemným šumem (žádná čistá bílá ani černá), uhlový text #1A1A1A, zlatá FAV jako jediný akcent. Prvky oddělují 1px linky a ostré rohy, ne výplně, karty ani stíny. Mřížka 12 sloupců, okraje 128 px, levý blok x 128–644, mapy zarovnané k pravému okraji 1792. Text zarovnaný doleva, aspoň 40 % plochy prázdné. Nadpis každého obsahového slidu leží v horním pásu (výška 268 px) s kresbou z obálky FASThesis (průhlednost 0,38) a zlatou linkou 6 px pod ním; číslo kapitoly (1–5, A1–A5) je v bílém čtverci se zlatým rámečkem vlevo od názvu. Spojka s dokumentací: tabulky booktabs, Crimson Pro v textu. Žádné gradienty, stíny, zaoblení, emoji, ikonové knihovny ani marketingové fráze.
- **Barvy:** `--gold` #D3A20C jen plochy a značky (čtverce, pruh postupu, svislý pás na titulce), text na něm uhlový (7,4 : 1). Zlatý text: velký `--gold-text` #A07800 (3,7 : 1 na papíře), malý `--gold-dark` #8A6700 (4,75 : 1). Popisky `--muted` #6D6C66 (4,8 : 1).
- **Typografie:** nadpisy Instrument Serif 104–240 px, line-height 1,0, letter-spacing −0,02 až −0,035em · velká čísla Barlow Condensed 700 · text Crimson Pro · štítky, číslování „07 / 13“, popisky „OBR. 07 · …“ a technické údaje v rozích JetBrains Mono. Všechny mají latin-ext (@fontsource); nový font jen s českými znaky, nikdy Inter ani Roboto jako hlavní písmo.
- **Česká typografie:** řeší ji `czTypo()` v `src/main.js` automaticky (pevné mezery za k, s, v, z, o, u, a, i, mezi číslem a jednotkou, v tisících, před pomlčkou; „české uvozovky“). V textu piš „…“ a spojovník od pomlčky odlišuj (rozsah 3–7°, věta – vložka).
- **Čísla jen z dokumentace** (`claude/vochov_podklady_dokumentace.md` v projektu TGI / text dokumentace). Nic nevymýšlet.
- **Přístupnost:** každý `<img>` má `alt`, grafy v SVG mají `role="img"` a `aria-label`, titulní slide má `h1`, ostatní `h2`.
- **Obrázky** jen lokální v `public/img/` (WebP), žádné odkazy na cizí servery.

- **Na slidech jen obsah:** žádné záhlaví, čísla slidů, počty stran, číslování obrázků ani technické údaje v rozích. Titulka a závěrečný slide mají v pozadí kresbu z obálky FASThesis (`public/img/fas-art.webp`, multiply, průhlednost 0,6) a úzký zlatý pruh u pravého okraje.

## Postup změn

1. Upravit, `npm run dev` a zkontrolovat na localhostu (`/?print` ukáže všechny slidy pod sebou).
2. Zkontrolovat screenshoty slidů (překryvy textu, zalomení, kontrast).
3. **Na GitHub pushovat až po schválení autorem.** Push do `main` se na Vercelu nasadí automaticky.
4. Do repozitáře nikdy nedávat klíče, hesla ani osobní údaje.
