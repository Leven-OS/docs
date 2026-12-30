# 27. Installer

Design by the technical lead, 25. 12. 2026 (points C5 to C9 in the [roadmap](../roadmap/C-image-updates-installer.md)). The first part is built, see right below, the rest is a design. Source marks: **[n]** read, **[n s]** only a search summary. Without a number it is our proposal or assumption.

## What is built (25. 12. 2026)
- `aplikace/instalator`: a window without privileges and a helper in Rust (`pomocnik/`), which alone touches the disks. Outside the live system it refuses to work.
- It can do **the whole disk** and **free space alongside Windows**. It does not shrink Windows itself, it says how to make room (the safe choice until the owner decides). It does not offer encryption yet.
- Screens: language with keyboard and time zone, where, who, summary with confirmation of a backup (or the BitLocker key), progress, done. The keyboard applies right after choosing and can be tried, the lists are the same as in Settings. Languages only Czech and English, we are not translated into others. On battery the summary wants confirmation that it will last.
- The live system locks the disks against writing, only the chosen one is unlocked and locked again after installation.
- Partitions have the name `vyvoj-instalace` until the end of installation. After a power failure the next attempt uses them again, it does not touch others.
- Before writing, the disk is compared with what the person chose (size, serial number, partition table). A disk from a group (RAID, LVM, Windows Storage Spaces) is refused, unknown content is not "empty".
- Order at the end: bootloader files, boot entry, then the partitions get their final name. If power fails before the entry, installation is done again; after it the system boots and finishes the names itself (`vyvoj-verze start`).
- The boot menu shows only alongside Windows (`aktualizace/start`, made by `nastroje/nabidka-startu.py`). With Secure Boot the bootloader refuses a third-party font and modules, so the names are pictures. Tried with Secure Boot at 1920×1080 and 1280×720; it gets into the image with the next build.
- **Known gap:** starting Windows from our menu may ask for the key every time on a disk with BitLocker. Verify on real Windows, or start Windows through the computer's own boot menu.
- Tests: `cargo test`, scenario `instalator` (clicking without disks), `nastroje/obraz/zkouska-instalace.sh` (virtual machine, power failure too). Results are in [STAV](../STAV.md).

## Setup after booting from the flash drive (27. 12. 2026)
- The owner's wish: a choice "Install" or "Try it first", installation full screen without the desktop (like Windows); inside the live desktop the same wizard stays a window. Replaces "a try-out system boots with one Install button" below. The look of the choice screen is approved.
- `leven-installer --setup`, run by `/usr/lib/leven-installer/leven-setup-session` (its own KWin, then the desktop). Choice screen: language, accessibility (larger text, contrast), turn off.
- The system starts in English with the US keyboard. Choosing Čeština brings the Czech keyboard unless another layout was picked. The live user is `leven`, shown as "Live session user" like on Ubuntu; the boot menu says Leven OS. As on Ubuntu and Fedora the live user has no password, administrator actions ask for nothing and the screen does not lock by itself; all of it is written at boot, so the installed system gets none of it.
- The time zone and the holidays follow the choice made at installation. The live system runs in UTC; choosing Čeština offers Prague, otherwise the zone has to be picked.
- **The image does not start it yet.** Research of what to ask: [research](../research/2026-12-27-installer-questions.md).

The first run after installation also asks about automatic updates and offers taking over files from the old computer; both can be skipped.

## Launcher for Windows and other Linux (28. 12. 2026)
- One program, `launcher/` in `installer`, built as an exe and as a Flatpak. It uses the installer's own pages, wording and rules about disks (`helper/src/drives.rs`), nothing is copied.
- It checks the computer, downloads the signed image and makes a flash drive. It never changes the disks of the computer.
- Flash drives: only removable ones that are out of use; the beginning is written last; everything is read back and compared. Tried in a virtual machine from a Flatpak sandbox, the written drive started another machine with Secure Boot on.
- It is an ordinary window with a title bar; only the setup booted from the flash drive is full screen.
- **Off: writing the flash drive on Windows** (`LEVEN_WINDOWS_STICKS`), until it is tried on a virtual Windows.
- **Off: restarting straight into the installer.** A safe return to the original system is not proven, on Windows least of all (BitLocker, boot order).
- Nothing is published, so a normal build only checks the computer. Publishing needs an address, a signing key and, for Windows, a code signing certificate.

