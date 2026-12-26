# 2. Chování prostředí

Každá věta je zadání pro vývoj i test. **P1** = první použitelná verze, **P2** = krátce po ní, **P3** = později.

## Obrazovka v klidu

Dole panel: menu, připnuté a běžící aplikace, mezera, Odkladiště, stav, hodiny, úzký pruh „Zobrazit plochu“. Na ploše vlevo zástupci, vpravo widgety. Nic dalšího.

## Panel (P1)

- Vždy dole, na každém monitoru (viz [3](03-vice-prostredi.md)). Tvar: přes celou šířku nebo dok. Velikost 40 až 64 px.
- **Automaticky skrývat** (výchozí vypnuto): okna sahají až dolů, panel vyjede přes ně po najetí na spodní kraj a schová se 0,6 s po odjetí. S otevřeným menu nebo rychlým nastavením zůstává. Svislý panel v první verzi není.
- **Aplikace:** jedna ikona na aplikaci. Klik spustí, ukáže, u aktivní minimalizuje. U více oken klik otevře náhledy.
- Pod ikonou tečka = běží, čárka = aktivní. Pravý klik: poslední soubory, Připnout, Zavřít.
- Popisky vedle ikon jdou zapnout. Kdo přichází z Cinnamonu, je zná, výchozí stav ale rozhodne test s lidmi.
- Plný panel: ikony se zmenší jednou, další jdou do „Další“. Nikdy druhá řada.
- Pravý klik do prázdna: Nastavení panelu, Správce úloh. Panel nejde omylem smazat, odtrhnout ani přesunout, úpravy jsou jen v režimu úprav.
- **Ikony cizích aplikací** (Discord, Steam): schované pod šipkou, vytáhnout ven je může uživatel.

## Hlavní menu (P1)

- Otevře klávesa Super nebo klik vlevo dole. Psaní rovnou hledá. Jeden povrch, který se posouvá, bez sloupců a barevných pásů.
- Shora: hledání, dvě řady připnutých aplikací (12), kategorie Vše, Internet, Kancelář, Média, Hry, Nástroje, pět nejčastěji používaných (jdou vypnout, počítá se jen v tomhle počítači) a seznam podle abecedy s nadpisy písmen.
- Klik na nadpis písmene otevře mřížku celé české abecedy, písmena bez aplikací jsou zašedlá. Výběr na písmeno skočí.
- Víc než 12 připnutých: další řady se neukážou, dokud je člověk nerozbalí.
- Dole stojí na místě: účet, Nastavení, Zamknout, Vypnout.
- Nikdy v něm nejsou reklamy, doporučený obsah, poslední soubory ani aplikace, které si člověk nenainstaloval.
- **Hledání** najde aplikaci, nastavení, soubor. Aplikace je vždy první. Rozumí bez háčků („posta“ → Pošta), běžným jménům („Word“ → textový editor) a jednomu překlepu. První výsledek do 50 ms, soubory se doplní bez přeskakování řádků.
  Soubory podle názvu, pod nimi dokumenty podle obsahu (jde vypnout v Soukromí), z domovské složky, bez skrytých. Příklad nebo převod jednotek ukáže výsledek, Enter ho zkopíruje. Nalezený soubor se jen otevře, nikdy nespustí. Volba z Nastavení se otevře přímo na svém místě; aplikace Nastavení se nabídne, jen když sedí její jméno. Od dvou písmen, do té doby jen aplikace.
- Nehledá na internetu. Nabídne jen „Hledat na webu“ jako poslední řádek.
- Pravý klik: Přidat do oblíbených, Připnout na panel, Přidat na plochu, Odinstalovat. Přetažením na plochu vznikne zástupce.
- Vypnout ukáže: Vypnout, Restartovat, Uspat, Odhlásit se. Otevřená neuložená práce dostane šanci na uložení.

## Okna (P1)

