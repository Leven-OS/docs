# 26. Ostrůvek

Stav: **postavené 25. 12. 2026** podle části 0 (`shell/qml/Ostruvek.qml`). Umístění a podobu určil majitel, hotové ještě neviděl. Oproti návrhu má text oznámení dva řádky, jinak by se usekly rady („Zavřete soubory…“). Obrázky: [navrh.png](../navrhy/2026-12-25-ostruvek/navrh.png), [index.html](../navrhy/2026-12-25-ostruvek/index.html).
Tvrzení o našem kódu jsou z jeho čtení, ne z běhu. Čísla v závorkách [ ] vedou na zdroje dole.

## 0. Platná podoba (má přednost před zbytkem dokumentu)

Zbytek dokumentu je průzkum. Doporučoval spodní panel, majitel rozhodl jinak. Kde se níže píše o panelu, platí tohle:

| Věc | Jak |
|---|---|
| **Kolik věcí** | **vždy jen jedna, i po rozbalení** (majitel 25. 12.). Další kolečkem, prstem nebo šipkami, tečky ukážou, kolik jich je. Výška se tím nemění |
| Tvar | souvisle černý výřez srostlý s horním okrajem, dolní rohy 8 px, 30 px vysoký, šířka podle obsahu. Stejný ve světlém i tmavém vzhledu |
| Mezery | řídí se stejným nastavením jako okna a panel. Bez mezer srostlý s okrajem, s mezerami plave 8 px pod ním a má zaoblené všechny rohy. **Proužek je nalepený na okraj vždy**, i s mezerami |
| Volba „jen proužek“ v Nastavení | výřez se sám nerozbalí: průběh je jen proužek, oznámení ho na 6 s rozsvítí a text je v bočním panelu. Rozbalí ho myš opřená o okraj nebo klik. Budík se otevře vždy |
| Nic neběží | není vidět |
| Rozbalený | po kliknutí, šířka 336 px, roste dolů z téhož místa: co to je, jak je to daleko, jedno tlačítko. Bez karet uvnitř |
| Oznámení | vyjede z výřezu a nahradí karty nad hodinami. Po 6 s se zasune, pod myší zůstane, najde se v seznamu. Víc najednou jde po sobě, z jedné aplikace se sloučí |
| Přednost | budík, oznámení, přenosy a instalace, minutka (v poslední minutě dopředu) |
| Zvětšené okno nebo okno u horního kraje uprostřed | proužek 120 × 5 px jen s průběhem. Klik pod ním patří oknu. Roztáhne se, až když se myš opře o horní okraj asi na 300 ms, aby ho neotevřela cesta ke kartám |
| Celá obrazovka | nic, jen budík |
| Budík | ukazuje se ve výřezu, dnešní vlastní okénko zanikne |
| Tažení okna nahoru | výřez se zasune a uvolní místo liště rozvržení |
| Víc obrazovek | na té, kde se pracuje |
| Hudba | ne, zůstává v bočním panelu |

Technicky vlastní okno ve vrstvě nad okny, bez vyhrazeného místa. Vznikne s první činností a po poslední zmizí. Myš přijímá jen plocha výřezu.
**Ověřit navíc:** že se horní okraj netluče s klikem na lištu zvětšeného okna a s kartami Firefoxu, a jak od KWin levně poznat zvětšené okno pod výřezem.
Etapy a pravidla obsahu (části 4 až 7) platí dál, kromě „+2“ a seznamu řádků. Otázky 1 a 2 v části 10 jsou vyřešené.

## 1. Závěr

- **Dělat ano, ale ne jako kopii z iPhonu.** Užitečná je jedna věc: samo se ukáže, že počítač na něčem pracuje, jak je daleko a jak to zastavit.
- Když nic neběží, není vidět nic. Není to okno, hodiny ani ozdoba.
- Oznámení se ukazují ve stejném sloupci nad panelem jako jeho podrobnosti. Zprávy se do ostrůvku nemačkají.
- Dnes by měl skoro prázdno: průběh hlásí jen náš Obchod. **Nejdřív zdroje, potom krása.**

### Jaký problém řeší
Apple vyplnil místo, které zbylo kolem menšího výřezu pro kameru [1]. My výřez nemáme, tenhle důvod pro nás neplatí. Platí jiný:

| Dnes | Co to znamená pro mámu |
|---|---|
| Telefon posílá fotky, karta přijde až po uložení | neví, jestli se něco děje, a pošle je znovu |
| Kopírování v Souborech je vidět jen v jejich okně | okno zavře nebo schová a neví, jestli smí vytáhnout flashku |
| Záloha běží bez okna | vypne počítač uprostřed |
| Obchod ukazuje proužek na ikoně | neví, co znamená, a zastavit to odtud nejde |
| Minutka je vidět jen v Hodinách | musí si je znovu otevřít |

**Poctivě proti:** Windows si vystačí s proužkem na ikoně [2] a kdo nic nestahuje, ostrůvek neuvidí celý den. To je správně. Kdyby se měl plnit, „aby tam něco bylo“, je lepší ho nedělat.

## 2. Jak to řeší ostatní

| Kdo | Jak | Co si bereme |
|---|---|---|
| Apple, iPhone [3] | podoby malá, nejmenší a rozbalená; činnost má začátek a konec, nejvýš 8 hodin; žádná reklama ani citlivé údaje; po skončení hned zmizí | jen věci se začátkem a koncem, nejvýš jedno hlavní tlačítko |
| Apple, Mac [4] | v liště nahoře, i na monitoru bez výřezu; když není místo, zbude značka; klik ukáže víc; jde skrýt | **na počítači to Apple dal do lišty, ne do plovoucí bubliny** |
| Android 16 [5] | jen probíhající, vyvolané člověkem a spěchající. Výslovně ne zprávy, reklama, budoucí události ani zkratky do aplikací. V liště znak a krátký text | pravidlo, co dovnitř nesmí |
| Samsung Now Bar [6] | karty na zámku, začínal asi s 20 podporovanými aplikacemi | bez zdrojů je to prázdné |
| Xiaomi [7] | shrnutí a rozbalení; samo se rozbalí na 5 s, přednost má novější | samo rozbalování nechceme, ruší |
| HarmonyOS [8] | v liště a jako karta; schová se, když je otevřená stránka té činnosti | neukazovat, co má člověk před sebou |
| Windows 11 [2][9][10] | proužek na ikoně, vlastní ostrůvek jsem nenašel. Notchify leží nahoře a zakrývá okna; doplněk Live Update používá jedno místo přímo v liště | jedno místo v liště funguje i bez výřezu |
| ChromeOS [11] | tlačítko přehrávání v liště, jen když něco hraje | totéž už máme |
| GNOME, KDE [12][13] | v GNOME jen cizí rozšíření, hlavně hudba. KDE: průběh v oznámeních a na ikoně, úspěch neohlašovat, pokud práce netrvala dlouho | krátké věci neukazovat |

**Mac s výřezem:** boring.notch, NotchNook a Alcove z něj dělají hudbu, kalendář a poličku na soubory [14][15]. To jsou zkratky, ne probíhající činnosti, a my na ně máme boční panel.

**Kritika.** Vlnky hudby ruší při čtení a nejde to vypnout [16]. Po roce na ostrůvek autor zapomněl, užitečná mu zbyla hudba a minutka; ve čtenářské anketě (680 hlasů, nejde o průzkum) ho 54 % označilo za trik a 19 % používá pořád [17]. Ponaučení: nic se nehýbe jen pro oživení, každou činnost jde skrýt a hodnotu určují zdroje.

## 3. Kde má být

| | A. Nahoře uprostřed | **B. V panelu, vlevo od stavu** | C. Plovoucí nad hodinami |
|---|---|---|---|
| Výhody | nejvíc vidět, dojem z iPhonu, přál si ho majitel | nic nezakrývá; navazuje na dnešní tlačítko přehrávače; žádné další okno | blízko hodin a oznámení |
| Nevýhody | **u zvětšeného okna zakryje karty prohlížeče a lištu**; vlastní pruh by vzal výšku všem oknům | méně nápadné; bere šířku ikonám | trvale leží přes obsah, tluče se s oznámeními |
| Střet | nahoře už je budík a lišta rozvržení při tažení okna | u doku se při objevení posune střed | karta oznámení je na stejném místě |

