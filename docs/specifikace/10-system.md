# 10. Mapa celého systému

Co všechno musí systém umět, z čeho to uděláme a v jakém je to stavu. Sepsal technický vedoucí 23. 12. 2026 na pokyn majitele („tohle všechno musíš řešit“).

Pravidlo: **práci dělá prověřená linuxová služba, my děláme srozumitelné ovládání.** Vlastní službu píšeme, jen když žádná není.

Stav: ✔ hotovo · ◐ dělá se · ○ čeká. Pořadí 1 až 3: 1 = bez toho systém nejde používat každý den, 2 = první veřejná verze, 3 = později.

## Nastavení

| Oblast | Co člověk uvidí | Na čem stojí | Pořadí | Stav |
|---|---|---|---|---|
| Vzhled, okna, panel, obrazovka, zvuk | motiv, barvy, dok, měřítko, výstup | naše + KWin + PipeWire | 1 | ✔ |
| Internet | Wi-Fi, kabel, pevná adresa a DNS, VPN, proxy, sdílení | NetworkManager | 1 | ◐ |
| Porty a ochrana | domácí a veřejná síť, které programy smí dovnitř, vlastní porty | firewalld | 1 | ◐ |
| Účet | jméno, obrázek, heslo, další lidé v počítači, přihlášení bez hesla | AccountsService | 1 | ◐ |
| Jazyk a klávesnice | jazyk systému, formáty, rozložení a přepínání | locale1, KWin | 1 | ◐ |
| Datum a čas | pásmo, automatický čas | timedate1 | 1 | ◐ |
| Bluetooth | párování, baterie sluchátek | BlueZ | 1 | ◐ |
| Výchozí aplikace, spouštění po startu | čím se co otevře, co se samo pouští | freedesktop | 1 | ◐ |
| Napájení | uspání, zhasnutí, výkon, baterie | UPower, PowerDevil | 1 | ◐ |
| Myš, touchpad | rychlost, směr, gesta | KWin | 1 | ◐ |
| Oznámení, Nerušit | Nerušit i podle hodin, po aplikacích | náš shell | 1 | ✔ |
| Tiskárny, skenery | výchozí, stav, fronta a zkušební stránka hotové; staré tiskárny s ovladačem a skenery čekají | CUPS | 1 | ◐ |
| Zařízení a příslušenství | co je připojené, baterie, volby myší a sluchátek (Logitech, Nothing a další), cíl 95 % ([19](19-zarizeni.md)) | Solaar, libratbag, fwupd, BlueZ | 1 | ○ |
| Soukromí | kamera, mikrofon, poloha, historie | portály, PipeWire | 2 | ◐ (hotové, se skutečnou kamerou a aplikací z Flathubu nezkoušené) |
| Přístupnost | lupa, barevný filtr, vysoký kontrast, ukazatel, klávesy hotové; čtečka čeká | KWin, Orca | 2 | ◐ |
| Aktualizace | co přijde, kdy, vrátit zpět | PackageKit, Flatpak, fwupd | 1 | ○ |
| Zálohy souborů | na disk hotové, na skutečném exFAT, NTFS a USB nezkoušené; cloud čeká ([12](12-zalohy.md)) | vlastní | 2 | ◐ |
| Rodina | účet dítěte, časy, povolené aplikace | malcontent | 3 | ○ |
| O počítači | co v něm je, volné místo a úklid hotové; stav disků čeká | hostname1, UDisks | 1 | ◐ |

## Prostředí

| Oblast | Pořadí | Stav |
|---|---|---|
| Panel, menu, okna, rozvržení, rychlé nastavení | 1 | ✔ |
| Oznámení a boční panel (kalendář, přehrávač, Odkladiště) | 1 | ✔ |
| Ikony běžících programů v panelu (tray) | 1 | ◐ |
| Záložní přihlášení do běžné Plasmy, kdyby náš shell selhal | 1 | ◐ |
| Zámek, přihlášení, odhlášení, vypnutí | 1 | ◐ |
| Žádosti o heslo správce (polkit) ve vlastním vzhledu | 1 | ◐ |
| Snímek a nahrávání obrazovky | 1 | ◐ |
| Plocha se zástupci, widgety | 1 | ◐ |
| Přepínač oken Alt+Tab, přehled | 1 | ◐ (přepínač náš, přehled od KWin) |
| První spuštění | 1 | ◐ |
| Připojení flashky, telefonu, disku | 1 | ◐ (flashky a karty; telefon a zamčené disky čekají) |

