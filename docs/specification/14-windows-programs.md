# Programs from Windows and their replacements

Settings, Apps, "Programy z Windows" (Programs from Windows) (`nastaveni/qml/Nahrady.qml`). The person finds a program they know and sees what to use instead here.

## Rules
- Honestly: the same program, a replacement, on the web, or "nothing yet". Where a replacement behaves differently, it is said up front.
- Only what is verified at the source goes into the list. Go through it all again before release, it ages.
- Only what is installed can be opened. "Get" shows only when the system has a store (one that handles `appstream://` links).

## Running a program from Windows (25. 12. 2026)
The owner's wish: a program from Windows can be installed and the system finds out by itself whether it has a Linux version. Code: `platform/programy/windows.cpp`, window `aplikace/stazeny`, launching from the menu `platform/programy/windows`.

**Path:** double-click on `.exe` or `.msi` → name and maker are read from inside the file → our verified list → Flathub → Install → program in the menu with an icon → My apps in the Store, from where it can be removed.

- **Match with Flathub:** name and maker match = "it is in the Store" and that is the main choice. Only the name matches = "Isn't it … from the Store?", never "that is it". The Windows version stays as a second choice. Where we know it does not work (Vanguard), it is not offered.
- **No wizards:** only our window asks, the installer runs silently (Inno, NSIS, MSI, Burn). An unknown one, or one that added nothing silently, shows its own. That this agrees to the maker's terms is stated in the question.
- **No terminal and no promises:** the window says up front that some programs will not work, and after a failure offers a similar app from the Store. When a program does not start after a click in the menu, an explanation shows instead of silence.

### Engine: `org.winehq.Wine` from Flathub
| Option | Why yes, why not |
|---|---|
| **Wine from Flathub, stable branch** | 0.9 GB once for all programs, the base is shared with LibreOffice and Firefox, fixes come with the other apps. LGPL. Not verified on Flathub, maintained by volunteers [1] |
| Bottles (until 25. 12. 2026) | its own wizard, downloads further parts by itself, the person had to open the file again |
| umu and Proton | for games, large, downloads outside Flatpak and its fixes |
| Wine from Ubuntu | older and without a sandbox |

The opponent review (Sonnet) recommended showing the installer, not running it silently. Not taken: the owner does not want third-party wizards and the sandbox limits the impact.

### Sandbox
- Each program has its own Windows in `~/.local/share/<ID>/windows/<jméno>/` and runs via `flatpak run --sandbox`, which drops all permissions of Wine from Flathub [2]. It gets the screen, sound, internet and two folders: its own and `~/Dokumenty/<Název>`.
- Other folders, camera and devices are allowed only by the person in Settings › Apps.
- The file is read without running it by a program in Rust (`platform/programy/windows/cteni`) locked in `bwrap` without a network.
- One program = one sandbox. A further launch goes through a pipe into the running one, two side by side would break each other's registry.
- We write the menu launcher, only the name and picture are taken from the program.
- **Weakness:** programs run over X11, because over Wayland Wine draws its own old frames. X11 programs see each other's keystrokes.
- **The sandbox is not protection against everything:** a program with internet can send out what the person types into it.

## Verified 24. 12. 2026
Programs that can be obtained are on Flathub (by querying its interface `flathub.org/api/v2/appstream/<jméno>`).
**Some are not published there directly by the author**, Flathub does not have them verified: Chrome, Edge, Opera, VLC, Spotify, Steam, Zoom, Signal, Dropbox, Minecraft, AnyDesk, Audacity, Blender, darktable. The Store should show this, see document 10.

| Claim | Source |
|---|---|
| Teams only on the web | https://learn.microsoft.com/en-us/microsoftteams/teams-client-system-requirements |
| Skype discontinued 5. 5. 2025 | https://support.microsoft.com/en-us/skype |
| WhatsApp outside Windows and Mac only on the web | https://www.whatsapp.com/download/desktop |
| Word, Excel, PowerPoint free on the web | https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web |
| Photoshop only Windows and macOS (from a search result) | https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html |
| AutoCAD only Windows and macOS (from a search result) | https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/AutoCAD-and-verticals-on-Linux.html |
| DaVinci Resolve has a Linux version | https://www.blackmagicdesign.com/products/davinciresolve |
| There is no Google Drive for desktop on Linux | https://support.google.com/drive/answer/2375082 |
| Dropbox for Linux, works on our Btrfs too | https://help.dropbox.com/installs/system-requirements |
| OneDrive does not list Linux among systems | https://support.microsoft.com/en-us/office/onedrive-system-requirements-cc0cb2b8-f446-445c-9b52-d3c2627d681e |
| TeamViewer for Linux | https://www.teamviewer.com/en/download/linux/ |
| KeePassXC uses KeePass 2 files (.kdbx) | https://keepassxc.org/docs/ |
| League of Legends: Vanguard does not run on Linux | https://www.leagueoflegends.com/en-us/news/dev/dev-vanguard-x-lol/ |
| Roblox does not support Linux (from a search result) | https://en.help.roblox.com/hc/articles/203312800 |
| Fortnite in beta on Linux since December 2026, wants Secure Boot, TPM 2.0 and a signed kernel, the maker tried Ubuntu too (from a search result) | https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/ |

## Unverified
Opening in the store (there is none in the test Linux). That the web versions get along with Firefox in everything. The TeamViewer version is looked up under a name we do not know for sure.

## Sources on the engine
1. https://github.com/flathub/org.winehq.Wine
2. https://github.com/flatpak/flatpak/blob/main/common/flatpak-run.c
3. Silent switches: https://jrsoftware.org/ishelp/topic_setupcmdline.htm, https://learn.microsoft.com/windows/package-manager/winget/install
4. Zorin OS does the same with a button and a database of installers: https://help.zorin.com/docs/apps-games/windows-app-support
