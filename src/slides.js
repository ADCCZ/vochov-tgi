// Obsah prezentace. Každý slide:
//   id, title (pro scénář), cls, section (záhlaví), tr (přechod: 'slide' | 'wipe' | 'zoom'),
//   head (false = bez záhlaví), sec (časový odhad v s), html, notes.
// [KLIK] v poznámkách = další krok (šipka / mezerník). Celkem cca 9 min (limit 10 min).
//
// Mřížka: 12 sloupců, okraje 128 px. Levý blok x 128–644, pravý blok x 788–1792.

const C = {
  ink: '#1A1A1A',
  paper: '#F6F4EF',
  gold: '#D3A20C',
  goldDark: '#8A6700',
  muted: '#6D6C66',
  hair: '#D8D3C8',
};
const COND = `font-family="Barlow Condensed, Arial Narrow, sans-serif"`;
const MONO = `font-family="JetBrains Mono, monospace"`;
const img = (f) => `img/${f}.webp`;

// mapa z ArcGIS vpravo (A4 na šířku = poměr 1,414), popisek pod mapou
const mapRight = (f, n, cap, { top = 284, w = 1030 } = {}) => {
  const h = Math.round(w / 1.4147);
  const x = 1792 - w;
  return `<img class="fig" src="${img(f)}" alt="${cap}" style="left:${x}px;top:${top}px;width:${w}px;height:${h}px">
<p class="cap" style="left:${x}px;top:${top + h + 14}px;width:${w}px">${cap}</p>`;
};

// nadpis: horní pás s kresbou z obálky FASThesis a zlatou linkou, číslo kapitoly v bílém čtverci
const heading = (n, kicker, title) => `
<img class="art band-art" src="img/fas-art.webp" alt="" aria-hidden="true">
<div class="band-line" aria-hidden="true"></div>
<div class="numbox" style="left:128px;top:72px">${n}</div>
<p class="kicker" style="left:272px;top:66px;width:1400px">${kicker}</p>
<h2 class="title" data-split style="left:268px;top:98px;width:1520px">${title}</h2>`;

// --- grafy ---------------------------------------------------------------------

const slopeClasses = [
  ['0–3°', 72.7, '#FFFF00'],
  ['3–7°', 20.1, '#FFEBAF'],
  ['7–12°', 4.3, '#FFA77F'],
  ['12–17°', 1.1, '#FF0000'],
  ['nad 17°', 1.8, '#A80000'],
];
const slopeChart = slopeClasses
  .map(([l, v, c], i) => {
    const H = 300;
    const h = Math.max((v / 72.7) * H, 4);
    const x = i * 104;
    return `<rect class="gbar" style="--i:${i}" x="${x}" y="${50 + H - h}" width="80" height="${h}" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${x}" y="${40 + H - h}" fill="${C.ink}" font-size="30" font-weight="700" ${COND}>${String(v).replace('.', ',')} %</text>
<text x="${x}" y="${H + 82}" fill="${C.muted}" font-size="17" ${MONO}>${l}</text>`;
  })
  .join('');

const landUse = [
  ['orná půda', 78.6, '#FFFF73'],
  ['ostatní plocha', 8.9, '#FFBEE8'],
  ['zahrada', 5.2, '#AAFF00'],
  ['zastavěná plocha', 3.1, '#686868'],
  ['trvalý travní porost', 2.0, '#C6E2B2'],
  ['vodní plocha', 1.4, '#73DFFF'],
  ['lesní pozemek', 0.5, '#4C7300'],
  ['ovocný sad', 0.3, '#FFAA00'],
];
const landChart = landUse
  .map(([l, v, c], i) => {
    const y = i * 56;
    const w = Math.max((v / 78.6) * 215, 3);
    return `<line x1="0" x2="516" y1="${y + 48}" y2="${y + 48}" stroke="${C.hair}" stroke-width="1"/>
<text x="0" y="${y + 32}" fill="${C.ink}" font-size="25" font-family="Crimson Pro, Georgia, serif">${l}</text>
<rect class="gbarx" style="--i:${i}" x="200" y="${y + 12}" width="${w}" height="26" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${210 + w}" y="${y + 34}" fill="${C.ink}" font-size="26" font-weight="700" ${COND}>${String(v).replace('.', ',')} %</text>`;
  })
  .join('');

