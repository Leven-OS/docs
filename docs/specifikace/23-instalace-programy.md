# 23. Instalace aplikací pro programy a AI agenty

Otázka majitele: vědí agenti a programy, že se aplikace instalují přes Flatpak, umí je najít a požádat o instalaci, a člověk to potvrdí v našem okně? Zjištěno 25. 12. 2026. Kroky 1 až 4 a návod pro agenty jsou postavené a vyzkoušené proti místnímu zdroji, zkouška se skutečným agentem zbývá.

## Krátká odpověď
Ano. Postavit **obecný příkaz `vyvoj-apps`** nad naší službou a k němu **jeden návod ve formátu Agent Skills**. MCP až potom, nad stejným kódem.

**Okno ale není zámek.** `flatpak install --user` projde komukoli, kdo běží pod účtem člověka, bez hesla a bez okna (ověřeno zkouškou 25. 12.). Od 25. 12. aspoň:
- Metody `instaluj` a `odeber` instalují hned jen Obchodu a Nastavení (pozná se podle spuštěného programu), za ostatní se zeptá stejné okno. Schválit nová práva (`aktualizujSPravy`) jiný program nesmí.
- Aplikaci přidanou úplně mimo nás (příkaz `flatpak`, Bazaar) ohlásí oznámení „Nová aplikace“. Služba běží jen občas, zpráva proto může přijít až při denní kontrole.

I tak platí: Okno chrání poctivou cestu: agent se chová podle návodu a člověk vidí, co se děje. Proti škodlivému programu, který už v počítači běží, nepomůže. Nesmíme tvrdit opak.

## Co už máme
| Co | Kde (`aplikace/obchod/`) |
|---|---|
| Služba na sběrnici `PROJEKT_ID.Instalace`, spouští se sama, končí po minutě klidu | `sluzba/main.cpp:31-37`, `sluzba/fronta.cpp:144-150` |
| Metody `stav`, `instaluj`, `odeber`, `zrus`, `podrobnosti`, `zkontroluj` | `sluzba/fronta.h:66-79` |
| Fronta, přežije pád, průběh v KDE a panelu, oznámení | `sluzba/fronta.cpp:74-125, 255-404` |
| Velikost a oprávnění před instalací (`stahne`, `zabere`, `smi`) | `sluzba/prace.cpp:119-147, 307-320, 379-417` |
| Jen Flathub, jen pro přihlášeného člověka | `sluzba/prace.cpp:46-75, 262-305` |
| Hledání, autor, ověření na Flathubu; stačí mu Qt Core | `src/katalog.h`, `src/katalog.cpp:237-318` |
| Odkaz `appstream:<id>` otevře stránku aplikace v Obchodě | `obchod.desktop.in`, `src/obchod.cpp:67-108` |
| Vzor okna přes celou obrazovku | `overeni/src/okno.cpp` |

`PROJEKT_ID.Instalace` není veřejné rozhraní ([16](16-obchod.md)) a `instaluj` se do 25. 12. neptalo. Agentům ho neukazujeme.

## Co umí agenti a standardy
| Nástroj | Pro celý počítač | Zdroj |
|---|---|---|
| Claude Code, skill | `/etc/claude-code/.claude/skills/<jméno>/SKILL.md`, platí pro všechny | [1] |
| Claude Code, návod | `/etc/claude-code/CLAUDE.md`, jediný soubor, patří správci firmy | [2] |
| Claude Code, MCP | `/etc/claude-code/managed-mcp.json` **vyřadí všechny servery člověka**. `managedMcpServers` v nastavení je nevyřadí, ale bere jen vzdálené `https` | [3] |
| Claude Code, MCP člověka | `~/.claude.json` (`claude mcp add --scope user`); pluginy mohou nést MCP | [4] |
| Codex | skills `/etc/codex/skills`, nastavení s MCP `/etc/codex/config.toml` | [5][6] |
| Gemini CLI | nastavení s MCP `/etc/gemini-cli/settings.json`; systémové umístění skills dokumentace neuvádí (jen `~/.agents/skills` pro jednoho člověka) | [7][8] |
| Agent Skills | otevřený formát složky se `SKILL.md`, čte ho řada nástrojů | [9] |
| AGENTS.md | jen pro projekt, systémové umístění nemá | [10] |