- Vpravo tři tlačítka: Skrýt, Zvětšit (Zmenšit) a Zavřít. Zavřít zčervená až při najetí. Pravý klik na Zvětšit nebo Super+Z otevře nabídku Rozvržení.
- **Lišta rozvržení:** při tažení okna vykoukne nahoře uprostřed, u horního kraje se rozbalí na šest rozvržení. Puštění nad místem okno umístí a zbytek doplní stejně jako nabídka. Jde vypnout, stejně jako přichytávání ke krajům.
- **Rozvržení** nabídne celou obrazovku, poloviny, dvě třetiny a třetinu, třetiny, polovinu a dvě čtvrtiny, čtvrtiny. Výběr místa okno umístí a do zbytku doplní naposledy použitá viditelná okna, skrytá nechá skrytá. Pod mřížkou jsou „Skrýt na panel“ a u přichyceného okna „Volné okno“. Hranici mezi okny jde táhnout.
- Mezery kolem zvětšených a přichycených oken řídí režim „S mezerami“ nebo „Bez mezer“, viz [1](01-design-system.md).
- Dvojklik na titulek maximalizuje. Přetažení k okraji přichytí na polovinu, do rohu na čtvrtinu, nahoru na celou obrazovku. Před puštěním je vidět, kam okno padne.
- Dvě přichycená okna mají společnou hranici, tažením se mění obě.
- První okno se otevře uprostřed, další o kousek níž a vpravo od posledního, a nikdy nepřekryje titulek jiného okna celý, pokud je na obrazovce místo. Dialog se drží svého okna.
- Okno, které chce pozornost, nebere fokus. Jeho ikona dostane tečku v akcentu.
- Nereagující aplikace: po 5 s „Aplikace neodpovídá. Počkat / Ukončit“.
- Samočinné dlaždicové rozmisťování všech oken není. Vlastní rozvržení půjde uložit v P3.

## Boční panel (P1)

- Jeden panel přes celou výšku nad spodním panelem, který nikdy nezakrývá. Od krajů a panelu má vždy mezeru. Okna nepřesouvá.
- Nahoře se přepínají tři samostatné části. Nic se mezi nimi neopakuje:
  - **Kalendář:** hodiny, měsíc, nejbližší událost a pod nimi oznámení.
  - **Přehrávač:** obal, ovládání, hlasitost, výstup zvuku, další skladby v pořadí, pokud je aplikace nabízí.
  - **Odkladiště:** odložené soubory a zkopírované texty.
- Každá část má ve spodním panelu vlastní tlačítko, které ji otevře rovnou. Druhý klik, Escape nebo klik na plochu panel zavře.
- Tlačítko přehrávače je ve spodním panelu, jen když něco hraje.
- Soubor jde přetáhnout na tlačítko Odkladiště: panel se otevře na něm.
- **Rychlé nastavení** (síť, Bluetooth, zvuk, jas) je samostatná malá karta u svých ikon. Otevřené je vždy jen jedno z obou.

## Přepínání a zkratky (P1)

| Zkratka | Co udělá |
|---|---|
| Super | menu |
| Alt+Tab, Alt+Shift+Tab | přepnout okno, s velkými náhledy |
| Super+Tab | přehled všech oken a ploch |
| Super+Z / Super+N | rozvržení okna / boční panel |
| Super+D | zobrazit plochu, podruhé vrátit |
| Super+šipky | přichytit, maximalizovat, minimalizovat |
| Super+E / Super+I / Super+L | Soubory / Nastavení / zamknout |
| Super+V | Odkladiště a historie schránky |
| Super+A / Super+N | rychlé nastavení / oznámení |
| Super+1 až 9 | aplikace na panelu podle pořadí |
| Ctrl+Alt+šipky | sousední plocha |
| Print, Shift+Print, Alt+Print | snímek celé obrazovky, výběru, aktivního okna |
| Ctrl+Shift+Esc | Správce úloh |

Zkratky jdou změnit. Kolizi Nastavení pojmenuje a nabídne výměnu.

## Rychlé nastavení (P1)

- Klik na stav vpravo. Velké přepínače s názvem i stavem: Wi-Fi, Bluetooth, Nerušit, Noční režim, Tmavý motiv, Režim Letadlo. Posuvníky: hlasitost, jas. Dole baterie a cesta do Nastavení.
- Klik na přepínač přepíná, šipka vedle otevře seznam sítí nebo zařízení na místě. Klik na posuvník zvuku ukáže výběr reproduktorů.
- Chybějící hardware se nezobrazí (stolní PC nemá baterii ani jas, pokud ho monitor neumí).

- Hotové zatím: Wi-Fi, Bluetooth (jen když jsou), Tmavý motiv, Noční režim, Mezery oken, Skrývat panel, hlasitost, ztlumení, výběr zvukového výstupu, baterie, cesta do Nastavení. Seznam sítí a jas zatím ne.
- Kolečko nad ikonou stavu a klávesy na klávesnici mění hlasitost po 5 %.

## Oznámení (P1)

