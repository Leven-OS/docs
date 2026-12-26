# 5. Zima Connect: rozbor kódu a integrace

Stav k 23. 12. 2026, verze 0.5.5, commit `b037859`. Četl jsem jádro, server, desktopovou a část androidové aplikace. **Nic jsem nespouštěl a v repozitáři nic neměnil.** Čísla řádků platí pro tento commit.

## Verdikt

**Použijeme síťové jádro, okno ne.** `zima-connect-net` má dobrý návrh: přímé šifrované spojení, domácnost s podepsanými pravidly, zapečetěná fronta pro vypnutá zařízení. Taková kombinace v KDE Connectu není. Pro veřejnost zatím hotové není: našel jsem místo, kde se může ztratit soubor, a příliš otevřené výchozí nastavení.

Prostředí na něm nesmí stát. V P1 zařízení nejsou, přijdou v P2 po splnění bodů Z1 až Z3.

## Co využít

| Část | Kam v našem desktopu |
|---|---|
| Párování kódem, `Node` a události | služba Zařízení |
| Posílání souborů a textu, fronta pro offline zařízení | Odkladiště |
| Polička na domácím serveru | Odkladiště, záložka „Doma“ |
| Baterie, zvonění | Moje zařízení |
| Oznámení, SMS, hovory | naše oznámení |
| Lidé a jejich barvy | kdo co poslal |
| LocalSend a Quick Share | „Zařízení v okolí“, zapíná se na chvíli |
| Soubory telefonu | správce souborů, P3 |
| Obrazovka telefonu | samostatné okno, P3 |

Nevyužijeme okno Tauri, vlastní aktualizátor, ikonu v liště ani jeho oznámení. Vše už máme.

## Co opravit

### A. Před jakýmkoli zapojením

| # | Nález | Kde | Oprava |
|---|---|---|---|
| A1 | **Ztráta souboru z fronty.** Příjemce potvrdí převzetí, i když uložení selhalo, třeba kvůli plnému disku. Server pak jedinou kopii smaže | `lib.rs:1467–1474` | potvrdit jen úspěch a trvalé odmítnutí. Při přechodné chybě nechat na serveru |
| A2 | **Počítač přestane přijímat.** Při návalu nad 64 událostí smyčka v desktopu skončí a už se nespustí. Android tento stav ošetřuje | `main.rs:121, 150, 217`, `lib.rs:367` | rozlišit „zaostávám“ a „konec“, po zaostání načíst stav znovu |
| A3 | **Tajný klíč zařízení** se ukládá bez omezení práv. Když je poškozený, potichu vznikne nový a všechna párování přestanou platit | `lib.rs:2289–2298` | práva 0600, poškozený klíč = chyba, ne nový klíč |
| A4 | **Poškozený soubor = tiché vynulování.** Výpadek proudu při zápisu smaže domácnost nebo párování | `hub.rs:97, 134`, `store.rs:24, 29`, `lib.rs:2284` | zápis vedle a přejmenovat, záloha, chybu hlásit |
| A5 | **Ovládání počítače je zapnuté od začátku** a přímé párování povolí úplně vše | `settings.rs` (`allow_remote`), `lib.rs:823` | ovládání, SMS, obrazovka a soubory vypnuté, zapnout pro každé zařízení |
| A6 | Přijatý odkaz se sám otevře a text sám přepíše schránku | `main.rs:220, 281` | oznámení s tlačítkem Otevřít nebo Kopírovat. Automaticky jen u vlastních zařízení po povolení |
| A7 | Místní server se soubory telefonu nemá heslo ani kontrolu adresy. Přečte je každý program i jiný uživatel počítače | `webdav.rs:52, 179` | náhodný klíč v adrese a kontrola hlavičky Host, později úplně nahradit |

### B. Před veřejným vydáním

