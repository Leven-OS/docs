# 10. Map of the whole system

Everything the system must be able to do, what we will build it from and what state it is in. Written by the technical lead on 23. 12. 2026 on the owner's instruction ("you have to deal with all of this").

Rule: **a proven Linux service does the work, we make the controls understandable.** We write our own service only when there is none.

State: ✔ done · ◐ in progress · ○ waiting. Order 1 to 3: 1 = without it the system cannot be used every day, 2 = first public version, 3 = later.

## Settings

| Area | What the person will see | What it stands on | Order | State |
|---|---|---|---|---|
| Appearance, windows, panel, display, sound | theme, colors, dock, scale, output | ours + KWin + PipeWire | 1 | ✔ |
| Internet | Wi-Fi, cable, static address and DNS, VPN, proxy, sharing | NetworkManager | 1 | ◐ |
| Ports and protection | home and public network, which programs may come in, custom ports | firewalld | 1 | ◐ |
| Account | name, picture, password, other people on the computer, sign-in without password | AccountsService | 1 | ◐ |
| Language and keyboard | system language, formats, layouts and switching | locale1, KWin | 1 | ◐ |
| Date and time | time zone, automatic time | timedate1 | 1 | ◐ |
| Bluetooth | pairing, headphone battery | BlueZ | 1 | ◐ |
| Default apps, startup apps | what opens with what, what starts by itself | freedesktop | 1 | ◐ |
| Power | sleep, screen off, performance, battery | UPower, PowerDevil | 1 | ◐ |
| Mouse, touchpad | speed, direction, gestures | KWin | 1 | ◐ |
| Notifications, Do not disturb | Do not disturb also by schedule, per app | our shell | 1 | ✔ |
| Printers, scanners | default, status, queue and test page done; old printers with a driver and scanners waiting | CUPS | 1 | ◐ |
| Devices and accessories | what is connected, battery, mouse and headphone options (Logitech, Nothing and others), target 95 % ([19](19-devices.md)) | Solaar, libratbag, fwupd, BlueZ | 1 | ○ |
| Privacy | camera, microphone, location, history | portals, PipeWire | 2 | ◐ (done, not tried with a real camera and a Flathub app) |
| Accessibility | magnifier, color filter, high contrast, pointer, keys done; screen reader waiting | KWin, Orca | 2 | ◐ |
| Updates | what is coming, when, roll back | PackageKit, Flatpak, fwupd | 1 | ○ |
| File backups | to disk done, not tried on real exFAT, NTFS and USB; cloud waiting ([12](12-backups.md)) | own | 2 | ◐ |
| Family | child's account, times, allowed apps | malcontent | 3 | ○ |
| About the computer | what is inside, free space and cleanup done; disk health waiting | hostname1, UDisks | 1 | ◐ |

## Desktop environment

| Area | Order | State |
|---|---|---|
| Panel, menu, windows, layouts, quick settings | 1 | ✔ |
| Notifications and side panel (calendar, player, Shelf) | 1 | ✔ |
| Icons of running programs in the panel (tray) | 1 | ◐ |
| Fallback sign-in to ordinary Plasma, should our shell fail | 1 | ◐ |
| Lock, sign-in, sign-out, shutdown | 1 | ◐ |
| Administrator password requests (polkit) in our own look | 1 | ◐ |
| Screenshot and screen recording | 1 | ◐ |
| Desktop with shortcuts, widgets | 1 | ◐ |
| Alt+Tab window switcher, overview | 1 | ◐ (switcher ours, overview from KWin) |
| First run | 1 | ◐ |
| Connecting a USB stick, phone, disk | 1 | ◐ (USB sticks and cards; phone and locked disks waiting) |

## System foundation

Added after the opponent review of 23. 12. 2026. This is where the first release would most likely burn, not on the apps.

| Area | What must hold | Order | State |
|---|---|---|---|
| System image | own image on Ubuntu 26.04 LTS, the same start for everyone. Design: [11](11-system-image.md) | 1 | ○ |
| Return after a bad update | from the boot menu, without a command line; test of 20 broken updates | 1 | ○ |
| Installer | alongside Windows, shrinking the disk, BitLocker, Secure Boot, a way back | 1 | ○ |
| Disk encryption | offer at installation and say where to store the recovery key. TPM encryption in Ubuntu overwrites the whole disk, it does not work alongside Windows [6] | 1 | ○ |
| NVIDIA graphics | lock, screen off and sleep without a black screen. There is a report about it on Kubuntu 26.04 [7] | 1 | ○ |
| Laptop sleep | lid, overnight sleep, wake with Wi-Fi and sound | 1 | ○ |
| Migration from Windows | a folder copied to an external disk done ([13](13-moving-from-windows.md)); overview of program replacements done ([14](14-windows-programs.md)); a disk with Windows in the computer waiting | 2 | ◐ |
| Czech authorities | eObčanka (Czech electronic ID card), data box, bank sign-in, signature | 2 | ○ |
| Calls | camera, window sharing, headset, Teams and Meet | 2 | ○ |
| Help | a readable report for whoever is helping, done; remote help waiting | 2 | ◐ |
| Moving to the next LTS | plan by April 2029 | 3 | ○ |

