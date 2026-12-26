# 25. Zapojení Zima Connect

Stav: **majitel schválil stavbu 25. 12. 2026. Postavená je služba, přidání telefonu a příjem (S0 a S2 bez otázky „Čí je?“).** Náhled: `docs/navrhy/2026-12-25-zima-connect/index.html`.
Četl jsem velkou část síťového jádra a podstatné části desktopové aplikace ve verzi 0.6.0, commit `802f585`, server a Android jen v dotčených místech. **Nic jsem nespouštěl**, čísla řádků platí pro tento commit. Cesty bez složky jsou v `core/zima-connect-net/src/`.

## 1. Závěr

- Opravy jsou skutečné: ze 26 dřívějších výhrad je 17 splněných, 6 zčásti, 3 ne. Z1 je v kódu splněné, Z2 až na staré instalace, Z3 v kódu skoro celé (kódy chyb zčásti), jeho měření chybí.
- **Zapojíme knihovnu, ne aplikaci.** Naše malá služba `zarizeni` běží zvlášť, jen když je k čemu, a s prostředím mluví přes D-Bus.
- **Soubor z vlastního telefonu se uloží hned a zeptáme se potom, co s ním. Cizí se ptá předem.** Nic nečeká na člověka, který odešel od počítače, a nic cizího se neuloží bez „Ano“.
- Začít se dá i bez aplikace v telefonu: Quick Share je v Androidu, stačí zapnout „Všichni“.
- Před stavbou musí Zima Connect doplnit šest věcí (část 9). Nejvážnější: soubory z Quick Share a LocalSend se můžou přepsat a kdokoli v síti může programu zaplnit paměť.

## 2. Dřívější výhrady

✔ splněno · ◐ zčásti · ✘ ne. Repozitář nemá žádné issues ani PR, důkazem je kód, commit a zkouška.

| # | Stav | Důkaz a co zbývá |
|---|---|---|
| A1 ztráta z fronty | ✔ | `0176d8c`, `queue.rs:188–196`: smaže se až po uložení nebo trvalé vadě. Zkouška `queue_retry.rs:79`. Zbytek: text se potvrdí, jakmile ho převezme aplikace, její pád ho ztratí |
| A2 konec příjmu při návalu | ✔ | `f55486a`, `events.rs:19–25`, `main.rs:253–258` desktopu. Zkouška s 1 000 událostmi |
| A3 klíč zařízení | ✔ | `ed22809`, `lib.rs:871–886`: práva 0600, poškozený klíč je chyba. `identity.rs` |
| A4 poškozené soubory | ✔ | `7a72ea5`, `safefile.rs:28–55, 105–150`: zápis vedle, druhá kopie, poškozený se odloží. `durability.rs` |
| A5 otevřené výchozí | ◐ | `e4f7437`, `household.rs:52`: nové párování jen soubory, text, zvonění. Stará párování a stará nastavení zůstala otevřená (`store.rs:300–306`, `settings.rs:19`). Nás se netýká, začínáme načisto |
| A6 odkaz a schránka | ✔ | `09420f3`, `offers.rs:37–43`, v telefonu `3d1f053` |
| A7 místní server souborů | ✔ | `4caff87`, `webdav.rs:67–70, 197–213` |
| B1 aktualizace | ◐ | `941222f`: bez otisku se neinstaluje, **podpis stále chybí** (`updater.rs:317`). U nás přijde balíčkem, nevadí |
| B2, B3 heslo serveru | ✔ ◐ | `ac43ebf`, `admin.rs`: kód z výpisu, Argon2id, čekání. Stránka dál jede přes HTTP |
| B4 verze protokolu | ✔ | `2df28b7`, `proto.rs:131–165`, `versions.rs` |
| B5 odebrané zařízení | ✘ | seznam domácnosti nemá platnost (`household.rs:128–138`). Připojeným se změna ohlásí hned, bez serveru se nedozví nic |
| B6 limity | ◐ | `c2a209a`, `links.rs:33–44` platí pro vlastní protokol. **LocalSend načte celý požadavek a teprve pak měří** (`localsend.rs:939–941`), i když je počítač skrytý (`:596–603`) |
| B7 poloviční soubory | ◐ | `51f709e`, `receiving.rs:41–77` jen vlastní protokol. **Quick Share píše rovnou pod konečným jménem** (`quickshare/mod.rs:697`), LocalSend neověří místo ani zápis na disk (`localsend.rs:740–774`) |
| B8 polička nešifrovaná | ✘ | `e27a3f3` to jen přiznává. Poličku proto nenabídneme |
| B9 opakované doručení | ✔ | `3ea9b44`, `delivered.rs`, `replay.rs` |
| B10 veřejné servery iroh | ✘ | `lib.rs:415`. Podle iroh jen pro vývoj a koníčky [1]. Vlastní server jde nastavit |
| B11 stálá viditelnost | ✔ | `9a3a606`, `visibility.rs`. Port ale zůstává otevřený i skrytý (`localsend.rs:338`) |
| B12 licence | ✔ | `802f585`: jádro MPL-2.0, aplikace GPL-3.0. Jádro do našeho GPL-3.0-or-later smí |
| C1, C2 spojení a dotazy | ✔ | `832cd72`, `9ccbb4c`, `links.rs:226–262`, `lib.rs:617–630` |
| C3, C4 přenos souborů, Wayland | ✔ | `1458329`, `66893e0` |
| C5 kódy chyb | ◐ | `7cf5fa0`, `proto.rs:359`. „Nedostupné“, LocalSend a Quick Share vracejí dál jen anglické věty |
| C6, C7 úklid | ✔ | sedm commitů C6, `77b7100` |

