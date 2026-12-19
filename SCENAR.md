# Analýza obce Vochov s využitím GIS: text k přednesu

Tučně jsou klíčové věty.

Semestrální práce KGM/TGI (Technologie tvorby GIS), ZČU FAV · Oldřich Jan Švehla

Plánovaná délka **9:20** (978 slov; limit prezentace je 10 minut).
`[KLIK]` znamená posun na další krok (šipka → nebo mezerník).
V prezentaci otevře klávesa **P** režim řečníka s tímto textem, časovačem a náhledem dalšího kroku.

## 01 · Titulní slide

*0:00–0:25 · cca 25 s*

Dobrý den, jmenuju se Olda Švehla a v semestrálce jsem dělal **geodatabázi a pět prostorových analýz pro obec Vochov**, to je kousek za Plzní. Dělal jsem to sám, skoro celé v ArcGIS Pro, jen jeden krok ve FME.

## 02 · Zájmové území

*0:25–1:20 · cca 55 s*

Takže nejdřív, o jakou obec jde. Vochov je hned za Plzní, směrem na severozápad. Má **542 hektarů**, skoro čtyři tisíce parcel a 469 adres, takže je to spíš menší obec. Hodně mi pomohlo, že obec tvoří **jedno katastrální území a jedna ZSJ**, takže všechny ty hranice jsou stejné. Podle téhle hranice jsem pak ořezával všechna data, protože zadání chce, aby data pokrývala celou obec a nepřesahovala ji. Na severu tvoří hranici řeka Mže. `[KLIK]` Tady je výškový model z DMR 5G. Výšky jsou zhruba od 314 do 402 metrů, takže převýšení je necelých devadesát metrů. Nejníž je údolí Mže a směrem na jihozápad terén stoupá.

## 03 · Datové zdroje

*1:20–2:15 · cca 55 s*

Teď, odkud mám data. `[KLIK]` Z povinných zdrojů jsem použil tři: **katastr, RÚIAN a ZABAGED**. Z katastru mám parcely, budovy a hranice parcel. RÚIAN jsem použil dvakrát, jednou jako SHP, odkud jsou hranice, adresy a stavební objekty, a jednou jako výměnný formát VFR kvůli údajům o parcelách, k tomu se ještě dostanu. Ze ZABAGEDu jsem vzal silnice, cesty, železnici, vodu a les a taky výškopis. `[KLIK]` A jako další zdroj navíc jsem použil **DIBAVOD**, odkud mám záplavové území stoleté vody a jeho aktivní zónu. ZABAGED a DIBAVOD se stahují za celou republiku, takže jsem je musel oříznout na hranici obce.

## 04 · Struktura geodatabáze

*2:15–3:00 · cca 45 s*

Z toho všeho vznikla geodatabáze s **pěti Feature Datasety**. V Katastru jsou parcely, budovy a topologie. V Administrativě hranice a adresy z RÚIANu. Topografie je ZABAGED a Hydrologie jsou ty záplavy z DIBAVODu. `[KLIK]` A pátý dataset, Analyzy, jsou výsledky všech pěti analýz. Rastry a tabulky jsou přímo v kořeni geodatabáze, protože do Feature Datasetu se dát nedají. A je tam ještě **doména pro druh pozemku**, ke které se teď dostanu.

## 05 · Druh pozemku z VFR (FME) a doména

*3:00–4:00 · cca 60 s*

U parcel jsem totiž narazil na problém. Katastrální mapa v SHP **vůbec nemá druh pozemku**, jsou tam jen tvary parcel a jejich ID. A VFK, které je zdarma, obsahuje jen grafiku mapy, bez údajů o parcelách. Takže jsem druh pozemku vzal **z RÚIANu, z výměnného formátu VFR**. `[KLIK]` Převedl jsem ho ve FME. Reader načte parcely, AttributeManager si vybere a přejmenuje atributy, které potřebuju, GeometryRemover zahodí geometrii, protože tu už mám z katastru, a writer to zapíše jako tabulku do geodatabáze. `[KLIK]` Prošlo to **bez jediné chyby, 3 921 záznamů**, a přes Join Field se to spárovalo se všemi parcelami. Na poli je pak doména, takže tam nejde zapsat nesmyslný kód a v tabulce i v legendě se ukazují rovnou názvy, třeba orná půda nebo zahrada.

## 06 · Topologie

*4:00–4:50 · cca 50 s*

