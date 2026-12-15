# Analýza obce Vochov s využitím GIS: text k přednesu

Tučně jsou klíčové věty.

Semestrální práce KGM/TGI (Technologie tvorby GIS), ZČU FAV · Oldřich Jan Švehla

Plánovaná délka **8:55** (725 slov; limit prezentace je 10 minut).
`[KLIK]` znamená posun na další krok (šipka → nebo mezerník).
V prezentaci otevře klávesa **P** režim řečníka s tímto textem, časovačem a náhledem dalšího kroku.

## 01 · Titulní slide

*0:00–0:25 · cca 25 s*

Dobrý den, jmenuji se Olda Švehla a představím semestrální práci z TGI: **souborovou geodatabázi a pět prostorových analýz pro obec Vochov** u Plzně. Práci jsem dělal sám, v ArcGIS Pro, s jedním krokem ve FME.

## 02 · Zájmové území

*0:25–1:10 · cca 45 s*

Vochov leží severozápadně od Plzně, v okrese Plzeň-sever. Má **542 hektarů**, necelých 4 tisíce parcel, 650 stavebních objektů a 469 adres. Obec tvoří **jediné katastrální území i jediná ZSJ**, takže hranice jsou totožné, a všechna data jsem ořezal právě na ni. Severní hranici tvoří Mže. `[KLIK]` Z DMR 5G: terén je mezi 314 a 402 metry, převýšení necelých 90 metrů.

## 03 · Datové zdroje

*1:10–1:55 · cca 45 s*

Zdroje. `[KLIK]` Z povinné množiny jsem použil tři: **ISKN, RÚIAN a ZABAGED**, ze ZABAGEDu polohopis i výškopis DMR 5G. RÚIAN je dvakrát – SHP pro geometrii a VFR pro popisné údaje parcel, k tomu se ještě vrátím. `[KLIK]` Jako další zdroj **DIBAVOD**, tedy záplavové území stoleté vody a jeho aktivní zónu. ZABAGED i DIBAVOD jsou za celou republiku, takže jsem je ořízl na hranici obce.

## 04 · Struktura geodatabáze

*1:55–2:40 · cca 45 s*

Geodatabáze má **pět Feature Datasetů**: Katastr s parcelami, budovami a topologií, Administrativa z RÚIANu, Topografie ze ZABAGEDu a Hydrologie z DIBAVODu. `[KLIK]` Pátý dataset Analyzy drží vektorové výsledky všech pěti analýz. Rastry a tabulky jsou v kořeni, protože do Feature Datasetu se uložit nedají. Je tam i **kódovaná doména pro druh pozemku**.

## 05 · Druh pozemku z VFR (FME) a doména

*2:40–3:25 · cca 45 s*

Jeden problém: katastrální mapa v SHP **nemá druh pozemku** a VFK zdarma obsahuje jen grafiku, bez bloku parcel. Druh pozemku jsem proto vzal z **výměnného formátu RÚIAN**. `[KLIK]` Ve FME: GML reader načte parcely, AttributeManager vybere a přejmenuje atributy, GeometryRemover zahodí geometrii, protože ta je z katastrální mapy, a writer zapíše tabulku do geodatabáze. `[KLIK]` **3 921 záznamů bez chyby**, Join Fieldem se spárovaly všechny parcely. Pole má kódovanou doménu, takže v tabulce i legendě jsou názvy místo čísel.

## 06 · Topologie

*3:25–4:15 · cca 50 s*

Topologie ve Feature Datasetu Katastr, **čtyři pravidla**: parcely se nepřekrývají a nemají mezery, budovy leží na parcelách a nepřekrývají se. Tři pravidla nenašla nic. `[KLIK]` Pravidlo o mezerách hlásí jednu chybu – **vnější obvod parcel**, tedy hranici katastru. Tu ArcGIS u tohoto pravidla hlásí vždy, protože za hranicí už parcely nejsou, takže jsem ji označil jako výjimku. **Katastrální mapa je topologicky čistá**, což se u úřední DKM dá čekat.