## How others do it
| System | What installation asks | What only at first run | The reason we take |
|---|---|---|---|
| Windows 11 | disk; then a wizard: region, keyboard, network, terms, account, privacy [1 s] | the account is created already in the wizard | the same wizard serves a bought computer too |
| macOS | after power-on language, Wi-Fi, data transfer, account, encryption and more [2 s] | transfer from the old Mac is part of the wizard | moving is offered right away |
| ChromeOS Flex | only confirmation that the disk will be erased; cannot go alongside Windows [3 s] | account and network | as few disk questions as possible |
| Fedora (new) | 10 screens: language, network, time, source, choice of programs, disk, encryption, account, summary, progress [4] | little | offers only the choices that make sense on this disk |
| Ubuntu 26.04 | about 15 steps from language to restart, account and time zone in installation [5] | welcome | there is a summary before writing |
| elementary OS | language, keyboard, disk, encryption [6] | account in a separate wizard | the installer only gets the system onto the disk as fast as possible |
| Zorin | like Ubuntu, has "alongside Windows"; guides advise turning BitLocker off and making room in Windows [7 s] | — | — |
| SteamOS | recovery from a USB stick erases everything [8 s] | Steam account | one computer, no questions |

## Where people get stuck or lose data
| Trap | What is known | What we will do |
|---|---|---|
| Wrong disk or the "erase" choice | an older report that the text gave the impression of erasing only the old system [9 s] | show the disk by name, size and what is on it; do not offer the USB stick |
| BitLocker | Ubuntu cannot install alongside it [10]; Windows 11 24H2 encrypts by itself even on ordinary computers [11] | do not overwrite, send for the key |
| Key prompt after installation | triggered by a change of boot order or bootloader [12] | have the key in hand beforehand; start Windows through the computer's menu, not through GRUB (verify) |
| Hibernated Windows, fast startup | after "Shut down" the disk stays unfinished [13 s] | refuse, instructions: turn off fast startup and restart |
| Intel RST/VMD, RAID | the disk is not visible; switching to AHCI may stop Windows from starting [14] | recognize the controller, do not advise to "just switch", give the whole procedure |
| Little space, unmovable files | Windows cannot be shrunk below them [15 s] | show the real minimum before the person chooses |
| Small EFI partition (100 MB) | new Windows installations should have at least 200 MB [16] | we only need the bootloader (kernels are in `/boot`), measure the need; try with 100 MB |
| Time in Windows off by an hour | Windows writes local time into the clock [17 s] | with two systems Linux reads the clock as local time, nothing is written into Windows |
| Secure Boot | many "Secured-core" computers reject a third-party signature until it is allowed in the BIOS [18 s]; new ones may have only the 2023 key [19 s] | the USB stick will not boot before our installer runs: belongs in the guide on the web (F6) |
| Several disks | the bootloader ends up on a different disk than the system (assumption) | bootloader always on the target disk, show it in the summary |

## Engine
| Path | For | Against |
|---|---|---|
| Calamares | maintained (3.4.3, 9/2026) [20], GPL, can do custom partitions, a separate `/boot`, encryption [21] and nested subvolumes `verze/1` [22] | writes `subvol=` into `fstab` [23], our rollback must not have that; has its own bootloader and windows; we have not verified in it recognition of BitLocker, VMD and hibernated Windows |
| subiquity/curtin | stands behind Ubuntu, can shrink NTFS [24 s], AGPL | a big service for a different layout, our system versions would have to bend |
| distinst | a library in Rust | belongs to Pop!_OS and elementary, we have not verified maintenance [25 s] |
| systemd-repart | small, declarative | does not shrink or move [26 s], not enough alongside Windows |
| **Own helper + our window** | builds on `nastroje/obraz/disk.sh`, which works in a virtual machine; look from `vzhled/komponenty/` | only we will find the bugs, one developer and few computers |

**Recommendation: our own small helper** (Rust, runs as administrator; the window runs without privileges and sends only a choice from a menu). The risky work is done by ready-made tools: `sfdisk`, `ntfsresize`, `mkfs`, `cryptsetup`, `dracut`. No manual partition editor. Anything the helper does not safely recognize, it refuses. We are responsible for the data in both cases, the licence gives no warranty. Nobody has measured the installer's memory; the goal is to fit within the limits from [06](06-quality.md).

**The strongest counter-argument:** Calamares has for years been through other people's computers with odd partition tables, sectors and leftovers of other systems. A virtual machine does not imitate this and a mistake means irreversibly lost photos. Therefore: a narrow scope, refusing the unknown, and if tests on real computers found two bugs in disk handling, go back to the decision.

