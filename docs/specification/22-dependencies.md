# 22. Dependencies and third-party code

What we stand on, where it comes from and who decides about a new version. A new dependency without a row here is not added.

## Rules
- **Frozen:** an exact copy with a checksum in `cizi/`. It never updates itself. Someone reads a new version as a diff against the old one, only then is it replaced.
- **Pinned:** an exact version and hash in a lock file or script. Changed deliberately, in its own commit.
- **From the system:** a package from Ubuntu, Ubuntu supplies security fixes.
- Anything that sees passwords or decides about sign-in may only be frozen, or from the system.
- Freezing protects against a planted change, not against a bug already in the copy. And fixes do not come by themselves. That is why frozen code is reviewed in full before it is enabled and once a quarter one just reads what was fixed in the original project.

## For the future, not used yet
| Project | For what | State | What must be met before it is enabled |
|---|---|---|---|
| **LinuxHello** `e508067` | finger, face, PIN and passkey in one | frozen in `cizi/linux-hello`, built as `leven-hello` (PIN only, not in the image) | independent security review, test on a real TPM and reader, Czech, administrator password window, the owner's consent |
| Howdy | face recognition, used by LinuxHello | not stored | infrared camera for testing |

## In use: sign-in and passwords
| Project | For what | Type |
|---|---|---|
| greetd 0.10.3 | starts the sign-in screen and verifies the password through PAM | from the system, being built |
| kscreenlocker | locked screen | from the system |
| KWallet | password wallet | from the system |
| polkit | administrator password | from the system |

## In use: other
| Project | For what | Type |
|---|---|---|
| Qt 6, KDE Frameworks 6, KWin, LayerShellQt, KDecoration, plasma-wayland-protocols | base of the environment | from the system |
| mpv, Poppler, PipeWire, KCalendarCore | video, PDF, sound, calendar | from the system |
| **Flatpak and bubblewrap** | store and app sandbox | from the Flatpak maintainers' archive, reason below |
| **Wine** `org.winehq.Wine` (LGPL) | programs from Windows, downloaded only with the first of them | from Flathub, stable branch, unverified author, fixes with the other apps; runs without the permissions it takes ([14](14-windows-programs.md)) |
| `pelite`, `msi`, `ico` (Rust) | reading data from `.exe` and `.msi` in a sandbox | pinned, `aplikace/windows/cteni/Cargo.lock` |
| Leven Connect, library `zima-connect-net` `1da9858` (MPL-2.0) | connection with the phone, `platform/sluzby/zarizeni` | pinned to a commit in `Cargo.toml`, we approve a new version |
| GVfs (`gvfs-backends`, `gvfs-fuse`) | network drives of online accounts over SMB, `platform/services/accounts` | from the system |
| ZeroTier One 1.16.2, client only (MPL-2.0), our package `leven-zerotier-one` | reaching a ZimaOS server by its ID, joined and left only by `leven-zerotier` (administrator) | source of tag `1.16.2`, SHA-256 `2c607f57…57f0` in `tools/packages/zerotier.sh`; **we follow its security fixes ourselves**. In the image, service off. Finding peers uses ZeroTier's public root servers, run by the company |
| `secret-service`, `ureq` (Rust, MIT or Apache-2.0) | passwords into the wallet, ZimaOS web API | pinned, `platform/services/accounts/Cargo.lock`; sees passwords, so a new version is read before it is taken |
| Rust libraries (`cxx`, `image`, `lofty`, `ropey`, `regex`, `serde`, `rustix` and others) | app cores | pinned, `Cargo.lock` in each app |
| WhiteSur, Fluent, Colloid, Tela | icon sets | pinned, `nastroje/ikony/sady.sh` |
| Sora, Onest, Inter, Google Sans, Albert Sans, Instrument Sans, Red Hat Display | fonts | copies in `vzhled/pisma` with licence |
| debhelper, mmdebstrap, xorriso, GRUB, QEMU, OVMF | building and testing packages and the image, QEMU is not in the system | from the system |

