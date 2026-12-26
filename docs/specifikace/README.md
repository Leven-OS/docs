# Specifikace

Napsal technický vedoucí 23. 12. 2026 z pověření majitele („dělej rozhodnutí“). Majitel může kterékoli vrátit.
Co tu není, není rozhodnuté. Při sporu platí [zadání](../ZADANI.md), pak specifikace, pak mockup.

| Dokument | Odpovídá na |
|---|---|
| [1. Design systém](01-design-system.md) + [tokeny](tokens.json) + [vzorník](vzornik.html) | zaoblení, mezery, písmo, barvy, pohyb |
| [2. Chování](02-chovani.md) | co se stane po kliknutí na cokoli |
| [3. Práce ve více prostředích](03-vice-prostredi.md) | plochy, monitory, jiný desktop, více lidí, více zařízení |
| [4. Architektura](04-architektura.md) | z čeho se to skládá, pády, co ověří prototyp |
| [5. Zima Connect](05-zima-connect.md) | rozbor kódu, co využít, co opravit, rozhraní |
| [6. Kvalita](06-kvalita.md) | rychlost, přístupnost, soukromí, testy |
| [7. Chod projektu](07-projekt.md) | rozhodnutí na začátek, licence, vydávání, cesta k OS, rizika |
| [9. Design jazyk aplikací](09-jazyk-aplikaci.md) | stavba oken, prvky, Soubory, Přehrávač, PDF |
| [8. Linuxové standardy](08-linuxove-standardy.md) | na čem prostředí stojí, kde standard omezuje návrh |
| [10. Mapa systému](10-system.md) | co všechno systém musí umět, obchod, cloudy, programy z Windows, porty |
| [11. Obraz systému](11-obraz-systemu.md) | rozdělení disku, aktualizace a návrat, stavba obrazu, zkoušky |
| [12. Zálohy souborů](12-zalohy.md) | podoba na disku, průběh, obnova, zkoušky |
| [13. Převod z Windows](13-prevod-z-windows.md) | co jde a nejde převést, průběh |
| [14. Programy z Windows](14-programy-z-windows.md) | čím je nahradit, zdroje |
| [15. Hodiny](15-hodiny.md) | budík, minutka, stopky |
| [16. Obchod](16-obchod.md) | Obchod nad Flathubem, průběh stahování |
| [17. Kalendář](17-kalendar.md) | události, opakování, připomenutí |
| [18. Stažené instalátory](18-stazene-instalatory.md) | co se stane po poklepání na .exe a .AppImage |
| [19. Zařízení](19-zarizeni.md) | cíl 95 %, Logitech, Nothing, sluchátka, tiskárny, firmware |
| [20. Podrobný plán do vydání](20-plan-do-vydani.md) | každý kus práce po etapách a kdy je hotový |
| [21. Přihlášení](21-prihlaseni.md) | přihlašovací obrazovka, zámek, otisk, obličej, klíč, PIN |
| [22. Závislosti](22-zavislosti.md) | cizí kód, odkud je a kdo rozhoduje o nové verzi |
| [23. Instalace pro programy](23-instalace-programy.md) | jak si o aplikaci řeknou programy a AI agenti |
| [24. Formát aplikací](24-format-aplikaci.md) | proč nedělat vlastní Flatpak, zpráva pro majitele |
| [25. Zapojení Zima Connect](25-zima-connect-zapojeni.md) | služba, přijímání, sdílení, zadání pro Zima Connect, etapy |
| [26. Ostrůvek](26-ostruvek.md) | výřez nahoře uprostřed: co ukazuje, kdy, vztah k oznámením, etapy (nepostavené) |

Pořadí verzí: **P1** první použitelná, **P2** první veřejná, **P3** později.

## Nejdůležitější rozhodnutí

1. Základ je Plasma 6.6, vzhled celý náš. Tři pokusy v prototypu ho můžou vyvrátit.
2. Zaoblení je 4, 6, 8 a kruh.
3. Čitelnost hlídá skript i pro nejhorší možnou tapetu.
4. Výchozí je jedna plocha, panel ukazuje okna ze všech.
5. Instalace nikdy nenahradí stávající desktop a jde vrátit.
6. Ze Zima Connect bereme jádro. Nejdřív se v něm opraví ztráta souborů a otevřené výchozí nastavení.
7. Propojení s telefonem a dalšími zařízeními a Jednoduchý režim přijdou v P2, první verze na nich nestojí.
8. Nic neodesíláme.

## Co může rozhodnout jen majitel

| Co | Do kdy | Můj návrh |
|---|---|---|
| Stažení a instalace testovacího Linuxu | před prototypem | ano, do VirtualBoxu |
| Název projektu a přejmenování Zima Connect | před zveřejněním | nový název bez slova Zima |
| Licence GPL-3.0-or-later pro oba projekty | před zveřejněním | ano |
| Zásahy do repozitáře Zima Connect | kdykoli | začít opravami Z1 a Z2 |
| Skutečný notebook na testy | před koncem P1 | starší s integrovanou grafikou |