Said up front: Netflix runs in 1080p at most [8].

**Our own apps** will replace the KDE ones in the system once they pass the same tests. Until then both are there and the third-party one carries the risk of data loss (mainly Files).
**Tests on a real computer from a USB stick** (NVIDIA, authorities) may change the base, so they take priority as soon as there is a stick.
**Ubuntu trademark:** a modified system must not use its marks without permission [9]. Ask in writing before publishing the image.

## Apps

✔ Settings · ◐ Files, Player, PDF, Photos, Text Editor, Calculator, Task Manager, Clock · ◐ Store · ✔ Archives (Files handles them, a separate app is not needed) · ◐ Calendar (Google, Outlook and iCloud so far only read from a link) · ○ Terminal, Camera, Contacts.
**We do not write:** a browser (Firefox), mail (Thunderbird), an office suite (LibreOffice). These are years of work by large teams and a bad replacement would harm the system. We take care of their look and default settings.

## Four big decisions

### App store
**Bazaar is the fallback** (the first version stood on it) with Flathub only, in our look and with its own home page (`obchod/`). Apps are installed for the signed-in person, without the administrator password. Bazaar does not handle the system and firmware, they belong in Settings.
**Our own Store** (`16-store.md`) on the same base, approved by the owner on 24. 12. Flatpak does installation and updates, errors in our window are ours.
The Store shows whether the app is published by its author, what it is allowed to do and how much space it takes. No ads or paid placements.

### Clouds and network disks
**The base is rclone**, places show in the side of Files. First version: network disk, Nextcloud and, after verification, OneDrive. **Google Drive only in the browser for now:** the shared rclone key is due to stop working [10], an unverified app has a cap of 100 people and verification may cost tens of thousands of dollars (a third-party author's estimate).
A mounted disk is not the same as OneDrive: without the internet the files are not there. Handle files available offline separately.
The ready-made KDE solution for Google Drive cannot be used: Google did not approve full access for it and reports of blocking continue [2].
Catch: the shared rclone key tends to be overloaded at Google, your own is recommended [3]. **The owner must register an own key with Google and Microsoft**, Google also reviews the app. Not needed for development, only before release.
The rclone version in Ubuntu is older (1.60), verify what follows from that before use.

### Programs from Windows
Double-clicking an `.exe` first offers a Linux version, otherwise it says honestly that the program will most likely not run here. It must not teach anyone to run mail attachments. Order of paths:
1. **It exists for Linux too** → opens in the Store.
2. **Try through Wine**, only under "More options" and with a warning, each program in its own separate folder, so that one does not break another. Without a licence, fast, but some programs will not run.
3. **Real Windows inside** (the WinApps and WinBoat way [4]): for Office or Adobe, program windows show among the others. Needs a Windows licence, about 8 GB of memory and 32 GB of space. Always optional. **Will not be in the first version**, 8 GB is what our whole target laptop has.

We do not promise: games with system-level anti-cheat protection and Windows device drivers. This is changing: Fortnite has been in beta on Linux since December 2026 and wants Secure Boot, TPM 2.0 and a signed kernel ([14](14-windows-programs.md)).

### Network and ports
NetworkManager controls it. Ports are managed by **firewalld**, because it can be controlled over D-Bus by zones and knows the networks from NetworkManager [5]. `ufw`, common in Ubuntu, has no such interface, both must not run at once.
Ordinary view: "Home" and "In public" and a list "Who may come in" by name (File sharing, Printing, Games). It must be verified that "In public" does not break printing. Advanced: port number, TCP or UDP, only temporarily or permanently.
The system cannot reliably set up port forwarding on the router, it only shows the way to it.

## Sources
Verified by searching on 23. 12. 2026.
1. https://github.com/kolunmi/Bazaar
2. https://invent.kde.org/network/kio-gdrive/-/issues/1 and https://bugs.kde.org/show_bug.cgi?id=508751
3. https://forum.rclone.org/t/rclone-mount-of-google-drive-aggresive-rate-limiting-by-google/48420
4. https://www.theregister.com/2026/02/14/winapps_and_winboat/
5. https://firewalld.org/documentation/man-pages/firewalld.dbus
6. https://ubuntu.com/desktop/docs/en/latest/how-to/encrypt-your-disk-with-tpm/
7. https://discuss.kde.org/t/kubuntu-26-04-lts-black-screen-after-screen-lock-or-display-power-off-wayland-nvidia-rtx-3070/48718 (from a search result only)
8. https://help.netflix.com/en/node/30081
9. https://canonical.com/legal/intellectual-property-policy
10. https://rclone.org/drive/

Unverified: the claim about `ufw` and about games with anti-cheat protection is from general knowledge.
