// Obsah prezentace. Každý slide:
//   id, title (pro scénář), cls, section (živé záhlaví), tr (přechod: 'slide' | 'wipe' | 'zoom'),
//   head (false = bez záhlaví), sec (časový odhad v s), html, notes.
// [KLIK] v poznámkách = další krok (šipka / mezerník). Celkem cca 9 min (limit 10 min).

const C = {
  ink: '#1D1D1B',
  gold: '#D3A20C',
  goldDark: '#8A6700',
  goldBand: '#B88B00',
  goldSoft: '#F7EDCC',
  gray: '#C6C7C4',
  muted: '#6D6C66',
  line: '#D9D8D2',
};
const COND = `font-family="Barlow Condensed, Arial Narrow, sans-serif"`;
const img = (f) => `img/${f}.webp`;

// mapa / screenshot vpravo (A4 na šířku = poměr 1,414)
const mapRight = (f, cap, { top = 150, w = 1000, alt = cap } = {}) => {
  const h = Math.round(w / 1.4147);
  return `<img class="fig" src="${img(f)}" alt="${alt}" style="right:128px;top:${top}px;width:${w}px;height:${h}px">
<p class="cap right" style="right:128px;top:${top + h + 14}px;width:${w}px">${cap}</p>`;
};

// nadpis slidu s malým zlatým čtvercem (jako číslo kapitoly v dokumentaci)
const heading = (n, kicker, title, { w = 620 } = {}) => `
<div class="numbox sm" style="left:128px;top:150px">${n}</div>
<p class="kicker" style="left:236px;top:156px;width:${w - 108}px">${kicker}</p>
<h2 class="title" data-split style="left:236px;top:186px;width:${w - 108}px;font-size:64px">${title}</h2>`;

// --- grafy ---------------------------------------------------------------------

// A2: plocha podle tříd sklonu (sloupce, barvy jako v mapě žlutá → červená)
const slopeClasses = [
  ['0–3°', 72.7, '#FFF04D'],
  ['3–7°', 20.1, '#FFC04D'],
  ['7–12°', 4.3, '#FF8040'],
  ['12–17°', 1.1, '#E8302A'],
  ['nad 17°', 1.8, '#8C1010'],
];
const slopeChart = (() => {
  const H = 300;
  return slopeClasses
    .map(([l, v, c], i) => {
      const h = Math.max((v / 72.7) * H, 4);
      const x = i * 112;
      return `<rect class="gbar" style="--i:${i}" x="${x}" y="${30 + H - h}" width="84" height="${h}" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${x + 42}" y="${22 + H - h}" text-anchor="middle" fill="${C.ink}" font-size="30" font-weight="700" ${COND}>${String(v).replace('.', ',')} %</text>
<text x="${x + 42}" y="${H + 64}" text-anchor="middle" fill="${C.muted}" font-size="24" font-weight="600" ${COND}>${l}</text>`;
    })
    .join('');
})();

// A3: druhy pozemků (vodorovné pruhy, barvy jako v mapě)
const landUse = [
  ['orná půda', 78.6, '#F2E35A'],
  ['ostatní plocha', 8.9, '#E3D3B0'],
  ['zahrada', 5.2, '#8FD16A'],
  ['zastavěná plocha', 3.1, '#6E6E6E'],
  ['trvalý travní porost', 2.0, '#4FA84A'],
  ['vodní plocha', 1.4, '#4F9BE0'],
  ['lesní pozemek', 0.5, '#2D6A2D'],
  ['ovocný sad', 0.3, '#F29A38'],
];
const landChart = landUse
  .map(([l, v, c], i) => {
    const y = i * 58;
    const w = Math.max((v / 78.6) * 280, 3);
    return `<text x="0" y="${y + 30}" fill="${C.ink}" font-size="25" ${COND} font-weight="500">${l}</text>
<rect class="gbarx" style="--i:${i}" x="230" y="${y + 8}" width="${w}" height="32" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${240 + w}" y="${y + 33}" fill="${C.ink}" font-size="26" font-weight="700" ${COND}>${String(v).replace('.', ',')} %</text>`;
  })
  .join('');

