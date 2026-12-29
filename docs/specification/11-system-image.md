# 11. System image, updates and rollback

Design by the technical lead, 24. 12. 2026. The base (Ubuntu 26.04 LTS, rollback already in the first version) is decided in `ROZHODNUTI.md`, here is **how**.

It went through an opponent review, which changed the first form: updating a copy while running is postponed to the second version. The owner approved updating at power-on on 25. 12. ("when the PC's owner approves it"). Built in the `aktualizace/` folder, tried in a virtual machine, see "Proof".

## What the person should experience
- The update downloads in the background. The system never restarts by itself.
- When the new version does not come up, the computer returns to the previous one and says so in one sentence.
- When startup freezes completely, holding the power button is enough. Next time the old version comes up.
- Documents do not change on rollback. A password, Wi-Fi and printers set up in the meantime do not disappear either.
- An older version can also be chosen by hand in the boot menu.

## Choice

| Path | Why yes | Why not |
|---|---|---|
| A. Snapshot and update while running | the simplest | running programs lose their files, a power failure leaves a broken system. **Rejected even as a fallback** |
| **Version 1: at startup, with a snapshot** | nothing else is running, so there is nothing to merge. systemd supports it directly and recommends a snapshot for it | a few minutes of waiting at power-on (estimate), only when the person asks for it |
| **Version 2: alongside, into a copy of the system** | no waiting | the hardest part is merging what changed in `/etc` and `/var/lib` in the meantime, and data can be lost on that |
| C. Ready-made images (bootc, A/B) | the cleanest | on Ubuntu so far only enthusiasts' experiments [1], installing an ordinary `.deb` on top is a problem |

**Recommendation:** start with the first path and add the second later on the same disk. Bootloader, rollback and tests are shared by both, so nothing is wasted.
The computer's administrator approves it with a password in Settings › Updates, once, or permanently. Without that the system does not update.

For the second version first try `tukit` from openSUSE: it can run any command in a copy [2]. It does not mention apt.

## Disk layout

| Part | Format | Content |
|---|---|---|
| EFI | FAT, 512 MB | bootloader. An existing Windows partition is used, not overwritten |
| `/boot` | **ext4, 2 GB** | kernels, each system version in its own folder |
| rest | Btrfs, optionally encrypted | `verze/1`, `verze/2`… system, `@home`, `@root`, `@local` (`/usr/local`), `@log`, `@cache`, `@flatpak`, `@swap` |

- **Separate `/boot`:** Ubuntu wants to drop Btrfs and encrypted `/boot` from the signed bootloader. According to the notes to 26.10 in some future release [3], according to OMG! Ubuntu already in 26.10 [4]. With ext4 we do not care. According to one forum post Kubuntu 26.04 puts `/boot` on Btrfs [5], so the default installation cannot be taken over. Calamares can do both [6].
- **What must not go back with a rollback** (paired devices, fingerprints, accounts, networks, printers) is copied from the last used version at the first start of a different version (`vyvoj-verze start`). A separate volume would get in the way of packages that write into those folders. `/opt` belongs to the system: it holds programs from `.deb`, which must match the package database.
- **`/boot/verze`** is the boot partition, `/boot` an ordinary folder in the system. So kernel packages cannot reach the bootloader.
- **No hibernation** in the first version: starting a different version over a hibernated system can damage data. Suspend to RAM stays.
- Do not turn on Btrfs quotas.

## How an update runs (version 1)
1. **Download** when idle, not over a metered connection. Check the space on disk and in `/boot` beforehand, otherwise postpone and say so.
2. The person chooses **Shut down and update** or Restart and update.
3. **At power-on** (`system-update.target`): a copy of the system is made and the installation goes **into it**. The running version does not change at all, so a power failure at any time ends in the old version.
4. The new version gets **its own folder in `/boot`** with the kernel and boot file (`initrd`). Nobody touches the old version's folder.
5. **Trial start:** the bootloader gets the new version for two attempts.
6. **Confirmation on the sign-in screen.** Ten seconds of real drawing is enough, or a signed-in person. Someone who is signed in never gets the computer restarted by itself. A crash of our environment after sign-in is handled by a separate rollback menu.
7. **Clean up:** the version that is running and the one it was switched from remain. Untried and unsuccessful ones are deleted.

Apps from Flathub update separately and rollback does not concern them.

### Rules without which rollback does not work
- Only our tool writes the boot menu, small and fixed. `update-grub` and package interference with it are disabled: otherwise they would assign one system version to all kernels and break the rescue entry too.
- `/etc/fstab` does not hard-code which system version is mounted.
- The kernel restarts itself on a crash (`panic=10`), the boot environment does not end in a command line and the sign-in screen has a time limit.
- The bootloader (`grub-efi*`, `shim-signed`) is updated separately, only after a confirmed start.
- Menu entries are named `v1`, `v2`. GRUB takes a bare number as a position and after the second update would pick the wrong one (found by the opponent review).
- The bootloader is held aside (`apt-mark hold`). How and when to update it is not built yet.

### What additionally survives a rollback
Passwords and people from `/etc` (`passwd`, `shadow`, `group`, `gshadow`, `subuid`, `subgid`), only the lines of ordinary accounts. Without this a rollback would quietly bring back the old password.

### What rollback cannot do
- Roll back the bootloader itself and firmware.
- Encrypted disk: the boot entries do not have the needed options yet and the watchdog would count waiting for the disk password into the limit. To be finished with the installer.
- Roll back an app's data that the new version converted.
- Save a broken disk. A snapshot is not a backup and Settings must say so.