const bands = [
  ['≤ 300', 74, '15,8', '#F1F18F'],
  ['–600', 156, '49,0', '#F1D88E'],
  ['–900', 160, '83,2', '#F1C08F'],
  ['–1 200', 77, '99,6', '#F1A890'],
  ['> 1 200', 2, '100', '#F19090'],
];
const bandChart = bands
  .map(([l, n, cum, c], i) => {
    const H = 250;
    const h = Math.max((n / 160) * H, 4);
    const x = i * 104;
    return `<rect class="gbar" style="--i:${i}" x="${x}" y="${50 + H - h}" width="80" height="${h}" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${x}" y="${40 + H - h}" fill="${C.ink}" font-size="30" font-weight="700" ${COND}>${n}</text>
<text x="${x}" y="${H + 80}" fill="${C.muted}" font-size="17" ${MONO}>${l} m</text>
<text x="${x}" y="${H + 110}" fill="${C.goldDark}" font-size="17" ${MONO}>Σ ${cum} %</text>`;
  })
  .join('');

// --- slidy -----------------------------------------------------------------------

export const slides = [
  {
    id: 'cover',
    title: 'Titulní slide',
    cls: 'paper',
    head: false,
    sec: 25,
    html: `
<img class="art" src="img/fas-art.webp" alt="" aria-hidden="true" style="left:1000px;top:0;width:880px;height:1080px">
<div aria-hidden="true" style="left:1880px;top:0;width:40px;height:1080px;background:${C.gold}"></div>
<img src="img/kgm-logo.svg" alt="Fakulta aplikovaných věd ZČU v Plzni, Katedra geomatiky" style="left:128px;top:72px;height:100px">
<p class="kicker" style="left:128px;top:290px;width:1200px">Semestrální práce z předmětu Technologie tvorby GIS</p>
<h1 class="display" data-split style="left:120px;top:340px;width:1500px">Analýza obce Vochov</h1>
<p style="left:124px;top:540px;width:1400px;font:italic 400 120px/1 var(--display);letter-spacing:-0.03em;color:${C.goldDark}">s využitím GIS</p>
<div style="left:128px;top:800px;width:812px;height:1px;background:${C.ink}"></div>
<div style="left:128px;top:826px;width:420px"><p class="label">Autor</p><p class="small" style="margin-top:6px">Oldřich Jan Švehla</p></div>
<div style="left:500px;top:826px;width:440px"><p class="label">Vyučující</p><p class="small" style="margin-top:6px">doc. Ing. Karel Janečka, Ph.D.</p></div>
<div style="left:128px;top:930px;width:400px"><p class="label">Místo a datum</p><p class="small" style="margin-top:6px">Plzeň, 21. prosince 2026</p></div>
`,
    notes: `Dobrý den, jmenuji se Oldřich Švehla a představím vám svou semestrální práci z Technologie tvorby GIS. Zpracoval jsem ==souborovou geodatabázi a pět prostorových analýz pro obec Vochov== u Plzně. Pracoval jsem sám, v ArcGIS Pro, a jeden krok převodu dat jsem udělal ve FME.`,
  },

  {
    id: 'uzemi',
    title: 'Zájmové území',
    cls: 'paper',
    section: 'Zájmové území',
    tr: 'slide',
    sec: 55,
    html: `
${heading('1', 'Obec 559601, okres Plzeň-sever', 'Vochov')}
<div class="stat" style="left:128px;top:296px;width:240px"><p class="read gold"><span data-count>542</span><span class="u">ha</span></p><p class="label">rozloha obce</p></div>
<div class="stat" style="left:404px;top:296px;width:240px"><p class="read"><span data-count>3 921</span></p><p class="label">parcel KN</p></div>
<div class="stat" style="left:128px;top:486px;width:240px"><p class="read"><span data-count>650</span></p><p class="label">stavebních objektů</p></div>
<div class="stat" style="left:404px;top:486px;width:240px"><p class="read"><span data-count>469</span></p><p class="label">adresních míst</p></div>
<p class="small" style="left:128px;top:686px;width:516px">Jediné katastrální území a jediná ZSJ – hranice obce, k. ú. i ZSJ jsou totožné. Na severu tvoří hranici řeka Mže.</p>
<p class="small" data-step="1" style="left:128px;top:846px;width:516px"><b>DMR 5G:</b> 314,07 – 402,17 m n. m., převýšení 88 m, terén stoupá k jihozápadu.</p>
<img class="fig" src="${img('01_vymezeni_uzemi')}" alt="Hranice obce Vochov nad podkladovou mapou" style="left:762px;top:284px;width:1030px;height:700px">
<img class="fig nomove" data-step="1" src="${img('01_DMR')}" alt="Digitální model reliéfu obce Vochov" style="left:762px;top:284px;width:1030px;height:700px">
<p class="cap" style="left:762px;top:996px;width:1030px">Hranice obce, v kroku 2 digitální model reliéfu</p>`,
    notes: `Nejdřív zájmové území. Vochov leží kousek severozápadně od Plzně, v okrese Plzeň-sever. Obec má ==542 hektarů==, necelé čtyři tisíce parcel, 650 stavebních objektů a 469 adresních míst. Pro práci je důležité, že obec tvoří ==jediné katastrální území i jedinou základní sídelní jednotku==, takže všechny tři hranice jsou totožné. Na tuhle hranici jsem ořezal všechna data, protože zadání chce, aby data celé území pokrývala a nepřesahovala ho. Na severu obec ohraničuje řeka Mže. [KLIK] Tady je digitální model reliéfu z DMR 5G. Terén leží mezi 314 a 402 metry nad mořem, převýšení je tedy necelých 90 metrů a terén stoupá od řeky k jihozápadu.`,
  },

  {
    id: 'zdroje',
    title: 'Datové zdroje',
    cls: 'paper',
    section: 'Tvorba geodatabáze',
    tr: 'slide',
    sec: 55,
    html: `
${heading('2', 'Datové zdroje', 'Odkud data jsou')}
<table class="tbl big" style="left:128px;top:296px;width:1664px">
  <thead><tr><th style="width:440px">Zdroj</th><th style="width:580px">Data</th><th>Feature Dataset / třídy</th></tr></thead>
  <tbody>
    <tr data-step="1"><td><b>ISKN</b>, katastrální mapa SHP</td><td>parcely, budovy, hranice parcel</td><td>Katastr</td></tr>
    <tr data-step="1"><td><b>RÚIAN</b>, SHP za obec</td><td>obec, k. ú., ZSJ, stavební objekty, adresy</td><td>Administrativa</td></tr>
    <tr data-step="1"><td><b>RÚIAN</b>, VFR (XML)</td><td>druh pozemku, způsob využití, výměra</td><td>tabulka Parcely_VFR → Parcely_KN</td></tr>
    <tr data-step="1"><td><b>ZABAGED®</b>, polohopis</td><td>silnice, cesty, železnice, vody, les</td><td>Topografie</td></tr>
    <tr data-step="1"><td><b>ZABAGED®</b>, DMR 5G (LAZ)</td><td>body terénu, 4 mapové listy</td><td>rastry DMR_Vochov, Stinovani</td></tr>
    <tr data-step="2" class="hl"><td><b>DIBAVOD</b> (VÚV TGM)</td><td>záplavové území Q100, aktivní zóna</td><td>Hydrologie</td></tr>
  </tbody>
</table>
<p class="body" data-step="2" style="left:128px;top:900px;width:1500px">3 zdroje z povinné množiny (ISKN, RÚIAN, ZABAGED) a <b>DIBAVOD jako další zdroj</b>. Vše v <span class="nowrap">S-JTSK</span>, oříznuto na hranici obce.</p>`,
    notes: `Teď zdroje dat. [KLIK] Z povinné množiny jsem použil tři: ==katastr z ISKN, RÚIAN a ZABAGED==. Z ISKN jsou parcely, budovy a hranice parcel. RÚIAN je tu dvakrát: SHP za obec dává hranice, adresy a stavební objekty a výměnný formát VFR dává popisné údaje parcel, k tomu se za chvíli vrátím. Ze ZABAGEDu jsem vzal polohopis, tedy silnice, cesty, železnici, vody a les, a výškopis DMR 5G. [KLIK] Jako další zdroj mimo povinnou množinu jsem použil ==DIBAVOD==, konkrétně záplavové území stoleté vody a jeho aktivní zónu. ZABAGED i DIBAVOD se stahují za celou republiku, takže jsem je nástrojem Pairwise Clip ořízl na hranici obce. Všechno je v souřadnicovém systému S-JTSK.`,
  },

  {
    id: 'gdb',
    title: 'Struktura geodatabáze',
    cls: 'paper',
    section: 'Tvorba geodatabáze',
    tr: 'slide',
    sec: 45,
    html: `
${heading('2', '559601_Vochov.gdb', 'Pět Feature Datasetů')}
<div class="panel" style="left:128px;top:306px;width:516px"><p class="h3">Katastr</p><ul><li><code>Parcely_KN</code> (3 921)</li><li><code>Budovy_KN</code> (649)</li><li><code>Hranice_parcel</code></li><li><code>Katastr_Topology</code></li></ul></div>
<div class="panel" style="left:704px;top:306px;width:516px"><p class="h3">Administrativa</p><ul><li><code>Hranice_obce</code>, <code>ZSJ</code></li><li><code>Katastralni_uzemi</code></li><li><code>Stavebni_objekty</code> (646)</li><li><code>Adresni_mista</code> (469)</li></ul></div>
<div class="panel" style="left:1280px;top:306px;width:512px"><p class="h3">Topografie</p><ul><li><code>Silnice</code>, <code>Cesta</code>, <code>Zeleznice</code></li><li><code>Zeleznicni_stanice</code> (1)</li><li><code>Vodni_toky</code>, <code>Vodni_plochy</code></li><li><code>Les</code></li></ul></div>
<div class="panel" style="left:128px;top:646px;width:516px"><p class="h3">Hydrologie</p><ul><li><code>Zaplavove_uzemi_Q100</code></li><li><code>Aktivni_zona_Q100</code></li></ul></div>
<div class="panel" data-step="1" style="left:704px;top:646px;width:516px"><p class="h3">Analyzy</p><ul><li>výsledky analýz A1–A5</li><li>9 tříd prvků</li></ul></div>
<div class="panel" data-step="1" style="left:1280px;top:646px;width:512px"><p class="h3 muted">Kořen GDB</p><ul><li>rastry DMR, sklon, třídy sklonu</li><li>tabulky VFR, A2, A4</li><li>doména <code>Druh_pozemku</code></li></ul></div>`,
    notes: `Z těch dat vznikla geodatabáze 559601_Vochov s ==pěti Feature Datasety==. Katastr obsahuje parcely, budovy, hranice parcel a topologii. Administrativa má hranice obce, katastru a ZSJ, adresy a stavební objekty z RÚIANu. Topografie jsou prvky ZABAGEDu a Hydrologie záplavová území z DIBAVODu. [KLIK] Pátý dataset Analyzy obsahuje vektorové výsledky všech pěti analýz. Rastry, tedy výškový model, stínování a sklon, a tabulky jsou v kořeni geodatabáze, protože do Feature Datasetu je uložit nejde. V kořeni je také ==kódovaná doména pro druh pozemku==.`,
  },

  {
    id: 'fme',
    title: 'Druh pozemku z VFR (FME) a doména',
    cls: 'paper',
    section: 'Tvorba geodatabáze',
    tr: 'slide',
    sec: 60,
    html: `
${heading('2', 'Doplnění atributů ve FME Workbench 2026.1', 'Druh pozemku z RÚIAN')}
<p class="body" style="left:128px;top:296px;width:1300px">Katastrální mapa v SHP nemá druh pozemku a bezplatné VFK nemá blok <code>PAR</code>. Proto VFR z RÚIAN:</p>
<div class="flow tall" data-step="1" style="left:128px;top:400px;width:1664px">
  <div class="box"><p class="n">krok 1</p><p class="h3">GML reader</p><p>VFR za obec 559601, typ Parcela</p></div><div class="arr"></div>
  <div class="box"><p class="n">krok 2</p><p class="h3">AttributeManager</p><p>výběr a přejmenování 6 atributů</p></div><div class="arr"></div>
  <div class="box"><p class="n">krok 3</p><p class="h3">GeometryRemover</p><p>geometrie je z katastrální mapy</p></div><div class="arr"></div>
  <div class="box"><p class="n">krok 4</p><p class="h3">FGDB writer</p><p>tabulka <code>Parcely_VFR</code></p></div>
</div>
<div class="stat" data-step="2" style="left:128px;top:770px;width:380px"><p class="read gold"><span data-count>3 921</span></p><p class="label">záznamů, 0 chyb</p></div>
<div class="stat" data-step="2" style="left:560px;top:770px;width:560px"><p class="read nowrap">3 921 / 3 921</p><p class="label">spárováno Join Field (ID_2 = ID_PARCELY)</p></div>
<p class="small" data-step="2" style="left:1184px;top:770px;width:608px;border-top:1px solid ${C.ink};padding-top:18px">Kódy v poli <code>Druh_pozemku</code> hlídá <b>kódovaná doména</b> (Long, 10 hodnot): neplatný kód do pole nejde zapsat a místo čísel se zobrazují názvy.</p>`,
    notes: `U parcel jsem narazil na problém. Katastrální mapa v SHP ==nemá druh pozemku==, jen geometrii a identifikátor. A bezplatný VFK obsahuje jen grafickou část mapy, bez bloku s údaji o parcelách. Druh pozemku jsem proto vzal z ==výměnného formátu RÚIAN==. [KLIK] Převod jsem udělal ve FME Workbench. GML reader načte parcely z VFR, AttributeManager vybere a přejmenuje šest atributů, GeometryRemover zahodí geometrii, protože tu už mám z katastrální mapy, a writer zapíše tabulku do geodatabáze. [KLIK] Převod zapsal ==3 921 záznamů bez jediné chyby== a nástrojem Join Field se spárovaly všechny parcely. Kódy druhu pozemku hlídá kódovaná doména, takže do pole nejde zapsat neplatný kód a v tabulce i legendě se ukazují názvy místo čísel.`,
  },

  {
    id: 'topologie',
    title: 'Topologie',
    cls: 'paper',
    section: 'Topologie',
    tr: 'slide',
    sec: 50,
    html: `
${heading('3', 'Katastr_Topology, cluster tolerance 0,001 m', 'Topologická pravidla')}
<table class="tbl" style="left:128px;top:296px;width:580px">
  <thead><tr><th>Pravidlo</th><th class="v">Chyb</th></tr></thead>
  <tbody>
    <tr><td>Parcely <b>Must Not Overlap</b></td><td class="v">0</td></tr>
    <tr class="hl"><td>Parcely <b>Must Not Have Gaps</b></td><td class="v">1 → výjimka</td></tr>
    <tr><td>Budovy <b>Must Be Covered By</b> Parcely</td><td class="v">0</td></tr>
    <tr><td>Budovy <b>Must Not Overlap</b></td><td class="v">0</td></tr>
  </tbody>
</table>
<p class="small" data-step="1" style="left:128px;top:706px;width:540px">Jediná „chyba“ je <b>vnější obvod</b> souboru parcel, tedy hranice k. ú. Za ní parcely nejsou a ArcGIS ji hlásí vždy → <i>Mark as Exception</i>.</p>
${mapRight('03_topologie_pravidlo2', '06', 'Must Not Have Gaps, vnější hranice jako výjimka')}`,
    notes: `Kvalitu katastrálních dat jsem ověřil topologií. Ve Feature Datasetu Katastr jsou ==čtyři pravidla==: parcely se nepřekrývají, mezi parcelami nejsou mezery, budovy leží na parcelách a budovy se nepřekrývají. Tři z nich nenašla žádnou chybu. [KLIK] Pravidlo o mezerách hlásí jednu chybu, a to ==vnější obvod celého souboru parcel==, tedy hranici katastrálního území. ArcGIS ji u tohoto pravidla hlásí vždy, protože za hranicí už žádné parcely nejsou. Proto jsem ji označil jako výjimku. Katastrální mapa je tedy ==topologicky čistá==, což se u úřední digitální mapy dá čekat.`,
  },

  {
    id: 'a1',
    title: 'Analýza 1 – záplavové ohrožení',
    cls: 'paper',
    section: 'Prostorové analýzy',
    tr: 'wipe',
    sec: 40,
    html: `
${heading('A1', 'Pairwise Intersect nad daty DIBAVOD', 'Záplavové ohrožení zástavby')}
<div class="stat" style="left:128px;top:296px;width:240px"><p class="read gold"><span data-count>0</span></p><p class="label">adres v Q100</p></div>
<div class="stat" style="left:404px;top:296px;width:240px"><p class="read"><span data-count>2</span></p><p class="label">budovy v Q100 i AZ</p></div>
<div class="stat" style="left:128px;top:486px;width:516px"><p class="read"><span data-count>117</span><span class="u">m²</span></p><p class="label">zasažená plocha budov (průnik)</p></div>
<p class="small" data-step="1" style="left:128px;top:686px;width:516px">Obytná zástavba leží <b>mimo záplavové území</b> Mže. Zasaženy jsou jen 2 malé stavby bez adresy u řeky, Q100 kryje hlavně nezastavěnou nivu.</p>
${mapRight('10_A1_zaplavy', '07', 'Záplavové území Q100, aktivní zóna a zasažené budovy')}`,
    notes: `Teď prostorové analýzy. První otázka: ==ohrožuje stoletá voda zástavbu?== Nástrojem Pairwise Intersect jsem udělal průnik adres a budov se záplavovým územím a s jeho aktivní zónou. Výsledek: v záplavovém území ==neleží žádná adresa==. Zasaženy jsou jen ==dvě malé budovy== u řeky, dohromady 117 metrů čtverečních. [KLIK] Obytná zástavba je tedy mimo záplavu. Záplavové území pokrývá hlavně nezastavěnou nivu Mže na severu obce.`,
  },

  {
    id: 'a2',
    title: 'Analýza 2 – sklonitost terénu',
    cls: 'paper',
    section: 'Prostorové analýzy',
    tr: 'slide',
    sec: 50,
    html: `
${heading('A2', 'Slope, Reclassify a Zonal Statistics', 'Sklonitost terénu')}
<p class="label" style="left:128px;top:296px;width:516px;border-top:1px solid ${C.ink};padding-top:14px">Podíl plochy obce v třídách sklonu</p>
<svg role="img" class="growy" aria-label="Podíl plochy v třídách sklonu: 72,7; 20,1; 4,3; 1,1; 1,8 %" style="left:128px;top:376px" width="516" height="400" viewBox="0 0 516 400" overflow="visible">${slopeChart}</svg>
<p class="small" data-step="1" style="left:128px;top:786px;width:516px"><b>93 % území má sklon do 7°.</b> Nejstrmější parcely (přes 30°) jsou drobné „ostatní plochy“, tedy svahy náspů železnice a silnic.</p>
${mapRight('11_A2_sklon_tridy', '08', 'Třídy sklonu terénu z DMR 5G, buňka 1 m')}`,
    notes: `Druhá analýza je ==sklonitost terénu==. Z výškového modelu jsem nástrojem Slope spočítal sklon ve stupních, Reclassify ho rozdělil do pěti tříd a Zonal Statistics spočítal průměrný sklon každé parcely. Graf ukazuje, kolik plochy připadá na jednotlivé třídy: ==skoro tři čtvrtiny území jsou rovina== do tří stupňů. [KLIK] Do sedmi stupňů je dokonce 93 procent obce. Nejstrmější parcely nejsou přírodní svahy, ale ==náspy a zářezy železnice a silnic==, na mapě jsou to ty červené pruhy. Jediný větší přirozeně svažitý pozemek je lesní parcela s průměrným sklonem 26 stupňů.`,
  },

  {
    id: 'a3',
    title: 'Analýza 3 – druhy pozemků',
    cls: 'paper',
    section: 'Prostorové analýzy',
    tr: 'slide',
    sec: 35,
    html: `
${heading('A3', 'Pairwise Dissolve podle domény', 'Druhy pozemků')}
<p class="label" style="left:128px;top:296px;width:516px;border-top:1px solid ${C.ink};padding-top:14px">Podíl na ploše obce (542,2 ha)</p>
<svg role="img" class="growx" aria-label="Podíl druhů pozemků na ploše obce" style="left:128px;top:356px" width="516" height="450" viewBox="0 0 516 450" overflow="visible">${landChart}</svg>
<p class="small" data-step="1" style="left:128px;top:826px;width:516px"><b>Orná půda tvoří 4/5 obce.</b> Ostatní plocha má nejvíc parcel (1 458), ale jsou malé: komunikace a železnice.</p>
${mapRight('12_A3_druhy_pozemku', '09', 'Druhy pozemků a jejich podíl na ploše obce')}`,
    notes: `Třetí analýza je ==skladba druhů pozemků==. Parcely jsem nástrojem Pairwise Dissolve sloučil podle druhu pozemku a dopočítal plochy a podíly. ==Orná půda zabírá 78,6 procenta obce==, takže Vochov je výrazně zemědělská obec. [KLIK] Ostatní plocha má sice nejvíc parcel, přes 1 400, ale jsou to úzké pozemky silnic, cest a železnice. Les tvoří jen půl procenta území.`,
  },

  {
    id: 'a4',
    title: 'Analýza 4 – zastavěnost parcel',
    cls: 'paper',
    section: 'Prostorové analýzy',
    tr: 'slide',
    sec: 45,
    html: `
${heading('A4', 'Tabulate Intersection', 'Zastavěnost parcel')}
<div class="stat" style="left:128px;top:296px;width:240px"><p class="read"><span data-count>655</span></p><p class="label">parcel s budovou</p></div>
<div class="stat" style="left:404px;top:296px;width:240px"><p class="read gold"><span data-count>100</span><span class="u">%</span></p><p class="label">medián zastavění</p></div>
<div class="stat" style="left:128px;top:486px;width:240px"><p class="read"><span data-count>9,1</span><span class="u">ha</span></p><p class="label">plocha budov</p></div>
<div class="stat" style="left:404px;top:486px;width:240px"><p class="read"><span data-count>1,7</span><span class="u">%</span></p><p class="label">území obce</p></div>
<p class="small" data-step="1" style="left:128px;top:686px;width:516px">Medián 100 % plyne z katastru: budova má obvykle <b>vlastní stavební parcelu</b>. Nízký podíl mají dvory, zahrady s kůlnou a zemědělské areály.</p>
${mapRight('13_A4_zastavenost', '10', 'Podíl zastavění parcel budovami')}`,
    notes: `Čtvrtá analýza: ==jak velkou část parcel zabírají budovy==. Nástroj Tabulate Intersection spočítal pro každou parcelu plochu budov a podíl zastavění. Budova stojí na 655 parcelách a budovy dohromady zabírají ==jen 1,7 procenta území==, asi devět hektarů. [KLIK] Medián zastavění je 100 procent. To není chyba: v katastru má budova ==zpravidla vlastní stavební parcelu==, jejíž hranice kopíruje obvod budovy. Nízký podíl mají naopak dvory, zahrady s kůlnou nebo zemědělské areály.`,
  },

  {
    id: 'a5',
    title: 'Analýza 5 – dostupnost zastávky',
    cls: 'paper',
    section: 'Prostorové analýzy',
    tr: 'slide',
    sec: 50,
    html: `
${heading('A5', 'Near a Multiple Ring Buffer', 'Dostupnost zastávky')}
<p class="label" style="left:128px;top:296px;width:516px;border-top:1px solid ${C.ink};padding-top:14px">Adresy v pásmech vzdušné vzdálenosti</p>
<svg role="img" class="growy" aria-label="Počet adres v pásmech vzdálenosti od zastávky: 74, 156, 160, 77, 2" style="left:128px;top:376px" width="516" height="400" viewBox="0 0 516 400" overflow="visible">${bandChart}</svg>
<p class="small" data-step="1" style="left:128px;top:786px;width:516px">Medián <b>603 m</b>, maximum 1 611 m. <b>83 % adres do 900 m</b>, asi 11 minut chůze vzdušnou čarou. Skutečná trasa je delší.</p>
${mapRight('14_A5_dostupnost', '11', 'Pásma vzdálenosti od železniční zastávky Vochov')}`,
    notes: `Poslední analýza: ==jak daleko to mají obyvatelé na vlak==. Nástroj Near spočítal pro každou adresu vzdušnou vzdálenost k zastávce Vochov a Multiple Ring Buffer vytvořil pásma po 300 metrech, oříznutá na hranici obce. Nejvíc adres leží mezi 300 a 900 metry. [KLIK] Medián vzdálenosti je 603 metrů a ==83 procent adres je do 900 metrů od zastávky==, to je zhruba jedenáct minut chůze. Je ale potřeba říct, že jde o vzdušnou vzdálenost. ==Skutečná cesta po ulicích je delší==, přesnější výsledek by dala síťová analýza.`,
  },

  {
    id: 'zaver',
    title: 'Závěr',
    cls: 'paper',
    section: 'Závěr',
    tr: 'wipe',
    sec: 40,
    html: `
${heading('5', 'Shrnutí', 'Co z dat vyšlo')}
<table class="tbl" style="left:128px;top:300px;width:1664px;font-size:40px">
  <tbody>
    <tr data-step="1"><td style="width:236px" class="code gold">data</td><td>5 Feature Datasetů, 4 zdroje, doména, topologie bez skutečných chyb</td></tr>
    <tr data-step="2"><td class="code gold">A1</td><td>žádná adresa v záplavovém území Q100, zasaženy 2 stavby (117 m²)</td></tr>
    <tr data-step="2"><td class="code gold">A2+A3</td><td>rovinatá zemědělská obec: 93 % do 7°, orná půda 78,6 %</td></tr>
    <tr data-step="2"><td class="code gold">A4</td><td>budovy zabírají 1,7 % území, typicky na vlastní stavební parcele</td></tr>
    <tr data-step="2"><td class="code gold">A5</td><td>83 % adres do 900 m od zastávky</td></tr>
  </tbody>
</table>
<p class="body italic" data-step="3" style="left:128px;top:920px;width:1500px">Dál by šlo: síťová analýza po skutečných komunikacích a metadata u všech tříd prvků.</p>`,
    notes: `Na závěr shrnutí. [KLIK] Vytvořil jsem geodatabázi s pěti Feature Datasety ze čtyř zdrojů, s doménou a topologií, která ==nenašla žádnou skutečnou chybu==. [KLIK] Analýzy ukázaly ==rovinatou zemědělskou obec==: zástavba je mimo záplavové území, budovy zabírají necelá dvě procenta plochy a většina obyvatel to má na vlak do 900 metrů. [KLIK] Práci by šlo rozšířit hlavně o ==síťovou analýzu dostupnosti po skutečných cestách== a o metadata u všech tříd prvků.`,
  },

  {
    id: 'konec',
    title: 'Děkuji, dotazy',
    cls: 'paper',
    head: false,
    tr: 'zoom',
    sec: 10,
    html: `
<img class="art" src="img/fas-art.webp" alt="" aria-hidden="true" style="left:1000px;top:0;width:880px;height:1080px">
<div aria-hidden="true" style="left:1880px;top:0;width:40px;height:1080px;background:${C.gold}"></div>
<h2 class="display" data-split style="left:120px;top:200px;width:1400px;font-size:240px">Děkuji.</h2>
<p style="left:124px;top:450px;width:1200px;font:italic 400 110px/1 var(--display);letter-spacing:-0.03em;color:${C.goldDark}">Dotazy?</p>
<div style="left:128px;top:740px;width:812px;height:1px;background:${C.ink}"></div>
<div class="src" style="left:128px;top:770px;width:812px">
  <span class="i">Data</span><span class="t">ČÚZK (ISKN, RÚIAN, VFR, ZABAGED®, DMR 5G); VÚV TGM, DIBAVOD <span>(stav listopad 2026)</span></span>
  <span class="i">Software</span><span class="t">ArcGIS Pro a FME Workbench 2026.1 <span>(geodatabáze 559601_Vochov.gdb, dokumentace v šabloně FASThesis)</span></span>
</div>
`,
    notes: `Děkuji za pozornost. ==Rád odpovím na vaše dotazy.==`,
  },
];