// A5: adresy v pásmech vzdálenosti
const bands = [
  ['do 300 m', 74, '15,8', '#1A9850'],
  ['300–600', 156, '49,0', '#91CF60'],
  ['600–900', 160, '83,2', '#FEE08B'],
  ['900–1 200', 77, '99,6', '#FC8D59'],
  ['nad 1 200', 2, '100', '#D73027'],
];
const bandChart = (() => {
  const H = 250;
  return bands
    .map(([l, n, cum, c], i) => {
      const h = Math.max((n / 160) * H, 4);
      const x = i * 112;
      return `<rect class="gbar" style="--i:${i}" x="${x}" y="${30 + H - h}" width="84" height="${h}" fill="${c}" stroke="${C.ink}" stroke-width="1"/>
<text x="${x + 42}" y="${22 + H - h}" text-anchor="middle" fill="${C.ink}" font-size="30" font-weight="700" ${COND}>${n}</text>
<text x="${x + 42}" y="${H + 64}" text-anchor="middle" fill="${C.muted}" font-size="22" font-weight="600" ${COND}>${l}</text>
<text x="${x + 42}" y="${H + 96}" text-anchor="middle" fill="${C.goldDark}" font-size="22" font-weight="600" ${COND}>Σ ${cum} %</text>`;
    })
    .join('');
})();

// --- slidy -----------------------------------------------------------------------