**Nejde ověřit čtením:** podmínka Z3 „pod 0,5 % procesoru se třemi zařízeními po hodinu“, podmínka D8 „100 přenosů i s plným diskem“, paměť a Quick Share se skutečným telefonem. Zkoušky jádra na GitHubu u posledního commitu prošly.

## 3. Co umí a co mu chybí

| | |
|---|---|
| Vlastní protokol | iroh: QUIC s TLS 1.3, obě strany prokážou klíč. Doma přes mDNS, jinak napřímo nebo přes prostředníka, který obsah nevidí |
| Párování | jednorázový kód v QR, platí 15 minut; nebo domácnost s vlastním serverem |
| Okolí | LocalSend (port 53317 TCP i UDP), Quick Share (jen stejná Wi-Fi, protokol není zveřejněný a může se změnit) |
| Co posílá | soubory do 20 GB, texty, odkazy, zvonění, oznámení, baterii, SMS, hovory, obrazovku, ovládání |
| Pro ostatní programy | knihovna v Rustu, rozhraní se smí mezi verzemi měnit. **D-Bus, příkaz ani služba bez okna neexistují** |
| Data | složka s klíčem, párováním a nastavením, soubory v `Stažené/Zima Connect` |
| Paměť | nezměřená. Aplikace nese celý prohlížeč (WebKitGTK), knihovna ne |

Co nám pro zapojení chybí, ověřeno v kódu:
1. **Žádný průběh ani zrušení přenosu.** Událost přijde, až je soubor celý (`answers.rs:200–215`).
2. **Bez serveru neexistuje „moje zařízení“.** Přímé párování má napevno `mine: false` (`contacts.rs:55`). Telefon pak neposílá oznámení, baterii, SMS ani hovory, protože je posílá jen vlastním (`NotificationMirror.kt:36`, `ConnectService.kt:242`). Maminka server mít nebude.
3. **LocalSend a Quick Share nejdou vypnout,** jen skrýt; po spuštění poslouchají do konce programu.
4. **Nic nebrání dvěma kopiím nad stejným klíčem.**
5. Od člověka z domácnosti nebo spárovaného cizího přijme soubor bez ptaní, do složky dané při startu.
6. Aplikace pro Android je jen soubor APK na GitHubu a QR kód není odkaz. Foťák telefonu s ním nic neudělá.

## 4. Jak to dělají ostatní

