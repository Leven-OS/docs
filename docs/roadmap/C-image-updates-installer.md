# C. Image, updates, installer

**Goal:** our own image, updates, going back, an installer
**Gate:** all 20 broken updates from [11](../specification/11-system-image.md) start in a virtual machine and on a real computer

Details in [11](../specification/11-system-image.md), the installer in [27](../specification/27-installer.md). What must be settled first is in [N](N-before-the-image.md).
How to read and update the table: [README](README.md).

| ID | What | Done when | Status | Finished, or waits for | Where it stands |
|---|---|---|---|---|---|
| C1 | Packages of all our parts | removal leaves nothing outside the home folder and logs | done | 2026-12-25 | Checked in a clean Ubuntu; not on a system already running |
| C2 | Own package archive, signatures, keys outside GitHub | a forged package is refused, losing a key has a procedure | not started | waits: work | |
| C3 | Automatic build of the image | one command and a fixed date give the same list of packages and versions; tests run by themselves | not started | waits: work | Status to be confirmed: one command and a fixed date already build the trial image (B0); same list and automatic tests are not proven |
| C4 | Updates and going back from the start menu | a person at most holds the power button; updates install at power-on, only after the computer's administrator approves | partial | waits: work, computer | 16 kinds of broken updates pass in a virtual machine. Left: encrypted disk, Firefox after going back, NVIDIA, repeating three kinds, and everything on a real computer |
| C4a | **Settings › Updates and automatic fixes** for the system and apps | a Firefox fix arrives within 3 days even for someone who never clicks; it shows what, when and how to go back; nothing restarts by itself | partial | waits: computer | Apps done, the system works in a virtual machine; a real computer is left |
| C5 | Secure Boot and kernel | starts with Secure Boot on, also with the NVIDIA driver | partial | waits: computer | Starts with Secure Boot on in a virtual machine; NVIDIA is left |
| C6 | Disk encryption and recovery key | a forgotten password has a way out, the person really stores the key | not started | waits: work, owner | The owner is to say whether it is on by default |
| C7 | Installer: whole disk, next to Windows | recognises BitLocker, sleeping Windows and an invisible disk and stops with instructions; does not shrink without a confirmed backup; the time is right in both systems | partial | waits: computer, owner | Whole disk and free space next to a simulated Windows pass in a virtual machine. Not tried with real Windows or BitLocker: do not run it on a real disk yet |
| C8 | Way back to Windows | uninstalling returns the space and the Windows start | not started | waits: work | |
| C9 | Repair from a USB stick | a person repairs a system that does not start without commands, documents stay | not started | waits: work | |
| C10 | Factory reset | with documents kept and without | not started | waits: work | |
| C11 | USB stick maker for Windows | a person on Windows makes the stick with one program | partial | waits: computer, owner | One program for Windows and Linux. On Linux it makes the stick, tried in a virtual machine; on Windows the writing is built but off until tried on a virtual Windows. Nothing is published yet |
