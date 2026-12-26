# A downloaded installer on double-click

The owner's wish of 24. 12. 2026. The survey went through an opponent review, the findings are incorporated. Built in `aplikace/stazeny`, reading and installing AppImage in `platform/programy/appimage.cpp`.

## What the person experiences
They double-click a downloaded file and get a small window with one answer and at most two buttons (and Close).

| File | Answer |
|---|---|
| known, the Store has the same program | "Google Chrome je v Obchodě" (Google Chrome is in the Store) |
| the same program is already installed | "Google Chrome už máte" (You already have Google Chrome), Open |
| known, but only a replacement | "Místo programu uTorrent je tu qBittorrent" (Instead of uTorrent there is qBittorrent here) |
| only on the web, or does not work at all | says so |
| `.exe`, `.msi` that Flathub has under the same name and maker | "… je v Obchodě" (… is in the Store), the second choice is the Windows version |
| only the name matches | "Není to … z Obchodu?" (Isn't it … from the Store?), the second choice is the Windows version |
| unknown `.exe`, `.msi` | "Nainstalovat …?" (Install …?), see [14](14-windows-programs.md) |
| `.AppImage`, the Store has the same app | "Obsidian je v Obchodě" (Obsidian is in the Store), the second choice is Install from file |
| `.AppImage`, not in the Store | "Nainstalovat …?" (Install …?) with a warning that nobody has checked the file and we do not report new versions |
| `.AppImage` that is already installed | Open, for a different version Replace |
| damaged or for another processor | says so |
| `.deb`, `.rpm` of a known program | "Google Chrome je v Obchodě" (Google Chrome is in the Store), even when the file is named differently |
| other `.deb` | "Nainstalovat …?" (Install …?) isolated, only for me and without a password; under More options "Do systému" (Into the system) |
| other `.rpm` | "Tenhle soubor tu nejde nainstalovat" (This file cannot be installed here), Search the Store |
| printer or scanner driver | most likely not needed, Open Printers |
| eObčanka (Czech electronic ID card) | honestly that not yet, and that bank identity is enough for dealing with authorities |
| `.flatpakref` from Flathub, the Install button on its website | the page in the Store opens directly |
| `.flatpakref` from elsewhere, `.flatpak`, `.flatpakrepo` | nobody checks it; Search the Store |
| `.snap`, `.apk`, `.dmg`, `.msix` | says what it is for |
| `faktura.pdf.exe` | a warning that it is not a document |
| `.dll` and similar | part of a program, nothing to open |

## Rules
- **Nothing runs until the person agrees.** From Windows files and AppImage the name, maker, version and icon are read without running them.
- **Offering the wrong app is worse than none.** The whole file name must match a pattern in `ProgramyZWindows.qml` (field `soubor`). Similarity is not enough: ZoomIt is not Zoom, Paint.NET is not Paint.
- Only names verified with the maker go into the list. The test `node nastroje/instalatory.mjs` checks that every pattern has a real example.
- The same program and a replacement are never confused.
- We do not promise what is not there: the Store announces new versions, it does not install them by itself.
- That a program is in the Store is claimed by our verified list, not by the connection state. When the Store's list does not load, the Store says so itself.

## Verified 24. 12. 2026
- Installer names: from link headers and makers' pages, the files were not downloaded. Edge, League of Legends, Blender, Inkscape, Kdenlive, Photoshop and Office could not be verified, so they are not in the list and the window does not recognize them.
- File types on the test Linux: `.exe` is `application/vnd.microsoft.portable-executable` (empty `application/x-msdownload`), `.msi` `application/x-msi`, AppImage `application/vnd.appimage`, old `application/x-iso9660-appimage`. The `.exe` type is shared by `.dll` and drivers, the extension tells them apart.
- The KDE library (`KIO::OpenUrlJob`) rejects these types as executable even when there is a program for them. So files, desktop and search open them through `platform/sluzby/src/otevirani.h`.

## .deb, .rpm and other packages (25. 12. 2026)
Makers' websites offer Linux most often precisely `.deb`, so a person downloads this file more likely than `.exe`.
- What decides is the **package name inside**, not the file name. From `.deb` it is read by `dpkg-deb` locked in `bwrap` without network and writing, from `.rpm` the beginning of the file is enough (`aplikace/stazeny/src/balik.cpp`). Nothing is unpacked or run.
- The names in the field `balik` (`ProgramyZWindows.qml`) were read on 25. 12. 2026 directly from the makers' files: Chrome, Edge, Zoom, Viber, Discord, VS Code, Steam, TeamViewer, AnyDesk, Dropbox, Minecraft, ONLYOFFICE, Proton Pass, Heroic, Obsidian, Brave, LocalSend, eObčanka. Unverified: Opera, Vivaldi, Slack, so they are not in the list.
- **`.deb` can always be installed** (the owner's wish 25. 12. 2026), design and reasons in [28](28-installation-research.md). Code: `platform/programy/deb.cpp`, `debplan.cpp`, `platform/programy/deb`.
  - *Isolated*: unpacked into the person's folder, the package's scripts are not run, the program sees its files over the system ones. Drivers, services and windowless programs cannot go this way.
  - *Into the system*: apt through a helper with the administrator password. It does only what the person saw and approved, otherwise it refuses. An update source the package adds may change only the package itself.
  - Both are removed in Store › My apps.
- From `.flatpakref` only the app name and where it is from are taken. Neither a key nor a source from the file is added.
- **eObčanka** is distributed only as `.deb` (https://info.identita.gov.cz/download/). Waits for E5, it should be addable from Settings, not from a file.

## Installing AppImage
- The file is copied into `~/.local/share/<ID>/aplikace/<jméno>/` with the icon and data, an entry goes into the menu. The downloaded file stays where it was. Removed in Store › My apps.
- Read without running: the start of the data is computed from the header and extracted by `unsquashfs` locked in `bwrap` without network and without the ability to write. The system needs the packages `squashfs-tools`, `bubblewrap` and `libfuse2t64` [1].
- The name, description, categories and file types are taken over. Not the command or its switches.
- The menu entry is named the same as inside the file, so that the window icon fits and a second one does not arise (KeePassXC writes it itself). It never overrides a program that is already on the computer.
- That it is the same app in the Store is also recognized by its name inside the file.
- `.rpm` we do not install, for `.deb` see above.

### Tried 24. 12. 2026
KeePassXC 2.8.0, Obsidian 1.16.2, Heroic 2.22.4, LocalSend 1.19.1, Krita 5.3.5: data and icon are read for all. Obsidian went the whole way through to the window and menu.
- Obsidian, Heroic, LocalSend and Krita (which needs X11) came up. KeePassXC is launched through `systemd-run --user`, which the test environment does not have, so the window is not verified.
- **Electron protection:** Obsidian and Heroic start their main window without the sandbox themselves, even when we do not give them `--no-sandbox`. Without that option only some of the processes stay protected. We cannot do anything about it, a package from the Store is safer.
- Since 23.10 Ubuntu restricts sandboxes for apps [2], the kernel in WSL does not. Obsidian according to its launcher copes with it (turns protection off), Heroic does not have that check and could crash. **Verify on a real computer.**
- Obsidian at first start triggers the "KDE Wallet Service" wizard. Incomprehensible to an ordinary person, it is in the plan.

## Sources
1. https://github.com/AppImage/AppImageKit/wiki/FUSE
2. https://chromium.googlesource.com/chromium/src/+/main/docs/security/apparmor-userns-restrictions.md
3. https://github.com/mijorus/gearlever
4. Zorin OS does the same for `.exe`: https://www.omgubuntu.co.uk/2026/12/zorin-os-18-2-released