- Objeví se vpravo dole nad panelem. Zmizí po 6 s, s ukazatelem nad sebou čeká. Naléhavé čeká na člověka.
- Najednou nejvýš tři, ostatní jdou rovnou do seznamu. Skupiny podle aplikace.
- Každé má „Vypnout oznámení z této aplikace“ na dva kliky.
- Celá obrazovka (film, hra, prezentace) a sdílení obrazovky zapíná Nerušit samo.
- Seznam otevřou hodiny, společně s kalendářem.
- Systém sám neposílá reklamy, tipy ani „Víte, že“.

## Plocha a widgety (P1)

- Zástupci v mřížce, přesun i mezi monitory, víc najednou výběrem. Plocha ukazuje složku Plocha, žádná druhá pravda.
- Ikona se nikdy neztratí: při menším rozlišení se přeskládají a po návratu se vrátí na svá místa.
- Pravý klik: Nový, Vložit, Přidat widget, Změnit tapetu, Uspořádat.
- Widgety P1: Hodiny, Počasí, Poznámka, Kalendář. P2: Přehrávač, Baterie zařízení, Fotka. Velikosti pevné: malý 168×168, široký 352×168, velký 352×352 (mezera 16).
- Hotové zatím: ikony (výběr rámečkem, přesun po mřížce, přejmenování F2, koš, schránka, odložení na Odkladiště) a widgety Hodiny, Kalendář, Poznámka. Přidávají se z nabídky pravého tlačítka, hýbat a odebírat je jde jen po volbě Upravit widgety. Galerie a Počasí zatím ne.
- Widget se přidává z galerie s náhledem, táhne se za celou plochu, odebere křížkem v režimu úprav. Omylem se nehne.
- Počasí potřebuje internet: ptá se na město, polohu nezjišťuje potají.

## Odkladiště (P1 základ, P2 zařízení)

Místo, kam si člověk na chvíli odloží soubor, obrázek nebo text a vytáhne ho jinde.

- **Soubor se neodkládá, jen se na něj odkazuje.** Originál zůstává. Odložený text a obrázek z webu se uloží jako kopie.
- Vložení: přetáhnout na ikonu v panelu, nebo pravým „Odložit“. Vyzvednutí: přetáhnout ven, nebo klik zkopíruje. Soubory jsou dlaždice s náhledem po dvou, texty karty pod nimi.
- Obsah přežije restart. Věci samy mizí po 7 dnech, připnuté zůstanou. Smazání z Odkladiště nikdy nesmaže soubor a říká to.
- Originál zmizel: položka zešedne, „Soubor už na svém místě není“, nabídne Odebrat.
- **Historie schránky** je druhá záložka, Super+V otevře rovnou ji. Výchozí stav vypnuto, zapíná se tam, kde se používá. Nic z toho, co správce hesel označí jako tajné. Nejvýš 50 položek a 24 hodin.
  - Vybírá se kliknutím nebo šipkami a Enterem, panel se zavře a vloží se Ctrl+V. Samo se nevkládá: cizímu oknu smí psát jen program se zvláštním oprávněním.
  - Je jen v paměti, po odhlášení zmizí. Obrázky leží v dočasné složce jen pro daného člověka. Text jde špendlíkem přesunout natrvalo mezi odložené.
  - Zkopírované soubory v ní nejsou, na ty je Odkladiště.
- **Zkopírované přežije zavření aplikace** i s vypnutou historií. Bez toho by na Linuxu zmizelo s oknem, ze kterého je. Hesla se takto nedrží.
- **Zařízení** (P2): dole řada „Moje zařízení“, přetažením se pošle. Viz [5](05-zima-connect.md).
- **Oprava dřívějšího nápadu:** ikona se nemůže zvětšit už při začátku tažení kdekoli na obrazovce. Na Waylandu se panel o tažení dozví, až když nad něj ukazatel přijede. Proto má Odkladiště na panelu stálé místo a zvětší se nad panelem. Jestli jde signál získat od KWin, zjistí prototyp.

## Zamykání, spánek, přihlášení (P1)

- Zámek: hodiny, tapeta, jméno, heslo. Vidět jsou jen počty oznámení, obsah až po volbě.
- Špatné heslo: řekne to, ukáže Caps Lock a rozložení klávesnice. Oko ukáže napsané heslo.
- Zámek v klidu ukazuje hodiny, hudbu a stav. Po klávese nebo kliknutí se tapeta rozmaže a přijde karta s heslem. Heslo jde psát hned, první písmeno se neztratí. Po 30 s se karta schová. V rozích je hudba, stav, usnadnění a vypnutí s varováním o neuložené práci, na kartě přepnutí uživatele a rada, když se nejde přihlásit. Heslo ověřuje program od KDE, a když se náš vzhled nenačte, ukáže svůj vestavěný.
- Vypínací nabídka (z menu nebo Ctrl+Alt+Delete): Zamknout, Uspat, Odhlásit, Restartovat, Vypnout. Co počítač neumí, se neukáže. Vybrané je Vypnout.
- Monitor zhasne po 10 minutách, počítač usne po 30 (z baterie 5 a 15). Přehrávání a prezentace tomu brání.
- Pád zámku nesmí odemknout. To je tvrdá podmínka testů.