| | Co dělá | Důvod, který přebíráme |
|---|---|---|
| AirDrop | výchozí jen kontakty, „Všichni“ na 10 minut a sám se vrátí, příjemce potvrzuje [2][3] | otevřenost je stav na chvíli, ne nastavení, na které se zapomene |
| Quick Share | Vaše zařízení, Kontakty, Všichni na 10 minut; **od vlastních zařízení přijme sám** [4] | ptát se na vlastní fotku je zbytečné |
| Windows, Sdílení v okolí | moje zařízení nebo všichni; oznámení „Uložit a otevřít“ nebo „Uložit“; přes Wi-Fi jen v soukromé síti [5] | volba, co se souborem, patří do oznámení. Kavárna není domov |
| KDE Connect | párování na obou stranách, ukládá do Stažených, porty 1714 až 1764 [6] | jedno místo pro soubory. Otevřený rozsah portů nechceme |
| GSConnect | jde odmítat soubory pro každé zařízení, posílá ze správce souborů [7] | povolení patří k zařízení, ne do obecného nastavení |
| LocalSend | výchozí se ptá, umí přijímat jen od oblíbených [8] | totéž rozdělení vlastní a cizí |
| Huawei Share | příjemce potvrzuje [9]; vypnutí po 10 minutách uvádí jen zpravodajský web [10], **neověřeno** | stejný směr |

Phone Link jsem u zdroje neověřoval.

## 5. Architektura

| Varianta | Výhody | Nevýhody |
|---|---|---|
| **A. Naše služba nad knihovnou** | okno ani prohlížeč v paměti, pád neshodí panel, pravidla a texty naše, motor jde vyměnit | píšeme a udržujeme malý program, knihovna mění rozhraní |
| B. Služba `zima-connectd` v repozitáři Zima Connect (návrh z [5](05-zima-connect.md)) | jeden autor pro vše | naše pravidla, složky a D-Bus by žily v cizím projektu, každá změna přes dvě vydání |
| C. Hotová aplikace na pozadí | nejméně práce | druhé okno, druhé nastavení, paměť prohlížeče, vlastní aktualizace |
| D. Knihovna přímo v shellu | žádný D-Bus | pád sítě shodí panel, odporuje [4](04-architektura.md) |

**Doporučení: A.** Mění proti dokumentu 5 jen to, kde program leží: u nás v `platform/sluzby/zarizeni`, jak už říká dokument 4. Verze knihovny je připnutá na commit a zapsaná v [22](22-zavislosti.md), novou schvalujeme. Obecné věci (průběh, zrušení, vypnutí) patří do Zima Connect, slouží i Windows a Androidu.

```
Rychlé nastavení · oznámení · Odkladiště · Soubory · Nastavení
                    │ D-Bus <ID>.Devices1
        služba zarizeni (Rust, pro přihlášeného člověka)
                    │ zima-connect-net, připnutá verze
   vlastní protokol · LocalSend a Quick Share (jen když jsou potřeba)
```
**Kdo rozhoduje:** služba dělá bezpečné rozhodnutí i bez shellu (vlastní uložit, cizí odmítnout). Shell jen ukazuje a předává kliknutí.

### Kdy běží
| Stav | Co běží |
|---|---|
| Vypnuto, nebo nic spárovaného | **nic**, ani naslouchání. Spustí ji až D-Bus na kliknutí |
| Moje zařízení a aspoň jedno spárované | služba bez LocalSend a Quick Share |
| Všichni, nebo výběr „Komu poslat“ | navíc okolí, dokud to člověk nevypne nebo nezavře výběr |
| Host, přepnutý člověk | ne, dva lidé by si brali port |

Strop paměti **40 MB, nepřijatelné 60**, hlídá ho scénář `pamet`. Je to cíl, ne měření; relace má dnes 395 z 500 MB. Když se nevejde, hledá se příčina, strop se nezvedá. V klidu žádné buzení každou vteřinu.

### Rozhraní `Devices1`
Základ z [5](05-zima-connect.md), se změnami: `Mode` (vypnuto, moje, všichni do kdy), `SetOwner(id, mine)`, `Pending()` a `Done(id)` pro věci, které člověk ještě neviděl, `Transfers()` s podílem, rychlostí a skupinou, `CancelTransfer`, `AnswerOffer(id, ano)`. Chyby jen jako kódy, věty píše prostředí.

