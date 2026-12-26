# 19. Zařízení a příslušenství

Přání majitele z 24. 12. 2026: systém má fungovat se všemi zařízeními, nebo aspoň s 95 %. Potíže čeká hlavně u Logitechu a příslušenství Nothing. Stav: návrh, nic z toho není postavené ani vyzkoušené.

## Co znamená 95 %
Dvě úrovně, měří se zvlášť:

| Úroveň | Příklad | Cíl |
|---|---|---|
| **Základ funguje hned po připojení** | myš hýbe ukazatelem, sluchátka hrají, tiskárna tiskne | 95 % zařízení, která lidé mají |
| **Funguje i to, na co je na Windows program výrobce** | tlačítka a DPI myši, potlačení hluku, ekvalizér | 95 % u vybraných značek níže, jinde co jde |

Procento se počítá podle toho, kolik lidí zařízení má, ne podle počtu modelů. Dnešní číslo neznáme. Starší údaje mluví o 20 až 30 % lidí s aspoň jedním zařízením bez podpory [1], jsou ale z roku 2020 a z nedatované stránky a jde o lidi, ne o zařízení. **Dokud to nezměříme, 95 % nikomu neslibujeme.**

## Jak to postavíme
Pravidlo z mapy systému platí i tady: zařízení obsluhuje hotový projekt, my děláme jedno srozumitelné místo. Nastavení › **Zařízení** ukáže, co je připojené, baterii a jen ty volby, které zařízení opravdu umí. Člověk nemá poznat, který projekt za tím je.

| Zařízení | Na čem stavět | Co víme | Pořadí |
|---|---|---|---|
| Logitech: myši a klávesnice s přijímačem Unifying, Bolt, Lightspeed | Solaar [2] | párování, baterie, část funkcí. Protokol je uzavřený, proto se liší model od modelu a baterie občas nesedí | 1 |
| Herní myši (Logitech G a další) | libratbag [3] | DPI, tlačítka, světla; seznam podporovaných modelů | 2 |
| Razer | OpenRazer | prověřit | 2 |
| Nothing a CMF: sluchátka | BudsLink [4] nebo EarA [5] | potlačení hluku, ekvalizér, baterie. Výrobce Linux nepodporuje, protokol je odkoukaný. Ovládat je smí jen jeden program naráz | 2 |
| AirPods, Galaxy Buds | BudsLink [4] | tentýž projekt, prověřit rozsah | 2 |
| Ostatní sluchátka přes Bluetooth | BlueZ, PipeWire | kvalitní zvuk a mikrofon při hovoru, baterie | 1 |
| Opravy od výrobců (firmware) | fwupd [6] | přes 140 výrobců včetně přijímačů Logitech | 1 |
| Tiskárny a skenery | CUPS, SANE | tiskárny rozdělané, skenery čekají | 1 |
| Herní ovladače | jádro, Steam | prověřit Xbox, PlayStation, 8BitDo | 2 |
| Wi-Fi a Bluetooth v notebooku | jádro a balíček firmwaru | bez sítě si člověk nic nedoinstaluje, musí být v obrazu | 1 |
| Čtečky otisků | fprintd | jen část modelů, přihlášení heslem musí jít vždy | 2 |
| Webkamery, doky, USB zvukovky, grafické tablety | jádro, libwacom | prověřit | 2 |
| Telefony Nothing a ostatní | Zima Connect, MTP | soubory po kabelu a propojení | 2 |

## Sluchátka, která mají i mikrofon
Majitel 24. 12.: potíže, když mají sluchátka zároveň hrát a snímat hlas.

**Proč se to děje:** starší Bluetooth má dva režimy. Jeden hraje kvalitně ve stereu, ale bez mikrofonu. Druhý mikrofon umí, zato hraje mono a v nižší kvalitě. Obojí naráz nejde na Windows ani na Linuxu [7]. Program, který si jen sáhne na mikrofon, tak zhorší i hudbu [8].

