# 29. Rozdělení do repozitářů

Přání majitele z 25. 12. 2026: všechno do organizace https://github.com/Leven-OS, části zvlášť, „ať to mezi sebou perfektně funguje“. Rozhodl 25. 12.: každá aplikace zvlášť, repozitáře soukromé až do kontroly známky a kódu, všechno anglicky už při dělení, prostředí se jmenuje Leven Desktop. **Celek schválil 25. 12. 2026.**

## Zásada
Repozitář je to, co má **vlastní verzi a dá se vyměnit samo**. Závislosti vedou jen směrem dolů, nikdy do kruhu. Nikdo nesahá do složky jiného repozitáře, používá jen nainstalovanou knihovnu nebo zprávy po sběrnici.

## Repozitáře
| Vrstva | Repozitář | Co v něm je | Odkud |
|---|---|---|---|
| 0 | `design` | barvy, písma, prvky, ikony, tapety, vzorník | `vzhled`, `tokens.json`, `nastroje/ikony`, `nastroje/tapety` |
| 0 | `platform` | společné knihovny a služby bez okna: síť, zařízení, zálohy, jazyk a čas, jádro kalendáře, instalace programů, výpočetní jádro kalkulačky, seznam programů z Windows, popis zpráv na sběrnici, šablona aplikace pro sestavení | `platform/` |
| 1 | `desktop` | Leven Desktop: panel, menu, rámy oken, zámek, přihlášení, heslo správce, Nastavení | `shell`, `ram`, `zamek`, `prihlaseni`, `overeni`, `relace`, `nastaveni` |
| 1 | `files`, `photos`, `player`, `pdf`, `editor`, `calculator`, `clock`, `calendar`, `tasks`, `screenshot` | každá aplikace zvlášť | `aplikace/*` |
| 1 | `store` | Obchod, jeho služba, příkaz pro instalaci, stažené soubory, `.deb`, programy z Windows | `aplikace/obchod`, `aplikace/stazeny`, složka `obchod` |
| 2 | `installer` | instalace na počítač | `aplikace/instalator` |
| 2 | `os` | obraz, balíčky, aktualizace a návrat, seznam přesných verzí, zkoušky celku | `tools/image`, `tools/packages`, `debian`, `updates` |
| – | `leven` | **vstupní bod pro vývoj**: stáhne vše vedle sebe a sestaví najednou, zkušební Linux a scénáře s klikáním | `tools/test-linux`, `tools/demo`, kořenový `CMakeLists.txt` |
| – | `.github` | ústava, jak přispívat, bezpečnost, pravidla chování, úvodní stránka organizace | nové |
| – | `docs` | **centrální místo**: `AGENTS.md`, spolupráce, specifikace, úkoly napříč částmi, přehled změn `CHANGES.md`, známé chyby | `AGENTS.md`, `docs/COLLABORATION.md`, `docs/CHANGES.md`, `docs/specifikace`, části `docs/STAV.md` |
| – | `internal` (vždy soukromý) | rozhodnutí a citace, plán, návrhy | zbytek `docs`, `CLAUDE.md`, `.claude` |

Web a uživatelská příručka dostanou repozitář, až budou. Zima Connect zůstává samostatná knihovna, `platform` ji používá jako cizí. LinuxHello se nestěhuje, je zmrazené a nezapojené.

**Centrální repozitář** (schválil majitel 26. 12.): každá změna v kterékoli části se zapíše do `docs/CHANGES.md` s odkazem na pull request. V ostatních repozitářích je jen krátký `AGENTS.md` (jak sestavit a zkoušet, odkaz do centra). Šablony úkolů zůstávají v `.github`. Postup v [COLLABORATION.md](../COLLABORATION.md).

## Jak to drží pohromadě
1. **Vývoj jako dnes.** `leven` stáhne všechny repozitáře vedle sebe a sestaví je jedním příkazem. Změna prvku v `design` je hned vidět ve všech aplikacích.
2. **Každý repozitář jde sestavit i sám** proti nainstalovaným balíčkům `design` a `platform`. Tak se pozná, že nikdo nesahá, kam nemá.
3. **Seznam přesných verzí** v `os`: jeden soubor říká, která verze čeho tvoří Leven OS. Vydání se dá kdykoli postavit znovu ze stejných zdrojů. Bajt po bajtu stejné zatím není, úklid časů v ikonách je kvůli rychlosti vypnutý (`debian/rules`).
4. **Zkouška celku.** Každá změna projde zkouškami svého repozitáře. Nejnovější verze všech se pravidelně sestaví dohromady a proklikají, a teprve potom se seznam posune. Rozbitá část se tak do systému nedostane.
5. **Změna přes víc repozitářů** jde ve třech krocích: knihovna umí staré i nové, ostatní přejdou, staré se odstraní. Naráz se nemění nikdy.
6. **Čísla verzí.** Leven OS a Leven Desktop podle vydání, knihovny 1.2.3, kde první číslo znamená „staré aplikace je třeba upravit“.
7. **Jména na sběrnici, složky a balíčky** mají společnou předponu a jsou popsané na jednom místě v `platform`.

## Rozvazování
Hlídá to `node tools/boundary.mjs`: zná povolené směry a ohlásí každé sáhnutí do cizí části ve stavbě i v kódu. `--beh` navíc vypíše, kdo koho za běhu spouští.

