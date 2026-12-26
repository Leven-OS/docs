# Migration from Windows

State: done over an imitated folder, not with a real one from Windows. Second form, reduced after an opponent review on 24. 12. 2026. The reasons are below.

## What the person should get
Documents and photos from the old computer are on the new one in the right place, and they know exactly what was not taken over.

## Steps for the person
1. In Windows copy your folder (`C:\Users\jméno`) to an external disk. For OneDrive first choose "Always keep on this device".
2. In Settings, Protection, Backups choose that folder.
3. Check what will go where and how much it is, and confirm.

It also works with an encrypted disk in the old computer (Windows 11 often encrypts it by itself [1]) and with any other folder.

## What goes where
- Documents, Pictures, Music, Videos, Downloads and Desktop (in English and Czech, also inside `OneDrive*`) into our folders by kind.
- Everything else into the folder "Ze starého počítače" (From the old computer). Nothing is left out silently.
- `AppData` is not taken, it is the programs' internals. The program says so.
- `desktop.ini`, `Thumbs.db`, `~$…` and `.lnk` shortcuts are left out, the count is stated.

## Rules
1. Nothing is written into the source.
2. Nothing is overwritten. A different file with the same name gets a copy next to it marked "(ze starého počítače)" (from the old computer).
3. **A file of nothing but zeros does not count as taken over.** That is how a photo that remained only on OneDrive may look. It goes into the list of files not taken over.
4. Every copy is read again from the disk after writing and compared.
5. An unreadable folder means "this is not everything", never done.
6. Names are taken as they are. A too long one is shortened and reported.
7. Links are not followed, not even when the chosen folder itself is a link.
8. Free space must remain on the computer: 5 % of the disk, at least 2 GB. Otherwise it does not start at all.
9. Taken-over files are remembered. A second run does not bring back what the person edited or moved meanwhile.
10. The list of what was not taken over is saved whole into the folder "Ze starého počítače". Until it is empty, the page advises not to erase the old computer.

## What does not work and what to advise
- Wi-Fi and browser passwords: Windows stores them encrypted [2]. Whoever has sync turned on in the browser signs in to the same account and bookmarks and passwords come.
- Mail from Outlook: usually on the server, signing in is enough.
- Programs: they are not transferred.

## Later, when there is a real computer for testing
A Windows disk inside the computer. Without this it must not be done: mount read-only and verify it, recognize a hibernated Windows (it shows an old state), keep it out of the list of external disks (backups would offer it as a target), administrator password and only one chosen person.

## With what
`vyvoj-zalohy prohledni` and `prevezmi` (`platform/zalohy/jadro/src/prevod.rs`), driven by the shell like backups.

## Unverified
A real folder from Windows on exFAT and NTFS and OneDrive placeholders. Until then do not present it as finished.

## Why not the first form
It read the Windows disk directly. OneDrive placeholders would pass as photos full of zeros, a hibernated Windows would show an old state, the disk would be mounted for writing and the sentence "X of Y transferred" would hide everything outside six folders. It could not be verified here.

## Sources
1. [BitLocker, device encryption](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/)
2. [Password in a Wi-Fi profile](https://learn.microsoft.com/en-us/windows/win32/nativewifi/wlan-profileschema-sharedkey-security-element). Browsers not verified.
