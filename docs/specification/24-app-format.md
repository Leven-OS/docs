# 24. A better Flatpak? A report for the owner

Research 25. 12. 2026. Nothing is being built according to it yet, nothing was tried on our system.

## Verdict

**Do not make a new format.** Neither compatible nor our own.
- Flathub has thousands of apps (3,427 in our Store). Nobody would repackage them into a new format and other distributions would not adopt it.
- Most real trouble is not in the format, but in isolation, portals (small windows through which an app asks for a file or camera) and the services around.
- Flatpak's maintainer himself writes that if made again today it would not be much better [1].
- Money is now going into isolation and networking: 508,640 EUR from the German Sovereign Tech Agency by the end of 2027 [2].
- It is against our principle "as much as possible should be maintained by someone else". We would maintain our own format ourselves, including security holes.

What to do instead: fix a few things on our side (layer a). The most urgent is unrelated to the format: **Flatpak security patches in Ubuntu.**

## Your two assumptions

### "Mandatory isolation": only half true
Isolation is on by default, but an app asks for exceptions in its description and gets them at installation. Measured on the 100 most popular apps from Flathub (25. 12. 2026) [3]:

| Exception | How many out of 100 |
|---|---|
| all files of the computer | 35 |
| all files or the whole home folder | 43 |
| all devices | 58 |
| old X11 display (allows eavesdropping on other X11 windows) | 38 |
| may run anything outside isolation | 16 (among others VS Code, OBS, Lutris, Bazaar) |

So heavy programs are really not isolated and nobody forces them to be.

### "Dependencies get installed again": not inside Flatpak, but relative to the system yes
- The shared base (runtime: a bundle of libraries for apps) is downloaded **once** and shared by all apps. Those 100 apps make do with 9 bases [3].
- The same files are on the disk only once, even between different bases (the OSTree store) [4]. An older measurement: 57 bases took 13 GB instead of 36 GB [5].
- Different versions side by side share only part: of GNOME 41 (715 MB) 388 MB matched freedesktop 21.08, but two consecutive freedesktop versions only 113 of 498 MB [6].
- **What is really there twice:**
  - Libraries our system already has (Qt, KDE, graphics). Nothing is shared with the system.
  - Graphics drivers: Mesa about 470 MB, with NVIDIA also a copy of the driver of 820 to 900 MB on disk, 300 to 330 MB to download with every driver version [3].
  - Libraries apps bundle inside themselves.
  - **Apps of two people on one computer.** Our Store installs for each separately, so the second family member downloads and stores everything again. We caused this ourselves (not verified by experiment).

## Calculated: what system libraries would give

Ten common apps (Firefox, Thunderbird, LibreOffice, VLC, GIMP, Spotify, Zoom, Discord, Telegram, Okular), Flathub data 25. 12. 2026 [3]. Totals without subtracting identical files, reality will be smaller.

| Item | On disk | To download |
|---|---|---|
| apps | 3.4 GB | 1.6 GB |
| 6 different bases | 5.3 GB | 2.1 GB |
| Mesa graphics | 0.5 GB | 0.15 GB |
| NVIDIA (only with their card) | +0.8 GB | +0.3 GB |

- **At most** those 5.3 GB can be saved, that is about 2 % of a 256 GB disk. In reality less, because our system does not have the GNOME libraries and we would have to add them.
- For all 100 apps together: apps 28 GB, bases 11 GB [3].
- **What would break:** an app is tested against an exact version of libraries. With ours every system update could break it, the author would have to test each distribution separately and after rolling the system back a version the app might not start. That is why Flatpak came to be.

## Real ailments

Severity is for an ordinary person: 3 high, 2 medium, 1 low.