export const slides = [
  {
    id: 'cover',
    title: 'Titulní slide',
    cls: 'cover',
    head: false,
    sec: 25,
    html: `
<img src="${img('cover-art')}" alt="" aria-hidden="true" style="left:0;top:0;width:1920px;height:1080px;object-fit:cover;object-position:center 40%;opacity:.55">
<img src="img/kgm-logo.svg" alt="Fakulta aplikovaných věd ZČU v Plzni, Katedra geomatiky" style="left:128px;top:80px;height:120px">
<p class="kicker" style="left:128px;top:400px;width:1400px;font-size:44px;letter-spacing:1px;text-transform:none;color:${C.goldDark}">Semestrální práce z předmětu KGM/TGI</p>
<div style="left:0;top:470px;width:1720px;height:300px;background:${C.goldBand}"></div>
<h1 class="display" data-split style="left:128px;top:505px;width:1560px;color:#fff;font-size:116px">Analýza obce Vochov s využitím GIS</h1>
<p style="left:128px;top:690px;width:1300px;font:500 44px/1 var(--cond);color:#fff">Oldřich Jan Švehla</p>
<p class="label" style="left:128px;top:960px;width:700px;color:${C.goldDark}">Plzeň · prosinec 2026</p>
<p class="label right" style="right:128px;top:960px;width:900px;color:${C.goldDark}">Technologie tvorby GIS · doc. Ing. Karel Janečka, Ph.D.</p>`,
    notes: `Dobrý den, jmenuji se Olda Švehla a představím semestrální práci z TGI: ==souborovou geodatabázi a pět prostorových analýz pro obec Vochov== u Plzně. Práci jsem dělal sám, v ArcGIS Pro, s jedním krokem ve FME.`,
  },

  {
    id: 'uzemi',
    title: 'Zájmové území',
    cls: 'paper',
    section: '1 · Zájmové území',
    tr: 'slide',
    sec: 45,
    html: `
${heading('1', 'Obec 559601 · okres Plzeň-sever', 'Vochov', { w: 700 })}
<div class="stat" style="left:128px;top:330px;width:300px"><p class="read gold"><span data-count>542</span><span class="u">ha</span></p><p class="label">rozloha obce</p></div>
<div class="stat" style="left:440px;top:330px;width:300px"><p class="read"><span data-count>3 921</span></p><p class="label">parcel KN</p></div>
<div class="stat" style="left:128px;top:520px;width:300px"><p class="read"><span data-count>650</span></p><p class="label">stavebních objektů</p></div>
<div class="stat" style="left:440px;top:520px;width:300px"><p class="read"><span data-count>469</span></p><p class="label">adresních míst</p></div>
<p class="small" style="left:128px;top:720px;width:620px">Jediné katastrální území a jediná ZSJ – hranice obce, k.&nbsp;ú. i ZSJ jsou totožné. Na severu tvoří hranici řeka Mže.</p>
<p class="small" data-step="1" style="left:128px;top:880px;width:620px"><b>DMR 5G:</b> 314,07 – 402,17 m n.&nbsp;m., převýšení 88 m, terén stoupá k jihozápadu.</p>
<img class="fig" src="${img('01_vymezeni_uzemi')}" alt="Hranice obce Vochov nad podkladovou mapou" style="right:128px;top:160px;width:1010px;height:620px">
<img class="fig nomove" data-step="1" src="${img('01_DMR')}" alt="Digitální model reliéfu obce Vochov" style="right:128px;top:160px;width:1010px;height:620px">
<p class="cap right" style="right:128px;top:796px;width:1010px">Hranice obce · digitální model reliéfu (krok 2)</p>`,
    notes: `Vochov leží severozápadně od Plzně, v okrese Plzeň-sever. Má ==542 hektarů==, necelých 4 tisíce parcel, 650 stavebních objektů a 469 adres. Obec tvoří ==jediné katastrální území i jediná ZSJ==, takže hranice jsou totožné, a všechna data jsem ořezal právě na ni. Severní hranici tvoří Mže. [KLIK] Z DMR 5G: terén je mezi 314 a 402 metry, převýšení necelých 90 metrů.`,
  },

  {
    id: 'zdroje',
    title: 'Datové zdroje',
    cls: 'paper',
    section: '2 · Tvorba geodatabáze',
    tr: 'slide',
    sec: 45,
    html: `
${heading('2', 'Datové zdroje', 'Odkud data jsou', { w: 1400 })}
<table class="tbl" style="left:128px;top:300px;width:1664px">
  <thead><tr><th style="width:430px">Zdroj</th><th style="width:560px">Data</th><th>Feature Dataset → třídy</th></tr></thead>
  <tbody>
    <tr data-step="1"><td><b>ISKN</b> · katastrální mapa SHP</td><td>parcely, budovy, hranice parcel</td><td>Katastr</td></tr>
    <tr data-step="1"><td><b>RÚIAN</b> · SHP za obec</td><td>obec, k. ú., ZSJ, stavební objekty, adresy</td><td>Administrativa</td></tr>
    <tr data-step="1"><td><b>RÚIAN</b> · VFR (XML)</td><td>druh pozemku, způsob využití, výměra</td><td>tabulka Parcely_VFR → Parcely_KN</td></tr>
    <tr data-step="1"><td><b>ZABAGED®</b> · polohopis</td><td>silnice, cesty, železnice, vody, les</td><td>Topografie</td></tr>
    <tr data-step="1"><td><b>ZABAGED®</b> · DMR 5G (LAZ)</td><td>body terénu, 4 mapové listy</td><td>rastry DMR_Vochov, Stinovani</td></tr>
    <tr data-step="2" class="hl"><td><b>DIBAVOD</b> (VÚV TGM)</td><td>záplavové území Q100, aktivní zóna</td><td>Hydrologie</td></tr>
  </tbody>
</table>
<p class="body" data-step="2" style="left:128px;top:900px;width:1664px">3 zdroje z povinné množiny (ISKN, RÚIAN, ZABAGED) + <b>DIBAVOD jako další zdroj</b>. Vše v S-JTSK (EPSG:5514), ořezáno na hranici obce.</p>`,
    notes: `Zdroje. [KLIK] Z povinné množiny jsem použil tři: ==ISKN, RÚIAN a ZABAGED==, ze ZABAGEDu polohopis i výškopis DMR 5G. RÚIAN je dvakrát – SHP pro geometrii a VFR pro popisné údaje parcel, k tomu se ještě vrátím. [KLIK] Jako další zdroj ==DIBAVOD==, tedy záplavové území stoleté vody a jeho aktivní zónu. ZABAGED i DIBAVOD jsou za celou republiku, takže jsem je ořízl na hranici obce.`,
  },

  {
    id: 'gdb',
    title: 'Struktura geodatabáze',
    cls: 'paper',
    section: '2 · Tvorba geodatabáze',
    tr: 'slide',
    sec: 45,
    html: `
${heading('2', 'Vochov_TGI.gdb', 'Pět Feature Datasetů', { w: 1400 })}
<div class="panel" style="left:128px;top:320px;width:510px;height:300px"><p class="h3">Katastr</p><ul><li><code>Parcely_KN</code> · 3 921</li><li><code>Budovy_KN</code> · 649</li><li><code>Hranice_parcel</code></li><li><code>Katastr_Topology</code></li></ul></div>
<div class="panel" style="left:705px;top:320px;width:510px;height:300px"><p class="h3">Administrativa</p><ul><li><code>Hranice_obce</code>, <code>Katastralni_uzemi</code>, <code>ZSJ</code></li><li><code>Stavebni_objekty</code> · 650</li><li><code>Adresni_mista</code> · 469</li></ul></div>
<div class="panel" style="left:1282px;top:320px;width:510px;height:300px"><p class="h3">Topografie</p><ul><li><code>Silnice</code>, <code>Cesta</code>, <code>Zeleznice</code></li><li><code>Zeleznicni_stanice</code> · 1</li><li><code>Vodni_toky</code>, <code>Vodni_plochy</code>, <code>Les</code></li></ul></div>
<div class="panel" style="left:128px;top:660px;width:510px;height:270px"><p class="h3">Hydrologie</p><ul><li><code>Zaplavove_uzemi_Q100</code></li><li><code>Aktivni_zona_Q100</code></li></ul></div>
<div class="panel" data-step="1" style="left:705px;top:660px;width:510px;height:270px"><p class="h3">Analyzy</p><ul><li>výsledky A1–A5</li><li>9 tříd prvků</li></ul></div>
<div class="panel" data-step="1" style="left:1282px;top:660px;width:510px;height:270px;border-top-color:${C.gray}"><p class="h3">Kořen GDB</p><ul><li>rastry DMR, sklon, třídy sklonu</li><li>tabulky VFR, A2, A4</li><li>doména <code>Druh_pozemku</code></li></ul></div>`,
    notes: `Geodatabáze má ==pět Feature Datasetů==: Katastr s parcelami, budovami a topologií, Administrativa z RÚIANu, Topografie ze ZABAGEDu a Hydrologie z DIBAVODu. [KLIK] Pátý dataset Analyzy drží vektorové výsledky všech pěti analýz. Rastry a tabulky jsou v kořeni, protože do Feature Datasetu se uložit nedají. Je tam i ==kódovaná doména pro druh pozemku==.`,
  },

  {
    id: 'fme',
    title: 'Druh pozemku z VFR (FME) a doména',
    cls: 'paper',
    section: '2 · Tvorba geodatabáze',
    tr: 'slide',
    sec: 45,
    html: `
${heading('2', 'Doplnění atributů · FME Workbench', 'Druh pozemku z RÚIAN', { w: 1500 })}
<p class="body" style="left:128px;top:300px;width:1600px">Katastrální mapa v SHP nemá druh pozemku a bezplatné VFK nemá blok <code>PAR</code>. Proto VFR z RÚIAN:</p>
<div class="flow" data-step="1" style="left:128px;top:420px;width:1664px">
  <div class="box"><p class="h3">OGC GML reader</p><p>VFR 20261031_OB_559601, typ Parcela</p></div><div class="arr">→</div>
  <div class="box"><p class="h3">AttributeManager</p><p>výběr a přejmenování 6 atributů</p></div><div class="arr">→</div>
  <div class="box"><p class="h3">GeometryRemover</p><p>geometrie je z katastrální mapy</p></div><div class="arr">→</div>
  <div class="box"><p class="h3">Esri FGDB writer</p><p>tabulka <code>Parcely_VFR</code></p></div>
</div>
<div class="stat" data-step="2" style="left:128px;top:680px;width:420px"><p class="read gold"><span data-count>3 921</span></p><p class="label">záznamů · 0 chyb</p></div>
<div class="stat" data-step="2" style="left:520px;top:680px;width:600px"><p class="read nowrap">3 921 / 3 921</p><p class="label">spárováno Join Field (ID_2 = ID_PARCELY)</p></div>
<p class="small" data-step="2" style="left:1160px;top:690px;width:632px">Kódy v poli <code>Druh_pozemku</code> hlídá <b>kódovaná doména</b> (Long, 10 hodnot): do pole nejde zapsat neplatný kód a místo čísel se zobrazují názvy.</p>`,
    notes: `Jeden problém: katastrální mapa v SHP ==nemá druh pozemku== a VFK zdarma obsahuje jen grafiku, bez bloku parcel. Druh pozemku jsem proto vzal z ==výměnného formátu RÚIAN==. [KLIK] Ve FME: GML reader načte parcely, AttributeManager vybere a přejmenuje atributy, GeometryRemover zahodí geometrii, protože ta je z katastrální mapy, a writer zapíše tabulku do geodatabáze. [KLIK] ==3 921 záznamů bez chyby==, Join Fieldem se spárovaly všechny parcely. Pole má kódovanou doménu, takže v tabulce i legendě jsou názvy místo čísel.`,
  },

  {
    id: 'topologie',
    title: 'Topologie',
    cls: 'paper',
    section: '3 · Topologie',
    tr: 'slide',
    sec: 50,
    html: `
${heading('3', 'Katastr_Topology · tolerance 0,001 m', 'Topologická pravidla', { w: 660 })}
<table class="tbl" style="left:128px;top:340px;width:600px">
  <thead><tr><th>Pravidlo</th><th class="v">Chyb</th></tr></thead>
  <tbody>
    <tr><td>Parcely <b>Must Not Overlap</b></td><td class="v">0</td></tr>
    <tr class="hl"><td>Parcely <b>Must Not Have Gaps</b></td><td class="v">1 → výjimka</td></tr>
    <tr><td>Budovy <b>Must Be Covered By</b> Parcely</td><td class="v">0</td></tr>
    <tr><td>Budovy <b>Must Not Overlap</b></td><td class="v">0</td></tr>
  </tbody>
</table>
<p class="small" data-step="1" style="left:128px;top:740px;width:600px">Jediná „chyba“ je <b>vnější obvod</b> souboru parcel – hranice k.&nbsp;ú. Za ní parcely nejsou, ArcGIS ji hlásí vždy → <i>Mark as Exception</i>.</p>
${mapRight('03_topologie_pravidlo2', 'Pravidlo Must Not Have Gaps – vnější hranice označená jako výjimka')}`,
    notes: `Topologie ve Feature Datasetu Katastr, ==čtyři pravidla==: parcely se nepřekrývají a nemají mezery, budovy leží na parcelách a nepřekrývají se. Tři pravidla nenašla nic. [KLIK] Pravidlo o mezerách hlásí jednu chybu – ==vnější obvod parcel==, tedy hranici katastru. Tu ArcGIS u tohoto pravidla hlásí vždy, protože za hranicí už parcely nejsou, takže jsem ji označil jako výjimku. ==Katastrální mapa je topologicky čistá==, což se u úřední DKM dá čekat.`,
  },

  {
    id: 'a1',
    title: 'Analýza 1 – záplavové ohrožení',
    cls: 'paper',
    section: '4 · Prostorové analýzy',
    tr: 'wipe',
    sec: 45,
    html: `
${heading('A1', 'Pairwise Intersect · DIBAVOD', 'Záplavové ohrožení zástavby')}
<div class="stat" style="left:128px;top:400px;width:300px"><p class="read gold"><span data-count>0</span></p><p class="label">adres v Q100</p></div>
<div class="stat" style="left:430px;top:400px;width:300px"><p class="read"><span data-count>2</span></p><p class="label">budovy v Q100 i AZ</p></div>
<div class="stat" style="left:128px;top:580px;width:600px"><p class="read"><span data-count>117</span><span class="u">m²</span></p><p class="label">zasažená plocha budov (průnik)</p></div>
<p class="small" data-step="1" style="left:128px;top:760px;width:600px">Obytná zástavba leží <b>mimo záplavové území</b> Mže. Zasaženy jsou jen 2 malé stavby bez adresy u řeky; Q100 kryje hlavně nezastavěnou nivu.</p>
${mapRight('10_A1_zaplavy', 'Záplavové území Q100, aktivní zóna a zasažené budovy')}`,
    notes: `Teď analýzy. První: ==je zástavba ohrožená stoletou vodou?== Průnikem adres a budov se záplavovým územím a aktivní zónou. Výsledek: ==žádná adresa== v Q100 není, zasaženy jsou jen ==dvě malé budovy== u řeky, dohromady 117 metrů čtverečních. [KLIK] Obytná zástavba tedy leží mimo záplavu, Q100 pokrývá hlavně nezastavěnou nivu Mže.`,
  },

  {
    id: 'a2',
    title: 'Analýza 2 – sklonitost terénu',
    cls: 'paper',
    section: '4 · Prostorové analýzy',
    tr: 'slide',
    sec: 50,
    html: `
${heading('A2', 'Slope · Reclassify · Zonal Statistics', 'Sklonitost terénu')}
<svg role="img" class="growy" aria-label="Podíl plochy v třídách sklonu: 72,7; 20,1; 4,3; 1,1; 1,8 %" style="left:128px;top:340px" width="560" height="400" viewBox="0 0 560 400">${slopeChart}</svg>
<p class="small" data-step="1" style="left:128px;top:770px;width:600px"><b>93 % území má sklon do 7°.</b> Nejstrmější parcely (přes 30°) jsou drobné „ostatní plochy“ – svahy náspů železnice a silnic.</p>
${mapRight('11_A2_sklon_tridy', 'Třídy sklonu terénu z DMR 5G (buňka 1 m)')}`,
    notes: `Druhá analýza: ==sklonitost==. Z DMR nástrojem Slope sklon ve stupních, Reclassify do pěti tříd a Zonal Statistics průměrný sklon pro každou parcelu. Graf ukazuje plochu tříd: ==skoro tři čtvrtiny území jsou rovina== do 3 stupňů. [KLIK] Do 7 stupňů je 93 procent. Nejstrmější parcely nejsou přírodní svahy, ale ==náspy a zářezy železnice a silnic== – na mapě ty červené pruhy. Jediný větší přirozený svah je lesní parcela s průměrem 26 stupňů.`,
  },

  {
    id: 'a3',
    title: 'Analýza 3 – druhy pozemků',
    cls: 'paper',
    section: '4 · Prostorové analýzy',
    tr: 'slide',
    sec: 40,
    html: `
${heading('A3', 'Pairwise Dissolve podle domény', 'Druhy pozemků')}
<svg role="img" class="growx" aria-label="Podíl druhů pozemků na ploše obce" style="left:128px;top:330px" width="620" height="470" viewBox="0 0 620 470">${landChart}</svg>
<p class="small" data-step="1" style="left:128px;top:820px;width:600px"><b>Orná půda tvoří 4/5 obce.</b> Ostatní plocha má nejvíc parcel (1 458), ale jsou malé – komunikace a železnice.</p>
${mapRight('12_A3_druhy_pozemku', 'Druhy pozemků a jejich podíl na ploše obce')}`,
    notes: `Třetí: ==skladba druhů pozemků==. Parcely jsem sloučil Pairwise Dissolve podle pole s doménou a dopočítal plochy a podíly. ==Orná půda je 78,6 procenta== – Vochov je výrazně zemědělská obec. [KLIK] Ostatní plocha má sice nejvíc parcel, ale jsou to úzké pozemky komunikací a železnice. Les je jen půl procenta.`,
  },

  {
    id: 'a4',
    title: 'Analýza 4 – zastavěnost parcel',
    cls: 'paper',
    section: '4 · Prostorové analýzy',
    tr: 'slide',
    sec: 45,
    html: `
${heading('A4', 'Tabulate Intersection', 'Zastavěnost parcel')}
<div class="stat" style="left:128px;top:380px;width:300px"><p class="read"><span data-count>655</span></p><p class="label">parcel s budovou</p></div>
<div class="stat" style="left:430px;top:380px;width:300px"><p class="read gold"><span data-count>100</span><span class="u">%</span></p><p class="label">medián zastavění</p></div>
<div class="stat" style="left:128px;top:560px;width:300px"><p class="read"><span data-count>9,1</span><span class="u">ha</span></p><p class="label">plocha budov</p></div>
<div class="stat" style="left:430px;top:560px;width:300px"><p class="read"><span data-count>1,7</span><span class="u">%</span></p><p class="label">území obce</p></div>
<p class="small" data-step="1" style="left:128px;top:760px;width:600px">Medián 100 % plyne z katastru: budova má obvykle <b>vlastní stavební parcelu</b>. Nízký podíl mají dvory, zahrady s kůlnou a zemědělské areály.</p>
${mapRight('13_A4_zastavenost', 'Podíl zastavění parcel budovami')}`,
    notes: `Čtvrtá: ==jak velkou část parcel zabírají budovy==. Tabulate Intersection spočítá pro každou parcelu plochu budov a procento. Budova leží na 655 parcelách a budovy dohromady zabírají ==jen 1,7 procenta území==, asi 9 hektarů. [KLIK] Medián zastavění je 100 procent – to není chyba: v katastru má budova ==zpravidla vlastní stavební parcelu==. Nízké hodnoty mají dvory, zahrady s kůlnou nebo zemědělský areál.`,
  },

  {
    id: 'a5',
    title: 'Analýza 5 – dostupnost zastávky',
    cls: 'paper',
    section: '4 · Prostorové analýzy',
    tr: 'slide',
    sec: 50,
    html: `
${heading('A5', 'Near · Multiple Ring Buffer', 'Dostupnost zastávky')}
<svg role="img" class="growy" aria-label="Počet adres v pásmech vzdálenosti od zastávky" style="left:128px;top:350px" width="560" height="380" viewBox="0 0 560 380">${bandChart}</svg>
<p class="label" style="left:128px;top:300px;width:600px">Adresy v pásmech vzdušné vzdálenosti</p>
<p class="small" data-step="1" style="left:128px;top:740px;width:600px">Medián <b>603 m</b>, maximum 1 611 m. <b>83 % adres do 900 m</b> – asi 11 minut chůze vzdušnou čarou; skutečná trasa je delší.</p>
${mapRight('14_A5_dostupnost', 'Pásma vzdálenosti od železniční zastávky Vochov')}`,
    notes: `Poslední: ==jak daleko to mají lidé na vlak==. Nástroj Near spočítal pro každou adresu vzdušnou vzdálenost k zastávce Vochov, Multiple Ring Buffer vytvořil pásma po 300 metrech, oříznutá na obec. Nejvíc adres je mezi 300 a 900 metry. [KLIK] Medián je 603 metrů a ==83 procent adres je do 900 metrů==, to je zhruba 11 minut chůze. Je to ale vzdušná vzdálenost – ==skutečná cesta po ulicích je delší==, přesnější by byla síťová analýza.`,
  },

  {
    id: 'zaver',
    title: 'Závěr',
    cls: 'paper',
    section: '5 · Závěr',
    tr: 'wipe',
    sec: 35,
    html: `
${heading('5', 'Shrnutí', 'Co z dat vyšlo', { w: 1400 })}
<table class="tbl" style="left:128px;top:320px;width:1664px;font-size:36px">
  <tbody>
    <tr data-step="1"><td style="width:220px" class="gold"><b>Data</b></td><td>5 Feature Datasetů, 4 zdroje, doména, topologie bez skutečných chyb</td></tr>
    <tr data-step="2"><td class="gold"><b>A1</b></td><td>žádná adresa v záplavovém území Q100, zasaženy 2 stavby (117 m²)</td></tr>
    <tr data-step="2"><td class="gold"><b>A2 + A3</b></td><td>rovinatá zemědělská obec: 93 % do 7°, orná půda 78,6 %</td></tr>
    <tr data-step="2"><td class="gold"><b>A4</b></td><td>budovy zabírají 1,7 % území, typicky vlastní stavební parcela</td></tr>
    <tr data-step="2"><td class="gold"><b>A5</b></td><td>83 % adres do 900 m od zastávky</td></tr>
  </tbody>
</table>
<p class="body italic" data-step="3" style="left:128px;top:860px;width:1664px">Dál by šlo: síťová analýza po skutečných komunikacích a metadata u všech tříd prvků.</p>`,
    notes: `Shrnu. [KLIK] Geodatabáze má pět Feature Datasetů ze čtyř zdrojů, doménu a topologii, která ==nenašla žádnou skutečnou chybu==. [KLIK] Analýzy ukázaly ==rovinatou zemědělskou obec==, jejíž zástavba je mimo záplavové území a většina adres to má na vlak do 900 metrů. [KLIK] Vylepšit by šlo hlavně dostupnost – ==síťovou analýzou po silnicích== místo vzdušné vzdálenosti.`,
  },

  {
    id: 'konec',
    title: 'Děkuji, dotazy',
    cls: 'cover',
    head: false,
    tr: 'zoom',
    sec: 15,
    html: `
<img src="${img('cover-art')}" alt="" aria-hidden="true" style="left:0;top:0;width:1920px;height:1080px;object-fit:cover;object-position:center 75%;opacity:.45">
<div style="left:0;top:300px;width:1180px;height:260px;background:${C.goldBand}"></div>
<h2 class="display" data-split style="left:128px;top:350px;width:1000px;color:#fff;font-size:150px">Děkuji.</h2>
<p style="left:128px;top:600px;width:1000px;font:600 48px/1 var(--cond);color:${C.goldDark}">Dotazy?</p>
<div class="src" style="left:128px;top:760px;width:1664px">
  <span class="i">Data</span><span class="t">ČÚZK (ISKN, RÚIAN, VFR, ZABAGED®, DMR 5G) · VÚV TGM – DIBAVOD <span>· stav listopad 2026</span></span>
  <span class="i">SW</span><span class="t">ArcGIS Pro · FME Workbench 2026.1 <span>· geodatabáze Vochov_TGI.gdb, dokumentace v šabloně FASThesis</span></span>
</div>`,
    notes: `Děkuji za pozornost, ==rád odpovím na dotazy==.`,
  },
];