## Shrinking Windows
- **Others:** Windows shrinks itself in Disk Management; Linux installers call `ntfsresize`, which afterwards has Windows check the disk at the next start [27].
- **The safest:** the person makes room in Windows by a picture guide and the installer only takes the free space. BitLocker can then stay.
- **We shrink ourselves only when all of this holds:** UEFI and GPT; NTFS without encryption; Windows properly shut down (not hibernated, not fast startup); disk not marked for checking; `ntfsresize --info` and a dry run pass; after shrinking Windows keeps at least 20 % and 20 GB free and we get 40 GB; the computer is plugged in; the person confirmed a backup.
- **Never `--force` or `--bad-sectors`.** A disk reporting errors is not shrunk.

## Encryption
- Windows 11 encrypts by itself and stores the key with the Microsoft account; with a local account the disk stays unprotected [11]. A Mac with an Apple chip always encrypts, FileVault adds a password and a key to iCloud or on paper [28]. Ubuntu is optional, the chip variant only for the whole disk and strict about hardware [5] [29 s]. Fedora chooses during installation [4].
- **For mum in the first version: offer, do not turn on.** An extra password at every start, a Czech keyboard at startup and a lost key mean lost data. Version rollback cannot handle encryption yet ([11](11-system-image.md)). Whoever had Windows encrypted will be told that without turning it on they lose this protection.
- **After turning on:** the key is shown **before** writing to the disk; save it to another USB stick, print it or photograph it with a phone and copy down the last group. It cannot be saved to the encrypted disk.

## Screens
From the USB stick a try-out system boots with one Install button. On every screen there is Back and nothing is written until the summary.

| # | Visible right away | After clicking |
|---|---|---|
| 1 Language | language and keyboard (Czech prefilled), a field to try it | accessibility, time zone (Prague offered for Czech) |
| 2 Where | the found systems and at most three cards: **Alongside Windows** (with a slider), **Instead of everything** (what will be erased), **Into free space** | another disk, partition details |
| 3 Backup | "Do you have documents and photos elsewhere?", a link to the procedure from [13](13-moving-from-windows.md); without confirmation it does not go on | what exactly to copy |
| 4 You | name and password | computer name, protect the disk by encryption |
| 5 Summary | 3 sentences: what stays, what disappears, how long; a button named after the action ("Erase the disk and install") | exact list of changes |
| 6 Progress | one bar, "do not switch off" | log |
| 7 Done | Restart, remove the USB stick | how to get to Windows |

**Only at first run:** Wi-Fi, approving updates, file migration, Leven Connect, appearance. Everything can be skipped. The account is in installation, so that no further program with administrator rights has to run before sign-in.

## When it stops and what it says
| It detects | It says |
|---|---|
| BitLocker and the Windows disk needs to be touched | "Windows has the disk locked. First save the key, then make room in Windows." |
| BitLocker and free space already exists | continues, only after confirming "I have the key to Windows with me" |
| hibernated Windows, fast startup, disk to be checked | "Windows did not shut down completely." + three steps |
| no disk, VMD/RAID controller | "The disk is hidden behind the computer's settings. Do not switch anything until you have read the procedure." |
| little space | how much is missing and why no more can be freed |
| disk errors | "The disk is probably failing. Rescue your files, we will not install." |
| legacy boot (without UEFI), MBR, dynamic disks | "We cannot do it alongside Windows here." Instead of everything only through UEFI |
| another Linux is already here (`EFI/ubuntu`) | offers only Instead of everything or another disk, otherwise it would overwrite its boot |
| battery without a charger | "Connect the charger." |
| own unfinished installation | offers to finish, or give the space back |

## Disk steps and power failure
| Step | After a failure |
|---|---|
| 1 checks, dry run, a copy of the partition table into memory | nothing happened |
| 2 shrink the NTFS file system | **the only serious risk: Windows can get damaged.** The manual guarantees repeating only for enlarging [27]; hence backup and charger |
| 3 shrink the partition; save a copy of the old table to EFI | Windows boots; GPT has a second copy of the table |
| 4 new partitions `/boot` and Btrfs, possibly encryption | Windows boots, installation can be repeated |
| 5 copy the system, `initrd`, version folders, verify | the same |
| 6 bootloader into its own folder `EFI/vyvoj` and `EFI/ubuntu/grub.cfg` | Windows boots, its files do not change |
| 7 finally an entry in the boot order | either the old boot, or a finished system |

