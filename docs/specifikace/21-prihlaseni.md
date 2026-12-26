# 21. Přihlášení, odemknutí a způsoby ověření

Zadání majitele 25. 12. 2026: přihlašovací obrazovka vybíraná v Nastavení, otisk, obličej, klíč „a počítat se vším“. Návrh vzhledu: `navrhy/2026-12-25-prihlaseni-3` (jednodušší karta, mění `-2`). Nic z toho zatím není postavené.

## Co člověk uvidí
- Dvě obrazovky: **Uprostřed** (výchozí) a **Rodina**. Zámek má stejnou kartu, ať je odemknutí a přihlášení totéž.
- Heslo jde psát vždycky a hned. Ostatní způsoby běží vedle něj, nikdo mezi nimi nemusí přepínat.
- **Vidět je jen obrázek, jméno a políčko.** Prst se zkouší sám, prozradí ho značka v políčku. Další způsoby se ukážou jako ikonky až po kliknutí na tři tečky, a jen ty, které má člověk nastavené. Kdo má jen heslo, nemá ani tečky.
- **Obličej se zkouší sám, bez klikání** (návrh po dotazu majitele 25. 12.). Kamera se zapne, až když člověk počítač probudí: víko, klávesa nebo myš. Po poznání se rovnou ukáže plocha. Po ručním zamčení čeká na nový dotek, aby se počítač hned zase neodemkl. Když tvář do pár vteřin nepozná, kamera se vypne a zůstane heslo nebo prst.
  - Neověřeno: zámek KDE pouští souběžně s heslem jen otisk, obličej ne. Buď půjde zvolený způsob spouštět sám, nebo bude potřeba úprava. Bez toho se obličej nevydá.
- Ikonky mají jméno při najetí, na výběru z klávesnice a pro čtečku obrazovky. Řada je stejně vysoká zavřená i otevřená, karta neposkočí.
- Pokyny a chyby jsou v políčku, nepřidávají řádek. Při psaní zmizí, čtečka obrazovky je přečte.
- **Každá velikost obrazovky:** karta roste s obrazovkou, písmo neklesne pod 14 px a tlačítka pod 44 px. Na nízké obrazovce jsou hodiny vedle karty, u „Rodiny“ se na úzké a nízké ostatní lidé zmenší do řady. Zkouší se 853 × 533, 1024 × 768, 1366 × 768, 1920 × 1080, 3440 × 1440, 3840 × 2160 a 1080 × 1920.
- Každý neúspěch řekne, co dělat dál. Po pěti pokusech prstem, obličejem nebo PINem zbude heslo.

| Způsob | Odemknutí, výměna lidí | První přihlášení po zapnutí | Místo hesla správce |
|---|---|---|---|
| Heslo | ano | ano | ano |
| PIN | ano, jen s bezpečnostním čipem (TPM) | ne | ne |
| Otisk | ano | jen když si to člověk zapne | ano |
| Obličej | ano, jen s infračervenou kamerou | ne | ne |
| Bezpečnostní klíč (FIDO2) | ano | jen když si to člověk zapne | ano |
| Čipová karta | ano, firemní | jen když si to člověk zapne, úschovnu neotevře | ano |

- **Po zapnutí jednou heslo.** Heslem se otevírá úschovna hesel, prstem ani obličejem to nejde. Kdo to vypne, toho se úschovna zeptá později sama a Nastavení to řekne předem.
- **Obličej jen s infračervenou kamerou.** Howdy samo píše, že ho může oklamat dobře vytištěná fotka a že nemá být jediným ověřením [1]. S obyčejnou kamerou volbu nenabídneme a řekneme proč.
- Dál se počítá s účtem bez hesla, prošlým a zamčeným účtem, účtem mimo seznam, firemním účtem, Caps Lockem, jazykem klávesnice, klávesnicí na obrazovce, čtečkou obrazovky a víc obrazovkami.

## Jak to dělají ostatní (zjištěno 25. 12. 2026)
| Systém | Co jsme zjistili | Co z toho bereme |
|---|---|---|
| macOS | člověk se vybere a jen přiloží prst; heslo po zapnutí, po 48 hodinách a po pěti chybách [4] | prst bez výběru způsobu, heslo po zapnutí a po pěti chybách |
| Ubuntu 26.10 (GNOME) | všechny způsoby jsou v nabídce za jedním tlačítkem [5] | jedno tlačítko „více“ |
| ChromeOS | řada ikonek s jedním měnícím se popiskem, chyba zatřese [6] | ikonky, jeden text |
| Windows 11 | když tvář nebo prst nepozná, nabídne hned vedle PIN [7] | náhrada je po ruce, heslo jde psát pořád |