| Ailment | Sev. | Evidence | Who solves it |
|---|---|---|---|
| Ubuntu has Flatpak 1.16.6 in the `universe` part and listed newer bugs (escapes from isolation) as "to be triaged" for 26.04 | **3** | [7] [8] [9] | **we** |
| Isolation does not protect for some apps (table above) | 3 | [3] | Flathub checks, our Store shows |
| The Store so far installs an update with new permissions without asking | 3 | `16-store.md` | our Store |
| A password manager and a browser from Flatpak cannot talk to each other | 3 | [10] [11] | upstream: the service [11] is finished, support in browsers is getting going (unverified) |
| An app on an unsupported base (today e.g. Thunderbird on 24.08) | 2 | [3] [12] | app author, the Store warns |
| The file portal is too fine-grained for large libraries (Blender, GIMP), so they take everything | 2 | [13] | upstream |
| The network is shared: an app can reach services running only on the computer | 2 | [13] | upstream, paid task [2] |
| Sound: permission for speakers also gives the microphone | 2 | [13] | upstream |
| NVIDIA: another copy of the driver, large updates; an old base can lose graphics | 2 | [3] [13] | upstream; on our side clean up unused |
| Look: a third-party theme does not apply inside, our QML style not at all; fonts and icons yes | 2 | [14] | we only partly, a format will not help |
| Devices requiring a change to the system (udev rules: keys, RGB, boards) | 2 | [15] | we, in the system |
| Development environments (VS Code): terminal and tools inside isolation | 1 | [16] | author, experienced user |
| The command in a terminal has a long name (`org.neco.Aplikace`), not verified at the source | 1 | general knowledge | we |
| Flatpak cannot do drivers, VPN and system services | 1 | [15] | correctly: that belongs to the system |
| First start is slower (building the font cache) | 1 | [17] | largely fixed in 2018; measure on our side |
| Space taken | 1 | calculation above | upstream, cleanup in the Store |

I did not find printing as a separate ailment in the original sources. Try on a real printer.

**State of development:** Flatpak almost stood still for a longer time, in November 2025 a new maintainer took it over and work picked up [1]. "Flatpak Next" is being considered, so far only a proposal, dependent on a new part of systemd that is not finished yet [18]. It is released often, in 2026 mainly security fixes [8].

## Who tried it differently

| Path | What it can do | Why it will not help us |
|---|---|---|
| Snap | services and terminal programs too | practically one store from Canonical; `classic` mode is without isolation; we have already ruled it out |
| AppImage | one file, nothing gets installed | without isolation and unified updates, on new Ubuntu trouble with `libfuse2` [19] |
| Nix | exact versions side by side, excellent sharing | another world of packages, unsuitable for an ordinary person without someone to run it, does not itself give app isolation (general knowledge) |
| distrobox, toolbox | a whole other distribution in a window | a tool for developers (general knowledge) |
| systemd-sysext, portable services | system add-ons and services | not for windowed apps (general knowledge) |
| OCI (container format) | Flatpak already can, RHEL uses it [1] | a different transport of the same, a person will not tell the difference |
| composefs, EROFS, zstd:chunked | better storage and smaller downloads | a layer below the format; with Flatpak partial downloading is so far only in progress [13] |

## Solution in layers

### a) Without changing the format (I recommend)
1. **Flatpak and bubblewrap patches.** Find out what Ubuntu 26.04 really fixed. If it cannot keep up, decide where to take newer ones from (own build, or a verified source). Verify the same for everything else from `universe`.
2. **New permissions = ask** (already in Postponed, move before release).
3. **On the app page say in human terms** what it may do: "Will see all your files", "Can control the whole computer" (those 16).
4. **Cleanup** of unused bases and drivers by itself after an update.
5. **Apps once for the whole computer,** not for everyone separately. Can be allowed without a password by a system rule. **Changes your decision of 24. 12.**, so you decide. Disadvantage: a service with administrator rights installs and bugs were found in it this year too [8].
6. **Firefox** from the Mozilla archive, if the test with eObčanka (Czech electronic ID card) and a password manager in Flatpak does not pass (`11-system-image.md` already leaves this open).
7. Supply udev rules for common devices with the system.
8. Short commands in the terminal: the Store can create them from data the app already has about itself. Reject name collisions.

### b) A backward-compatible extension (not now, only if needed)
**First without the authors' participation:** a table in our Store (app ID → what it needs from the system). Works immediately and for all apps.

Only if the table were not enough, a section of our own can be added to the ordinary app description (`metadata`). Flatpak silently skips unknown sections (verified in the source code [20]).

