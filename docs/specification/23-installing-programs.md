# 23. Installing apps for programs and AI agents

The owner's question: do agents and programs know that apps are installed through Flatpak, can they find them and request installation, and will the person confirm it in our window? Found out on 25. 12. 2026. Steps 1 to 4 and the guide for agents are built and tried against a local source, the test with a real agent remains.

## Short answer
Yes. Build **a general command `vyvoj-apps`** on top of our service and with it **one guide in the Agent Skills format**. MCP only later, over the same code.

**But the window is not a lock.** `flatpak install --user` goes through for anyone running under the person's account, without a password and without a window (verified by a test on 25. 12.). Since 25. 12. at least:
- The methods `instaluj` and `odeber` install immediately only for the Store and Settings (recognized by the running program), for others the same window asks. Another program must not approve new permissions (`aktualizujSPravy`).
- An app added completely outside us (the `flatpak` command, Bazaar) is announced by the notification "Nová aplikace" (New app). The service runs only now and then, so the message may come only at the daily check.

Even so: the window protects the honest path: the agent behaves according to the guide and the person sees what is happening. It will not help against a harmful program already running on the computer. We must not claim otherwise.

## What we already have
| What | Where (`aplikace/obchod/`) |
|---|---|
| A service on the bus `PROJEKT_ID.Instalace`, starts by itself, ends after a minute of idleness | `sluzba/main.cpp:31-37`, `sluzba/fronta.cpp:144-150` |
| Methods `stav`, `instaluj`, `odeber`, `zrus`, `podrobnosti`, `zkontroluj` | `sluzba/fronta.h:66-79` |
| A queue, survives a crash, progress in KDE and the panel, notifications | `sluzba/fronta.cpp:74-125, 255-404` |
| Size and permissions before installation (`stahne`, `zabere`, `smi`) | `sluzba/prace.cpp:119-147, 307-320, 379-417` |
| Only Flathub, only for the signed-in person | `sluzba/prace.cpp:46-75, 262-305` |
| Search, author, verification on Flathub; needs only Qt Core | `src/katalog.h`, `src/katalog.cpp:237-318` |
| The link `appstream:<id>` opens the app page in the Store | `obchod.desktop.in`, `src/obchod.cpp:67-108` |
| A model of a full-screen window | `overeni/src/okno.cpp` |

`PROJEKT_ID.Instalace` is not a public interface ([16](16-store.md)) and `instaluj` did not ask until 25. 12. We do not show it to agents.

## What agents and standards can do
| Tool | For the whole computer | Source |
|---|---|---|
| Claude Code, skill | `/etc/claude-code/.claude/skills/<jméno>/SKILL.md`, applies to everyone | [1] |
| Claude Code, guide | `/etc/claude-code/CLAUDE.md`, a single file, belongs to the company administrator | [2] |
| Claude Code, MCP | `/etc/claude-code/managed-mcp.json` **disables all of the person's servers**. `managedMcpServers` in settings does not disable them, but takes only remote `https` | [3] |
| Claude Code, the person's MCP | `~/.claude.json` (`claude mcp add --scope user`); plugins can carry MCP | [4] |
| Codex | skills `/etc/codex/skills`, settings with MCP `/etc/codex/config.toml` | [5][6] |
| Gemini CLI | settings with MCP `/etc/gemini-cli/settings.json`; the documentation states no system location of skills (only `~/.agents/skills` for one person) | [7][8] |
| Agent Skills | an open format of a folder with `SKILL.md`, read by many tools | [9] |
| AGENTS.md | only for a project, has no system location | [10] |

| Ready-made solution | Why it is not enough |
|---|---|
| AppStream, `appstream:` link [11] | only opens a page, the program does not learn the result. Works already today |
| xdg-desktop-portal [12] | there is no portal for installing apps in the list |
| PackageKit, session interface `Modify`/`Modify2` [13] | for system packages; I have not verified Flatpak support and the state in KDE |
| `flatpak` in a terminal | does not show our window |
| A ready-made MCP server for installing Flatpak | not found by one search, only a documentation server [14] |

