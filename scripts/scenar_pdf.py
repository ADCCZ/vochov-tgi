"""Scénář přednesu jako PDF (vzhled prezentace Vochov): příprava, text ke slidům s vysvětlivkami, možné otázky.
Spuštění: python3 scripts/scenar_pdf.py  (potřebuje SCENAR.md, náhledy slidů v /tmp/scen/NN.jpg a playwright)."""
import html, os, re
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = os.path.join(ROOT, 'node_modules', '@fontsource')
OUT = '/mnt/user-data/outputs/Vochov_prezentace_scenar.pdf'

# --- vysvětlivky pod text (šedá kurzíva, nahlas se neříká) -------------------------------
PRED = {
    1: ['Předem: prezentace na celé obrazovce (F), na notebooku režim řečníka (P) s tímto textem a časovačem. Viz Příprava na začátku.'],
}
POZN = {
    1: [],
    2: ['Obyvatelé podle ČSÚ: 570 (sčítání 2001), 673 (2011), 1 499 (2021), odhad 1 853 k 31. 12. 2024. Rozloha 542 ha = 5,42 km². První písemná zmínka 1318, název od osobního jména Voch („Vochův dvůr“). Silnicí přes Vochov vedla do otevření D5 v roce 1997 hlavní trasa z Plzně na Rozvadov.',
        'Kód obce 559601, k. ú. Vochov 784427. ZSJ je nejmenší územní jednotka pro statistiku; Vochov má jedinou, shodnou s obcí.',
        'Počty 3 921 parcel, 650 stavebních objektů a 469 adresních míst jsou podle RÚIAN k 31. 10. 2026. Ve vrstvě Stavebni_objekty je 646 bodů, protože SHP z listopadu jich obsahuje o 4 méně.',
        'DMR 5G vzniká z leteckého laserového skenování. Z mračna bodů (4 mapové listy LAZ) jsem udělal rastr s buňkou 1 m (LAS Dataset To Raster) a ořízl ho podle hranice obce (Clip Raster). Výšky 314,07 a 402,17 m n. m. jsou ověřené přes Stretch Minimum Maximum.'],
    3: ['Z DIBAVODu jsou vrstvy D03 (záplavová území Q100) a D05 (aktivní zóny). Zadání chce aspoň 2 zdroje ze 4 (ISKN, RÚIAN, DTM, ZABAGED) a aspoň 1 další. DTM (digitální technickou mapu) jsem nepoužil.',
        'Ořez nástrojem Pairwise Clip podle vrstvy Hranice_obce. V ArcGIS je S-JTSK pod názvem Krovak East North.'],
    4: ['Topologie jde založit jen uvnitř Feature Datasetu, proto jsou parcely i budovy v Katastru.',
        'V kořeni: rastry DMR_Vochov, Stinovani, A2_Sklon, A2_Sklon_tridy a tabulky Parcely_VFR, A2_Parcely_sklon, A4_Zastavenost_tab. Tabulka gdb je duplikát A2_Parcely_sklon z prvního pokusu a nejde smazat.',
        'Geodatabáze se podle zadání jmenuje 559601_Vochov.gdb (kód a název obce).'],
    5: ['VFK zdarma ze služby „stavy“ obsahuje jen grafiku mapy, bez bloku PAR s údaji o parcelách.',
        'Join Field: pole ID_2 v Parcely_KN = ID_PARCELY v tabulce z VFR. Atributy: druh pozemku, způsob využití, výměra, kmenové číslo, poddělení.',
        'Doména Druh_pozemku: kódovaná, typ Long, 10 hodnot (2 orná půda … 14 ostatní plocha). Ve Vochově je 8 druhů, chmelnice a vinice tu nejsou.'],
    6: ['Cluster tolerance 0,001 m, obě vrstvy XY rank 1. Pravidla: Must Not Overlap (parcely), Must Not Have Gaps (parcely), Must Be Covered By Feature Class Of (budovy na parcelách), Must Not Overlap (budovy).',
        'Must Not Have Gaps hlásí vždy chybu na vnějším obvodu souboru polygonů. Řešení je Mark as Exception. Chyby jsou exportované do Topologie_point, _line a _poly (jedna linie = výjimka).',
        'Pravidlo „budovy na parcelách“ má menší výpověď, protože parcely pokrývají celé k. ú. Hlídá hlavně, aby budova nevyčnívala ven.'],
    7: ['Aktivní zóna leží celá uvnitř Q100, proto vyšly v obou průnicích stejné dvě budovy.',
        'Zasažené budovy mají ID 27 a 350, průnik 79,6 + 37,5 m². Je to plocha průniku, ne celé budovy. Průnik s adresami vyšel prázdný (WARNING 000117), vrstva v GDB zůstala jako doklad.'],
    8: ['Slope (Planar, ve stupních) → Reclassify s hranicemi 3, 7, 12, 17 a 90° → třídy 1–5. Buňka 1 m, takže počet buněk = plocha v m². Podíly tříd: 72,7 / 20,1 / 4,3 / 1,1 / 1,8 %.',
        'Zonal Statistics as Table (MEAN) po parcelách. Nejstrmější: parcela 1257 dráha 49,2°, 311 ostatní komunikace 48,6°. Jsou malé (desítky m²), takže průměr ovlivní pár buněk. Lesní parcela 2769 (asi 1 ha) má 26,3°.'],
    9: ['Pairwise Dissolve podle pole Druh_pozemku se statistikou COUNT, Plocha_ha = Shape_Area / 10 000, podíl z 5 422 159,5 m².',
        'Pořadí: orná půda 78,6 %, ostatní plocha 8,9 %, zahrada 5,2 %, zastavěná 3,1 %, trvalý travní porost 2,0 %, vodní 1,4 %, les 0,5 %, ovocný sad 0,3 %.'],
    10: ['Tabulate Intersection: zóny Parcely_KN, třídy Budovy_KN → pole AREA (m² budov) a PERCENTAGE (podíl zastavění). Průměr 80,6 %, medián 100 %, minimum 3,8 %.',
         'Typická budova má asi 110 m² (medián), největší 1 906 m² (zemědělská nebo výrobní hala). 655 parcel proti 649 budovám: některé budovy leží přes víc parcel. Celkem 91 131 m².'],
    11: ['Near (Planar) → pole NEAR_DIST v metrech. Multiple Ring Buffer 300–1 800 m po 300 m, nepřekrývající se pásma, oříznutá Pairwise Clip na obec.',
         'Statistika: min 69 m, Q1 387 m, medián 603 m, průměr 610 m, Q3 770 m, max 1 611 m. Pásma: 74 / 156 / 160 / 77 / 2 adres. 900 m při 5 km/h ≈ 11 minut.',
         'Silnice ze ZABAGEDu v GDB jsou, síťová analýza by na ně mohla navázat.'],
    12: ['Kdyby zbýval čas: metadata (Description u tříd prvků) jsou podle Courseware povinná až od ZS 2027/28.'],
    13: [],
}