### Když se něco pokazí
| Situace | Co se stane |
|---|---|
| Pád služby | systemd ji spustí znovu, třikrát za minutu a dost; panel ukáže „Sdílení se nepodařilo spustit, Zkusit znovu“. Rozdělaný soubor zmizí, odesílání začne znovu |
| Pád shellu | příjem běží dál, shell si po startu vezme `Pending()`. Přijatý text je do té doby na disku jen pro člověka |
| Uspání | během přenosu počítač sám neusne. Zavřené víko platí, přenos se přeruší a po probuzení se odesílání zopakuje |
| Změna sítě | spojení se naváže znovu, volba „Všichni“ platí dál |
| Plný disk | odmítne se předem, odesílatel i příjemce to vidí s cestou k Uvolnit místo |
| Přerušení | poloviční soubor (`.part`) se smaže. Navázat uprostřed protokol neumí, pošle se celý znovu, nejvýš třikrát |
| Dva přenosy naráz | vlastní běží vedle sebe. U LocalSend druhý cizí dostane „zaneprázdněno“ (`localsend.rs:666–673`) |
| Druhá kopie (aplikace z GitHubu) | zámek složky, služba řekne „Zařízení používá jiná aplikace“ |

## 6. Přijímání

### Kdy se ptát
| Od koho | Před uložením | Po uložení |
|---|---|---|
| **Moje zařízení** | neptá se, uloží do Stažených | karta: Otevřít · Ukázat ve složce · Další |
| **Někdo z rodiny, spárovaný** | poprvé se zeptá, může zvolit „Od Petra vždy přijmout“ | stejná karta |
| **Cizí z okolí** (jen při „Všichni“) | vždy **okno uprostřed**: kdo, co, velikost a u Quick Share čtyřmístný kód | stejná karta |

**Okno s dotazem** má podobu a chování žádosti o instalaci a o heslo správce (`aplikace/obchod/potvrzeni`), není to oznámení:
- Odmítnout a Přijmout, hlavní je vpravo. Klávesnici si samo nevezme a první půl vteřiny na klik nereaguje, aby ho neodklepl člověk, který zrovna píše. Esc odmítne.
- Najednou jen jedno, další čekají za ním. Po druhém odmítnutí za sebou nabídne „Vypnout sdílení“, ať cizí nemůže zahltit obrazovku okny.
- Potvrzuje se kliknutím. Heslo, otisk ani obličej netřeba, nejde o práva správce.

**Karty** (hotovo, průběh, odkaz, text) jsou dočasná podoba. Služba posílá věc, průběh a nabídku akcí jedním rozhraním a kreslí je dnes `RadekOznameni`; ostrůvek ho později vystřídá beze změny služby.

- **Další:** Uložit jinam, Do Odkladiště, Kopírovat, Smazat. Tři volby naráz stačí, pět by byla zeď.
- **Víc souborů** je jedna karta: „12 fotek z Telefonu Jana“, Ukázat ve složce. Skládá je služba, dokud je Zima Connect neposílá jako celek.
- **Velký soubor:** po 2 s karta s průběhem a Zrušit, potom se změní na hotovou.
- **Odkaz:** ukáže adresu webu, tlačítko Otevřít. **Text:** Kopírovat, Do Odkladiště. Obsah textu se neukáže, může to být heslo; „Ukázat“ ho odkryje.
- Kopírovat texty z mých zařízení samo: volba v Nastavení, výchozí vypnuto.

### Kdy u toho člověk není
| Situace | Vlastní | Cizí |
|---|---|---|
| Nikdo nereaguje | uloží se, karta po 6 s jde do seznamu | po 60 s odmítnuto, v seznamu zůstane „Někdo chtěl poslat 3 soubory“ |
| Nerušit, celá obrazovka | uloží se potichu, jen seznam | při sdílení obrazovky a prezentaci odmítne, jinak zůstane jen v seznamu a po 60 s se odmítne: okno přes film nebo hru nevyskočí |
| Zamčeno | uloží se, na zámku jen počet | odmítne se, volba „Všichni“ po odemčení platí dál |
| Odhlášeno | služba neběží, telefon řekne „nedostupný“ | stejně |

Okno cizího čeká 60 s a zbývající čas neodpočítává, aby netlačilo.