**Doporučení průzkumu: B. Majitel rozhodl A.** Máma se dívá dolů na hodiny a ikony. Nahoře by ostrůvek překážel přesně tam, kde se přepínají karty a zavírají okna. Umístění podle situace (nahoře, jen když je místo) zamítám: věc, která mění místo, se nedá naučit.

| Situace | Chování u B |
|---|---|
| Celá obrazovka, hra, prezentace | okno přes celou obrazovku leží v KWin nad panelem [18], ostrůvek je tedy zakrytý. Práce běží dál, výsledek jde do seznamu |
| Sdílení obrazovky | zůstane znak a průběh, jména se skryjí. Potřebuje zjistit sdílení, viz část 8 |
| Víc monitorů | malá podoba v každém panelu jako hodiny, rozbalí se tam, kde člověk klikl |
| Zvětšená okna a okna u horního kraje | žádný střet |
| Panel užší než 1200 px (i 1366×768 při 160 %) | jen znak a číslo. Stejnou hranici už má přehrávač |
| Dok | vždy úzká podoba, aby se střed posunul co nejméně |
| Skrývaný panel | sám nevyjede. Hotovo a chyba přijdou jako oznámení |

**Zaoblení.** V panelu žádná pilulka nevzniká, tlačítko je stejné jako sousední a rozbalená karta má 8 px. **Výjimka není potřeba.** Kdyby majitel zvolil A, zůstal bych také u 8 px: pilulka je tvar výřezu, který nemáme.

## 4. Co v něm má být

Seřazeno podle užitečnosti pro mámu.

| # | Činnost | Odkud údaje | Stav | Chybí |
|---|---|---|---|---|
| 1 | **Fotky a soubory z telefonu** | služba `zarizeni` | hotová jen karta po uložení (`prijem`) | průběh a zrušení v Zima Connect (R3 v [25](25-zima-connect-zapojeni.md)) |
| 2 | **Kopírování a rozbalování**, hlavně na flashku | Soubory (`prace`) | průběh i zrušení jen v okně | ohlásit ven |
| 3 | **Stahování z prohlížeče** | prohlížeč | **u Firefoxu nic**, viz část 6 | největší mezera |
| 4 | **Instalace z Obchodu** | služba Obchodu | hotové, i zrušení | jen kreslit. Samočinné aktualizace neukazovat |
| 5 | **Minutka** | `Zvoneni` | hotová, zná čas konce | předat čas a zrušení. Budík ne, dokud nezvoní |
| 6 | **Záloha** | `Zalohy`, umí zastavit | běží | podíl; ukázat jen spuštěnou ručně nebo když člověk vytahuje disk či vypíná |
| 7 | **Nahrávání obrazovky** | naše aplikace Snímek | video zatím neumí | až s funkcí: čas a Zastavit |
| 8 | Tisk | tisková služba CUPS | průběh nemáme | jen chyba („Došel papír“), a to jako oznámení |

**Nedávat:**

| Co | Proč a kam patří |
|---|---|
| **Hudba** | má tlačítko a Přehrávač v bočním panelu, to si majitel přál. Vedle ostrůvku se jen zúží na obal |
| **Mikrofon, kamera, sdílení** | znak v panelu musí být vidět vždycky, nesmí soutěžit o místo |
| Hovor | cizí programy ho nehlásí jednotně, hádat z mikrofonu by lhalo |
| Zvonící budík | má vlastní okénko nad vším, nejde přehlédnout |
| Hlasitost a jas | odpověď na klávesu, ne činnost. Patří jim krátký ukazatel, i přes film. V shellu jsem žádný nenašel, návrh do plánu |
| Baterie sluchátek | jen slabá, jako oznámení. Jinak Rychlé nastavení |
| Připomenutí, zprávy | oznámení. Android to zakazuje výslovně [5] |
| Schránka | Odkladiště |
| Počasí, zprávy ze světa, vytížení počítače | ozdoba, nic neprobíhá |

## 5. Pravidla

**Co smí dovnitř.** Všechny tři podmínky: má začátek a konec, spustil to člověk (nebo by mu uškodilo, kdyby to nevěděl), a dá se s tím něco udělat nebo na to čekat.