# --- odkazy na to, co je právě vidět na slidu (fráze z textu -> kam ukázat) -------------
REF = {
    2: [('542 hektarů', '542 ha vlevo nahoře', 370, 330), ('skoro čtyři tisíce parcel a 469 adres', 'čísla 3 921 a 469 vlevo', 668, 560), ('na severu ji tvoří řeka Mže', 'mapa vpravo, horní okraj obce', 1420, 340), ('Tady je výškový model z DMR 5G', 'mapa vpravo se přepne na DMR', 1277, 634), ('Výšky jsou zhruba od 314 do 402 metrů', 'věta vlevo dole a legenda mapy', 70, 888), ('Nejníž je údolí Mže a směrem na jihozápad terén stoupá', 'mapa: sever fialový, jihozápad červený', 1000, 900)],
    3: [('Z povinných zdrojů jsem použil tři', 'objeví se pět řádků tabulky', 1760, 520), ('Z katastru mám parcely, budovy a hranice parcel', 'řádek ISKN', 70, 380), ('RÚIAN jsem použil dvakrát', 'dva řádky RÚIAN', 70, 492), ('Ze ZABAGEDu jsem vzal', 'dva řádky ZABAGED', 70, 642), ('A jako další zdroj navíc jsem použil', 'řádek DIBAVOD dole, zlatě označený', 70, 760), ('Všechno je ve stejném souřadnicovém systému, v S-JTSK', 'věta pod tabulkou', 70, 925)],
    4: [('V Katastru jsou parcely, budovy a topologie', 'blok Katastr vlevo nahoře', 70, 330), ('V Administrativě hranice a adresy z RÚIANu', 'blok Administrativa uprostřed nahoře', 680, 330), ('Topografie je ZABAGED a Hydrologie jsou ty záplavy z DIBAVODu', 'blok Topografie vpravo, Hydrologie vlevo dole', 1256, 330), ('A pátý dataset, Analyzy', 'blok Analyzy dole uprostřed', 680, 670), ('Rastry a tabulky jsou přímo v kořeni geodatabáze', 'blok Kořen GDB vpravo dole', 1256, 670)],
    5: [('Katastrální mapa v SHP', 'věta nahoře', 70, 319), ('Reader načte parcely', 'krok 1: GML reader', 140, 412), ('AttributeManager si vybere a přejmenuje atributy', 'krok 2', 567, 412), ('GeometryRemover zahodí geometrii', 'krok 3', 994, 412), ('writer to zapíše jako tabulku do geodatabáze', 'krok 4: FGDB writer', 1421, 412), ('3 921 záznamů', 'zlaté 3 921 vlevo dole', 70, 760), ('přes Join Field se to spárovalo se všemi parcelami', '3 921 / 3 921 uprostřed', 548, 745), ('Na poli je pak doména', 'text vpravo dole', 1172, 800)],
    6: [('udělal jsem topologii se', 'tabulka pravidel vlevo', 70, 320), ('Tři pravidla nenašla vůbec nic', 'tři řádky s 0', 730, 385), ('Čtvrté, to o dírách, našlo jednu chybu', 'zlatě označený řádek „1 → výjimka“', 70, 450), ('vnější obvod všech parcel', 'mapa vpravo: obvod obce jako výjimka', 1100, 520)],
    7: [('v záplavě není ani jedna adresa', 'zlatá 0 vlevo nahoře', 370, 330), ('dvě malé stavby', 'číslo 2', 644, 330), ('117 metrů čtverečních', '117 m² vlevo', 644, 520), ('Voda by se rozlila hlavně do nivy Mže na severu', 'mapa: modré plochy nahoře', 1400, 420)],
    8: [('V grafu je vidět', 'graf vlevo', 70, 420), ('skoro tři čtvrtiny obce jsou úplná rovina', 'první sloupec 72,7 %', 240, 440), ('Když vezmu sklon do sedmi stupňů, je to dokonce 93 procent', 'věta pod grafem', 70, 830), ('na mapě jsou to ty červené pruhy', 'mapa vpravo, podél trati a silnic', 1277, 600)],
    9: [('orná půda je skoro 79 procent obce', 'nejdelší pruh 78,6 %, na mapě žlutá', 500, 392), ('Ostatní plocha má sice nejvíc parcel', 'druhý pruh, na mapě růžová', 420, 448), ('Lesa je jen půl procenta', 'pruh lesní pozemek 0,5 %', 380, 720)],
    10: [('Budovy stojí na 655 parcelách', '655 vlevo nahoře', 370, 330), ('jen 1,7 procenta území', '9,1 ha a 1,7 % vlevo', 644, 520), ('medián zastavění je sto procent', 'zlaté 100 % vpravo nahoře', 644, 330), ('Málo zastavěné jsou naopak dvory', 'mapa: světlejší parcely', 1277, 650)],
    11: [('kolem zastávky jsem udělal pásma po tři sta metrech', 'mapa vpravo, pásma kolem zastávky', 1277, 600), ('Nejvíc adres je mezi třemi sty a devíti sty metry', 'dva nejvyšší sloupce, 156 a 160', 340, 420), ('Polovina adres to má do zhruba 600 metrů', 'věta pod grafem: medián 603 m', 70, 820), ('83 procent do 900 metrů', 'Σ 83,2 % pod třetím sloupcem', 376, 760)],
    12: [('Geodatabáze je postavená ze čtyř zdrojů', 'řádek data', 70, 340), ('Z analýz vyšlo', 'řádky A1 až A5', 70, 560), ('dostupnost po skutečných cestách', 'kurzíva dole', 70, 943)],
}

