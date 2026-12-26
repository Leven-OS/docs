# 7. Chod projektu

## Co je potřeba rozhodnout na začátku

Kritérium: co se později mění draho. Rozhodl technický vedoucí, pokud není uvedeno jinak.

| Věc | Rozhodnutí | Co stojí změna později |
|---|---|---|
| Základ | Plasma 6.6, Kubuntu 26.04 | velmi draho, proto podmínky v prototypu |
| Jen Wayland | ano, X11 nepodporujeme. Plasma 6.8 ho už také nemá | středně |
| Licence | GPL-3.0-or-later | draho, po prvním cizím příspěvku nutný souhlas všech |
| Technický název `<ID>` | jeden zdroj, dosadí se při sestavení | po vydání draho: přijde se o nastavení uživatelů |
| Veřejný název | **rozhoduje majitel**, před prvním zveřejněním | draho |
| Formát nastavení s číslem verze | od prvního dne | draho |
| Texty mimo kód, zdroj anglicky | od prvního dne | draho |
| Přístupnost | od prvního dne | draho |
| Tokeny jako jediný zdroj vzhledu | hotovo | středně |
| Rozhraní mezi shellem a službami | ano | středně |
| Žádný sběr dat | ano | důvěra se nevrací |
| Architektura procesorů | zatím x86-64 | levně |

## Licence

- Kód GPL-3.0-or-later, kvůli návaznosti na KDE a stejně jako Zima Connect. Vlastní grafika a tapety CC BY-SA 4.0. Dokumentace také.
- Každý soubor má hlavičku podle pravidel REUSE.
- Použité: Albert Sans (SIL OFL), Lucide v mockupech (ISC), Papirus (GPL-3.0). Licence před zveřejněním znovu ověřit u zdroje a přiložit.
- Příspěvky s podpisem původu (DCO), bez převodu práv.
- Zelený koncept ze screenshotu je cizí práce. Bereme jen principy. Před zveřejněním porovnat, že nejde o napodobeninu.

## Název

Zatím žádný. Podmínky: jde říct česky i anglicky, bez háčků, neobsahuje KDE, Plasma, Mint ani Zima, volná doména a balíček.
Slovo „Zima“ nedoporučuji kvůli přihláškám známky výrobce ZimaBoard, viz [5](05-zima-connect.md). Slova Mint, Cinnamon a KDE smíme použít jen popisně („ovládání podobné Cinnamonu“).

## Verze a vydávání

- Čísla `rok.měsíc.oprava`, aby i laik poznal stáří. Do prvního splnění části 5 zadání se jmenuje „zkušební“.
- Dva kanály: **stabilní** a **zkušební**. Do stabilního jde to, co v zkušebním běželo 14 dní.
- Opravy bezpečnosti a ztráty dat kdykoli, nové věci nejvýš jednou za dva měsíce.
- Distribuce jako balíček deb z vlastního podepsaného repozitáře. Klíč mimo GitHub, záloha na dvou místech.
- Instalace jedním příkazem, odinstalace jedním příkazem. Obojí testované na čistém systému při každém vydání.
- Na aktualizaci Plasmy navazují naše testy. Když neprojdou, v našem repozitáři ji podržíme.

## Cesta k OS

| Etapa | Obsah | Podmínka |
|---|---|---|
| O1 | balíček na Kubuntu 26.04 | P1 hotové |
| O2 | vlastní obraz: Kubuntu + náš balíček + výběr aplikací | týden používání bez pádu na skutečném PC |
| O3 | naše přihlášení, instalátor, průvodce | test s pěti lidmi prošel |
| O4 | aktualizace s návratem zpět (snímky disku) | O3 |

- **Přihlášení:** SDDM s naším vzhledem. Nový Plasma Login Manager vlastní vzhled nepodporuje, je napevno Breeze [1].
- Do O2 nepíšeme nic, co by OS znemožnilo: žádné ruční kroky, vše je v balíčku.
- Obraz s názvem Ubuntu má pravidla pro ochranné známky. Prověřit před O2.

## Peníze a věci, které chybí

Nic teď neutrácíme. Než se začne zveřejňovat:

| Potřeba | Kdy | Odhad |
|---|---|---|
| Skutečný testovací notebook | před P1, bez něj nejde slíbit plynulost | použitý, cenu neověřuji |
| Doména | se jménem | neověřeno |
| Propojovací servery pro zařízení | před veřejným P2 | podle ceníku iroh nebo vlastní server |
| Účet Google Play | před veřejným P2 | neověřeno |
| Bezpečnostní posudek | před veřejným P2 | největší položka, zkusit granty pro otevřený software |

## Největší rizika

| Riziko | Obrana |
|---|---|
| Vypadá to jako Plasma | vlastní komponenty, test se screenshotem u lidí znalých Linuxu |
| Rozsah přeroste jednoho člověka s AI | P1 má pevný seznam, nové nápady do plánu |
| Kód od AI, kterému nikdo nerozumí | malé části, testy, zapsané důvody, žádný kód bez spuštění |
| Změny v Plasmě | verze 6.6, vlastní rozhraní mezi shellem a KDE |
| Placená údržba 6.6 skončí dřív | jde o závazek firmy. Přechod na novější Plasmu zkoušíme každého půl roku |
| Zima Connect nedozraje | rozhraní `Devices1`, náhrada KDE Connect |
| Virtuál skryje problémy | bez skutečného PC se nevydává |

## Pořadí prací

1. **Testovací Linux** ve VirtualBoxu nebo na druhém stroji. Vyžaduje souhlas majitele, stahuje se obraz systému.
2. **Prototyp**: osm otázek z [architektury](04-architektura.md). První tři rozhodnou o základu.
3. **P1** v krocích: kostra a tokeny → panel → menu → oznámení a rychlé nastavení → plocha a widgety → rám a zámek → Nastavení → první spuštění.
4. Souběžně, nezávisle: Zima Connect Z1 a Z2.
5. Test s pěti lidmi, úpravy, **P2** (Odkladiště se zařízeními, jednoduchý režim), první veřejné vydání.

Základ Odkladiště je v P1 za plochou a widgety.

## Zdroje

1. [Fedora: Plasma Login Manager](https://fedoraproject.org/wiki/Changes/PlasmaLoginManager), [KDE: vydání 6.6 beta](https://mail.kde.org/pipermail/plasma-devel/2026-January/123857.html), přes výsledky vyhledávání
2. [Plasma 6.8 bez X11](https://www.omgubuntu.co.uk/2025/11/kde-plasma-6-8-no-x11-wayland-only), přes výsledky vyhledávání