## ZeroTier: our own package (28. 12. 2026)
- **The maker's `.deb` may not be bundled.** It contains the network controller (`debian/rules` of tag 1.16.2 builds with `ZT_NONFREE=1` [1]), whose licence counts "incorporation of the Software into any paid or unpaid product, platform, distribution or service" as commercial use [2].
- **Ours is built from the same source without the `nonfree/` folder:** it is deleted before building and three empty headers of our own stand in for its names. The script stops if controller paths are in the program. No single sign-on (it would need more Rust code).
- Version and source hash are pinned in `tools/packages/zerotier.sh`; `tools/packages/build.sh` calls it.
- **Releases must carry `zerotier-1.16.2-source.tar.gz`** (the script leaves it beside the packages), as the MPL asks.
- The service is not enabled and a systemd preset keeps a first boot from enabling it.
- Not checked with a lawyer: the maker's terms of service for its public root servers (no clause about bundled or self-built clients found), and use of the name ZeroTier in the package name.

1. https://github.com/zerotier/ZeroTierOne/blob/1.16.2/debian/rules
2. https://github.com/zerotier/ZeroTierOne/blob/1.16.2/nonfree/LICENSE.md

## Flatpak: where fixes come from (found out 25. 12. 2026)
**They cannot be taken from Ubuntu.** Ubuntu 26.04 has Flatpak 1.16.6 from April and has released no fix since. Ubuntu's tracker [1] lists this year's bugs as "to be triaged" or "needed", some since August. Among them:

| Bug | What it allows | Fixed in |
|---|---|---|
| CVE-2026-90616, critical | a malicious app reads and changes all files | 1.18.1 |
| CVE-2026-133845, high | full sandbox escape | 1.18.6 |
| CVE-2026-96808, 96275, 97023, 97024, 133842 | writing or deleting as administrator, mainly for system-wide apps | 1.18.1 to 1.18.6 |
| CVE-2026-87766 (bubblewrap) | writing outside the sandbox while it is being built | 0.12.0 |

Ubuntu released the bubblewrap fix in September and withdrew it the same day, because with it no app from Flathub could be started [2]. A fix only for the old 1.16 series from the Flatpak authors exists, but has no support [3].

**Decided:** the packages `flatpak`, `libflatpak0` and `bubblewrap` from `ppa:flatpak/stable` [4]. It is run by Simon McVittie, who is also among the authors of Flatpak. Version 1.18.6 was there for 26.04 the same day it came out. The archive itself writes that it guarantees nothing, so we watch it.
- **Only these packages** may be taken from the archive (and with them `libflatpak-dev` and `gir1.2-flatpak-1.0` when building), nothing else.
- Specific files with a recorded hash go into the image, like other pinned things. On a finished computer the archive is enabled and fixes come from it by themselves.
- `node nastroje/opravy-flatpaku.mjs` says whether the archive has not fallen behind. Run before every release, later every day.
- Our own mirror only with our own archive (C2), earlier it would only add delay.

**Tried (25. 12. 2026):** Flatpak 1.18.6 with bubblewrap 0.12.0 passed eight parts of `zkouska-instalace.sh` and the whole `zkouska-flathub.sh` with a real LibreOffice including launching it in the sandbox. Without installation, the files were only slipped to the test. The part `misto` ran only with the current version.
**Not tried:** AppArmor protection on a real kernel. WSL does not have it, the image in a virtual machine will show it.

The portal (`xdg-desktop-portal`) has two medium-severity bugs from this year (CVE-2026-55888 and 55889), Ubuntu lists them as "needed". The Flatpak archive does not have it for 26.04, we are waiting for Ubuntu.

1. https://ubuntu.com/security/cves?package=flatpak
2. https://bugs.launchpad.net/bugs/2167621
3. https://github.com/flatpak/flatpak/security/advisories/GHSA-5jrj-948r-2wx6
4. https://launchpad.net/~flatpak/+archive/ubuntu/stable

The table is based on the build files as of 25. 12. 2026.