Abych věděl, jestli jsou katastrální data v pořádku, udělal jsem topologii se **čtyřmi pravidly**. Parcely se nesmí překrývat, mezi nimi nesmí být díry, budovy musí ležet na parcelách a nesmí se překrývat ani budovy. Tři pravidla nenašla vůbec nic. `[KLIK]` Čtvrté, to o dírách, našlo jednu chybu. Jenže to je **vnější obvod všech parcel**, tedy hranice obce. ArcGIS tohle u tohohle pravidla hlásí vždycky, protože za hranicí už žádné parcely nejsou. Takže jsem to označil jako výjimku. Shrnuto, **katastrální data jsou čistá**, což se u úřední mapy dalo čekat.

## 07 · Analýza 1 – záplavové ohrožení

*4:50–5:30 · cca 40 s*

A teď analýzy. První otázka byla jednoduchá: **ohrožuje stoletá voda nějaké domy?** Udělal jsem průnik adres a budov se záplavovým územím. A výsledek je dobrý: **v záplavě není ani jedna adresa**. Zasáhne to jen **dvě malé stavby** u řeky, dohromady asi 117 metrů čtverečních. `[KLIK]` Takže obytná zástavba je mimo záplavu. Voda by se rozlila hlavně do nivy Mže na severu, kde nic nestojí.

## 08 · Analýza 2 – sklonitost terénu

*5:30–6:20 · cca 50 s*

Druhá analýza je **sklon terénu**. Z výškového modelu jsem spočítal sklon, rozdělil ho do pěti tříd a pro každou parcelu spočítal průměr. V grafu je vidět, kolik plochy připadá na kterou třídu, a **skoro tři čtvrtiny obce jsou úplná rovina**. `[KLIK]` Když vezmu sklon do sedmi stupňů, je to dokonce 93 procent. Zajímavé je, co vyšlo jako nejstrmější: nejsou to kopce, ale **náspy železnice a silnic**, na mapě jsou to ty červené pruhy. Jediný opravdový svah je jedna lesní parcela, v průměru má asi 26 stupňů.

## 09 · Analýza 3 – druhy pozemků

*6:20–6:55 · cca 35 s*

Třetí analýza: **co v obci vlastně je za pozemky**. Sloučil jsem parcely podle druhu pozemku a spočítal plochy. A je to jasné: **orná půda je skoro 79 procent obce**, takže Vochov je hlavně zemědělská obec. `[KLIK]` Ostatní plocha má sice nejvíc parcel, přes čtrnáct set, ale jsou to malé úzké pozemky, hlavně silnice, cesty a železnice. Lesa je jen půl procenta.

## 10 · Analýza 4 – zastavěnost parcel

*6:55–7:40 · cca 45 s*

Ve čtvrté analýze jsem zjišťoval, **jak moc jsou parcely zastavěné**. Pro každou parcelu jsem spočítal, kolik z ní zabírají budovy. Budovy stojí na 655 parcelách a dohromady zabírají **jen 1,7 procenta území**, asi devět hektarů. `[KLIK]` Možná vás zarazí, že medián zastavění je sto procent. To ale není chyba, v katastru má budova **většinou vlastní stavební parcelu**, která má stejný tvar jako budova. Málo zastavěné jsou naopak dvory, zahrady s kůlnou nebo zemědělské areály.

## 11 · Analýza 5 – dostupnost zastávky

*7:40–8:30 · cca 50 s*

A poslední analýza: **jak daleko to mají lidi na vlak**. Pro každou adresu jsem spočítal vzdálenost k zastávce Vochov a kolem zastávky jsem udělal pásma po tři sta metrech. Nejvíc adres je mezi třemi sty a devíti sty metry. `[KLIK]` Polovina adres to má do zhruba 600 metrů a **83 procent do 900 metrů**, to je asi jedenáct minut pěšky. Musím ale říct, že je to **vzdušnou čarou**. Po ulicích je to samozřejmě dál, přesnější by byla síťová analýza.

## 12 · Závěr

*8:30–9:10 · cca 40 s*

Takže shrnutí. `[KLIK]` Mám geodatabázi s pěti Feature Datasety ze čtyř zdrojů, s doménou a s topologií, která **nenašla žádnou skutečnou chybu**. `[KLIK]` A z analýz vyšlo, že Vochov je **rovinatá zemědělská obec**, domy jsou mimo záplavu, budovy zabírají necelá dvě procenta plochy a většina lidí to má na vlak do devíti set metrů. `[KLIK]` Kdybych na tom chtěl dál pracovat, udělal bych hlavně **dostupnost po skutečných cestách** místo vzdušné vzdálenosti.

## 13 · Děkuji, dotazy

*9:10–9:20 · cca 10 s*

To je ode mě všechno, děkuju za pozornost. **Pokud máte nějaké dotazy, rád odpovím.**

---

Tento soubor se generuje ze `src/slides.js` příkazem `npm run scenar`. Text upravuj tam.