### Podoby
| Podoba | Kdy | Co ukazuje |
|---|---|---|
| Nic | nic neběží, nebo to trvá méně než 2 s | nezabírá místo |
| Malá | běží | znak, název, průběh a procenta; bez známého konce jen slovo „Připravuje se“, žádné kolečko dokola |
| Malá úzká | málo místa, dok | znak a číslo |
| Hotovo | skončilo a není co dál udělat | fajfka a slovo na 6 s |
| Rozbalená | jen po kliknutí, nikdy sama | řádek pro každou činnost: co, odkud, kolik zbývá, jedno tlačítko |

### Souběh a přednost
1. Nahrávání obrazovky, 2. přenosy a instalace, 3. minutka. **V poslední minutě jde minutka dopředu.** Ve stejné skupině drží místo ta, která začala dřív, ať se text pod rukou nestřídá.
- Dvě činnosti: první s textem, druhá jako znak. Tři a víc: „+2“. Rozbalená ukáže všechny, přes čtyři se posouvá.
- Pořadí určujeme my podle druhu. Aplikace si o přednost říct nemůže.

### Jak dlouho
- Úspěch: 6 s a pryč. Když je co dál (Ukázat ve složce), přijde místo toho dnešní karta. **Nikdy obojí.**
- Chyba nezmizí sama: zůstane jako oznámení s vysvětlením.
- Program, který spadl, zmizí hned. Průběh, který se 5 minut nehnul, řekne „Čeká“.
- Pravý klik: Skrýt tuhle činnost. Práce běží dál.

### Vztah k ostatním místům
| Místo | Co ukazuje |
|---|---|
| Ostrůvek | co **právě běží** |
| Karta nad panelem | co **se stalo** a čeká na člověka |
| Seznam v bočním panelu | co **už proběhlo**. Běžící práce z něj zmizí, dnes tam jsou |
| Proužek na ikoně aplikace | po zavedení ostrůvku zmizí u všeho, co ostrůvek ukazuje |
| Ikony v panelu | trvalý stav: síť, zvuk, mikrofon, kamera, flashka |

Karty oznámení a rozbalený ostrůvek mají stejnou šířku, místo i pohyb. Karta nepřekryje rozbalený ostrůvek, počká nad ním. Tím se plní přání, aby oznámení převzal ostrůvek: je to jedno místo s jedním vzhledem. Text zprávy by se do úzkého tlačítka nevešel a běžící práci by odsunul.

### Zvláštní stavy
- **Nerušit:** malá podoba zůstává, je tichá a člověk si práci spustil sám. Karta po dokončení se neukáže.
- **Zámek:** přenos ani jména se neukazují. Hudba a zvonění tam už jsou.
- **Soukromí:** z přijatého textu nikdy obsah. Název souboru jen v rozbalené podobě, v malé „12 fotek“. Do záznamů nic.
- **Klávesnice:** panel dnes klávesnici nepřijímá, proto zkratka (návrh Super+B, kolize neověřená). Šipky mezi řádky, Tab na tlačítko, Esc zavře a vrátí psaní do okna.
- **Čtečka:** ohlásí začátek, konec a chybu, ne každé procento. Stav vždy i slovem, ne jen barvou.
- **Omezit pohyb:** objeví se prolnutím za 80 ms, šířka se nemění plynule.
- **Pád:** ostrůvek je část shellu. Práce patří jiným programům a běží dál, po návratu se znovu ohlásí (část 6).

## 6. Technicky

**Vrstva.** Malá podoba je další `Tlacitko` v `Panel.qml`, první ve skupině vpravo, takže se nic napravo od ní neposune. Rozbalená je okno ve vrstvě jako Rychlé nastavení (`Okno.Rychle`, `Plocha`), vytvoří se až při kliknutí a po zavření se uvolní. Řádek patří jednou do `vzhled/komponenty/`, průběh kreslí stávající `Ukazatel`.

**Jeden seznam činností** v C++ (`Cinnosti`): druh, název, odkud, podíl nebo čas konce, tlačítko, citlivé. Plní ho překladače jednotlivých zdrojů, vzhled zná jen seznam. Nové veřejné rozhraní nezakládáme.

