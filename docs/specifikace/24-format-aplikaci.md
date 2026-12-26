# 24. Lepší Flatpak? Zpráva pro majitele

Výzkum 25. 12. 2026. Nic se podle ní zatím nestaví, na našem systému se nic nezkoušelo.

## Verdikt

**Nový formát nedělat.** Ani slučitelný, ani vlastní.
- Na Flathubu jsou tisíce aplikací (v našem Obchodě 3 427). Do nového formátu by je nikdo nepřebaloval a ostatní distribuce by ho nepřevzaly.
- Většina skutečných potíží není ve formátu, ale v izolaci, portálech (okénka, přes která si aplikace žádá o soubor nebo kameru) a službách kolem.
- Správce Flatpaku sám píše, že udělaný dnes znovu by nebyl o moc lepší [1].
- Na izolaci a síť teď jdou peníze: 508 640 EUR od německého Sovereign Tech Agency do konce 2027 [2].
- Je to proti naší zásadě „co nejvíc má udržovat někdo jiný“. Vlastní formát bychom udržovali sami, včetně bezpečnostních děr.

Co dělat místo toho: opravit pár věcí u sebe (vrstva a). Nejnaléhavější nesouvisí s formátem: **bezpečnostní záplaty Flatpaku v Ubuntu.**

## Vaše dvě domněnky

### „Povinná izolace“: platí jen napůl
Izolace je ve výchozím stavu zapnutá, ale aplikace si v popisu řekne o výjimky a dostane je při instalaci. Změřeno na 100 nejoblíbenějších aplikacích z Flathubu (25. 12. 2026) [3]:

| Výjimka | Kolik ze 100 |
|---|---|
| všechny soubory počítače | 35 |
| všechny soubory nebo celá domovská složka | 43 |
| všechna zařízení | 58 |
| staré zobrazování X11 (umožní odposlech jiných X11 oken) | 38 |
| smí spouštět cokoli mimo izolaci | 16 (mimo jiné VS Code, OBS, Lutris, Bazaar) |

Takže těžké programy izolované skutečně nejsou a nikdo je k tomu nenutí.

### „Závislosti se instalují znovu“: uvnitř Flatpaku ne, vůči systému ano
- Společný základ (runtime: balík knihoven pro aplikace) se stáhne **jednou** a sdílí ho všechny aplikace. Těch 100 aplikací vystačí s 9 základy [3].
- Stejné soubory jsou na disku jen jednou, i mezi různými základy (úložiště OSTree) [4]. Starší měření: 57 základů zabralo 13 GB místo 36 GB [5].
- Různé verze vedle sebe sdílejí jen část: z GNOME 41 (715 MB) se 388 MB shodovalo s freedesktop 21.08, ale dvě verze freedesktop po sobě jen 113 z 498 MB [6].
- **Co je opravdu dvakrát:**
  - Knihovny, které má už náš systém (Qt, KDE, grafika). Se systémem se nesdílí nic.
  - Grafické ovladače: Mesa asi 470 MB, u NVIDIA navíc kopie ovladače 820 až 900 MB na disku, 300 až 330 MB ke stažení s každou verzí ovladače [3].
  - Knihovny, které si aplikace balí uvnitř sebe.
  - **Aplikace dvou lidí na jednom počítači.** Náš Obchod instaluje každému zvlášť, takže druhý člen rodiny stahuje a ukládá vše znovu. Tohle jsme si způsobili sami (neověřeno pokusem).

## Spočítáno: co by daly systémové knihovny

Deset běžných aplikací (Firefox, Thunderbird, LibreOffice, VLC, GIMP, Spotify, Zoom, Discord, Telegram, Okular), údaje Flathubu 25. 12. 2026 [3]. Součty bez odečtení shodných souborů, skutečnost bude menší.