| # | Nález | Kde | Oprava |
|---|---|---|---|
| B1 | Aktualizace ověřuje jen otisk ze stejného místa jako soubor. Kdo ovládne účet, ovládne všechna zařízení. Desktop pokračuje, i když otisk chybí | `updater.rs` (`download`), `update.rs` | podpis klíčem mimo GitHub, chybějící otisk = stop. Na Linuxu jen přes balíčky |
| B2 | Heslo správce serveru získá první, kdo stránku v síti otevře | `main.rs` serveru, `setup` | jednorázový kód z výpisu serveru |
| B3 | Heslo chrání 50 000 kol SHA-256, brzda hádání nebrání souběžným pokusům. Stránka běží přes HTTP | tamtéž, `hash_password`, `login` | Argon2id, limit na adresu, HTTPS |
| B4 | Neznámý požadavek ukončí spojení. Starší a novější verze si přestanou rozumět | `lib.rs:48`, `proto.rs` | na začátku výměna verze a schopností |
| B5 | Odebrané zařízení zůstává důvěryhodné, dokud si ostatní nestáhnou změnu. Bez serveru neomezeně | `lib.rs` (`authorize`), `household.rs` | platnost podepsaných údajů a upozornění na staré |
| B6 | Žádný limit spojení ani čas na poslání požadavku | `lib.rs` (`handle_incoming`) | limity a čas 10 s |
| B7 | Přijímaný soubor se píše rovnou pod konečným jménem. Po pádu zůstane polovina, která vypadá celá | `lib.rs:1387, 1530, 2229` | přípona `.part` a přejmenovat, jak už to dělá LocalSend. Předem ověřit místo |
| B8 | Polička není na serveru šifrovaná, fronta ano | `shelf.rs` | šifrovat pro zařízení dané osoby. Do té doby to v rozhraní říct |
| B9 | Server může starou položku fronty doručit znovu | `lib.rs` (`open_entry`) | pamatovat si doručená čísla |
| B10 | Spoléhá na veřejné servery iroh. Podle jejich dokumentace nejsou pro ostrý provoz [1] | `lib.rs` (`presets::N0`) | placené sdílené nebo dva vlastní |
| B11 | LocalSend a Quick Share jsou vidět pořád, i v kavárně, a žádost vytáhne okno do popředí | `settings.rs`, `main.rs` | vidět 10 minut na vyžádání, jen oznámení |
| B12 | README a LICENSE říkají GPL-3.0, jádro MPL-2.0 | `core/Cargo.toml:8` | viz Licence níže |

### C. Rychlost a údržba

| # | Nález | Kde | Oprava |
|---|---|---|---|
| C1 | Každý požadavek otevře nové spojení, i každý pohyb myši. Okno navíc každých 5 s zkouší všechna zařízení | `lib.rs:1607`, `+page.svelte:154` | jedno trvalé spojení na zařízení, stav z něj |
| C2 | Dotaz na server každých 45 s i bez práce | `lib.rs:52` | server sám ohlásí změnu |
| C3 | Soubory telefonu jdou po kouscích jako text (base64 v JSON), asi o třetinu větší | `localfs.rs`, `proto.rs` | přenášet přímo, jako u posílání |
| C4 | Ovládání myši používá X11. Na Waylandu nezasáhne nativní okna | `remote.rs`, `Cargo.toml:29` | portál RemoteDesktop, uživatel ho potvrdí |
| C5 | Chyby jsou anglické věty a kód se podle jedné z nich rozhoduje | `lib.rs` (`sync`) | kódy chyb, texty až v rozhraní |
| C6 | `lib.rs` má 2 343 řádků, čtyřikrát stejný blok pro dotaz a odpověď | `lib.rs` | rozdělit: spojení, domácnost, fronta, zařízení |
| C7 | `zima-connect-core` nikdo nepoužívá a jeho popis vydává jiný protokol za skutečný | `core/` | odstranit. README a docs přepsat podle skutečnosti |

Pozor u šifrování: používá zavedené knihovny, ale vlastní složení. Je to můj rozbor, ne bezpečnostní audit. Fronta je šifrovaná stálým klíčem zařízení, takže jeho krádež odhalí i dřív zachycené položky. Před vydáním má návrh vidět nezávislý odborník.

## Jak bude zapojený

```
Odkladiště, Oznámení, Nastavení (náš shell)
        │  D-Bus, rozhraní Devices1
Služba Zařízení ── zima-connect-net ── telefon, počítač, domácí server
```

- Nový program `zima-connectd` v repozitáři Zima Connect: jen jádro a D-Bus, bez okna. Spouští se, až když je spárované zařízení nebo ho uživatel přidává.
- Rozhraní je naše a popsané v našem repozitáři. Když Zima Connect neobstojí, stejné rozhraní udělá převodník na KDE Connect.
- Okno Tauri zůstává pro Windows a jiné desktopy. Na našem desktopu se neinstaluje. Dvě kopie se stejným klíčem naráz běžet nesmí, hlídá to zámek složky.
- Sezení D-Bus nechrání před programy téhož uživatele. SMS a obrazovka proto vyžadují potvrzení v našem okně, Flatpak k rozhraní nesmí.

### Návrh rozhraní `Devices1`