| Standard | Co umí | Použití |
|---|---|---|
| `org.kde.JobViewServer` | název, procenta, velikost, rychlost, zrušení [19] | **hlavní cesta**, i pro naše Soubory a telefon. Programy KDE bez úprav |
| `LauncherEntry` | jen aplikace a podíl, bez textu a zrušení | záloha: „Telegram, 40 %“. `Prubehy` hotové |
| Oznámení freedesktop [20] a portál [21] | v dokumentaci jsem průběh nenašel; portál zná druh „probíhající hovor“ | zprávy a výsledky, ne průběh |
| MPRIS, StatusNotifier | hudba, ikony na pozadí | beze změny, mimo ostrůvek |

**Zjištění, která mění dřívější předpoklady:**
1. **Firefox svůj průběh nehlásí tak, jak píšeme v [16](16-obchod.md) a ve `fronta.cpp`.** Podle zdrojového kódu ho na Linuxu zapisuje jen do vlastnosti okna pro X11 [22], na Waylandu tedy zřejmě nic. Je to výchozí prohlížeč. Cesty: požádat Mozillu o doplnění; do té doby hlídat rozdělané soubory ve Stažených a ukázat jen „Stahuje se“ bez procent. Doplněk KDE do prohlížeče neověřen.
2. **Server pro průběhy zřejmě už běží.** Dokument 16 říká, že zatím nesmí, protože Dolphin by přestal ukazovat vlastní okna. `OznameniShellu.qml` ale má `showJobs: true` a knihovna KDE tím server přihlásí [23]. Ověřit jako první věc: buď už průběhy chodí do seznamu, nebo se někde ztrácejí.
3. Po návratu serveru se práce z KDE přihlásí znovu samy [24]. Minutka se načte ze souboru. `LauncherEntry` se ozve až s další změnou.

**Paměť a výkon.** Cíle, ne měření:

| | Cíl | Zastavit se |
|---|---|---|
| V klidu | nejvýš 1 MB navíc, žádné buzení | přes 3 MB |
| Rozbalený | nejvýš 8 MB, po zavření zpět | přes 15 MB nebo se nevrátí |
| Překreslení při práci | nejvýš 4× za vteřinu, jen při změně celého procenta | víc |
| Minutka | jednou za minutu, poslední minutu po vteřině | jinak |

Relace má 434 z 500 MB, rezerva patří hlavně jiným věcem.

**Pohyb.** Malá se rozšíří za 200 ms, rozbalená vyroste od panelu za 240 ms, existujícími křivkami. Průběh se jen posouvá. Nic nepulzuje ani neodskakuje.

**Rizika**
| Riziko | Obrana |
|---|---|
| **Málo zdrojů, prázdná ozdoba** (hlavní) | etapa 1 až po zdrojích 2 a 4; bez nich nestavět |
| Program zahltí panel zprávami | sloučení na 4× za vteřinu, nejvýš 20 činností, jedna aplikace nejvýš 3 řádky |
| Program se vydává za jiný nebo pošle dlouhý text | jméno a ikona z nainstalované aplikace, text bez formátování a zkrácený |
| Zrušit nezabere | tlačítko jen u toho, kdo zrušení umí; do 5 s bez odpovědi to řekne |
| Ostrůvek vytlačí ikony | nejdřív úzká podoba, teprve pak se zmenšují ikony |
| Pád panelu kvůli cizím datům | překladače v C++ s testy na poškozené zprávy |

## 7. Etapy

| # | Co | Hotovo, když |
|---|---|---|
| **O0** | Ověření z části 8 | každý bod má odpověď zapsanou zde |
| **O1** | Seznam činností; zdroje Obchod a Soubory; malá a rozbalená podoba | scénář `ostruvek`: kopírování 2 GB jde sledovat i zrušit se zavřeným oknem Souborů; pod 2 s se neukáže nic; po zabití shellu se vrátí; meze paměti drží |
| **O2** | Minutka, ruční záloha, souběh a „+2“ | tři činnosti naráz mají správné pořadí; za hodinu minutky nejvýš 120 překreslení |
| **O3** | Telefon (po R3) a prohlížeč | 100 fotek má jeden řádek; zrušení do 1 s; stahování z Firefoxu je vidět aspoň slovem |
| **O4** | Společný sloupec s oznámeními, úklid proužků a seznamu | žádná věc není na dvou místech; dřívější zkoušky oznámení projdou |
| O5 | Nahrávání obrazovky | až bude funkce ve Snímku |