With "Instead of everything", after overwriting the table the disk is empty and one can only install again from the USB stick. Screen 5 must say this.

**What is missing compared with `disk.sh`:** must not write into `EFI/BOOT` on a shared partition (today it does, it is Windows's fallback boot); the boot menu must be visible with two systems and contain Windows (today it is hidden); `cryptsetup` in the image.
**Way back (C8):** in Settings delete our partitions, give the space back to Windows and the first place in boot. Done from the USB stick until we leave nothing behind that would keep Windows from starting.

## Tests in a virtual machine
A disk with real Windows 11 (UEFI, Secure Boot, virtual chip): clean; with BitLocker; after "Shut down" with fast startup; hibernated; almost full; EFI 100 MB; marked for checking. Further: an empty disk; two disks; a small disk; a disk with Ubuntu; MBR; 4K sectors; bad sectors; a controller that hides the disk.
It passes when Windows boots after every installation and refusal and files match by checksum. Cut power in every step 1 to 7, for both "alongside" and "instead of everything". Encrypted disk: password with Czech characters, key instead of password. Screens on a small, large and zoomed screen, keyboard-only operation.
**A virtual machine is not enough:** VMD, real Secure Boot, firmware with its own boot order and NVIDIA only on real computers.

## The owner decides
1. **Should the first version shrink Windows itself?** I recommend yes, but turn it on only after tests on real computers; until then the whole disk, another disk or free space made in Windows.
2. **Encryption by default?** I recommend not yet, only offer it; turn it on once the chip can unlock without a second password.
3. **Will you give an older Windows computer whose data does not matter for testing?** I recommend yes; without it I would not release "alongside Windows".

## Opponent review
- "Mum never runs the installer herself, she will get stuck already at the USB stick and BIOS." True: guide F6 is as important as the installer.
- "A tick 'I have a backup' guarantees nothing." True. That is why "alongside" has as its first advice to make room in Windows and shrinking is turned on only after tests.
- "Our own installer is a needless risk." Holds partly: hence the rule of two bugs and no manual editor.
- **Unverified:** that Disk Management shrinks a disk with BitLocker on (sources contradict each other); key prompt after our installation; signature of our bootloader with the 2023 key; behavior of `ntfsresize` with hibernation and fast startup; how much space on EFI we need.

## Sources (read 25. 12. 2026)
[1] https://learn.microsoft.com/windows-hardware/customize/desktop/customize-oobe-in-windows-11 · [2] https://support.apple.com/guide/imac/apd831707cb3/mac · [3] https://support.google.com/chromeosflex/answer/11552352  
[4] https://anaconda-installer.readthedocs.io/en/latest/anaconda-webui/docs/installation-steps.html · [5] https://ubuntu.com/desktop/docs/en/latest/tutorial/install-ubuntu-desktop/ · [6] https://blog.elementary.io/meet-the-upcoming-installer/ (older plan)  
[7] https://pureinfotech.com/dual-boot-zorin-os-windows-11/ · [8] https://help.steampowered.com/faqs/view/1B71-EDF2-EB6D-2BB3 · [9] https://bugs.launchpad.net/bugs/1414201  
[10] https://ubuntu.com/desktop/docs/en/26.04/reference/bitlocker-during-ubuntu-installation/ · [11] https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/ · [12] https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq  
[13] https://learn.microsoft.com/en-us/archive/technet-wiki/15645.windows-8-volume-compatibility-considerations-with-prior-versions-of-windows · [14] https://ubuntu.com/desktop/docs/en/latest/reference/intel-rst-during-ubuntu-installation/ · [15] https://learn.microsoft.com/en-us/answers/questions/4129760/you-cannot-shrink-beyond-limits  
[16] https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions · [17] https://wiki.archlinux.org/title/System_time · [18] https://www.theregister.com/2022/07/11/lenovo_secured_core/  
[19] https://sources.debian.org/src/fwupd/2.0.20-1/docs/uefi-db.md · [20] https://codeberg.org/Calamares/calamares/releases · [21] https://github.com/calamares/calamares (`src/modules/partition/partition.conf`)  
[22] ibid., `src/modules/mount/main.py` · [23] ibid., `src/modules/fstab/main.py` · [24] https://bugs.launchpad.net/bugs/2016858  
[25] https://github.com/pop-os/distinst · [26] https://man.archlinux.org/man/systemd-repart.8 · [27] https://man.archlinux.org/man/ntfsresize.8.en  
[28] https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac · [29] https://discourse.ubuntu.com/t/r-r-release-notes/59221