```
[X-PROJEKT Integrace]
Verze=1
Potrebuje=bezpecnostni-klic;herni-ovladac
```

- **Other distributions:** nothing happens, the app runs as before.
- **Our system:** the Store offers to turn on support prepared in advance and checked by us.
- **Author:** adds `--metadata=X-PROJEKT Integrace=Potrebuje=...` to the recipe. Whether Flathub lets it through is unverified.
- **Firm rule:** only words from our list. An app never supplies a command or rule, otherwise it is a hole into the system. An unknown word is skipped.
- **Smallest experiment:** one test app with the section, verify (1) installation and running on another distribution, (2) that our Store reads it through `libflatpak` even before installation, (3) ask Flathub. About half a day.
- **Benefit:** small, a few dozen hardware and similar apps (estimate). Authors will not add anything for one small distribution.

(Supplementary data in the description for stores, AppStream `<custom>`, is less suitable: it is usually deleted when the list is built [21].)

### c) A new format
Do not do it, reasons at the top.

## Isolation: two different things

- **Optional isolation:** whoever wants runs an app without it. A mum who clicks on anything would thus give a harmful program photos, passwords and the bank. **Do not introduce** such a switch.
- **A trusted app with a broad permission:** isolation stays the rule, the exception is written in the description and somebody checked it. This already works today (`--filesystem=host`, `flatpak-spawn --host` through the permission `org.freedesktop.Flatpak`). Flathub has people check permissions, and their changes too [22].

Recommendation: do not enforce mandatory strict isolation (it would break LibreOffice, GIMP and IDEs), do not make our own mode without isolation. Distinguish in the Store: a verified author and narrow permissions can be installed right away; an unverified author with the permission "anything" gets a clear warning.

## First step
**Done 25. 12. 2026**, the result and decision are in [22](22-dependencies.md). It is worse than expected here: there are over fifteen unfixed bugs, not two.


On a real Ubuntu 26.04 find out the version of `flatpak` and `bubblewrap` and the state of this year's bugs there (about an hour). Write the result into `22-dependencies.md` and decide where to take Flatpak from. Then points 2 and 3.

## Sources
1. https://blog.sebastianwick.net/posts/flatpak-happenings/
2. https://modal.cx/blog/announcing-flatpak-sta/
3. Own query to https://flathub.org/api/v2/summary/ and `/collection/popular` (100 apps), 25. 12. 2026. Sizes as stated by Flathub.
4. https://docs.flatpak.org/en/latest/under-the-hood.html
5. https://tesk.page/2022/05/16/response-to-flatpak-is-not-the-future/ (number from a search result)
6. https://blogs.gnome.org/wjjt/2021/11/24/on-flatpak-disk-usage-and-deduplication/
7. https://packages.ubuntu.com/source/resolute/flatpak
8. https://github.com/flatpak/flatpak/releases
9. https://ubuntu.com/security/CVE-2026-97023 and https://ubuntu.com/security/CVE-2026-133845 (the state may have changed meanwhile; only these two verified)
10. https://github.com/keepassxreboot/keepassxc/issues/12327
11. https://github.com/flatpak/xdg-native-messaging-proxy
12. https://docs.flathub.org/docs/for-app-authors/maintenance
13. https://lwn.net/Articles/1020571/ (2025)
14. https://docs.flatpak.org/en/latest/desktop-integration.html
15. https://discourse.flathub.org/t/flatpak-opencpn-udev-rule-is-missing/12368 (from a search result)
16. https://github.com/flathub/com.visualstudio.code
17. https://blogs.gnome.org/alexl/2018/01/16/fixing-flatpak-startup-times/ (from a search result)
18. https://linuxiac.com/flatpaks-future-may-leave-non-systemd-distros-behind/
19. https://github.com/tweakphp/tweakphp/issues/264 (from a search result)
20. https://github.com/flatpak/flatpak/blob/main/common/flatpak-context.c
21. https://www.freedesktop.org/software/appstream/docs/chap-Metadata.html
22. https://docs.flathub.org/blog/app-safety-layered-approach-source-to-user