Každá etapa: tmavý a světlý, 1366×768 při 160 %, 4K, dok, 150 % písma, klávesnice, scénář `pamet`. **Po O1 zkouška s mámou:** pozná bez rady, že se kopíruje, a zastaví to. Když ne, nepokračovat a změnit návrh.

## 8. Co ověřit, než se začne

1. Drží shell opravdu server průběhů, a co pak dělá Dolphin a Archivy?
2. Co hlásí Firefox a Chrome z Flathubu na Waylandu a pustí je jejich ohrada ke sběrnici?
3. Jde od KWin zjistit, že se sdílí obrazovka? Samočinné Nerušit při filmu a sdílení slibuje [02](02-chovani.md), v shellu jsem ho nenašel.
4. Jak moc skáče dok, když se tlačítko objeví?
5. Skutečná paměť malé a rozbalené podoby.

## 9. Oponentura

| Pohled | Námitka | Výsledek |
|---|---|---|
| **Stabilita** | další věc v panelu, kterou může shodit cizí program | žádný nový proces ani rozhraní, meze na počet a četnost. Riziko zůstává malé, ne nulové |
| | zrušení zálohy nebo kopírování omylem | tlačítko až po rozbalení. Kopírování nechá hotové soubory a řekne to |
| **Srozumitelnost** | máma si malého tlačítka nevšimne | práce kvůli tomu neutrpí, výsledek dostane kartou. Rozhodne zkouška po O1 |
| | „+2“ nic neříká | přijato jen pro vzácný případ tří prací, klik ukáže všechno |
| | slovo „ostrůvek“ | v systému se nikde neobjeví, čtečka řekne „Probíhá“ |
| **Rychlost, paměť** | stačil by proužek na ikoně | nestačí: záloha, telefon ani minutka okno nemají a proužek nejde zrušit |
| **Krása** | v panelu to není „wow“ jako na iPhonu | ano. Kouzlo je v plynulém rozšíření a v tom, že nic nepřekáží. Majitel chtěl profesionální, ne dětské |
| | panel se zaplní: ostrůvek, hudba, ikony | nejdelší stav je na snímku malé obrazovky a vejde se. S mnoha připnutými aplikacemi neověřeno |
| **Možnosti** | někdo ho bude chtít nahoře | nenabízet. Dvě umístění jsou dvojí zkoušení a střet s budíkem |

### Kontrola proti ROZHODNUTI.md

| Rozhodnutí | Návrh |
|---|---|
| Běžní lidé; stabilita a srozumitelnost první | ✔ v klidu nic, texty slovy |
| Matné, žádný „liquid glass“, průhlednost u panelu | ✔ barvy `panel` a `vrstva` |
| Profesionální, ne dětské; `panel-roste` zamítnut | ✔ panel se nemění, roste jen šířka tlačítka |
| Bez přebytečných věcí | ✔ sedm věcí vyřazeno |
| Boční panel má tři části, hudba a kalendář patří tam (**neměnit**) | ✔ ostrůvek hudbu neovládá |
| Rychlé nastavení jen připojení, režimy, jas, zvuk | ✔ nesahá na ně |
| Panel má jednolitý podklad, bloky působily trhaně | ✔ malá podoba nemá vlastní podklad; zelená je jen otevřená, jako u ostatních tlačítek |
| S mezerami i bez, dok, skrývání | ✔ část 3 |
| Vyskakovací plochy mají mezeru od krajů | ✔ 8 px |
| Lišta rozvržení nahoře při tažení | ✔ B se s ní nepotká, A ano |
| Ploché prvky, bez rámečků a přechodů; jediné zaoblení 8 px | ✔ bez výjimky. Linku 1 px má jen rozbalená vrstva, jak je schváleno pro vrstvy |
| Písmo Sora, systémová barva jen u zapnutého a hlavního | ✔ navíc jen výplň průběhu, jako u posuvníku |
| Okolí se neztmavuje, plochy rostou od tlačítka | ✔ |
| Jedna knihovna prvků | ✔ řádek jednou, průběh hotový |
| Menu jako Windows 11 | netýká se |
| Shell nad KWin, běžné linuxové standardy | ✔ KWin beze změn |
| Paměť 500 MB, nic zbytečně na pozadí | ✔ jako cíl, měří O1 |
| Obchod: „průběh později v ostrůvku **nahoře na obrazovce**“ | **✘ mění se místo, otázka 1** |
| Oznámení převezme ostrůvek, karty jsou dočasné | **◐ jedno místo a vzhled, ale karty zůstanou, otázka 2** |
| Cizí soubor se potvrzuje oknem | ✔ ostrůvek nic nepotvrzuje |
| Aplikace, ikony, tapety, přihlášení, základ systému, instalace, zálohy | netýká se |