| Hotové řešení | Proč nestačí |
|---|---|
| AppStream, odkaz `appstream:` [11] | jen otevře stránku, výsledek se program nedozví. Funguje už dnes |
| xdg-desktop-portal [12] | žádný portál pro instalaci aplikací v seznamu není |
| PackageKit, rozhraní sezení `Modify`/`Modify2` [13] | pro systémové balíčky; podporu Flatpaku a stav v KDE jsem neověřil |
| `flatpak` v terminálu | neukáže naše okno |
| Hotový MCP server pro instalaci Flatpaku | jedním hledáním nenalezen, jen server s dokumentací [14] |

## Varianty
| Varianta | Pro | Proti |
|---|---|---|
| a) Příkaz | funguje pro každého agenta, skript i člověka; snadné zkoušky | agent o něm musí vědět; výstup čte jako text |
| b) MCP server | nástroje agent vidí sám, má popisy a schéma | pro Claude Code ho nejde dát všem bez zásahu do účtu nebo vyřazení cizích serverů; každý nástroj se nastavuje jinak |
| c) „Příkaz nenalezen“ | chytí `gimp: command not found` | agenti spouštějí neinteraktivní shell, kde obsluha obvykle neběží (neověřeno); umí jen radit |
| d) Jen návod | nejméně práce | bez okna, agent by volal `flatpak` napřímo |

**Doporučení: a) s návodem.** b) jako druhý krok (`vyvoj-apps mcp`, stejný program). c) jen později jako nápověda. Nic není psané pro Claude: je to jeden ze čtenářů návodu.

## Bezpečnost
### Co bez potvrzení a co s oknem
| Bez okna | Vždy okno |
|---|---|
| hledat, informace, seznam, stav | instalovat, odebrat |

Aktualizace a instalaci pro celý počítač příkaz neumí. Jiný zdroj než Flathub, adresu ani soubor `.flatpakref` nepřijme, jen ID aplikace.

### Okno
- Samostatný program `vyvoj-potvrzeni`, spouští ho služba. Odpověď jde rourou zpět rodiči. **Na sběrnici žádná metoda „schválit“ není.**
- Vrstva nad vším (layer-shell, jako `overeni/src/okno.cpp`). Výchozí je Zrušit, Enter nepotvrzuje a první vteřinu okno nereaguje na nic, aby je neodklepl ani neodmítl rozepsaný text. Bez odpovědi se za 90 s zavře.
- Ukazuje: kdo žádá, ikonu, název, ID, vydavatele, „Ověřeno na Flathubu“ nebo zřetelně „Neověřený vydavatel“, co aplikace smí (slova z `opravneni`), velikost stažení a na disku.
- Všechno bere služba sama ze seznamu a z Flatpaku. **Žadatel nepředává žádný text** („proč to chci“), jinak by jím přemlouval člověka.
- Když údaje nejdou zjistit, okno se neukáže a žádost skončí chybou.

### Kdo žádá
- Služba vezme z `GetConnectionCredentials` `ProcessFD`, jinak PID (PID jde recyklovat [15]), a v `/proc` projde rodiče. Vynechá náš příkaz a shelly, ukáže první program a okenní aplikaci: „claude (v aplikaci Konsole)“.
- Aplikaci ve Flatpaku pozná spolehlivě z `/proc/<pid>/root/.flatpak-info`.
- **Nejde zjistit:** jestli „claude“ je opravdu Claude, jestli za ním stojí člověk nebo text z webu, a původce po odpojení od rodiče. Jméno jde nastavit libovolně. Okno proto píše „Podle systému žádá“, nikdy „ověřeno“.
- Vzdálené sezení (SSH) se v první verzi odmítne bez okna.

### Zahlcení
Meze jsou společné pro všechny, protože žadatele lze předstírat: jedna otevřená žádost; po odmítnutí se na tutéž aplikaci hodinu neptáme; po třech odmítnutích nebo vypršeních za 10 minut 10 minut klid. Když žadatel skončí, okno se zavře.