Rozložení přihlašovací obrazovky Windows a macOS dokumentace nepopisuje, návrh GNOME se nepodařilo načíst.

## Na čem to stojí
| Věc | Základ | Stav |
|---|---|---|
| Přihlašovací obrazovka | greetd a náš program, obraz kreslí KWin | v Ubuntu 26.04 |
| Otisk | `fprintd` | v Ubuntu 26.04 |
| Klíč | `pam_u2f` | balíček neověřen |
| Čipová karta | SSSD | neověřeno |
| Obličej | Howdy | v Ubuntu není, stav pro 26.04 neověřen |
| PIN | bezpečnostní čip, vlastní část | neověřeno |

## Rozhodnutí po oponentuře (25. 12. 2026)
SDDM ověřuje jen jednu věc naráz: když čeká na prst a přijde heslo, druhý pokus odmítne [2]. Zámek od KDE umí heslo a otisk souběžně, obličej jen jako zvolený způsob místo hesla [3] (čteno ve vývojové větvi, v Plasmě 6.6 ověřit).

**První verze, bez vlastní bezpečnostní služby:**
- **Přihlašovací obrazovka:** jen heslo. Otisk po zapnutí je stejně ve výchozím stavu vypnutý. Karta je nakreslená tak, aby další způsoby šly přidat bez přestavby.
- **Zámek:** heslo a otisk nativně přes KDE. Naše část jen kreslí.
- **Výměna lidí:** ověřit, zda jde vést přes zámek už běžícího sezení. Pak na ni otisk platí také.
- **Heslo správce:** otisk jen pro místní aktivní sezení a s oknem, které řekne, kdo a co žádá. Nikdy pro `sudo` ani na dálku: útočník by si počkal, až člověk přiloží prst.
- **Změna přihlašovací obrazovky:** vždy heslo, ne prst. Tapeta se službě předá jako otevřený soubor, ne cesta.

**Prst přímo v SDDM až potom**, přes službu s jednorázovou propustkou. Původní podoba byla děravá (přijala by i cizí špatné heslo). Smí se stavět jen s tímhle:
1. Propustka platí jen k prázdnému heslu; psaní, „přestaň“ nebo změna účtu ji zničí.
2. Krok je zapojený jen ve službě PAM `sddm`, nikdy v `common-auth`. Propustka je svázaná s účtem, seatem a číslem pokusu.
3. Volat smí jen přihlašovací obrazovka na aktivním seatu, ověřená přes peercred a logind. Systémové účty ani jiný než vyžádaný člověk neprojdou.
4. Čtečka má jediného vlastníka a pokusy jdou za sebou. Zrušený pokus propustku nevydá.
5. Prázdné heslo bez propustky u účtu s heslem skončí hned, aby nezvyšovalo počítadlo chyb a nezamklo firemní účet.
6. Pokusy a „po zapnutí heslo“ hlídá služba, ne obrazovka. Počítadlo nuluje jen heslo.
7. Když služba chybí nebo spadne, heslo funguje dál.

## Rozhodnutí majitele 25. 12. 2026: greetd ano, LinuxHello zatím jen zmrazená kopie
- **Přihlašovací obrazovka stojí na greetd.** Podmínka majitele byla, že SDDM nejde přizpůsobit pár úpravami. Ověřeno v kódu: SDDM odpoví napsaným heslem na každou otázku (`Display::slotRequestChanged`) a chybovou zprávu bere jako neúspěch (`slotAuthError`). Vzhledem to spravit nejde, jen vlastní verzí SDDM. Tím padá i jednorázová propustka výše.
- **LinuxHello** je uložený v `cizi/linux-hello`, bez aktualizací a bez zapojení. Přejít na něj jde později, podmínky jsou v `22-zavislosti.md`. Kde se níže píše o motoru, platí to až pro tu dobu.
- První verze umí jen heslo. Obrazovka ukazuje otázky a zprávy tak, jak přijdou, takže další způsoby nebudou chtít přestavbu.

## Posouzení LinuxHello
Prošel jsem zdrojový kód a dokumentaci (`LinuxHello/linux-hello`, verze `e508067` z 24. 12. 2026). Nic z něj jsem nespustil.

**Umí:** PIN vázaný na čip TPM, prst přes fprintd, obličej přes Howdy (ve výchozím stavu jen s infračervenou kamerou), souběžně; přihlášení, zámek a `sudo`; passkey ve Firefoxu a Chromiu; obnovu po zapomenutém PINu; rozhraní na systémové sběrnici, na které jde napojit vlastní obrazovku. Cílí na Plasmu a Ubuntu 26.04. Odmítá vzdálená sezení. Když neběží, zůstane heslo.