## 10. Otázky pro majitele

1. **Smí být ostrůvek dole v panelu místo nahoře?** Doporučuji ano. Nahoře by zakrýval karty prohlížeče a lišty oken.
2. **Stačí, když oznámení a ostrůvek sdílejí místo a vzhled, a zprávy zůstanou kartami?** Doporučuji ano. Zpráva se do malého tlačítka nevejde.
3. **Smí zmizet proužek na ikoně aplikace, když totéž ukazuje ostrůvek?** Doporučuji ano, jinak je jedna věc na dvou místech.

## Zdroje
Čteno 25. 12. 2026. Bez poznámky = stránka nebo zdrojový kód přečtený přímo (část přes strojový výtah).

[1] https://www.macrumors.com/2022/10/02/iphone-14-pro-dynamic-island-interview/ · [2] https://learn.microsoft.com/windows/win32/api/shobjidl_core/nf-shobjidl_core-itaskbarlist3-setprogressvalue (jen z výsledků hledání)
[3] https://developer.apple.com/design/human-interface-guidelines/live-activities · [4] https://support.apple.com/en-my/120684 · [5] https://developer.android.com/develop/ui/views/notifications/live-update
[6] https://www.androidauthority.com/samsung-now-bar-double-apps-3580334/ · [7] https://help.aliyun.com/en/document_detail/3037956.html (popis od Alibaba Cloud, ne od Xiaomi)
[8] https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/liveview-create-locally (**neověřeno**, jen z výsledků hledání) · [9] https://www.windowscentral.com/software-apps/want-your-pc-to-be-a-bit-more-like-a-mac-the-dynamic-island-for-windows-just-got-a-big-update
[10] https://github.com/ramensoftware/windhawk-mods/blob/main/mods/live-update-for-windows-widget.wh.cpp (popis autora) · [11] https://www.howtogeek.com/727394/how-to-pin-media-player-controls-to-a-chromebooks-bottom-shelf/
[12] https://extensions.gnome.org/extension/11268/dynamic-island/ · [13] https://develop.kde.org/hig/status_changes/ · [14] https://github.com/TheBoredTeam/boring.notch
[15] https://macsources.com/notchnook-mac-app-review/ (NotchNook a Alcove **neověřeno**, jen z výsledků hledání) · [16] https://bgr.com/tech/apples-dynamic-island-is-intrusive-and-im-still-not-a-fan (2022)
[17] https://www.androidauthority.com/apple-iphone-dynamic-island-failure-3355250/ (2023) · [18] KWin 6.6, `src/window.cpp`, `src/layershellv1window.cpp`, `src/effect/globals.h`: https://github.com/KDE/kwin/tree/Plasma/6.6/src
[19] https://github.com/KDE/plasma-workspace/blob/master/libnotificationmanager/job.h · [20] https://specifications.freedesktop.org/notification/latest/ · [21] https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Notification.html
[22] https://github.com/mozilla-firefox/firefox/blob/main/widget/gtk/nsWindowX11.cpp a `browser/components/downloads/DownloadsTaskbar.sys.mjs` (vývojová větev, přes vyhledávání v kódu)
[23] `libnotificationmanager/notifications.cpp` a `jobsmodel_p.cpp`: https://github.com/KDE/plasma-workspace/tree/Plasma/6.6/libnotificationmanager · [24] https://github.com/KDE/kjobwidgets/blob/master/src/kuiserverv2jobtracker.cpp