| Položka | Na disku | Ke stažení |
|---|---|---|
| aplikace | 3,4 GB | 1,6 GB |
| 6 různých základů | 5,3 GB | 2,1 GB |
| grafika Mesa | 0,5 GB | 0,15 GB |
| NVIDIA (jen s jejich kartou) | +0,8 GB | +0,3 GB |

- **Nejvýš** se dá ušetřit těch 5,3 GB, tedy asi 2 % disku o 256 GB. Ve skutečnosti méně, protože knihovny GNOME náš systém nemá a museli bychom je přidat.
- U všech 100 aplikací dohromady: aplikace 28 GB, základy 11 GB [3].
- **Co by se rozbilo:** aplikace se zkouší proti přesné verzi knihoven. S našimi by ji mohla rozbít každá aktualizace systému, autor by musel zkoušet každou distribuci zvlášť a po návratu systému o verzi zpět by aplikace nemusela naběhnout. Kvůli tomu Flatpak vznikl.

## Skutečné neduhy

Vážnost je pro běžného člověka: 3 vysoká, 2 střední, 1 nízká.

| Neduh | Váž. | Doklad | Kdo to řeší |
|---|---|---|---|
| Ubuntu má Flatpak 1.16.6 v části `universe` a novější chyby (úniky z izolace) vedlo u 26.04 jako „k posouzení“ | **3** | [7] [8] [9] | **my** |
| Izolace u části aplikací nechrání (tabulka výše) | 3 | [3] | Flathub kontroluje, náš Obchod ukáže |
| Obchod zatím nainstaluje aktualizaci s novými právy bez zeptání | 3 | `16-obchod.md` | náš Obchod |
| Správce hesel a prohlížeč z Flatpaku se spolu nedomluví | 3 | [10] [11] | upstream: služba [11] je hotová, podpora v prohlížečích se rozjíždí (neověřeno) |
| Aplikace na nepodporovaném základu (dnes třeba Thunderbird na 24.08) | 2 | [3] [12] | autor aplikace, Obchod upozorní |
| Portál souborů je pro velké knihovny (Blender, GIMP) příliš jemný, proto si berou vše | 2 | [13] | upstream |
| Síť je společná: aplikace dosáhne na služby běžící jen v počítači | 2 | [13] | upstream, placený úkol [2] |
| Zvuk: povolení k reproduktorům dává i mikrofon | 2 | [13] | upstream |
| NVIDIA: další kopie ovladače, velké aktualizace; starý základ může přijít o grafiku | 2 | [3] [13] | upstream; u nás uklízet nepoužívané |
| Vzhled: cizí motiv se uvnitř neuplatní, náš QML styl vůbec; písma a ikony ano | 2 | [14] | my jen částečně, formát nepomůže |
| Zařízení vyžadující zásah do systému (pravidla udev: klíče, RGB, desky) | 2 | [15] | my v systému |
| Vývojová prostředí (VS Code): terminál a nástroje uvnitř izolace | 1 | [16] | autor, zkušený uživatel |
| Příkaz v terminálu se jmenuje dlouze (`org.neco.Aplikace`), neověřeno u zdroje | 1 | obecná znalost | my |
| Ovladače, VPN a systémové služby Flatpak neumí | 1 | [15] | správně: to patří systému |
| První spuštění pomalejší (tvorba mezipaměti písem) | 1 | [17] | z velké části opraveno 2018; u nás změřit |
| Zabrané místo | 1 | výpočet výše | upstream, úklid v Obchodě |

Tisk jsem jako zvláštní neduh u původních zdrojů nedohledal. Vyzkoušet na skutečné tiskárně.

**Stav vývoje:** Flatpak delší dobu skoro stál, v listopadu 2025 ho převzal nový správce a práce se rozjela [1]. Uvažuje se o „Flatpak Next“, zatím jen návrh, závislý na nové části systemd, která ještě není hotová [18]. Vychází často, v roce 2026 hlavně bezpečnostní opravy [8].

## Kdo to zkoušel jinak