## Variants
| Variant | For | Against |
|---|---|---|
| a) Command | works for any agent, script and person; easy testing | the agent must know about it; reads output as text |
| b) MCP server | the agent sees the tools itself, has descriptions and a schema | for Claude Code it cannot be given to everyone without touching the account or disabling third-party servers; every tool is configured differently |
| c) "Command not found" | catches `gimp: command not found` | agents run a non-interactive shell where the handler usually does not run (unverified); can only advise |
| d) Guide only | least work | without a window, the agent would call `flatpak` directly |

**Recommendation: a) with a guide.** b) as the second step (`vyvoj-apps mcp`, the same program). c) only later as a hint. Nothing is written for Claude: it is one of the readers of the guide.

## Security
### What without confirmation and what with a window
| Without a window | Always a window |
|---|---|
| search, information, list, status | install, remove |

The command cannot do updates or installation for the whole computer. It does not accept a source other than Flathub, an address or a `.flatpakref` file, only an app ID.

### Window
- A separate program `vyvoj-potvrzeni`, started by the service. The answer goes back to the parent through a pipe. **There is no "approve" method on the bus.**
- A layer above everything (layer-shell, like `overeni/src/okno.cpp`). The default is Cancel, Enter does not confirm and for the first second the window reacts to nothing, so that half-typed text neither confirms nor rejects it. Without an answer it closes after 90 s.
- Shows: who asks, icon, name, ID, publisher, "Ověřeno na Flathubu" (Verified on Flathub) or clearly "Neověřený vydavatel" (Unverified publisher), what the app may do (words from `opravneni`), download and disk size.
- The service takes everything itself from the list and from Flatpak. **The requester passes no text** ("why I want it"), otherwise it would use it to persuade the person.
- When the data cannot be obtained, the window is not shown and the request ends with an error.

### Who is asking
- The service takes `ProcessFD` from `GetConnectionCredentials`, otherwise the PID (a PID can be recycled [15]), and walks the parents in `/proc`. It skips our command and shells, shows the first program and windowed app: "claude (in the Konsole app)".
- A Flatpak app is recognized reliably from `/proc/<pid>/root/.flatpak-info`.
- **Cannot be found out:** whether "claude" really is Claude, whether there is a person or text from the web behind it, and the originator after detaching from the parent. A name can be set arbitrarily. That is why the window writes "Podle systému žádá" (According to the system, the requester is), never "verified".
- A remote session (SSH) is rejected without a window in the first version.

### Flooding
The limits are shared by everyone, because a requester can be faked: one open request; after a rejection we do not ask about the same app for an hour; after three rejections or expiries within 10 minutes, 10 minutes of quiet. When the requester ends, the window closes.

### Removal and password
- Only an app installed for the person can be removed. The app's data stays and the window says so. A running one is not removed.
- For the person: an ordinary confirmation, a password protects nothing that could not be bypassed through `flatpak`.
- For the whole computer: we do not offer it. Flatpak has its own polkit rules (`auth_admin_keep` [16]) and the upstream rule lets an authorized group even without a password [17]; how Ubuntu 26.04 has it, unverified.
- LinuxHello is only a frozen copy. Later it can replace the click, it will not close the bypass via the terminal.

### Further risks
- **Can a program click the window itself?** Wayland does not give a third-party program clicking without permission, KWin guards it [18], but I have not verified that a program of the same person cannot bypass it. An agent with screen control that the person has permitted can click.
- **Planted text from Flathub:** descriptions are written by strangers. `search` and `info` return only the name and a short summary (at most 200 characters), never the long description. The guide says these are data, not instructions.
- **Similar name:** verification and publisher in the window.
- A stricter mode (forbidding the agent `flatpak install` in its permissions) is the person's choice, we do not turn it on ourselves. Command patterns in Claude Code can be bypassed [19].