Jak to vyřešíme (návrh, nevyzkoušené):
1. **Mikrofon počítače, sluchátka na poslech.** Když má počítač vlastní mikrofon, při hovoru se použije ten a zvuk zůstane kvalitní. Mikrofon sluchátek jde zapnout jedním klepnutím v rychlém nastavení.
2. **Když jiný mikrofon není,** přepne se na režim hovoru sám a po hovoru se kvalitní zvuk vždycky vrátí. Krátká zpráva řekne proč.
3. **Nejlepší dostupný hlas:** zapnuté novější kodeky pro hovory (mSBC, LC3-SWB), když je sluchátka umějí. Ověřit podporu ve 26.04.
4. **Bluetooth LE Audio** umí obojí naráz ve stereu, potřebuje ale nová sluchátka i nový Bluetooth v počítači [7]. Zapnout, až bude na Linuxu spolehlivé.
5. Aplikace, která mikrofon jen drží otevřený, kvalitu nezhorší natrvalo. Půjde vidět, která to je.

Přepínání řídí WirePlumber (`bluetooth.autoswitch-to-headset-profile`), my mu nastavíme pravidla a uděláme srozumitelné ovládání. Hlášení uživatelů říkají, že samotné vypnutí přepínání nestačí u všech programů [8].
**Hotovo, když:** na třech různých sluchátkách proběhne hovor přes Meet a Discord, po něm hraje hudba zase kvalitně a mikrofon nikdy mlčky neselže.

## Hodinky
Majitel má **CMF Watch 2**, rodina od Logitechu ani Nothing skoro nic. Hodinky se párují s telefonem, ne s počítačem, takže na nich systém nemá co rozbít. Volně dostupný Gadgetbridge pro Android uvádí Watch Pro 2 jako většinou podporované, o modelu Watch 2 jsme nic nenašli [9]. Možný přínos pro nás: oznámení a ovládání hudby v počítači přes telefon a Zima Connect. Nízká priorita.

## Pravidla
- Připojené zařízení nesmí chtít příkazovou řádku ani stahování ovladače.
- Když něco neumíme, systém to řekne lidsky: co funguje, co ne a jestli je na to aplikace v Obchodě. Mlčet je horší než přiznat.
- Práva k zařízením se nastaví v obrazu systému, jen pro člověka, který u počítače sedí.
- Dva programy se nesmějí o jedno zařízení prát.
- Seznam podporovaných zařízení bude veřejný a jen z toho, co někdo opravdu vyzkoušel.
- Údaje o počítači nikam sami neposíláme. Hlášení „tohle mi nefunguje“ jen na kliknutí a s náhledem.

## Postup
1. Vypsat zařízení, která lidé v Česku nejvíc mají: prodejnost v obchodech a otevřená data o hardwaru [1]. Z toho sto položek jako měřítko.
2. U každé ověřit u zdroje, co podporuje Linux 26.04. Vznikne první skutečné procento.
3. Nastavení › Zařízení s přijímači Logitech, pak sluchátka Nothing a herní myši.
4. Zkoušky se skutečným zařízením. Ve WSL to nejde: potřebujeme start z flashky a půjčené příslušenství. První na řadě je to, co má majitel a rodina doma.

## Zdroje
Z výsledků hledání 24. 12. 2026, samotné stránky projektů a seznamy modelů ještě přečtené nejsou.
1. https://github.com/linuxhw/hw-probe, https://github.com/linuxhw/HardwareSupport, https://wiki.ubuntu.com/Hardware_probe
2. https://github.com/pwr-Solaar/Solaar
3. https://flathub.org/apps/org.freedesktop.Piper (okno nad libratbag)
4. https://maniacx.github.io/BudsLink/nothingcmf
5. https://www.linuxlinks.com/eara-manage-nothing-cmf-earbuds/
6. https://blogs.gnome.org/hughsie/
7. https://techcommunity.microsoft.com/blog/windowsosplatform/cutting-the-wire-without-cutting-the-audio-quality/4447942
8. https://bugs.kde.org/show_bug.cgi?id=491511, https://pipewire.pages.freedesktop.org/wireplumber/daemon/configuration/bluetooth.html
9. https://gadgetbridge.org/gadgets/wearables/nothing
