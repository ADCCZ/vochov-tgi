# Analýza obce Vochov s využitím GIS: text k přednesu

Tučně jsou klíčové věty.

Semestrální práce KGM/TGI (Technologie tvorby GIS), ZČU FAV · Oldřich Jan Švehla

Plánovaná délka **9:20** (975 slov; limit prezentace je 10 minut).
`[KLIK]` znamená posun na další krok (šipka → nebo mezerník).
V prezentaci otevře klávesa **P** režim řečníka s tímto textem, časovačem a náhledem dalšího kroku.

## 01 · Titulní slide

*0:00–0:25 · cca 25 s*

Dobrý den, jmenuji se Oldřich Švehla a představím vám svou semestrální práci z Technologie tvorby GIS. Zpracoval jsem **souborovou geodatabázi a pět prostorových analýz pro obec Vochov** u Plzně. Pracoval jsem sám, v ArcGIS Pro, a jeden krok převodu dat jsem udělal ve FME.

## 02 · Zájmové území

*0:25–1:20 · cca 55 s*

Nejdřív zájmové území. Vochov leží kousek severozápadně od Plzně, v okrese Plzeň-sever. Obec má **542 hektarů**, necelé čtyři tisíce parcel, 650 stavebních objektů a 469 adresních míst. Pro práci je důležité, že obec tvoří **jediné katastrální území i jedinou základní sídelní jednotku**, takže všechny tři hranice jsou totožné. Na tuhle hranici jsem ořezal všechna data, protože zadání chce, aby data celé území pokrývala a nepřesahovala ho. Na severu obec ohraničuje řeka Mže. `[KLIK]` Tady je digitální model reliéfu z DMR 5G. Terén leží mezi 314 a 402 metry nad mořem, převýšení je tedy necelých 90 metrů a terén stoupá od řeky k jihozápadu.

## 03 · Datové zdroje

*1:20–2:15 · cca 55 s*

Teď zdroje dat. `[KLIK]` Z povinné množiny jsem použil tři: **katastr z ISKN, RÚIAN a ZABAGED**. Z ISKN jsou parcely, budovy a hranice parcel. RÚIAN je tu dvakrát: SHP za obec dává hranice, adresy a stavební objekty a výměnný formát VFR dává popisné údaje parcel, k tomu se za chvíli vrátím. Ze ZABAGEDu jsem vzal polohopis, tedy silnice, cesty, železnici, vody a les, a výškopis DMR 5G. `[KLIK]` Jako další zdroj mimo povinnou množinu jsem použil **DIBAVOD**, konkrétně záplavové území stoleté vody a jeho aktivní zónu. ZABAGED i DIBAVOD se stahují za celou republiku, takže jsem je nástrojem Pairwise Clip ořízl na hranici obce. Všechno je v souřadnicovém systému S-JTSK.

## 04 · Struktura geodatabáze

*2:15–3:00 · cca 45 s*

Z těch dat vznikla geodatabáze 559601_Vochov s **pěti Feature Datasety**. Katastr obsahuje parcely, budovy, hranice parcel a topologii. Administrativa má hranice obce, katastru a ZSJ, adresy a stavební objekty z RÚIANu. Topografie jsou prvky ZABAGEDu a Hydrologie záplavová území z DIBAVODu. `[KLIK]` Pátý dataset Analyzy obsahuje vektorové výsledky všech pěti analýz. Rastry, tedy výškový model, stínování a sklon, a tabulky jsou v kořeni geodatabáze, protože do Feature Datasetu je uložit nejde. V kořeni je také **kódovaná doména pro druh pozemku**.

## 05 · Druh pozemku z VFR (FME) a doména

*3:00–4:00 · cca 60 s*

U parcel jsem narazil na problém. Katastrální mapa v SHP **nemá druh pozemku**, jen geometrii a identifikátor. A bezplatný VFK obsahuje jen grafickou část mapy, bez bloku s údaji o parcelách. Druh pozemku jsem proto vzal z **výměnného formátu RÚIAN**. `[KLIK]` Převod jsem udělal ve FME Workbench. GML reader načte parcely z VFR, AttributeManager vybere a přejmenuje šest atributů, GeometryRemover zahodí geometrii, protože tu už mám z katastrální mapy, a writer zapíše tabulku do geodatabáze. `[KLIK]` Převod zapsal **3 921 záznamů bez jediné chyby** a nástrojem Join Field se spárovaly všechny parcely. Kódy druhu pozemku hlídá kódovaná doména, takže do pole nejde zapsat neplatný kód a v tabulce i legendě se ukazují názvy místo čísel.

## 06 · Topologie

*4:00–4:50 · cca 50 s*