| Cesta | Co umí | Proč nám to nepomůže |
|---|---|---|
| Snap | služby i programy do terminálu | prakticky jeden obchod od Canonicalu; režim `classic` je bez izolace; už jsme ho vyřadili |
| AppImage | jeden soubor, nic se neinstaluje | bez izolace a jednotných aktualizací, na novém Ubuntu potíže s `libfuse2` [19] |
| Nix | přesné verze vedle sebe, výborné sdílení | jiný svět balíčků, pro běžného člověka bez obsluhy nevhodné, izolaci aplikací sám nedává (obecná znalost) |
| distrobox, toolbox | celá jiná distribuce v okně | nástroj pro vývojáře (obecná znalost) |
| systemd-sysext, portable services | přídavky systému a služby | nejsou na okenní aplikace (obecná znalost) |
| OCI (formát kontejnerů) | Flatpak ho už umí, používá ho RHEL [1] | jiná doprava téhož, člověk rozdíl nepozná |
| composefs, EROFS, zstd:chunked | lepší ukládání a menší stahování | vrstva pod formátem; u Flatpaku částečné stahování zatím jen rozpracované [13] |

## Řešení ve vrstvách

### a) Bez změny formátu (doporučuji)
1. **Záplaty Flatpaku a bubblewrap.** Zjistit, co Ubuntu 26.04 skutečně opravilo. Pokud nestíhá, rozhodnout odkud brát novější (vlastní sestavení, nebo ověřený zdroj). Totéž ověřit u všeho dalšího z `universe`.
2. **Nová práva = zeptat se** (už je v Odloženém, posunout před vydání).
3. **Na stránce aplikace říct lidsky,** co smí: „Uvidí všechny vaše soubory“, „Může ovládat celý počítač“ (těch 16).
4. **Úklid** nepoužívaných základů a ovladačů sám po aktualizaci.
5. **Aplikace jednou pro celý počítač,** ne pro každého zvlášť. Bez hesla jde povolit pravidlem systému. **Mění vaše rozhodnutí z 24. 12.**, takže rozhodujete vy. Nevýhoda: instaluje služba se správcovskými právy a v té se letos chyby také našly [8].
6. **Firefox** mít z archivu Mozilly, pokud zkouška s eObčankou a správcem hesel ve Flatpaku neprojde (`11-obraz-systemu.md` to už nechává otevřené).
7. Pravidla udev pro běžná zařízení dodat se systémem.
8. Krátké příkazy v terminálu: Obchod je umí založit z údaje, který aplikace o sobě už má. Kolize jmen odmítnout.

### b) Zpětně slučitelné rozšíření (teď ne, jen kdyby bylo potřeba)
**Nejdřív bez účasti autorů:** tabulka v našem Obchodě (ID aplikace → co potřebuje od systému). Funguje hned a pro všechny aplikace.

Teprve kdyby tabulka nestačila, jde do běžného popisu aplikace (`metadata`) přidat vlastní oddíl. Neznámé oddíly Flatpak mlčky přeskočí (ověřeno ve zdrojovém kódu [20]).

```
[X-PROJEKT Integrace]
Verze=1
Potrebuje=bezpecnostni-klic;herni-ovladac
```

- **Cizí distribuce:** nic se nestane, aplikace běží jako dřív.
- **Náš systém:** Obchod nabídne zapnutí předem připravené a námi zkontrolované podpory.
- **Autor:** přidá do receptu `--metadata=X-PROJEKT Integrace=Potrebuje=...`. Zda to Flathub pustí, je neověřené.
- **Pevné pravidlo:** jen slova z našeho seznamu. Aplikace nikdy nedodá příkaz ani pravidlo, jinak je to díra do systému. Neznámé slovo se přeskočí.
- **Nejmenší pokus:** jedna zkušební aplikace s oddílem, ověřit (1) instalaci a běh na jiné distribuci, (2) že ho náš Obchod přečte přes `libflatpak` ještě před instalací, (3) zeptat se Flathubu. Asi půl dne.
- **Přínos:** malý, pár desítek hardwarových a podobných aplikací (odhad). Autoři pro jednu malou distribuci nic doplňovat nebudou.