### Odebrání a heslo
- Odebrat jde jen aplikaci nainstalovanou pro člověka. Data aplikace zůstanou a okno to řekne. Běžící se neodebere.
- Pro člověka: obyčejné potvrzení, heslo nechrání nic, co by nešlo obejít přes `flatpak`.
- Pro celý počítač: nenabízíme. Flatpak má vlastní pravidla polkit (`auth_admin_keep` [16]) a upstream pravidlo pouští oprávněnou skupinu i bez hesla [17]; jak to má Ubuntu 26.04, neověřeno.
- LinuxHello je jen zmrazená kopie. Později může nahradit klik, obejití přes terminál tím nezavře.

### Další rizika
- **Může si program okno sám odklepnout?** Wayland cizímu programu klikání bez povolení nedává, KWin ho hlídá [18], ale že to neobejde program téhož člověka, jsem neověřil. Agent s ovládáním obrazovky, kterému ho člověk povolil, kliknout může.
- **Podvržený text z Flathubu:** popisky píšou cizí lidé. `search` a `info` vracejí jen název a krátký souhrn (nejvýš 200 znaků), dlouhý popis nikdy. Návod řekne, že jsou to údaje, ne pokyny.
- **Podobné jméno:** ověření a vydavatel v okně.
- Přísnější režim (agentovi zakázat `flatpak install` v jeho oprávněních) je volba člověka, sami ho nezapínáme. Vzory pro příkazy v Claude Code jdou obejít [19].

## Rozhraní
### Příkaz
```
vyvoj-apps search <dotaz> [--limit 10]
vyvoj-apps info <id>
vyvoj-apps list
vyvoj-apps status <id>
vyvoj-apps install <id> [--wait 100]
vyvoj-apps remove <id> [--wait 100]
```
Na standardní výstup vždy jeden JSON, i při chybě. Klíče a chyby anglicky, `name` a `summary` v jazyce systému.
```json
{"schema":1,"ok":true,"status":"installed",
 "app":{"id":"org.kde.krita","name":"Krita","summary":"…","developer":"KDE","verified":true,
        "proprietary":false,"version":"5.3.5","installed":true,"scope":"user",
        "downloadBytes":0,"installedBytes":0,"permissions":["files","internet"]}}
{"schema":1,"ok":false,"error":"denied","message":"The person declined the request."}
```
- `search` a `list` vrací `apps: [...]`. Velikosti a oprávnění jen `info` (ptá se sítě).
- `status`: `installed`, `installing` (s `progress` 0 až 1), `waiting`, `not_installed`, `failed`.

| Kód | `error` / význam |
|---|---|
| 0 | hotovo (i „už je nainstalovaná“) |
| 1 | `internal` |
| 2 | `usage` |
| 3 | `not_found` |
| 4 | `denied` |
| 5 | `timeout`, člověk neodpověděl |
| 6 | `busy` nebo `rate_limited` |
| 7 | `no_session`, není kde ukázat okno |
| 8 | `network` nebo `no_catalog` |
| 9 | `disk_full` |
| 10 | schváleno, ještě se instaluje (`status <id>`) |
| 11 | `not_allowed` (systémová, běží), `cancelled` |

Výchozí čekání 100 s se vejde pod obvyklý dvouminutový limit příkazu agenta.

### D-Bus
Stejný proces `vyvoj-instalace`, nové rozhraní `PROJEKT_ID.Zadosti1`, cesta `/Zadosti`, jméno služby dosavadní.

| Metoda | Vrací |
|---|---|
| `Install(s appId) → s` | JSON s `status` po rozhodnutí člověka (odložená odpověď) nebo `error` |
| `Remove(s appId) → s` | totéž |
| `Status(s appId) → s` | totéž co `status` v příkazu |

Hledání a seznam na sběrnici nepotřebujeme, příkaz čte katalog a Flatpak sám. Služba si z ID sama najde `ref`.