### Nebezpečné soubory
- Přijatý soubor nikdy nedostane právo ke spuštění a **nikdy se neotevře sám**.
- U programů a skriptů (`.exe`, `.msi`, `.AppImage`, `.deb`, `.desktop`, `.sh`, `.jar`…) není hlavní tlačítko Otevřít, ale Ukázat ve složce, a karta řekne „Je to program. Otevřete ho, jen když ho čekáte.“ Dál platí [18](18-stazene-instalatory.md). Typ se pozná podle obsahu i jména.
- Soubor dostane značku, odkud přišel, aby ho poznaly i Soubory.
- Jméno se čistí od znaků, které obracejí směr textu: program `….exe` se jinak může tvářit jako obrázek `….jpg`.

## 7. Kde to člověk potká

**Rychlé nastavení.** Dlaždice **Sdílení**, pod názvem stav: „Vypnuto“, „Moje zařízení“, „Všichni“. Klik otevře podrobnosti na místě jako u výběru zvuku; tři stavy se jedním klikem přepínat nedají, aniž by člověk hádal.
- Vypnuto · Moje zařízení · Všichni (LocalSend a Quick Share). Pod tím Poslat soubor a Další nastavení.
- „Všichni“ platí, **dokud je člověk nevypne** (rozhodl majitel). Po celou dobu je v panelu znak a klik na něj je vypne. Po odhlášení a restartu se začíná zase na „Moje zařízení“, ať se na otevřený počítač nezapomene.
- **Dlaždice jdou posouvat** po stránkách kolečkem, prstem i šipkami, stránku ukazují tečky vpravo. Šest nejdůležitějších je na první, Mezery oken na druhé. Posuvník hlasitosti a spodní řada stojí na místě.
- **Veřejná síť** (zóna z Nastavení › Ochrana): „Moje zařízení“ funguje, počítač se ale v síti neohlašuje. U „Všichni“ stojí „Uvidí vás každý v síti Kavárna“.
- Vypnout natrvalo jen LocalSend, nebo jen Quick Share jde v Nastavení. V rychlém by to maminka číst nemusela.

**Odesílání.** Jedno okno „Komu poslat“ pro všechna místa: nahoře moje zařízení, pod nimi okolí, které se hledá jen s otevřeným oknem.
- Soubory a Fotky: pravý klik a Sdílet. Složka se nejdřív zabalí do ZIPu.
- Odkladiště: dole řada **Moje zařízení**, přetažením nebo klikem se pošle. Přetáhnout jde i přes tlačítko Odkladiště v panelu.
- Schránka: u položky Poslat. Samo se neposílá nic.
- Telefon vypnutý: „Pošle se, až se telefon objeví.“ Drží to počítač nejvýš 7 dní a jen když běží, karta to říká. Zmizí-li mezitím originál, ohlásí se to.

**Průběh.** Služba vysílá zavedený signál `LauncherEntry` pod svým jménem, `Prubehy` ho už čte. Proužek se nakreslí na tlačítku Odkladiště. Slova a rychlost bere karta z `Transfers()`. Budoucí ostrůvek dostane totéž, nestaví se.

**Přidání telefonu**, tři kroky: 1. QR na aplikaci. 2. QR ke spojení, vedle „Nemáte aplikaci? Přijmout soubor jde i bez ní“. 3. „Připojeno: Telefon Jana. Čí je?“ **Můj** / **Někoho jiného**. Víc nic, povolení až při první potřebě. Číselný kód je pod „Nejde to naskenovat“.

**Nastavení › Zařízení › Telefon a sdílení.** Nahoře stav a tři volby, pak seznam zařízení, Přidat telefon. U zařízení: čí je, co smí (soubory a texty, oznámení, zvonění), Zazvonit, Odebrat. Pod řádkem Další: kam ukládat, texty kopírovat samy, LocalSend, Quick Share, jméno v okolí, spojení i mimo domov.

**Oznámení z telefonu.** Výchozí vypnuto. Ukazují se jako ostatní, se jménem telefonu, na zámku jen počet, a jdou umlčet zvlášť. Dokud Zima Connect neposílá jejich číslo, nejdou z počítače smazat ani na ně odpovědět. Android 15 citlivá oznámení jiným aplikacím skrývá [6].

## 8. Bezpečnost a soukromí