## Firefox
The package in the Ubuntu archive only installs a snap, and with an older Firefox version the profile may not work after a rollback. The person would see a browser without bookmarks. Therefore **no snap and Firefox outside rollback**: as a Flatpak, or from the Mozilla archive placed outside `@`. The test with eObčanka (Czech electronic ID card) will decide. The trial image so far has a Flatpak from Flathub for the whole computer, so `/var/lib/flatpak` must lie outside `@`. The same applies to Thunderbird.

## Where updates come from
- The system from the Ubuntu archive, our packages from our own signed archive.
- **Plasma, KWin and Qt** are let through only when our tests pass on them (already decided in [7](07-project.md)). At most 7 days, a security fix 2 days, then a person decides.
- Ubuntu rolls out ordinary fixes in phases, security ones at once [7]. We leave it so.
- The trial channel gets everything 14 days earlier.

## Building the image
One command and a fixed Ubuntu archive date. Nothing is done by hand. Bit-for-bit identity is not a goal.
1. **System root** with the `mmdebstrap` tool from the Ubuntu archive at a fixed date. Ubuntu has it [8] and the archive by date exists [9].
2. **Packages according to our list**, not `kubuntu-desktop`, so that nothing unnecessary is added. Base, kernel, KWin and the needed parts of Plasma, PipeWire, NetworkManager, firewalld, CUPS, BlueZ, Flatpak, our packages. No snap.
3. **Live system** (squashfs and ISO) with the Calamares installer.
4. **Signature:** bootloader, GRUB and kernel straight from Ubuntu, unchanged. The signature chain is documented [10], we do not see it stated explicitly anywhere that a derived system may use it.
5. **NVIDIA:** only modules pre-signed by Canonical [11]. Building our own would require the person to click through a blue screen at startup.
`mkosi` was considered: it can do Ubuntu, a live ISO is not among its outputs [12].

## Proof that it works
Twenty broken updates in a virtual machine and then again on a real computer: power off in each of steps 3 to 6, full disk, full `/boot`, damaged package, a kernel that crashes, a kernel that freezes, an empty `initrd`, KWin or the shell crashing, password changed after an update and then rollback, the same with Wi-Fi and a paired mouse, shutdown at the disk password prompt, two updates in a row, rollback and immediately a new update, encrypted disk, Firefox after rollback, NVIDIA.
**Only 20 out of 20 passes.** Without human intervention except the held button for a frozen start. A single computer that does not boot means do not release.

**State 25. 12. 2026: 16 kinds passed in the virtual machine** (`zkouska-verze.sh`): a good update with rollback and forward again (password, new person, network, mouse), two in a row, a faulty package, full disk, full boot partition, kernel cannot be loaded, kernel crashes, kernel freezes, faulty `initrd`, sign-in screen does not come up, the same with a signed-in person, power cut in the 2nd, 4th, 6th, 10th and 14th second. The kinds `pad`, `zamrz` and `treti` ran before the last change of `potvrd`, repeat before release. **Remaining:** encrypted disk (and shutdown at its password), Firefox after rollback, NVIDIA and everything again on a real computer.

## Procedure

| Step | Output | Needs |
|---|---|---|
| 1 | our parts as `.deb` packages | nothing new |
| 2 | an image that boots in a virtual machine | consent: `mmdebstrap`, virtual machine |
| 3 | folders in `/boot`, trial start and rollback, then update at startup | step 2 |
| 4 | twenty tests | step 3 |
| 5 | rescue USB stick, then installer alongside Windows | real computer |
| 6 | update alongside, without waiting | after the first release |

## What can sink the plan
- **eObčanka** states support for Ubuntu 24.04 to 25.10, not 26.04 yet [13]. It was one of the reasons for Ubuntu. Try in step 2.
- **Canonical's rights:** a modified version without permission must remove the trademarks and, according to the wording of the rules, also rebuild the packages [14]. Rights under open licences are not affected by this. Ask in writing before publication.
- **Writing the bootloader record at startup** rests on GRUB being able to write to ext4. The opponent confirms this at the source partly (it deletes the mark before starting the kernel), try in step 3.
- **Ubuntu 26.04 newly creates the `initrd` with the dracut tool** (the opponent's finding). Try first, the folders in `/boot` stand on it.
- **Moving to the next LTS** is not solved by this.

## Sources
Read 24. 12. 2026. Where it says "summary", only the search result was read.
1. https://www.theregister.com/a/5255608 (summary)
2. https://github.com/openSUSE/transactional-update and its `NEWS`
3. https://documentation.ubuntu.com/release-notes/26.10/
4. https://www.omgubuntu.co.uk/2026/10/ubuntu-2610-secure-boot-grub-change
5. https://discourse.ubuntu.com/t/suggested-changes-in-kubuntu-installer-boot-changes-and-disk-naming/80858
6. https://github.com/calamares/calamares (`mount.conf`, `partition.conf`; archived copy)
7. https://ubuntu.com/server/docs/explanation/software/about-apt-upgrade-and-phased-updates/
8. https://manpages.debian.org/unstable/mmdebstrap/mmdebstrap.1.en.html
9. https://ubuntu.com/server/docs/how-to/software/snapshot-service
10. https://documentation.ubuntu.com/security/security-features/platform-protections/secure-boot/
11. https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/
12. https://github.com/systemd/mkosi/blob/main/mkosi/resources/man/mkosi.1.md
13. https://info.identita.gov.cz/eop/InstalaceLinux.aspx
14. https://canonical.com/legal/intellectual-property-policy (summary, read verbatim before quoting)

## Building the image
- `tools/image/build.sh` keeps the installed root before setup (`$WORK/base`) and puts changes into a layer over it. While the Ubuntu package list, the archive date and the dependencies of our packages stay the same, only our changed packages are installed. `NEW_BASE=1` installs everything again; use it for a release.
- After a build `$WORK/root` is empty. The update tests need a plain root (`disk.sh`): build with `COPY_ROOT=1`.