(Doplňková data v popisu pro obchody, AppStream `<custom>`, se hodí hůř: při sestavení seznamu se obvykle mažou [21].)

### c) Nový formát
Nedělat, důvody nahoře.

## Izolace: dvě různé věci

- **Volitelná izolace:** kdo chce, pustí aplikaci bez ní. Máma, která klikne na cokoli, tak škodlivému programu dá fotky, hesla i banku. Takový přepínač **nezavádět**.
- **Důvěryhodná aplikace se širokým právem:** izolace zůstává pravidlem, výjimka je napsaná v popisu a někdo ji zkontroloval. To už dnes funguje (`--filesystem=host`, `flatpak-spawn --host` přes právo `org.freedesktop.Flatpak`). Flathub kontroluje práva lidmi, i jejich změny [22].

Doporučení: povinnou přísnou izolaci nevynucovat (rozbila by LibreOffice, GIMP i IDE), vlastní režim bez izolace nedělat. V Obchodě rozlišit: ověřený autor a úzká práva se dá nainstalovat hned; neověřený autor s právem „cokoli“ dostane jasné varování.

## První krok
**Hotovo 25. 12. 2026**, výsledek a rozhodnutí jsou v [22](22-zavislosti.md). Je to horší, než se tu čekalo: neopravených chyb je přes patnáct, ne dvě.


Na skutečném Ubuntu 26.04 zjistit verzi `flatpak` a `bubblewrap` a u letošních chyb jejich stav (asi hodina). Výsledek zapsat do `22-zavislosti.md` a rozhodnout, odkud Flatpak brát. Potom body 2 a 3.

## Zdroje
1. https://blog.sebastianwick.net/posts/flatpak-happenings/
2. https://modal.cx/blog/announcing-flatpak-sta/
3. Vlastní dotaz na https://flathub.org/api/v2/summary/ a `/collection/popular` (100 aplikací), 25. 12. 2026. Velikosti udává Flathub.
4. https://docs.flatpak.org/en/latest/under-the-hood.html
5. https://tesk.page/2022/05/16/response-to-flatpak-is-not-the-future/ (číslo z výsledku hledání)
6. https://blogs.gnome.org/wjjt/2021/11/24/on-flatpak-disk-usage-and-deduplication/
7. https://packages.ubuntu.com/source/resolute/flatpak
8. https://github.com/flatpak/flatpak/releases
9. https://ubuntu.com/security/CVE-2026-97023 a https://ubuntu.com/security/CVE-2026-133845 (stav se mohl mezitím změnit; ověřeny jen tyto dvě)
10. https://github.com/keepassxreboot/keepassxc/issues/12327
11. https://github.com/flatpak/xdg-native-messaging-proxy
12. https://docs.flathub.org/docs/for-app-authors/maintenance
13. https://lwn.net/Articles/1020571/ (2025)
14. https://docs.flatpak.org/en/latest/desktop-integration.html
15. https://discourse.flathub.org/t/flatpak-opencpn-udev-rule-is-missing/12368 (z výsledku hledání)
16. https://github.com/flathub/com.visualstudio.code
17. https://blogs.gnome.org/alexl/2018/01/16/fixing-flatpak-startup-times/ (z výsledku hledání)
18. https://linuxiac.com/flatpaks-future-may-leave-non-systemd-distros-behind/
19. https://github.com/tweakphp/tweakphp/issues/264 (z výsledku hledání)
20. https://github.com/flatpak/flatpak/blob/main/common/flatpak-context.c
21. https://www.freedesktop.org/software/appstream/docs/chap-Metadata.html
22. https://docs.flathub.org/blog/app-safety-layered-approach-source-to-user