| Hrozba | Obrana | Co zbývá |
|---|---|---|
| Cizí v téže síti posílá nevyžádané | bez „Všichni“ skryto, vždy dotaz v okně, jedno okno naráz, po dvou odmítnutích nabídka vypnout | dokud jsou „Všichni“ zapnutí, počítač je v síti vidět |
| Vydává se za někoho („Máma“) | u cizího vždy „říká si“, kód u Quick Share | LocalSend totožnost neověřuje |
| Zahltí program | limity v knihovně, strop paměti na službu | dnes díra, R1 |
| Podvržený program | část 6, žádné otevření samo | člověk ho může spustit sám |
| Ukradený telefon | Odebrat v Nastavení platí hned | v domácnosti se to vypnutá zařízení dozví později (B5) |
| Sledování počítače podle stálého čísla | ve veřejné síti se neohlašuje | zapnuté „mimo domov“ vidí prostředník adresu a čas |
| Jiný program téhož člověka | Flatpak k rozhraní nesmí, SMS a obrazovka jen po potvrzení | program mimo Flatpak má stejná práva jako člověk, D-Bus ho nezastaví |

- **Brána:** *(opraveno po měření 25. 12.)* i vlastní protokol otevřený port potřebuje: bez něj se nový ani spárovaný telefon k počítači nedovolá. Otevírá ho `platform/sluzby/zarizeni/ochrana`, a s ním i hledání v síti (mDNS): spárovaný telefon jinak počítač nenajde (zkouška v obrazu 25. 12.). Vypne-li ho člověk v Nastavení › Ochrana, znovu se nezapne. Pro „Všichni“ se 53317 a port Quick Share otevřou vždy na 10 minut a služba dobu prodlužuje, dokud volba platí; když spadne, firewalld je sám zavře [11]. Otevírá je malý pomocník, který umí jen tyhle porty, jinak by chtěl heslo správce. **Neověřeno**, jestli Quick Share a mDNS projdou zónou „Na veřejnosti“.
- **Práva služby:** bez správce, zápis jen do své složky a Stažených, bez nových práv, strop paměti. Do záznamů nikdy obsah, jména souborů ani kód spárování.
- **Internet:** „mimo domov“ je výchozí vypnuté, protože dnes vede přes veřejné servery iroh. Nastavení ho vyjmenuje mezi věcmi, které sahají ven ([6](06-kvalita.md)).

## 9. Zadání pro repozitář Zima Connect

Podle důležitosti. R1 až R6 před naší stavbou, další souběžně. Na GitHub nic neodesláno.

| # | Zadání | Hotovo, když |
|---|---|---|
| **R1** | LocalSend: omezit velikost požadavku **při čtení** (dnes až po něm, `localsend.rs:939`), počet spojení a čas; skrytý neodpovídá. Totéž místní server souborů | 1 GB požadavek od cizího nezvedne paměť o víc než 5 MB, zkouška skrytého i viditelného |
| **R2** | LocalSend a Quick Share ukládají přes `Receiving` jako vlastní protokol. Dnes dva stejně pojmenované soubory naráz dostanou totéž místo a jeden zmizí (`localsend.rs:740`, `quickshare/mod.rs:742`) | dva `IMG_1.jpg` v jedné zásilce = dva celé soubory; zabití uprostřed nenechá poloviční; plný disk se odmítne předem |
| **R3** | Průběh a zrušení: událost začátek, podíl nejvýš 4× za vteřinu, konec s kódem; `cancel(id)` na obou stranách, i pro LocalSend a Quick Share | zrušení do 1 s, nic nezůstane, druhá strana to ví |
| **R4** | `stop()` pro LocalSend a Quick Share, pevný port Quick Share v nastavení | po `stop()` není otevřený žádný port |
| **R5** | „Moje zařízení“ i bez serveru: volba u přímého párování, uloží se a řekne ji druhé straně | oznámení a baterie chodí bez serveru, cizímu spárovanému ne |
| **R6** | Zámek složky s klíčem | druhé spuštění skončí srozumitelnou chybou |
| **R17** | `shutdown()` nezavře port, zůstane otevřený do konce programu (naměřeno). U nás se proto služba po vypnutí ukončí | po `shutdown()` není otevřený žádný port |
| R18 | Pevný port vlastního protokolu v nastavení | ochrana sítě jde nastavit jednou a natrvalo |
| R7 | Dotaz před přijetím: aplikace odpoví ano, ne nebo jinou složku; k tomu číslo a počet souborů celé zásilky | cizí spárovaný bez odpovědi nic neuloží; starší verze fungují dál |
| R8 | Potvrdit text až po převzetí aplikací | zabití aplikace mezi příjmem a uložením text neztratí |
| R9 | Kódy chyb všude: nedostupné, odmítnuto, zaneprázdněno, plný disk | žádné rozhodování podle věty |
| R10 | Čistit z jmen znaky obracející směr textu a tečku na začátku (`receiving.rs:92`) | program se neukáže jako obrázek |
| R11 | Ohlašování v síti jde vypnout za běhu (knihovna mDNS to umí [12]), `internet` také | v odposlechu sítě není číslo zařízení |
| R12 | Posílat otevřený soubor, ne jen cestu | soubor z uzavřené aplikace projde |
| R13 | QR jako webový odkaz, který aplikaci rovnou otevře; vydání v obchodě s aplikacemi. SMS a přístup ke všem souborům oddělit, jinak Google Play zřejmě odmítne | maminka se připojí jen foťákem telefonu |
| R14 | Číslo oznámení a jeho zrušení, později odpověď | smazané v telefonu zmizí i v počítači |
| R15 | Platnost seznamu domácnosti (B5), navázání přerušeného souboru, šifrovaná polička (B8), podpis vydání (B1) | podle [5](05-zima-connect.md) |
| R16 | Změřit paměť a procesor samotné knihovny, tři zařízení, hodina | číslo v README, pod 0,5 % procesoru |