**Hotovo 25. 12. 2026**, vzniklo `platform/`:
- `sluzby`, `zalohy`, `kalendar` beze změny uvnitř; `programy` (AppImage, `.deb`, programy z Windows i s jejich spouštěči a pomocníkem správce); `jazyk` (klávesnice, čas a pásma pro Nastavení i instalátor); `pocitani` (jádro Kalkulačky, používá ho i hledání).
- Seznam programů z Windows s poznáváním instalátorů (`import SeznamProgramu`), náhrady systémových služeb pro zkoušky (`platform/testy`).
- Knihovny si nesou vlastní překlady. Hlášky služeb byly dřív jen v překladech Nastavení a instalátor s panelem by je ukázaly anglicky.
- Místo kopírování zdrojáků do každé aplikace jsou to knihovny, které se přeloží jednou.
- Předpis `aplikace()` a společný start aplikací jsou ve `vzhled` (budoucí `design`).

**Každá část se sestaví sama** (hotovo 26. 12. 2026): `node tools/split/split.mjs <složka>` rozdělí projekt na 16 budoucích repozitářů jen z jejich vlastních souborů. Všech 16 se bez zbytku projektu sestavilo a jejich testy prošly.
- Pořadí odspodu: `platform` (i se společným předpisem `cmake/Zaklad.cmake` a technickým názvem) → `design` → ostatní.
- Sdílené části si repozitář přinese sám ve zdrojích a připnuté verzi (`cmake/casti.cmake`). Kdo je má vedle sebe, přidá `-DCASTI=<složka>`. Důvod: výsledný program je stejný jako dnes a není potřeba hlídat shodu verzí nainstalovaných knihoven. Cena: každá aplikace překládá design znovu, asi 2 až 3 minuty; pomůže `ccache`.
- Kdo chce z `platform` jen kousek, vyjmenuje ho v `PLATFORM_CASTI`.
- Kde by tlačítko vedlo do části, která chybí (Obchod → Nastavení, Nastavení → Obchod), se neukáže.

**Zbývá:**
- Připnout verze `platform` a `design` na skutečné značky, zatím je tam `main`. Stažení z GitHubu jde vyzkoušet až po založení repozitářů.
- Balíčky (`debian/`) se staví z celého projektu. Po rozdělení má každý repozitář vlastní a `os` je skládá.
- Seznam, čím se co otevírá (`aplikace/CMakeLists.txt`), skládá údaje všech aplikací → `os`.
- Zámek a přihlášení překládají kousky shellu přímo. Všechno je v `desktop`, stačí vnitřní knihovna.
- Shell po stisku klávesy pro Snímek nebo Správce úloh neřekne nic, když aplikace není nainstalovaná.
- Popis zpráv mezi částmi patří do `platform`.
- Scénáře s klikáním potřebují víc částí najednou, zůstanou v `leven`.

## Jak na to
1. Dokončit a uložit sloučený software.
2. Uvnitř dnešního repozitáře rozvázat vazby výše.
3. Tamtéž po vrstvách přejmenovat na Leven OS a převést do angličtiny. Po každé vrstvě celá sada zkoušek, ať se chyba najde hned.
4. Založit repozitáře **soukromé** a přenést je po vrstvách: `docs`, `design`, `platform`, `desktop`, `store`, aplikace, `installer`, `os`.
5. Celá sada zkoušek, čerstvé stažení z GitHubu, nový obraz a instalace.
6. Dnešní `moderni-desktop` zůstane jako soukromý archiv s celou historií. Nové repozitáře začnou čistým prvním commitem: historie obsahuje soukromé poznámky a citace, které na veřejnost nepatří.

## Jazyk
Rozhodnutí majitele: **všechno anglicky už při dělení**, tedy názvy, vnitřek kódu, komentáře, zkoušky i veřejná dokumentace. Je to asi 80 tisíc řádků, největší riziko celého přesunu. Proto po vrstvách, se zkouškami po každé, a bez jakékoli změny chování ve stejném kroku. Texty v oknech už anglický originál mají. `internal` zůstává česky.

## Jak to mají jiní
- **COSMIC**: 31 repozitářů po částech a aplikacích, nad nimi `cosmic-epoch`, který je drží na přesných verzích. Odtud máme `leven` a seznam verzí. https://github.com/pop-os/cosmic-epoch
- **elementary**: zvlášť i každá stránka nastavení a každý znak v panelu, desítky repozitářů. Na nás moc drobné. https://github.com/elementary
- **Linux Mint**: prostředí, správce oken, knihovna `xapp` a aplikace zvlášť. https://github.com/linuxmint

## Cena
- Asi 20 repozitářů. Víc repozitářů je víc údržby: zkoušky, verze a hlášení chyb se násobí. Zakládání, zkoušky a vydání proto dělá jeden skript v `leven`. Nastavení a drobné části shellu zvlášť nedáváme, protože se mění skoro vždy spolu.
- Bezplatný plán: dokud jsou repozitáře soukromé, má automatické zkoušení na GitHubu měsíční strop (podle ceníku 12 USD výpočetního času). U veřejných je zdarma. Do zveřejnění proto zkoušky celku běží na našem počítači. https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Licence: v dnešním repozitáři chybí soubor s textem licence, každý nový ho dostane.