## 07 · Analýza 1 – záplavové ohrožení

*4:15–5:00 · cca 45 s*

Teď analýzy. První: **je zástavba ohrožená stoletou vodou?** Průnikem adres a budov se záplavovým územím a aktivní zónou. Výsledek: **žádná adresa** v Q100 není, zasaženy jsou jen **dvě malé budovy** u řeky, dohromady 117 metrů čtverečních. `[KLIK]` Obytná zástavba tedy leží mimo záplavu, Q100 pokrývá hlavně nezastavěnou nivu Mže.

## 08 · Analýza 2 – sklonitost terénu

*5:00–5:50 · cca 50 s*

Druhá analýza: **sklonitost**. Z DMR nástrojem Slope sklon ve stupních, Reclassify do pěti tříd a Zonal Statistics průměrný sklon pro každou parcelu. Graf ukazuje plochu tříd: **skoro tři čtvrtiny území jsou rovina** do 3 stupňů. `[KLIK]` Do 7 stupňů je 93 procent. Nejstrmější parcely nejsou přírodní svahy, ale **náspy a zářezy železnice a silnic** – na mapě ty červené pruhy. Jediný větší přirozený svah je lesní parcela s průměrem 26 stupňů.

## 09 · Analýza 3 – druhy pozemků

*5:50–6:30 · cca 40 s*

Třetí: **skladba druhů pozemků**. Parcely jsem sloučil Pairwise Dissolve podle pole s doménou a dopočítal plochy a podíly. **Orná půda je 78,6 procenta** – Vochov je výrazně zemědělská obec. `[KLIK]` Ostatní plocha má sice nejvíc parcel, ale jsou to úzké pozemky komunikací a železnice. Les je jen půl procenta.

## 10 · Analýza 4 – zastavěnost parcel

*6:30–7:15 · cca 45 s*

Čtvrtá: **jak velkou část parcel zabírají budovy**. Tabulate Intersection spočítá pro každou parcelu plochu budov a procento. Budova leží na 655 parcelách a budovy dohromady zabírají **jen 1,7 procenta území**, asi 9 hektarů. `[KLIK]` Medián zastavění je 100 procent – to není chyba: v katastru má budova **zpravidla vlastní stavební parcelu**. Nízké hodnoty mají dvory, zahrady s kůlnou nebo zemědělský areál.

## 11 · Analýza 5 – dostupnost zastávky

*7:15–8:05 · cca 50 s*

Poslední: **jak daleko to mají lidé na vlak**. Nástroj Near spočítal pro každou adresu vzdušnou vzdálenost k zastávce Vochov, Multiple Ring Buffer vytvořil pásma po 300 metrech, oříznutá na obec. Nejvíc adres je mezi 300 a 900 metry. `[KLIK]` Medián je 603 metrů a **83 procent adres je do 900 metrů**, to je zhruba 11 minut chůze. Je to ale vzdušná vzdálenost – **skutečná cesta po ulicích je delší**, přesnější by byla síťová analýza.

## 12 · Závěr

*8:05–8:40 · cca 35 s*

Shrnu. `[KLIK]` Geodatabáze má pět Feature Datasetů ze čtyř zdrojů, doménu a topologii, která **nenašla žádnou skutečnou chybu**. `[KLIK]` Analýzy ukázaly **rovinatou zemědělskou obec**, jejíž zástavba je mimo záplavové území a většina adres to má na vlak do 900 metrů. `[KLIK]` Vylepšit by šlo hlavně dostupnost – **síťovou analýzou po silnicích** místo vzdušné vzdálenosti.

## 13 · Děkuji, dotazy

*8:40–8:55 · cca 15 s*

Děkuji za pozornost, **rád odpovím na dotazy**.

---

Tento soubor se generuje ze `src/slides.js` příkazem `npm run scenar`. Text upravuj tam.