## 10. Etapy

| # | Co | Hotovo, když (scénář) |
|---|---|---|
| **S0** ✔ | Pokus: prázdná služba nad knihovnou. **Naměřeno 18 MB a 0,08 % procesoru za 2 minuty se dvěma zařízeními, hodina se třemi ne** | změřená paměť pod 40 MB a procesor pod 0,5 % za hodinu. **Nad 60 MB se zastavíme** |
| **S1** | Příjem z okolí: služba, dlaždice, dotaz, karta po uložení (po R1 až R4, R6) | `sdileni-okoli`: Ano uloží, Ne a 60 s bez odpovědi nic; okno nejde odklepnout psaním; po vypnutí žádný port ani proces; zamčený počítač odmítá. Ručně skutečný Android |
| **S2** | Přidání telefonu, příjem z vlastního, Nastavení (po R5; volba „Někoho jiného“ až s R7) | `sdileni-telefon`: párování, uložení bez dotazu, text neukáže obsah, program nemá Otevřít. **100 přenosů s plným diskem, pádem služby i shellu: nic se neztratí** (D8) |
| **S3** | Odesílání ze Souborů, Fotek, Odkladiště a schránky, podržení | `sdileni-odeslat`: vypnutý telefon dostane soubor po zapnutí, zmizelý originál se ohlásí, zrušení do 1 s |
| **S4** | Oznámení z telefonu, baterie, zvonění (R14) | `sdileni-oznameni`: na zámku jen počet, umlčení jednoho telefonu neumlčí druhý |
| **S5** | Mimo domov, domácí server | domácí server hotový 25. 12. (jen doma a přes vlastní server); mimo domov po rozhodnutí o serverech; vypnuté = žádné spojení ven |
| S6 | SMS, hovory, obrazovka telefonu | podle zájmu, vlastní návrh |

Každá etapa: snímky v tmavém i světlém, 1366×768, 4K a 150 % písma, ovládání klávesnicí, scénář `pamet`. Telefon ve zkouškách hraje `examples/device.rs` z repozitáře. Čtyři lidé z pěti musí telefon připojit bez rady.

## 11. Oponentura