Kvalitu katastrálních dat jsem ověřil topologií. Ve Feature Datasetu Katastr jsou **čtyři pravidla**: parcely se nepřekrývají, mezi parcelami nejsou mezery, budovy leží na parcelách a budovy se nepřekrývají. Tři z nich nenašla žádnou chybu. `[KLIK]` Pravidlo o mezerách hlásí jednu chybu, a to **vnější obvod celého souboru parcel**, tedy hranici katastrálního území. ArcGIS ji u tohoto pravidla hlásí vždy, protože za hranicí už žádné parcely nejsou. Proto jsem ji označil jako výjimku. Katastrální mapa je tedy **topologicky čistá**, což se u úřední digitální mapy dá čekat.

## 07 · Analýza 1 – záplavové ohrožení

*4:50–5:30 · cca 40 s*

Teď prostorové analýzy. První otázka: **ohrožuje stoletá voda zástavbu?** Nástrojem Pairwise Intersect jsem udělal průnik adres a budov se záplavovým územím a s jeho aktivní zónou. Výsledek: v záplavovém území **neleží žádná adresa**. Zasaženy jsou jen **dvě malé budovy** u řeky, dohromady 117 metrů čtverečních. `[KLIK]` Obytná zástavba je tedy mimo záplavu. Záplavové území pokrývá hlavně nezastavěnou nivu Mže na severu obce.

## 08 · Analýza 2 – sklonitost terénu

*5:30–6:20 · cca 50 s*

Druhá analýza je **sklonitost terénu**. Z výškového modelu jsem nástrojem Slope spočítal sklon ve stupních, Reclassify ho rozdělil do pěti tříd a Zonal Statistics spočítal průměrný sklon každé parcely. Graf ukazuje, kolik plochy připadá na jednotlivé třídy: **skoro tři čtvrtiny území jsou rovina** do tří stupňů. `[KLIK]` Do sedmi stupňů je dokonce 93 procent obce. Nejstrmější parcely nejsou přírodní svahy, ale **náspy a zářezy železnice a silnic**, na mapě jsou to ty červené pruhy. Jediný větší přirozeně svažitý pozemek je lesní parcela s průměrným sklonem 26 stupňů.

## 09 · Analýza 3 – druhy pozemků

*6:20–6:55 · cca 35 s*

Třetí analýza je **skladba druhů pozemků**. Parcely jsem nástrojem Pairwise Dissolve sloučil podle druhu pozemku a dopočítal plochy a podíly. **Orná půda zabírá 78,6 procenta obce**, takže Vochov je výrazně zemědělská obec. `[KLIK]` Ostatní plocha má sice nejvíc parcel, přes 1 400, ale jsou to úzké pozemky silnic, cest a železnice. Les tvoří jen půl procenta území.

## 10 · Analýza 4 – zastavěnost parcel

*6:55–7:40 · cca 45 s*

Čtvrtá analýza: **jak velkou část parcel zabírají budovy**. Nástroj Tabulate Intersection spočítal pro každou parcelu plochu budov a podíl zastavění. Budova stojí na 655 parcelách a budovy dohromady zabírají **jen 1,7 procenta území**, asi devět hektarů. `[KLIK]` Medián zastavění je 100 procent. To není chyba: v katastru má budova **zpravidla vlastní stavební parcelu**, jejíž hranice kopíruje obvod budovy. Nízký podíl mají naopak dvory, zahrady s kůlnou nebo zemědělské areály.

## 11 · Analýza 5 – dostupnost zastávky

*7:40–8:30 · cca 50 s*

Poslední analýza: **jak daleko to mají obyvatelé na vlak**. Nástroj Near spočítal pro každou adresu vzdušnou vzdálenost k zastávce Vochov a Multiple Ring Buffer vytvořil pásma po 300 metrech, oříznutá na hranici obce. Nejvíc adres leží mezi 300 a 900 metry. `[KLIK]` Medián vzdálenosti je 603 metrů a **83 procent adres je do 900 metrů od zastávky**, to je zhruba jedenáct minut chůze. Je ale potřeba říct, že jde o vzdušnou vzdálenost. **Skutečná cesta po ulicích je delší**, přesnější výsledek by dala síťová analýza.

## 12 · Závěr

*8:30–9:10 · cca 40 s*

Na závěr shrnutí. `[KLIK]` Vytvořil jsem geodatabázi s pěti Feature Datasety ze čtyř zdrojů, s doménou a topologií, která **nenašla žádnou skutečnou chybu**. `[KLIK]` Analýzy ukázaly **rovinatou zemědělskou obec**: zástavba je mimo záplavové území, budovy zabírají necelá dvě procenta plochy a většina obyvatel to má na vlak do 900 metrů. `[KLIK]` Práci by šlo rozšířit hlavně o **síťovou analýzu dostupnosti po skutečných cestách** a o metadata u všech tříd prvků.

## 13 · Děkuji, dotazy

*9:10–9:20 · cca 10 s*

Děkuji za pozornost. **Rád odpovím na vaše dotazy.**

---

Tento soubor se generuje ze `src/slides.js` příkazem `npm run scenar`. Text upravuj tam.
