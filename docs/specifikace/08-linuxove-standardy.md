# 8. Linuxové standardy

Zásada: **vlastní je vzhled a ovládání, pod ním je běžný Linux.** Co má společný standard, používáme beze změn. Díky tomu fungují cizí aplikace a opravy z KDE, Waylandu a jádra dostáváme zadarmo.

## Co na čem stojí

| Část prostředí | Standard | Co z toho má člověk |
|---|---|---|
| Menu, hledání, připnuté aplikace | Desktop Entry, Desktop Menu [1][2] | každá nainstalovaná aplikace se objeví sama |
| Ikony | Icon Theme [3] | naše sada jde vyměnit, chybějící ikonu doplní aplikace |
| Oznámení v postranním panelu | Desktop Notifications [4] | oznámení chodí ze všech aplikací |
| Přehrávač | MPRIS [5] | ovládá prohlížeč, Spotify i místní hudbu stejně |
| Výchozí aplikace | MIME Applications [6] | platí i mimo naše prostředí |
| Spuštění po přihlášení | Autostart [7] | jeden seznam pro všechny aplikace |
| Uložení nastavení | XDG Base Directory [8] | záloha a přenos běžným způsobem |
| Ikony aplikací na pozadí | StatusNotifierItem [9] | Discord, Steam |
| Světlý a tmavý motiv, akcent, kontrast | portál Settings [10] | cizí aplikace se přizpůsobí samy |
| Kalendář | iCalendar a CalDAV přes hotovou knihovnu KDE | události ze serveru, který člověk už používá. Knihovnu vybere prototyp |
| Okna | Wayland, správce oken KWin beze změn | viz níže |

## Pravidla

1. Vlastní formát nebo rozhraní jen tam, kde standard není. Zapíše se sem s důvodem. Zatím: Odkladiště a služba zařízení.
2. Data člověka nejsou nikdy jen v našem formátu.
3. Chybu v cizí části hlásíme a opravujeme u jejího autora.
4. Aplikace spuštěná jinde (GNOME, Plasma, Cinnamon) se chová stejně. Nic nevyžaduje naše prostředí.
5. Každý řádek tabulky má test s cizí aplikací, ne jen s naší.

## Kde standard omezuje návrh

- **Tlačítka oken.** Vlastní rám dostane jen aplikace, která si o něj řekne [11]. Aplikace z GNOME a některé prohlížeče si kreslí záhlaví samy a naše dvě tlačítka v nich nebudou. Sjednotit se dá jen pořadí a to, která tlačítka ukážou. Stejná nabídka rozvržení proto musí jít otevřít i klávesou Super+Z a pravým klikem na ikonu v panelu. **Neověřeno, úkol prototypu.**
- **Rozvržení oken.** KWin má přichycení na poloviny a čtvrtiny i vlastní dlaždice. Mezera je nastavitelná, naše výchozí hodnota je 0. Starší chyby s nulovou mezerou jsou opravené v 6.2 a 6.6.0 [12][13]. U hlášení, že se mezera po restartu vrátila na 4, chybí číslo opravené verze [14], proto ho prototyp otestuje.
- **Průhlednost** kreslí KWin. Cizí aplikace mají vlastní neprůhledné pozadí a zůstanou takové.

## Zdroje

Ověřeno 23. 12. 2026.

1. https://specifications.freedesktop.org/desktop-entry-spec/latest/
2. https://specifications.freedesktop.org/menu-spec/latest/
3. https://specifications.freedesktop.org/icon-theme-spec/latest/
4. https://specifications.freedesktop.org/notification-spec/latest/
5. https://specifications.freedesktop.org/mpris-spec/latest/
6. https://specifications.freedesktop.org/mime-apps-spec/latest/
7. https://specifications.freedesktop.org/autostart-spec/latest/
8. https://specifications.freedesktop.org/basedir-spec/latest/
9. https://www.freedesktop.org/wiki/Specifications/StatusNotifierItem/
10. https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Settings.html
11. https://wayland.app/protocols/xdg-decoration-unstable-v1
12. https://bugs.kde.org/show_bug.cgi?id=487954
13. https://bugs.kde.org/show_bug.cgi?id=488138
14. https://bugs.kde.org/show_bug.cgi?id=510131