## Soubory
| Soubor | Co |
|---|---|
| `aplikace/obchod/nastroj/main.cpp` | příkaz; sdílí `src/katalog.cpp` a `sluzba/prace.cpp` |
| `aplikace/obchod/sluzba/zadosti.{h,cpp}` | rozhraní, meze, zjištění žadatele |
| `aplikace/obchod/potvrzeni/` (`main.cpp`, `Potvrzeni.qml`, překlad) | okno, prvky jen z `vzhled/komponenty` |
| `aplikace/obchod/agent/vyvoj-apps/SKILL.md` | návod anglicky |
| `sluzba/CMakeLists.txt`, `sluzba/fronta.{h,cpp}` | rozdělaná žádost brání ukončení; výsledek úlohy z `hotovo()` |

Návod se instaluje do `/etc/claude-code/.claude/skills/vyvoj-apps/` a `/etc/codex/skills/vyvoj-apps/`, jen vlastní podsložka, cizí soubory neměníme. Pro Gemini CLI zatím nic systémového.

Obsah návodu: aplikace pro člověka instaluj `vyvoj-apps` (ne `apt`, `snap`, stažený skript); nejdřív `search`, pak `info`; po `denied` neopakuj a neobcházej; knihovny a vývojářské nástroje sem nepatří.

## Pořadí prací
1. `search`, `info`, `list`, `status` (jen čtení) a zkoušky výstupu.
2. `Zadosti1` s náhradou okna: kódy, meze, ukončení služby.
3. Okno podle vzhledu aplikací, návrh ukázat majiteli a porovnat s `ROZHODNUTI.md`.
4. `install` a `remove` proti místnímu zdroji.
5. Návod a zkouška se skutečným Claude Code a jedním dalším agentem.
6. Později: `vyvoj-apps mcp`, nápověda „příkaz nenalezen“, přepínač v Nastavení.

## Zkoušky
- `zkouska-instalace.py`, nová část `zadosti`: schválit, odmítnout, vypršet, druhá žádost, meze, skončený žadatel, plný disk, bez sítě, systémová a běžící aplikace, neplatné ID. Náhrada okna jen ve zkušebním sestavení, ne přepínač v ostrém.
- Scénář `zadost` se skutečným oknem: klik, Enter nepotvrdí, klik před 1 s nic neudělá, snímek na malé obrazovce.
- Žadatel: z Konsole, ze skriptu, z aplikace ve Flatpaku, přes SSH.
- Agent: „nainstaluj mi program na úpravu fotek“ na čistém účtu; použije příkaz a po odmítnutí to nezkouší jinak.

## Neověřeno
- `flatpak install --user -y` bez okna na Kubuntu 26.04 a pravidla polkit pro systémovou instalaci.
- Že Claude Code a Codex systémový skill skutečně načtou (i přes odkaz na soubor) a že ho agent použije.
- Jak se v `/proc` jmenuje nativní Claude Code a jiní agenti.
- Vstříknutí kliknutí do okna programem téhož člověka.
- Obsluha „příkaz nenalezen“ v Ubuntu a možnost ji rozšířit (zdroj se nepodařilo stáhnout).

## Zdroje
1. https://code.claude.com/docs/en/skills
2. https://code.claude.com/docs/en/memory
3. https://code.claude.com/docs/en/managed-mcp
4. https://code.claude.com/docs/en/mcp
5. https://learn.chatgpt.com/docs/build-skills
6. https://learn.chatgpt.com/docs/config-file/config-basic
7. https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/configuration.md
8. https://geminicli.com/docs/cli/skills/
9. https://agentskills.io/home
10. https://agents.md/
11. https://www.freedesktop.org/software/appstream/docs/sect-AppStream-Misc-URIHandler.html
12. https://flatpak.github.io/xdg-desktop-portal/docs/api-reference.html
13. https://techbase.kde.org/Development/Tutorials/PackageKit_Session_Interface
14. https://github.com/MVDW-Java/flatpak-doc-mcp
15. https://dbus.freedesktop.org/doc/dbus-specification.html (`GetConnectionCredentials`)
16. https://github.com/flatpak/flatpak/blob/main/system-helper/org.freedesktop.Flatpak.policy.in
17. https://github.com/flatpak/flatpak/blob/main/system-helper/org.freedesktop.Flatpak.rules.in
18. https://discuss.kde.org/t/wayvnc-on-kde-plasma-external-client-using-zkde-screencast-org-kde-kwin-fake-input/51054
19. https://code.claude.com/docs/en/permissions