# --- zkratky, které zazní v textu nebo jsou na slidu --------------------------------------
ZKR = {
    1: [('GIS', 'geografický informační systém'), ('ArcGIS Pro', 'GIS software od firmy Esri, ve kterém je celá práce'),
        ('FME', 'Feature Manipulation Engine, nástroj pro převod a úpravu dat (ETL)'), ('TGI', 'předmět Technologie tvorby GIS (KGM = Katedra geomatiky)')],
    2: [('ZSJ', 'základní sídelní jednotka'), ('k. ú.', 'katastrální území'), ('KN', 'katastr nemovitostí'),
        ('DMR 5G', 'digitální model reliéfu České republiky 5. generace (ČÚZK)'), ('m n. m.', 'metrů nad mořem'), ('ha', 'hektar = 10 000 m²'), ('ČSÚ', 'Český statistický úřad'), ('km²', 'kilometr čtvereční = 100 ha')],
    3: [('ISKN', 'informační systém katastru nemovitostí'), ('RÚIAN', 'registr územní identifikace, adres a nemovitostí'),
        ('SHP', 'shapefile, souborový formát vektorových dat od Esri'), ('VFR', 'výměnný formát RÚIAN (XML/GML)'),
        ('ZABAGED®', 'základní báze geografických dat České republiky'), ('LAZ', 'komprimovaný formát mračna bodů z laserového skenování'),
        ('DIBAVOD', 'digitální báze vodohospodářských dat'), ('VÚV TGM', 'Výzkumný ústav vodohospodářský T. G. Masaryka'),
        ('Q100', 'záplavové území stoleté vody'), ('S-JTSK', 'souřadnicový systém Jednotné trigonometrické sítě katastrální (EPSG:5514)'),
        ('DTM', 'digitální technická mapa, ze zadání, nepoužitá'), ('ČÚZK', 'Český úřad zeměměřický a katastrální, správce ISKN, RÚIAN i ZABAGED')],
    4: [('GDB', 'geodatabáze, zde souborová geodatabáze Esri (FGDB)'), ('Feature Dataset', 'skupina tříd prvků se stejným souřadnicovým systémem'),
        ('Feature Class', 'třída prvků, jedna vrstva (body, linie nebo polygony)'), ('RÚIAN', 'registr územní identifikace, adres a nemovitostí'),
        ('ZABAGED', 'základní báze geografických dat ČR'), ('DIBAVOD', 'digitální báze vodohospodářských dat'),
        ('KN', 'katastr nemovitostí (Parcely_KN, Budovy_KN)'), ('ZSJ', 'základní sídelní jednotka'), ('A1–A5', 'analýzy 1 až 5')],
    5: [('SHP', 'shapefile'), ('VFK', 'výměnný formát katastru nemovitostí'), ('PAR', 'blok VFK s údaji o parcelách'),
        ('RÚIAN', 'registr územní identifikace, adres a nemovitostí'), ('VFR', 'výměnný formát RÚIAN'),
        ('FME', 'Feature Manipulation Engine, ETL nástroj'), ('ETL', 'extract, transform, load: načtení, úprava a zápis dat'),
        ('GML', 'Geography Markup Language, XML formát pro prostorová data, ve kterém je VFR'),
        ('FGDB', 'file geodatabase, souborová geodatabáze Esri'), ('ID', 'identifikátor parcely (ID_2 v mapě = ID_PARCELY ve VFR)'),
        ('Join Field', 'nástroj ArcGIS, který připojí pole z tabulky podle společného klíče')],
    6: [('k. ú.', 'katastrální území'), ('DKM', 'digitální katastrální mapa'),
        ('Must Not Overlap', 'pravidlo: prvky se nesmí překrývat'), ('Must Not Have Gaps', 'pravidlo: mezi polygony nesmí být mezery'),
        ('Must Be Covered By', 'pravidlo: prvky musí ležet uvnitř prvků jiné vrstvy')],
    7: [('Q100', 'záplavové území stoleté vody, tedy povodně, která přijde průměrně jednou za 100 let'),
        ('AZ', 'aktivní zóna záplavového území, část Q100, kde voda proudí'), ('DIBAVOD', 'digitální báze vodohospodářských dat'),
        ('Pairwise Intersect', 'nástroj ArcGIS pro průnik vrstev')],
    8: [('DMR', 'digitální model reliéfu'), ('°', 'stupně sklonu, 0° = rovina'),
        ('Slope', 'nástroj, který spočítá sklon terénu z výškového rastru'), ('Reclassify', 'nástroj, který rozdělí hodnoty rastru do tříd'),
        ('Zonal Statistics', 'nástroj, který spočítá statistiku rastru (zde průměr) v každé zóně, zde parcele')],
    9: [('ha', 'hektar = 10 000 m²'), ('Pairwise Dissolve', 'nástroj ArcGIS, který sloučí prvky se stejnou hodnotou pole')],
    10: [('ha', 'hektar = 10 000 m²'), ('Tabulate Intersection', 'nástroj ArcGIS, který spočítá plochu průniku dvou vrstev pro každou zónu'),
         ('medián', 'prostřední hodnota, polovina parcel je pod ní a polovina nad ní')],
    11: [('Near', 'nástroj ArcGIS, který ke každému prvku spočítá vzdálenost k nejbližšímu prvku jiné vrstvy'),
         ('Multiple Ring Buffer', 'nástroj pro soustředná pásma vzdálenosti kolem prvku'),
         ('síťová analýza', 'výpočet vzdálenosti po silniční síti místo vzdušnou čarou (Network Analyst)')],
    12: [('Feature Dataset', 'skupina tříd prvků se stejným souřadnicovým systémem'), ('A1–A5', 'analýzy 1 až 5')],
    13: [('ČÚZK', 'Český úřad zeměměřický a katastrální'), ('ISKN', 'informační systém katastru nemovitostí'),
         ('RÚIAN', 'registr územní identifikace, adres a nemovitostí'), ('VFR', 'výměnný formát RÚIAN'),
         ('ZABAGED®', 'základní báze geografických dat ČR'), ('DMR 5G', 'digitální model reliéfu 5. generace'),
         ('VÚV TGM', 'Výzkumný ústav vodohospodářský T. G. Masaryka'), ('DIBAVOD', 'digitální báze vodohospodářských dat'),
         ('FME', 'Feature Manipulation Engine, ETL nástroj'), ('FASThesis', 'šablona FAV ZČU pro závěrečné a semestrální práce v LaTeXu')],
}