**Chybí nebo vadí:** žádné vydání ani nezávislá kontrola; jeden člověk od 1. 11. 2026, kód z velké části psaný s AI; zkoušeno jen ve virtuálním stroji se softwarovým TPM; čeština není; úschovnu KWallet nepoužívá; grafické okno na heslo správce v kódu zapojené jsem nenašel; weby ho vidí jako bezpečnostní klíč, ne jako vestavěné ověření; název může narazit na Windows Hello (sami píšou střední riziko).

**Doporučení:**
- Vzít ho jako motor místo vlastní služby `overeni` a propustky. Vlastní kopie zafixovaná na jedné verzi, úpravy malé a oddělené, aby šly brát jejich opravy. Bezpečnostní jádro sami nepřepisovat.
- Naše zůstane, co člověk vidí: obě obrazovky, zámek, Nastavení, čeština, okno hesla správce.
- Do prvního vydání jen jako volba označená „zkušební“, ve výchozím stavu vypnutá. Zapnout pro všechny až po zkoušce na skutečném TPM a nezávislé bezpečnostní kontrole.
- Zveřejnění kopie nebo oslovení autora jen se souhlasem majitele.

**Důsledek: greetd místo SDDM.** SDDM otázku modulu neukáže a každou chybovou zprávu bere jako neúspěch, proto od něj LinuxHello odešel. Nástupce SDDM od KDE vlastní vzhledy nepodporuje. greetd předá obrazovce každou otázku i zprávu a obrazovka je samostatný program, takže prst půjde i na přihlašovací obrazovce. Je v Ubuntu 26.04 (0.10.3).
- Ztráta: hotové vzhledy SDDM z internetu nepůjdou použít. „Přidat vlastní“ bude složka se vzhledem pro naši obrazovku.
- Nastavení dál ukazuje skutečnost: kdyby někdo přepnul na SDDM nebo jiný program, pozná se to a nabídne se návrat.

## Výběr obrazovky v Nastavení
- Čte se skutečný stav: který přihlašovací program systém spouští (`display-manager.service`), co spouští greetd (`/etc/greetd/config.toml`) a jaký vzhled má naše obrazovka. Soubory se sledují. Cizí program nebo obrazovka má vlastní dlaždici a nabídne se návrat.
- Zápis přes službu s heslem správce, pak se výsledek znovu přečte.
- Tapeta a barvy se pro přihlašovací obrazovku kopírují do systémové složky, protože domovskou složku nevidí.
- Cizí vzhled spouští kód před přihlášením: varování, a když nenaběhne, použije se náš.

## Pořadí stavby
1. Obě obrazovky a výběr v Nastavení, jen heslo.
2. Otisk na zámku, přidání prstu v Nastavení, pak místo hesla správce. Zkoušky s náhradou čtečky.
3. Bezpečnostní klíč.
4. Obličej, až bude infračervená kamera na zkoušku. Kamera riziko oklamání snižuje, neodstraňuje.
5. PIN a čipová karta.
6. Prst přímo na přihlašovací obrazovce, se všemi podmínkami výše a novou oponenturou.

## Jak se to ověří
- Náhrada čtečky: pozná, nepozná, odpojí se uprostřed, neodpovídá, pozná jiného člověka.
- Propustka: nejde použít dvakrát, po 10 s, pro jiný účet ani z jiného programu.
- Služba zabitá v každém kroku: heslo funguje dál.
- Skutečné SDDM a čtečka jdou vyzkoušet až na počítači.

- Neověřeno: skutečné soubory PAM v Ubuntu 26.04 včetně `nullok`, pravidla `fprintd`, úschovna v kombinaci s otiskem.

## Zdroje
1. https://github.com/boltgolt/howdy
2. https://github.com/sddm/sddm/blob/develop/src/daemon/Display.cpp (`startAuth`)
3. https://github.com/KDE/kscreenlocker/blob/master/greeter/pamauthenticators.cpp
4. https://support.apple.com/guide/mac-help/use-touch-id-mchl16fbf90a/mac
5. https://ubuntu.com/desktop/docs/en/latest/how-to/log-in-using-a-smart-card/
6. https://chromium.googlesource.com/chromium/src/+/refs/heads/main/ash/login/ui/login_auth_factors_view.h
7. https://support.microsoft.com/en-us/windows/configure-windows-hello-dae28983-8242-bb2a-d3d1-87c9d265a5f0