## Nastavení

Vlastní aplikace, deset oddílů: Přehled, Internet, Zařízení, Obrazovka a zvuk, Vzhled, Aplikace, Lidé a účty, Čas a jazyk, Ochrana, O počítači. Nahoře účet a hledání „Co chcete nastavit?“.

- Dvě úrovně: na stránce běžné volby, složité (VPN, proxy, písmo, průhlednost, okna, panel) až po kliknutí na řádek se šipkou, který ukazuje současnou hodnotu. Nahoře na stránce je karta s nejdůležitějším stavem. Test: má-li obrazovka víc než sedm běžných voleb, něco patří níž.
- Změna platí hned, bez tlačítka Použít. Co může zhasnout obrazovku, se za 15 s samo vrátí.
- Každá obrazovka má „Vrátit výchozí“ a každá volba jde najít z hlavního menu.
- **Vzhled:** motiv, barva, průhlednost, rozmazání, tapeta. **Okna:** s mezerami nebo bez, zaoblení rohů, omezit pohyb, přichytávání, lišta rozvržení. **Panel a menu:** tvar, velikost, skrývání, datum a sekundy v hodinách, nejčastější aplikace. **Zvuk:** hlasitost a výstup. **Obrazovka:** noční režim, velikost textu a ovládání 100 až 200 %, nabízejí se jen velikosti, při kterých se menu vejde. Pamatuje si ji KWin pro každou obrazovku zvlášť.
- „Vrátit výchozí vzhled“ vrátí celý vzhled, připnutých aplikací se nedotkne.
- Druhé spuštění ukáže už otevřené okno.
- Co P1 ještě nemá, otevře nastavení Plasmy pod názvem „Pokročilé nastavení systému“. Žádný z deseti testovacích úkolů tam nevede.

## První spuštění (P1)

Šest kroků, každý jde přeskočit: velikost písma, světlý nebo tmavý, Wi-Fi, převzít nastavení z Cinnamonu (když existuje), telefon (P2), hotovo. Bez účtu, bez e-mailu, bez prohlídky.
Z Cinnamonu bereme tapetu, připnuté aplikace a vlastní zkratky. Jeho nastavení jen čteme, neměníme.
Hotovo (`nastaveni/qml/Uvod.qml`, zkouška `uvod`): velikost, vzhled s barvou, Wi-Fi (jen když v počítači je), Mint (tapeta a připnuté aplikace, jen když se něco najde), hotovo. Zavřené okno se už znovu neukáže. Chybí vlastní zkratky z Cinnamonu, shell je zatím neumí. Jazyk, klávesnici a účet řeší instalace.

## Když se něco pokazí

| Situace | Co vidí člověk |
|---|---|
| Spadne panel | na vteřinu zmizí a vrátí se, okna zůstanou |
| Spadne třikrát za minutu | nabídne se nouzový režim: výchozí nastavení, bez widgetů, nic se nemaže |
| Spadne widget | na jeho místě „Widget se nepodařilo načíst“, Zkusit znovu, Odebrat |
| Spadne správce oken | viz [4](04-architektura.md), část aplikací se může zavřít |
| Zasunutá flashka | ohlásí se a nabídne Otevřít, sama se nepřipojí. Vysunout jde z panelu i ze Souborů. Dokud se ukládá, systém varuje, a řekne, kdy ji jde vytáhnout |
| Poklepání na archiv | otevře se jako složka, jen ke čtení. Rozbalí se až na „Rozbalit vše“ nebo výběrem položek |
| Poškozený nebo zamčený archiv | řekne který a proč, po nepovedeném rozbalení nic nezůstane |
| Málo místa na disku | upozorní na 5 GB, nabídne Uvolnit místo |
| Aktualizace | na pozadí, projeví se po restartu, nikdy restart sám od sebe |

## Co v prostředí nebude

Reklama, doporučený obsah, povinný účet, hlasový pomocník, zprávy, samolepky na ikonách, dvě místa pro stejnou věc.