OTAZKY = [
    ('Proč jste nepoužil DTM?', 'Zadání chce aspoň dva zdroje ze čtyř, použil jsem tři (ISKN, RÚIAN, ZABAGED). Digitální technická mapa obsahuje hlavně technickou infrastrukturu a pro moje analýzy nebyla potřeba.'),
    ('Proč druh pozemku z VFR, a ne z katastru?', 'Katastrální mapa v SHP má jen geometrii a ID parcel. VFK, který je zdarma (služba stavy), obsahuje jen grafiku bez bloku PAR. VFR z RÚIAN má druh pozemku u všech 3 921 parcel a ID sedí s katastrální mapou.'),
    ('Proč FME, když jste měl ArcGIS?', 'VFR je složitější GML a FME ho načte přímo i se schématem. Postup odpovídá 8. cvičení. Převod je čtyři kroky: reader, AttributeManager, GeometryRemover, writer do FGDB.'),
    ('Jak jste zajistil, že data nepřesahují obec?', 'Všechny vektory ze ZABAGEDu a DIBAVODu jsem ořízl nástrojem Pairwise Clip podle Hranice_obce, rastr DMR nástrojem Clip Raster podle hranice a neoříznutý rastr jsem z GDB smazal. Pásma z analýzy 5 jsou taky oříznutá.'),
    ('Proč je ta jedna topologická chyba výjimka?', 'Must Not Have Gaps v ArcGIS vždy hlásí vnější obvod souboru polygonů, protože za ním nejsou další polygony. U Vochova je to hranice katastru, ne skutečná mezera.'),
    ('Proč je medián zastavění 100 %?', 'V katastru má budova zpravidla vlastní stavební parcelu (zastavěná plocha a nádvoří), jejíž hranice kopíruje obvod budovy. Takových parcel je mezi zastavěnými většina.'),
    ('Proč vzdušná vzdálenost, a ne po silnicích?', 'Je to zjednodušení, které v dokumentaci i v prezentaci uvádím. Pro síťovou analýzu by byla potřeba topologicky čistá silniční síť a Network Analyst. Skutečná trasa je obvykle o 20–30 % delší.'),
    ('Ve vrstvě je 646 stavebních objektů, na slidu 650?', '650 je stav RÚIAN k 31. 10. 2026 (VFR). Vrstva v GDB je ze SHP, který jich má 646. Rozdíl je v dokumentaci popsaný.'),
    ('Co je tabulka gdb v kořeni geodatabáze?', 'Duplikát tabulky A2_Parcely_sklon z prvního pokusu Zonal Statistics. Kvůli názvu ji ArcGIS neumí smazat ani přejmenovat, takže je v dokumentaci popsaná jako mezivýsledek.'),
    ('Kde je výstup analýz?', 'Ve Feature Datasetu Analyzy (A1–A5) a v kořeni GDB (rastry sklonu, tabulky A2 a A4). Mapy jsou v příloze A dokumentace.'),
]

