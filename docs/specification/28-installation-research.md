# 28. Where people get stuck when installing

The owner's wish of 25. 12. 2026: first a survey, then build. AppImage without extracting and a terminal, `.deb` can always be installed, the system explains and offers a better way, but does not prevent.
There is no frequency in percentages: we did not find a usability test of installation on Linux and Reddit could not be opened. "H" = only from a search result.

## Problem → our solution → how we will test it
| # | Where people get stuck | Basis | Our solution | Test |
|---|---|---|---|---|
| 1 | After a double-click nothing happens, or the program silently fails to start | Ubuntu 24.04 could not open `.deb` for months [1][2]; `.exe` in Zorin [3]; Wine [4, H] | Always a window with an answer. A program that does not start after a click in the menu says so | `stazeny-*`, `windows-*` |
| 2 | A guide from the web or one package removes the whole desktop | package `fuse`, 13 affected [5]; Steam on Pop!_OS [6, H] | Compute in advance what would disappear, and say it by name. FUSE for AppImage is in the system from the start | `deb-system` in a separate folder |
| 3 | They download `.exe` or `.deb` out of habit, although the program is in the store | Zorin recognizes installers for that reason [7] | "It is in the Store" is the main choice, the file the second | `stazeny-obchod` |
| 4 | AppImage: "is not an application", execution must be allowed | itsfoss [8] | Never: installation sets the permissions | `stazeny-appimage` |
| 5 | AppImage is not in the menu, after moving the file the icon disappears | Zorin [9], Gear Lever [10] | A copy in a permanent folder, a menu entry, an icon | `stazeny-appimage` |
| 6 | A second copy stays in Downloads, people install repeatedly | macOS, the same mistake [11] | After installation a button "Delete the downloaded file" (into the trash). Nothing is deleted by itself | `stazeny-appimage` |
| 7 | They do not know whether the program updates | electron-builder does not embed the data in the file [12]; Gear Lever has silent failures [13] | Where the data is in the file, the Store finds and downloads a new version. Where it is not, it says so | `appimage-aktualizace` |
| 8 | They do not know where to remove it, a third-party `.deb` cannot in the store | Ubuntu 24.04 [1] | Everything in one place: Store › My apps | `stazeny-*`, `deb-*` |
| 9 | Electron protection against Ubuntu, the advice `--no-sandbox` | Ubuntu since 23.10 [14] | We do not add the switch. **Unverified on a real kernel** | image in a virtual machine |
| 10 | A small app from Flathub downloads hundreds of MB | Fedora thread [15] | The Store shows how much is really downloaded | done |
| 11 | An app does not see files and does not say why | KDE [16] | Settings › Apps › folders | `prava-firefox` |
| 12 | They do not know whom to trust, the same app twice | fake wallets in Snap Store [17], Mint hides unverified ones [18] | One card per app, a warning for unverified ones | done |
| 13 | Nobody reads the list of permissions at installation | Android: attention 17 %, everything understood by 3 % [19] | The list is not consented to, it is only for reading; changed in Settings | `prava-firefox` |
| 14 | Frequent prompts numb people | study [20], Apple eased its prompts [21] | Each warning once, no repetition | text check |
| 15 | Terms (prefix, runner, FUSE, dependencies) | we found no reports from newcomers | They are shown nowhere | text check |

## Design: AppImage
- After success "Open" (primary) and "Delete the downloaded file". Closing stays on the cross and the Esc key.
- The same program already exists: "Replace", same version "Open" and delete the file. We do not offer two copies side by side.
- New versions: the `.upd_info` data is read [22], only `gh-releases-zsync` and `zsync` over https. The hash from the `.zsync` file is compared, not the size. The whole file is downloaded, verified by the hash and swapped through the same path as Replace. Checked together with apps from the Store.
- A program that updates itself (electron-updater) keeps working: our folder is writable.
- Dragging onto the menu or into the Store: the Store accepts a file dropped into the window and opens the same window. Not onto the menu, that is `shell/` and the survey found no benefit in it.

## Design: `.deb`
The default window has one answer and a primary button. Under "More options" there is a switch and an explanation.

**Isolated (default).** Without a password, without the package's scripts, only for the one installing.
- The package is unpacked into the person's folder in a sandbox. Missing libraries are found by an apt dry run and downloaded from the verified Ubuntu archive into the same folder.
- At launch the program sees its files in the places where it expects them (`/usr`, `/opt`), overlaid over the system ones only for it. This removes the most frequent trouble of unpacked packages, hard-coded paths.
- A check beforehand: a driver, system service, kernel module, VPN, printing, sign-in or a package without an app cannot be isolated. The window says so and offers installation into the system.

**Into the system.** Ordinary installation through apt with the administrator password.
- Once and briefly: why it is not a good idea.
- Computed beforehand: what will be added and what would disappear. Packages that are to disappear are shown by name, for parts of the system "The desktop will stop working" and the button is red.
- Password via polkit, the helper has fixed commands, first copies the file out of the person's reach, verifies the hash and repeats the computation. If the result differs from what the person approved, it does nothing.
- Removal in My apps, the same path.

## Sources
1. https://itsfoss.com/news/ubuntu-24-04-disappointment/
2. https://www.omgubuntu.co.uk/2024/07/app-center-update-adds-deb-install-support
3. https://forum.zorin.com/t/double-clicking-exe-does-nothing-zorin-18/58730
4. https://forum.winehq.org/viewtopic.php?p=126769
5. https://bugs.launchpad.net/ubuntu/jammy/+source/fuse3/+bug/1978310
6. https://www.gamingonlinux.com/2021/11/system76-patches-apt-for-pop-os-to-prevent-users-breaking-their-systems
7. https://help.zorin.com/docs/apps-games/windows-app-support
8. https://itsfoss.com/cant-run-appimage-ubuntu
9. https://forum.zorin.com/t/move-appimage-and-still-launch-from-zorin-menu/59034
10. https://github.com/mijorus/gearlever
11. https://www.macstories.net/stories/how-can-we-improve-the-installation-of-mac-apps/
12. https://github.com/electron-userland/electron-builder/issues/10714
13. https://github.com/mijorus/gearlever/issues/506
14. https://ubuntu.com/blog/ubuntu-23-10-restricted-unprivileged-user-namespaces
15. https://discussion.fedoraproject.org/t/flatpak-org-sqlitebrowser-sqlitebrowser-needs-over-700mb-support-from-kde/76112
16. https://bugs.kde.org/show_bug.cgi?id=495552
17. https://www.privacyguides.org/news/2026/01/30/snapcraft-store-rife-with-crypto-phishing-scams/
18. https://www.omgubuntu.co.uk/2024/06/linux-mint-will-hide-unverified-flatpaks
19. https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-26.html
20. https://arxiv.org/abs/1504.03747
21. https://tidbits.com/2024/08/19/apple-reduces-excessive-sequoia-permission-requests-shifts-to-monthly
22. https://github.com/AppImage/AppImageSpec/blob/master/draft.md