| Námitka | Výsledek |
|---|---|
| **Stabilita:** repozitář měl 35 commitů za dva dny a rozhraní neslibuje | připnutá verze, vlastní `Devices1`, S0 jako brána. Náhradou zůstává KDE Connect |
| Quick Share je odkoukaný, Google ho může změnit | není jedinou cestou. Když selže, karta řekne „Zkuste to přes aplikaci“ |
| Podržení odeslaných slibuje, co vypnutý počítač nesplní | karta říká, že počítač musí běžet; 7 dní a konec |
| **Srozumitelnost:** majitel chtěl, ať se to zeptá, co se souborem | ptá se, jen po uložení. Dotaz předem by při odchodu od stolu znamenal nedoručenou fotku |
| Tři stavy, dvě technologie a zařízení jsou na maminku moc | LocalSend a Quick Share jmenuje jen Nastavení › Další. V dlaždici jsou tři věty |
| „Čí je telefon?“ je otázka navíc | bez ní nevíme, komu věřit. Má dvě odpovědi a nikdy se neopakuje |
| **Rychlost a paměť:** další stálá služba | běží jen se spárovaným zařízením, okolí jen na chvíli |
| Hledání okolí prozradí jméno počítače, i když je skrytý (`localsend.rs:417`) | hledá se jen s otevřeným oknem Komu poslat, ve veřejné síti až po kliknutí |
| **Krása:** sedmá dlaždice nechá v mřížce díru | dlaždice se posouvají po stránkách, nic nemizí (rozhodl majitel) |
| Otevřeno, dokud to člověk nevypne, svádí zapomenout | stálý znak v panelu, dotaz u každého souboru, po odhlášení zpět. AirDrop a Quick Share mají 10 minut, majitel to nechce |
| Okno uprostřed vyrušuje víc než oznámení | jen u cizího a jen když si to člověk zapnul; při filmu, hře a Nerušit nevyskočí |
| Průběh na ikoně Odkladiště mate, když se nic neodkládá | ponecháno: odesílá se odtamtud a přijaté tam jde poslat. Prověří zkouška s lidmi |
| **Možnosti:** kdo chce ptát se vždy? | u každého zařízení volba „Vždy se zeptat“, mimo hlavní stránku |

Vyřazeno: automatické otevření přijatého, společná schránka sama od sebe, polička na serveru, vlastní okno pro přenosy.

**Porovnání s ROZHODNUTI.md:** ostrůvek se nestaví · rychlé nastavení je jedna plocha bez nadpisů a předělů, dlaždice samostatné · boční panel má dál tři části · barva jen u zapnutého a hlavního · složitější až po kliknutí · nic na pozadí bez důvodu. **Jedna odchylka:** služba leží u nás, ne v Zima Connect.

## 12. Co majitel rozhodl a co zbývá

Majitel 25. 12. 2026: návrh se líbí, se čtyřmi změnami. Oznámení převezme časem ostrůvek, karty jsou dočasné. Soubor, který se musí potvrdit, se ptá oknem jako u hesla správce. „Všichni“ platí do vypnutí, ne 10 minut. Rychlé nastavení se smí posouvat.

Zbývá: první verze jen doma (doporučuji), nebo i na dálku přes servery, které někdo musí platit? Do rozhodnutí se počítá jen s domovem.

## Zdroje
Čteno 25. 12. 2026.
[1] https://docs.iroh.computer/iroh-services/relays/public · [2] https://support.apple.com/guide/security/airdrop-security-sec2261183f4/web · [3] https://support.apple.com/en-us/119857
[4] https://support.google.com/android/answer/9286773 · [5] https://support.microsoft.com/en-us/windows/share-things-with-nearby-devices-in-windows-0efbfe40-e3e2-581b-13f4-1a0e9936c2d9 · [6] https://userbase.kde.org/KDEConnect
[7] https://github.com/GSConnect/gnome-shell-extension-gsconnect/wiki/Features · [8] https://github.com/localsend/localsend, oblíbené jen z výsledků hledání: https://localsend.org/changelog · [9] https://consumer-tkbdownload.huawei.com/ctkbfm/applet/simulator/en-gb15773480/index.html (jen z výsledků hledání)
[10] https://www.huaweicentral.com/new-update-adds-10-minutes-auto-shutdown-for-huawei-share/ (jen z výsledků hledání) · [11] https://firewalld.org/documentation/man-pages/firewalld.dbus.html (`addPort` s časem) · [12] https://docs.rs/iroh-mdns-address-lookup/latest/iroh_mdns_address_lookup/struct.MdnsAddressLookupBuilder.html (`advertise`)