## Základ systému

Doplněno po oponentuře 23. 12. 2026. Tady by první vydání nejspíš shořelo, ne na aplikacích.

| Oblast | Co musí platit | Pořadí | Stav |
|---|---|---|---|
| Obraz systému | vlastní obraz na Ubuntu 26.04 LTS, stejný začátek pro všechny. Návrh: [11](11-obraz-systemu.md) | 1 | ○ |
| Návrat po špatné aktualizaci | z nabídky při startu, bez příkazové řádky; zkouška 20 rozbitých aktualizací | 1 | ○ |
| Instalátor | vedle Windows, zmenšení disku, BitLocker, Secure Boot, cesta zpět | 1 | ○ |
| Šifrování disku | nabídnout při instalaci a říct, kam uložit obnovovací klíč. Šifrování přes TPM v Ubuntu přepíše celý disk, nejde vedle Windows [6] | 1 | ○ |
| Grafika NVIDIA | zámek, zhasnutí a uspání bez černé obrazovky. Na Kubuntu 26.04 je na ni hlášení [7] | 1 | ○ |
| Uspání notebooku | víko, spánek přes noc, probuzení s Wi-Fi a zvukem | 1 | ○ |
| Převod z Windows | složka zkopírovaná na vnější disk hotová ([13](13-prevod-z-windows.md)); přehled náhrad programů hotový ([14](14-programy-z-windows.md)); disk s Windows v počítači čeká | 2 | ◐ |
| České úřady | eObčanka, datová schránka, přihlášení bankou, podpis | 2 | ○ |
| Hovory | kamera, sdílení okna, sluchátka s mikrofonem, Teams a Meet | 2 | ○ |
| Pomoc | čitelný výpis pro toho, kdo pomáhá, hotový; vzdálená pomoc čeká | 2 | ◐ |
| Přechod na další LTS | plán do dubna 2029 | 3 | ○ |

Předem se řekne: Netflix jede nejvýš v 1080p [8].

**Vlastní aplikace** nahradí v systému ty z KDE, až projdou stejnými zkouškami. Do té doby jsou obě a cizí má na starosti riziko ztráty dat (hlavně Soubory).
**Zkoušky na skutečném počítači z flashky** (NVIDIA, úřady) mohou základ změnit, proto mají přednost, jakmile bude flashka.
**Značka Ubuntu:** upravený systém nesmí bez svolení používat jeho značky [9]. Před zveřejněním obrazu se zeptat písemně.

## Aplikace

✔ Nastavení · ◐ Soubory, Přehrávač, PDF, Fotky, Textový editor, Kalkulačka, Správce úloh, Hodiny · ◐ Obchod · ✔ Archivy (umí je Soubory, vlastní aplikace není potřeba) · ◐ Kalendář (Google, Outlook a iCloud zatím jen ke čtení z odkazu) · ○ Terminál, Fotoaparát, Kontakty.
**Nepíšeme:** prohlížeč (Firefox), poštu (Thunderbird), kancelář (LibreOffice). Jsou to roky práce velkých týmů a špatná náhrada by systému uškodila. Zařídíme jim vzhled a výchozí nastavení.

## Čtyři velká rozhodnutí

### Obchod s aplikacemi
**Bazaar je záloha** (první verze stála na něm) jen s Flathubem, v našem vzhledu a s vlastní úvodní stránkou (`obchod/`). Aplikace se instalují pro přihlášeného člověka, bez hesla správce. Systém a firmware Bazaar neumí, patří do Nastavení.
**Vlastní Obchod** (`16-obchod.md`) nad stejným základem, schválil majitel 24. 12. Instalaci a aktualizace dělá Flatpak, chyby v našem okně jsou naše.
Obchod ukáže, jestli aplikaci vydává její autor, co všechno smí a kolik zabere. Žádné reklamy ani placená místa.