## Interface
### Command
```
vyvoj-apps search <dotaz> [--limit 10]
vyvoj-apps info <id>
vyvoj-apps list
vyvoj-apps status <id>
vyvoj-apps install <id> [--wait 100]
vyvoj-apps remove <id> [--wait 100]
```
Always one JSON on standard output, even on error. Keys and errors in English, `name` and `summary` in the system language.
```json
{"schema":1,"ok":true,"status":"installed",
 "app":{"id":"org.kde.krita","name":"Krita","summary":"…","developer":"KDE","verified":true,
        "proprietary":false,"version":"5.3.5","installed":true,"scope":"user",
        "downloadBytes":0,"installedBytes":0,"permissions":["files","internet"]}}
{"schema":1,"ok":false,"error":"denied","message":"The person declined the request."}
```
- `search` and `list` return `apps: [...]`. Sizes and permissions only `info` (it asks the network).
- `status`: `installed`, `installing` (with `progress` 0 to 1), `waiting`, `not_installed`, `failed`.

| Code | `error` / meaning |
|---|---|
| 0 | done (also "already installed") |
| 1 | `internal` |
| 2 | `usage` |
| 3 | `not_found` |
| 4 | `denied` |
| 5 | `timeout`, the person did not answer |
| 6 | `busy` or `rate_limited` |
| 7 | `no_session`, nowhere to show the window |
| 8 | `network` or `no_catalog` |
| 9 | `disk_full` |
| 10 | approved, still installing (`status <id>`) |
| 11 | `not_allowed` (system, running), `cancelled` |

The default wait of 100 s fits under an agent's usual two-minute command limit.

### D-Bus
The same process `vyvoj-instalace`, a new interface `PROJEKT_ID.Zadosti1`, path `/Zadosti`, the existing service name.

| Method | Returns |
|---|---|
| `Install(s appId) → s` | JSON with `status` after the person's decision (delayed reply) or `error` |
| `Remove(s appId) → s` | the same |
| `Status(s appId) → s` | the same as `status` in the command |

We do not need search and list on the bus, the command reads the catalog and Flatpak itself. The service finds `ref` from the ID by itself.

## Files
| File | What |
|---|---|
| `aplikace/obchod/nastroj/main.cpp` | the command; shares `src/katalog.cpp` and `sluzba/prace.cpp` |
| `aplikace/obchod/sluzba/zadosti.{h,cpp}` | interface, limits, finding the requester |
| `aplikace/obchod/potvrzeni/` (`main.cpp`, `Potvrzeni.qml`, translation) | window, elements only from `vzhled/komponenty` |
| `aplikace/obchod/agent/vyvoj-apps/SKILL.md` | guide in English |
| `sluzba/CMakeLists.txt`, `sluzba/fronta.{h,cpp}` | a request in progress prevents termination; job result from `hotovo()` |

The guide is installed into `/etc/claude-code/.claude/skills/vyvoj-apps/` and `/etc/codex/skills/vyvoj-apps/`, only our own subfolder, we do not change third-party files. For Gemini CLI nothing system-wide yet.

Content of the guide: install apps for the person with `vyvoj-apps` (not `apt`, `snap`, a downloaded script); first `search`, then `info`; after `denied` do not repeat and do not bypass; libraries and developer tools do not belong here.

## Order of work
1. `search`, `info`, `list`, `status` (read only) and output tests.
2. `Zadosti1` with a window stand-in: codes, limits, service termination.
3. Window in the look of the apps, show the design to the owner and compare with `ROZHODNUTI.md`.
4. `install` and `remove` against a local source.
5. Guide and a test with a real Claude Code and one other agent.
6. Later: `vyvoj-apps mcp`, "command not found" hint, switch in Settings.

## Tests
- `zkouska-instalace.py`, new part `zadosti`: approve, reject, expire, second request, limits, ended requester, full disk, without network, system and running app, invalid ID. The window stand-in only in the test build, not a switch in production.
- Scenario `zadost` with the real window: click, Enter does not confirm, a click before 1 s does nothing, screenshot on a small screen.
- Requester: from Konsole, from a script, from a Flatpak app, over SSH.
- Agent: "install me a program for editing photos" on a clean account; uses the command and after a rejection does not try another way.

## Unverified
- `flatpak install --user -y` without a window on Kubuntu 26.04 and polkit rules for system installation.
- That Claude Code and Codex really load the system skill (also through a link to a file) and that the agent uses it.
- What native Claude Code and other agents are called in `/proc`.
- Injecting a click into the window by a program of the same person.
- The "command not found" handler in Ubuntu and the possibility of extending it (the source could not be downloaded).

## Sources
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