```xml
<interface name="<ID>.Devices1">
  <property name="Version" type="u" access="read"/>
  <property name="State" type="s" access="read"/>        <!-- off, starting, ready, error -->
  <property name="NearbyVisibleUntil" type="t" access="read"/>
  <method name="ListDevices"><arg type="aa{sv}" direction="out"/></method>
     <!-- id, name, kind, owner, ownerHue, mine, online, battery, charging, can(as) -->
  <method name="StartPairing"><arg name="code" type="s" direction="out"/><arg name="expires" type="t" direction="out"/></method>
  <method name="Pair"><arg name="code" type="s" direction="in"/><arg name="id" type="s" direction="out"/></method>
  <method name="Unpair"><arg name="id" type="s" direction="in"/></method>
  <method name="SendFiles"><arg name="id" type="s" direction="in"/><arg name="files" type="ah" direction="in"/><arg name="names" type="as" direction="in"/><arg name="transfer" type="s" direction="out"/></method>
  <method name="SendText"><arg name="id" type="s" direction="in"/><arg name="text" type="s" direction="in"/><arg name="transfer" type="s" direction="out"/></method>
  <method name="CancelTransfer"><arg name="transfer" type="s" direction="in"/></method>
  <method name="Ring"><arg name="id" type="s" direction="in"/><arg name="on" type="b" direction="in"/></method>
  <method name="SetPermission"><arg name="id" type="s" direction="in"/><arg name="what" type="s" direction="in"/><arg name="allowed" type="b" direction="in"/></method>
  <method name="SetNearbyVisible"><arg name="seconds" type="u" direction="in"/></method>
  <method name="AnswerOffer"><arg name="offer" type="s" direction="in"/><arg name="accept" type="b" direction="in"/></method>
  <signal name="DeviceChanged"><arg type="a{sv}"/></signal>
  <signal name="DeviceRemoved"><arg type="s"/></signal>
  <signal name="TransferChanged"><arg type="a{sv}"/></signal>  <!-- transfer, state, done, total, error -->
  <signal name="Received"><arg type="a{sv}"/></signal>         <!-- from, kind, path nebo text -->
  <signal name="OfferReceived"><arg type="a{sv}"/></signal>    <!-- offer, from, pin, files -->
</interface>
```

Soubory předáváme otevřené, ne jako cestu, aby šly poslat i z uzavřených aplikací. `state`: `sending`, `delivered`, `queued`, `failed`. Chyby jako kódy: `Offline`, `NotAllowed`, `NoSpace`, `TooLarge`, `CodeExpired`, `Internal`.
SMS, hovory a polička dostanou vlastní rozhraní, až přijdou na řadu.

### Co uvidí člověk

- **Přidat telefon:** QR kód, odkaz na aplikaci, „Připojeno: Telefon Jana“. Nic víc. Povolení až při první potřebě.
- **Poslat:** přetáhnout na telefon v Odkladišti. „Posílám“, „Doručeno“, „Dorazí, až se telefon připojí“.
- **Bez domácího serveru:** „Telefon teď není dostupný. Zkusit znovu, až bude?“ Nabídneme podržení v počítači.
- **Přijato:** oznámení s náhledem, Otevřít, Ukázat ve složce. Uloží se do Stažené.
- Název Zima Connect ukáže jen Nastavení a aplikace v telefonu.

**Meze Androidu:** aplikace na pozadí nesmí číst schránku, proto telefon → počítač vyžaduje jedno klepnutí. Počítač → telefon může být samo. SMS a hovory pustí obchod Google Play jen s výjimkou. Existuje pro aplikace k připojeným zařízením, musí se o ni ale žádat a není jistá [2].

## Pořadí práce

| Krok | Obsah | Hotovo, když |
|---|---|---|
| Z1 | A1 až A4 | testy: plný disk, 1 000 událostí naráz, poškozené soubory. Nic se neztratí |
| Z2 | A5 až A7, bezpečné výchozí stavy | nově spárované zařízení umí jen soubory, text a zvonění |
| Z3 | B4, C1, C2, C5: trvalé spojení, verze, kódy chyb | v klidu pod 0,5 % procesoru se třemi zařízeními po dobu hodiny |
| Z4 | `zima-connectd` a `Devices1` | Odkladiště pošle soubor na telefon a zpět, pád služby panel nepozná |
| Z5 | ostatní body B, podpisy, vlastní servery, audit | první veřejné vydání |
| Z6 | SMS, polička, potom soubory a obrazovka telefonu | podle zájmu |

Z1 a Z2 dávají smysl i samy o sobě, pomůžou i dnešním uživatelům aplikace.

## Licence a název

- **Licence:** celé GPL-3.0-or-later, stejně jako desktop. MPL-2.0 u jádra by dávala smysl jen tehdy, kdybyste chtěli, aby ho používaly i uzavřené aplikace. Knihovny třetích stran prověřit nástrojem `cargo deny`. Pokud do repozitáře přispěl někdo další, musí souhlasit.
- **Název: doporučuji přejmenovat před veřejným vydáním.** Výrobce serverů ZimaBoard a systému ZimaOS (IceWhale) podal přihlášky známky ZIMA pro počítače a síťová úložiště [4]. Vaše aplikace se navíc do ZimaOS přímo balí, záměna je tedy snadná. Jestli byly známky zapsané a kde platí, jsem neověřil. Posoudit to má právník.

## Zdroje

1. [iroh: veřejné servery](https://docs.iroh.computer/iroh-services/relays/public), [sdílené servery](https://docs.iroh.computer/iroh-services/relays/shared)
2. [Google Play: SMS a hovory](https://support.google.com/googleplay/android-developer/answer/10208820?hl=en)
3. [Zima Connect](https://github.com/jirkacepelka/zima-connect), [enigo 0.3, volitelná podpora Waylandu](https://crates.io/crates/enigo/0.3.0)
4. [Justia: přihlášky známek IceWhale](https://trademarks.justia.com/owners/shanghai-icewhale-technology-limited-4701136)

Zdroje 1, 2 a 4 čteny přes výsledky vyhledávání.