### Cloudy a disky na síti
**Základ rclone**, místa se ukážou v boku Souborů. První verze: síťový disk, Nextcloud a po ověření OneDrive. **Google Disk zatím jen v prohlížeči:** sdílený klíč rclone má přestat fungovat [10], neověřená aplikace má strop 100 lidí a prověření může stát desítky tisíc dolarů (odhad cizího autora).
Připojený disk není totéž co OneDrive: bez internetu soubory nejsou. Soubory dostupné offline řešit zvlášť.
Hotové řešení z KDE pro Google Disk nejde použít: Google mu plný přístup neschválil a hlášení o blokování pokračují [2].
Háček: sdílený klíč rclone bývá u Googlu přetížený, doporučuje se vlastní [3]. **Vlastní klíč musí u Googlu a Microsoftu zaregistrovat majitel**, Google navíc aplikaci prověřuje. Není potřeba pro vývoj, jen před vydáním.
Verze rclone v Ubuntu je starší (1.60), před použitím ověřit, co z toho plyne.

### Programy z Windows
Dvojklik na `.exe` nejdřív nabídne linuxovou verzi, jinak poctivě řekne, že program tu nejspíš nepojede. Nesmí nikoho naučit spouštět přílohy z pošty. Pořadí cest:
1. **Je i pro Linux** → otevře se v Obchodě.
2. **Zkusit přes Wine**, až pod „Další možnosti“ a s varováním, každý program ve vlastní oddělené složce, aby jeden nerozbil druhý. Bez licence, rychlé, ale část programů nepojede.
3. **Skutečná Windows uvnitř** (způsob WinApps a WinBoat [4]): pro Office nebo Adobe, okna programů se ukazují mezi ostatními. Potřebuje licenci Windows, asi 8 GB paměti a 32 GB místa. Vždy volitelné. **V první verzi nebude**, 8 GB má celý náš cílový notebook.

Neslibujeme: hry s ochranou proti podvádění na úrovni systému a ovladače zařízení pro Windows. Mění se to: Fortnite je od prosince 2026 na Linuxu ve zkušební verzi a chce Secure Boot, TPM 2.0 a podepsané jádro ([14](14-programy-z-windows.md)).

### Síť a porty
Ovládá NetworkManager. Porty řídí **firewalld**, protože ho jde ovládat přes D-Bus po zónách a zná sítě z NetworkManageru [5]. `ufw`, běžný v Ubuntu, takové rozhraní nemá, obě najednou běžet nesmí.
Běžný pohled: „Doma“ a „Na veřejnosti“ a seznam „Kdo smí dovnitř“ podle názvů (Sdílení souborů, Tisk, Hry). Musí se ověřit, že „Na veřejnosti“ nerozbije tisk. Pokročilý: číslo portu, TCP nebo UDP, jen dočasně nebo natrvalo.
Přesměrování portů na routeru systém nastavit neumí spolehlivě, jen k němu ukáže cestu.

## Zdroje
Ověřeno vyhledáváním 23. 12. 2026.
1. https://github.com/kolunmi/Bazaar
2. https://invent.kde.org/network/kio-gdrive/-/issues/1 a https://bugs.kde.org/show_bug.cgi?id=508751
3. https://forum.rclone.org/t/rclone-mount-of-google-drive-aggresive-rate-limiting-by-google/48420
4. https://www.theregister.com/2026/02/14/winapps_and_winboat/
5. https://firewalld.org/documentation/man-pages/firewalld.dbus
6. https://ubuntu.com/desktop/docs/en/latest/how-to/encrypt-your-disk-with-tpm/
7. https://discuss.kde.org/t/kubuntu-26-04-lts-black-screen-after-screen-lock-or-display-power-off-wayland-nvidia-rtx-3070/48718 (jen z výsledku hledání)
8. https://help.netflix.com/en/node/30081
9. https://canonical.com/legal/intellectual-property-policy
10. https://rclone.org/drive/

Neověřeno: tvrzení o `ufw` a o hrách s ochranou proti podvádění je z obecné znalosti.
