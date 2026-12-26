# File backups

State: done against a pretend disk, not on a real one. Second form, reworked after an opponent review on 24. 12. 2026. The first form could cost a person their data, the reasons are below.

## What the person should get
They plug in an external disk, say once "yes, back up here" and need not care any more. When they delete photos, break the laptop or have it stolen, they get them back. **The backup must be readable without us too:** on another computer, in Windows, by ordinary copying.

A backup is not a system snapshot ([11](11-system-image.md)): a snapshot reverts a broken update, but dies with the disk. Nor is it protection against a virus that encrypts a connected disk too. We promise neither.

## The law that must not be broken
**Every content that was ever in a successful backup is still on the disk**, until the person deletes it themselves. The program does not delete versions. Every test ends with a check of this law.

## Form on disk
```
Zálohy/                   Backups
  mama-notebook/          mum's laptop
    Přečti mě.txt         (Read me) what it is and how to restore it by hand
    Aktuální/             (Current) copy: Documents, Pictures, Desktop…
    Starší verze/         (Older versions)
      2026-12-24 18.30.05/ only what changed or was deleted then
    .zaloha/              computer and account number, file list with checksums (two copies)
```
- Ordinary folders and files. No custom format, no compression.
- The common Linux solution (the whole folder every day, unchanged files as links) does not work: external disks tend to be exFAT and its description knows no links. We never offer to reformat the disk, there tends to be data on it.
- An older version is created by **moving** the replaced or deleted file out of "Aktuální".

## Whose backup it is
Each computer and account has its own random number and its own folder. The program never writes into someone else's folder, it can only restore from it. A new computer therefore starts a new backup and leaves the old one alone. Two identical names get a sequence number. A lock prevents concurrent runs.

## How it runs
1. **Disk:** recognized by the backup number and volume UUID. Checked before the run and again after every batch. A disappeared disk means the end, not thousands of errors.
2. **What changed:** compared with the list on the computer (size, modification time, metadata change time, file number). We do not ask the clock on the disk. Without a list the content is compared.
3. **What was deleted:** only what is missing in a folder that could be read **completely and without error**. An unreadable folder, a missing or empty root is skipped and reported, nothing is deleted from them.
4. **Moves:** same file number, size and time in another place = rename in the backup too. A renamed folder of photos is not copied again.
5. **Writing:** `jméno.%cast` → write, compute the checksum, `fsync` → rename to `jméno.%nove` → move the old one to versions → rename `jméno.%nove` to `jméno`. The suffix itself says what state the file is in, no journal is needed.
6. **After interruption:** `.%cast` is discarded, `.%nove` is a complete file and the swap is finished. Restore can read it even from a disk that must not be written to.
7. **Order:** moves first, then new and changed, deleted only at the end.
8. **Check:** what was newly written is read again from the disk after the batch and compared. On every run part of the old files is also read, so the whole backup is gone through in about a month. A faulty file is copied again when the computer still has it, otherwise it is reported.

If more than a quarter of the files (at least 20) disappear from one main folder, nothing is moved to versions and the program asks: "Smazali jste je schválně?" (Did you delete them on purpose?) New and changed ones keep being backed up meanwhile.

## Names the target cannot hold
exFAT and NTFS cannot do `" * : < > ? \ |`, a space and a dot at the end, nor names like `CON`, and they do not distinguish letter case. It is written reversibly straight into the name, as in web addresses: `a:b` → `a%3Ab`. Two names that would merge get a stable suffix `%~` and a hash of the name. So the real name can be recognized even without the list.

## What the person learns
- The state is counted from the last **complete** run, not from the last connection of the disk. States: the first backup is not complete yet · fine, when · incomplete, what is missing · nothing for 14 days.
- A list of what was not backed up, and why.
- Full disk: the backup stops, says how much is missing, and offers to open "Starší verze" (Older versions). It deletes nothing itself.
- Ejecting waits until the backup finishes writing the batch in progress (at most a minute), and says it is not complete.
- It rejects a FAT32 disk: it cannot store a file over 4 GB.
- A read-only disk, for instance after improper removal from Windows: it says "Zapojte ho do Windows a bezpečně odeberte" (Plug it into Windows and safely remove it). It forces nothing.

## Restore
A button in Settings: choose a backup, also from another computer, and restore everything or some folders. Works from a read-only disk too. Every file is verified by checksum. Restore never overwrites a different file that is already on the computer: such a file gets a marked copy next to it. An interrupted restore continues. At the end "Obnoveno X z Y, tyto ne" (Restored X of Y, not these).
One file: "Otevřít zálohu" (Open backup) shows the folder in Files.

## When
A disk with our backup may mount by itself, the only exception to the mounting rule. Backup runs after plugging in and then once a day, with low priority, not on battery below 20 %. After 14 days without a complete backup one notification.

## What is backed up
Documents, Pictures, Music, Videos, Desktop, Downloads and folders the person adds. If any of them is a link, it is followed. Hidden files and links inside are not, and the program says so.

## Not in the first version
Firefox profile (the database gets out of sync while running and passwords would lie on an unencrypted disk), mail, cloud, encryption, search in versions, an offer at first run, taking over someone else's backup.

## With what
A Rust core `platform/zalohy/jadro`, without Qt and without Files code: their copying waits for a person's answers, data does not pass through the program during it and it puts replaced files into the trash. The windowless program `vyvoj-zalohy` is started by the shell (`shell/src/zalohy.cpp`), writes progress and result as JSON lines and ends when its input closes. Settings and Files ask the shell over the bus (`/Zalohy`).

Each disk has its own backup number, even if it belongs to one computer. The list on the computer is named after it and two disks do not get mixed up.

## Tests without which it must not go out
After each: the law above, and a restore into an empty place matches by checksums.
1. Kill after every single step and restore without another run.
2. Empty home, missing root, unreadable folder: nothing is moved.
3. Two computers with the same name.
4. A change with the same size and time, clock shifted by a year.
5. A flipped byte in "Aktuální" is found and repaired.
6. Deleted and truncated list, names `a:b` and `Foto`/`foto`.
7. Disk full in the middle, renaming a large folder.
8. Restore from a read-only disk after an interrupted run.

exFAT limitations are only imitated in the tests, the test Linux cannot do it. **Real exFAT, NTFS and pulling out the USB will be verified only by a physical computer. Until then backups must not be presented as finished.**

## Why not the first form
A new computer would understand the old backup as "everything deleted". An unreadable folder would look deleted. The deadline was counted from connecting the disk, so a daily failed backup would stay silent. Pulling out at a bad moment would hide a file from restore. Nobody would find corruption.