# --- text ke slidům ze SCENAR.md -----------------------------------------------------------
md = open(os.path.join(ROOT, 'SCENAR.md'), encoding='utf8').read().split('\n---')[0]
head = re.search(r'Plánovaná délka \*\*(.*?)\*\*', md).group(1)
secs = re.findall(r'^## (\d+) · (.+?)\n\n\*(.+?)\*\n\n(.+?)(?=\n## |\Z)', md, flags=re.S | re.M)


def inline(t):
    t = html.escape(t.strip(), quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<mark>\1</mark>', t)
    return t


MISSING = []


def refs(htmltext, n):
    for k, (phrase, cue, x, y) in enumerate(REF.get(n, []), 1):
        ph = html.escape(phrase, quote=False)
        if ph not in htmltext:
            continue
        htmltext = htmltext.replace(ph, f'<span class="ref">{ph}</span><span class="pin" title="{html.escape(cue)}">{k}</span>', 1)
    return htmltext


def spoken(t, n=0):
    parts = [p.strip() for p in t.split('`[KLIK]`')]
    out = []
    for i, p in enumerate(parts):
        if not p:
            continue
        badge = '<span class="klik">▶ KLIK</span> ' if i > 0 else ''
        out.append(f'<p class="say">{badge}{refs(inline(p), n)}</p>')
    return ''.join(out)


rows = []
for num, title, timing, body in secs:
    n = int(num)
    title = title.replace('Druh pozemku z VFR (FME) a doména', 'Druh pozemku z RÚIAN (FME) a doména')
    t1, t2 = timing.split(' · ')
    pre = ''.join(f'<p class="note">{html.escape(x)}</p>' for x in PRED.get(n, []))
    notes = ''.join(f'<p class="note">{html.escape(x)}</p>' for x in POZN.get(n, []))
    z = ZKR.get(n, [])
    if z:
        notes = '<div class="zkr"><b>Zkratky a pojmy</b>' + ''.join(f'<p><span>{html.escape(a)}</span> {html.escape(b)}</p>' for a, b in z) + '</div>' + notes
    pins = ''.join(f'<span class="pin on" style="left:{x/19.2:.2f}%;top:{y/10.8:.2f}%">{k}</span>' for k, (_, _, x, y) in enumerate(REF.get(n, []), 1))
    rows.append(f'''<section class="row">
  <div class="tw"><img class="thumb" src="file:///tmp/scen/{n:02d}.jpg" alt="">{pins}</div>
  <div class="txt">
    <p class="meta"><span class="no">{n:02d}</span> {t1}, {t2.replace('cca', 'asi')}</p>
    <h3>{html.escape(title)}</h3>
    {pre}{spoken(body, n)}{notes}
  </div>
</section>''')

qa = ''.join(f'<div class="qa"><p class="q"><span>Otázka:</span> {html.escape(q)}</p><p class="a">{html.escape(a)}</p></div>' for q, a in OTAZKY)
links = ''.join(f'<link rel="stylesheet" href="file://{F}/{x}">' for x in [
    'instrument-serif/400.css', 'instrument-serif/400-italic.css', 'jetbrains-mono/400.css', 'jetbrains-mono/500.css',
    'crimson-pro/400.css', 'crimson-pro/400-italic.css', 'crimson-pro/600.css'])

CSS = """
@page{size:A4;margin:14mm 14mm 16mm}
*{box-sizing:border-box}
body{margin:0;font-family:'Crimson Pro',Georgia,serif;font-size:11.5pt;line-height:1.45;color:#1a1a1a;background:#f6f4ef;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover{position:relative;height:72mm;overflow:hidden;background:#f6f4ef;border-bottom:5px solid #d3a20c;padding:12mm 10mm 0}
.cover .art{position:absolute;right:-10mm;top:-6mm;width:120mm;opacity:.42;mix-blend-mode:multiply}
.cover .k{position:relative;font:italic 400 13pt 'Instrument Serif';color:#8a6700;margin:0}
.cover h1{position:relative;font:400 38pt/1 'Instrument Serif';letter-spacing:-.02em;margin:2mm 0 0}
.cover h2{position:relative;font:italic 400 20pt/1.1 'Instrument Serif';color:#8a6700;margin:1mm 0 0}
.cover .who{position:absolute;left:10mm;right:10mm;bottom:5mm;display:flex;justify-content:space-between;font:500 8.5pt 'JetBrains Mono';letter-spacing:.06em}
.legend{display:grid;grid-template-columns:repeat(6,1fr);gap:3mm;margin:6mm 0 4mm}
.legend div{border:1px solid #d8d3c8;padding:3mm;font-size:9.5pt;line-height:1.35;background:#fbfaf6}
.legend b{display:block;font:500 7.5pt 'JetBrains Mono';letter-spacing:.08em;color:#6d6c66;margin-bottom:1.5mm}
.sec-k{font:italic 400 13pt 'Instrument Serif';color:#8a6700;margin:6mm 0 0}
.sec-h{font:400 28pt/1 'Instrument Serif';letter-spacing:-.02em;margin:0 0 2mm}
.lead{color:#6d6c66;margin:0 0 3mm}
h4{font:400 15pt/1.1 'Instrument Serif';margin:5mm 0 1.5mm;padding-top:3mm;border-top:1px solid #d8d3c8}
ol{margin:0;padding-left:6mm}
li{margin:0 0 1.2mm}
code{font:400 8.5pt 'JetBrains Mono';background:#ebe7dc;padding:0 1mm}
.row{display:grid;grid-template-columns:72mm 1fr;gap:6mm;padding:5mm 0;border-top:1px solid #d8d3c8;break-inside:avoid}
.thumb{width:72mm;display:block;border:1px solid #1a1a1a}
.meta{font:400 9pt 'JetBrains Mono';color:#1a1a1a;margin:0}
.meta .no{display:inline-block;background:#fff;border:1.5px solid #d3a20c;font-weight:500;padding:0 1.5mm;margin-right:1.5mm}
h3{font:400 17pt/1.05 'Instrument Serif';letter-spacing:-.01em;margin:1mm 0 2mm}
.say{margin:0 0 2mm;font-size:12pt}
mark{background:#f7edcc;box-shadow:inset 0 -1.5px 0 #d3a20c;padding:0 .5mm;color:inherit}
.ref{border-bottom:1.2px dotted #1a1a1a}
.pin{display:inline-block;width:3.6mm;height:3.6mm;border-radius:50%;background:#1a1a1a;color:#fff;font:500 6.5pt/3.6mm 'JetBrains Mono';text-align:center;margin:0 .6mm 0 .4mm;vertical-align:1.5px}
.tw{position:relative;width:72mm;align-self:start}
.tw .pin.on{position:absolute;margin:0;transform:translate(-50%,-50%);width:3.8mm;height:3.8mm;line-height:3.8mm;background:#d3a20c;color:#1a1a1a;box-shadow:0 0 0 .5mm #fff}
.klik{display:inline-block;font:500 8pt/1.6 'JetBrains Mono';letter-spacing:.06em;color:#1a1a1a;background:#d3a20c;padding:0 1.6mm}
.note{font-style:italic;color:#6d6c66;font-size:10pt;line-height:1.4;border-left:2px solid #d8d3c8;padding-left:3mm;margin:0 0 2mm}
.zkr{border-left:2px solid #d3a20c;padding:1.5mm 0 1.5mm 3mm;margin:0 0 2.5mm;font-size:9.5pt;line-height:1.35;color:#3d3c38}
.zkr b{display:block;font:500 7.5pt 'JetBrains Mono';letter-spacing:.08em;color:#8a6700;text-transform:uppercase;margin-bottom:1mm}
.zkr p{margin:0 0 .6mm}
.zkr span{font:500 8.5pt 'JetBrains Mono';color:#1a1a1a;margin-right:1.2mm}
.qa{break-inside:avoid;margin:0 0 3.5mm}
.q{margin:0;font-weight:600}
.q span{font:500 9pt 'JetBrains Mono';color:#8a6700}
.a{margin:.5mm 0 0;border-left:2px solid #d8d3c8;padding-left:3mm}
.pb{break-before:page}
"""

page = f'''<!doctype html><html lang="cs"><meta charset="utf-8">{links}<style>{CSS}</style><body>
<div class="cover">
  <img class="art" src="file://{ROOT}/public/img/fas-art.webp" alt="">
  <p class="k">Scénář přednesu, KGM/TGI, semestrální práce, 21. 12. 2026</p>
  <h1>Analýza obce Vochov</h1>
  <h2>s využitím GIS</h2>
  <div class="who"><span>BC. OLDŘICH JAN ŠVEHLA</span><span>13 SLIDŮ, PLÁN {head}</span></div>
</div>
<div class="legend">
  <div><b>ZVÝRAZNĚNÍ</b><mark>Klíčové věty</mark>, skoro doslova.</div>
  <div><b>KLIK</b><span class="klik">▶ KLIK</span> posun o krok (šipka → nebo mezerník).</div>
  <div><b>POZNÁMKY</b><span class="note" style="border:0;padding:0">Šedá kurzíva: pro mě, nahlas se neříká.</span></div>
  <div><b>NA SLIDU</b><span class="ref">Tečkovaně</span> <span class="pin">1</span> = totéž číslo na náhledu slidu.</div>
  <div><b>ZKRATKY</b>Zlatá linka: zkratky a pojmy ze slidu a textu.</div>
  <div><b>ČAS</b>Plán od začátku, v režimu řečníka (P) běží i časovač.</div>
</div>
<p class="sec-k">Poznámky</p>
<p class="sec-h">Příprava</p>
<p class="lead">Bez živé ukázky, všechno je ve slidech. ArcGIS Pro stačí mít otevřený jen pro případné dotazy.</p>
<h4>Den předem</h4>
<ol>
<li>Prezentace: <code>https://vochov-tgi.vercel.app/</code>, <b>F</b> celá obrazovka, <b>P</b> režim řečníka (text a časovač v druhém okně).</li>
<li>Záloha bez internetu: adresa prezentace + <code>/?print</code> → Ctrl+P → Uložit jako PDF (okraje žádné, grafika pozadí zapnutá). PDF na flashku i do notebooku.</li>
<li>Zkouška nahlas se stopkami, cíl 9 minut, limit 10. Nad 9:30 zkrátit: u slidu 5 vynechat popis kroků FME, u slidu 8 větu o lesní parcele.</li>
<li>Ke stažení po ruce: odevzdaná dokumentace (PDF) a <code>559601_Vochov.gdb</code>, kdyby chtěl vyučující něco ukázat.</li>
</ol>
<h4>15 minut před</h4>
<ol>
<li>Notebook nabitý, nabíječka s sebou, režim Nerušit, zavřené ostatní aplikace.</li>
<li>HDMI: připojit, Win+P → Rozšířit. Prezentace na projektor (F), režim řečníka (P) na notebook.</li>
<li>Projít první dva kliky, ať je jisté, že šipky fungují. Pak Home zpět na titulku.</li>
<li>Bez internetu: otevřít záložní PDF a listovat v něm.</li>
</ol>
{''.join(rows)}
<div class="pb"></div>
<p class="sec-k">Příloha</p>
<p class="sec-h">Možné otázky</p>
{qa}
</body></html>'''

open('/tmp/scenar_full.html', 'w', encoding='utf8').write(page)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto('file:///tmp/scenar_full.html')
    pg.evaluate('document.fonts.ready')
    pg.wait_for_timeout(1500)
    pg.pdf(path=OUT, format='A4', print_background=True, display_header_footer=True,
           header_template='<span></span>',
           footer_template='<div style="width:100%;font:8px JetBrains Mono,monospace;color:#6d6c66;padding:0 14mm;display:flex;justify-content:space-between"><span>Scénář přednesu: Analýza obce Vochov s využitím GIS, Bc. Oldřich Jan Švehla</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
           margin={'top': '14mm', 'bottom': '16mm', 'left': '14mm', 'right': '14mm'})
    b.close()
found = set(re.findall(r'<span class="ref">(.*?)</span>', page))
miss = [p for v in REF.values() for p, *_ in v if html.escape(p, quote=False) not in found]
print('OK', OUT, len(secs), 'slidů, odkazů na slide:', sum(len(v) for v in REF.values()), 'nenalezeno:', miss)
