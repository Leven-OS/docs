# 21. Sign-in, unlocking and authentication methods

The owner's brief of 25. 12. 2026: a sign-in screen selectable in Settings, fingerprint, face, security key "and count on everything". Look design: `navrhy/2026-12-25-prihlaseni-3` (a simpler card, changes `-2`). None of it is built yet.

## What the person will see
- Two screens: **Center** (default) and **Family**. The lock has the same card, so that unlocking and signing in are the same.
- The password can always be typed, and right away. The other methods run alongside it, nobody has to switch between them.
- **Only the picture, name and field are visible.** The finger is tried by itself, a mark in the field reveals it. Further methods appear as icons only after clicking three dots, and only those the person has set up. Someone who has only a password does not even have the dots.
- **The face is tried by itself, without clicking** (design after the owner's question 25. 12.). The camera turns on only when the person wakes the computer: lid, key or mouse. After recognition the desktop is shown directly. After a manual lock it waits for a new touch, so that the computer does not immediately unlock again. When it does not recognize the face within a few seconds, the camera turns off and password or finger remains.
  - Unverified: the KDE lock lets only fingerprint run in parallel with the password, not face. Either the chosen method can be started by itself, or a modification will be needed. Without that face is not released.
- Icons have a name on hover, on keyboard selection and for the screen reader. The row is equally high closed and open, the card does not jump.
- Instructions and errors are in the field, they add no line. They disappear while typing, the screen reader reads them.
- **Every screen size:** the card grows with the screen, the font does not fall below 14 px and buttons below 44 px. On a low screen the clock is beside the card, in "Family" on a narrow and low one the other people shrink into a row. Tested at 853 × 533, 1024 × 768, 1366 × 768, 1920 × 1080, 3440 × 1440, 3840 × 2160 and 1080 × 1920.
- Every failure says what to do next. After five attempts with finger, face or PIN the password remains.

| Method | Unlocking, user switching | First sign-in after power-on | Instead of administrator password |
|---|---|---|---|
| Password | yes | yes | yes |
| PIN | yes, only with a security chip (TPM) | no | no |
| Fingerprint | yes | only when the person turns it on | yes |
| Face | yes, only with an infrared camera | no | no |
| Security key (FIDO2) | yes | only when the person turns it on | yes |
| Smart card | yes, company | only when the person turns it on, does not open the wallet | yes |

- **A password once after power-on.** The password wallet is opened with the password, a finger or face cannot do it. Whoever turns this off will be asked by the wallet later by itself and Settings says so beforehand.
- **Face only with an infrared camera.** Howdy itself writes that a well-printed photo can fool it and that it should not be the only authentication [1]. With an ordinary camera we will not offer the option and will say why.
- Also counted on: an account without a password, an expired and locked account, an account outside the list, a company account, Caps Lock, keyboard language, on-screen keyboard, screen reader and several screens.

## How others do it (found out 25. 12. 2026)
| System | What we found | What we take from it |
|---|---|---|
| macOS | the person is selected and just puts a finger; password after power-on, after 48 hours and after five errors [4] | finger without choosing a method, password after power-on and after five errors |
| Ubuntu 26.10 (GNOME) | all methods are in a menu behind one button [5] | one "more" button |
| ChromeOS | a row of icons with one changing label, an error shakes [6] | icons, one text |
| Windows 11 | when it does not recognize the face or finger, it offers a PIN right beside [7] | the substitute is at hand, the password can be typed at any time |

The documentation does not describe the layout of the Windows and macOS sign-in screens, the GNOME design could not be loaded.

## What it stands on
| Thing | Base | State |
|---|---|---|
| Sign-in screen | greetd and our program, KWin draws the picture | in Ubuntu 26.04 |
| Fingerprint | `fprintd` | in Ubuntu 26.04 |
| Key | `pam_u2f` | package unverified |
| Smart card | SSSD | unverified |
| Face | Howdy | not in Ubuntu, state for 26.04 unverified |
| PIN | security chip, own part | unverified |

## Decisions after the opponent review (25. 12. 2026)
SDDM verifies only one thing at a time: when it waits for a finger and a password arrives, it rejects the second attempt [2]. The KDE lock can do password and fingerprint in parallel, face only as a chosen method instead of the password [3] (read in the development branch, verify in Plasma 6.6).

**First version, without our own security service:**
- **Sign-in screen:** password only. Fingerprint after power-on is off by default anyway. The card is drawn so that further methods can be added without rebuilding.
- **Lock:** password and fingerprint natively through KDE. Our part only draws.
- **User switching:** verify whether it can go through the lock of an already running session. Then fingerprint applies to it too.
- **Administrator password:** fingerprint only for a local active session and with a window that says who asks for what. Never for `sudo` or remotely: an attacker would wait until the person puts their finger on.
- **Changing the sign-in screen:** always the password, not the finger. The wallpaper is passed to the service as an open file, not a path.

**Finger directly in SDDM only later**, through a service with a one-time pass. The original form had holes (it would accept even someone else's wrong password). It may be built only with this:
1. The pass is valid only with an empty password; typing, "stop" or an account change destroys it.
2. The step is wired only in the PAM service `sddm`, never in `common-auth`. The pass is tied to the account, seat and attempt number.
3. Only the sign-in screen on the active seat may call it, verified through peercred and logind. System accounts and any person other than the requested one do not pass.
4. The reader has a single owner and attempts go one after another. A cancelled attempt issues no pass.
5. An empty password without a pass for an account with a password ends at once, so as not to raise the error counter and lock a company account.
6. Attempts and "password after power-on" are guarded by the service, not the screen. Only a password resets the counter.
7. When the service is missing or crashes, the password keeps working.

## The owner's decision 25. 12. 2026: greetd yes, LinuxHello only a frozen copy for now
- **The sign-in screen stands on greetd.** The owner's condition was that SDDM cannot be adapted with a few changes. Verified in the code: SDDM answers every question with the typed password (`Display::slotRequestChanged`) and takes an error message as failure (`slotAuthError`). A theme cannot fix this, only our own version of SDDM. With that the one-time pass above falls too.
- **LinuxHello** is stored in `cizi/linux-hello`, without updates and not wired in. Switching to it is possible later, the conditions are in `22-dependencies.md`. Where the text below writes about the engine, that applies only for that time.
- The first version can do only the password. The screen shows questions and messages as they come, so further methods will not require rebuilding.

## Assessment of LinuxHello
I went through the source code and documentation (`LinuxHello/linux-hello`, version `e508067` of 24. 12. 2026). I ran nothing from it.

**It can:** PIN bound to the TPM chip, finger via fprintd, face via Howdy (by default only with an infrared camera), in parallel; sign-in, lock and `sudo`; passkey in Firefox and Chromium; recovery after a forgotten PIN; an interface on the system bus to which our own screen can be connected. It targets Plasma and Ubuntu 26.04. It refuses remote sessions. When it does not run, the password remains.

**Missing or problematic:** no release or independent review; one person since 1. 11. 2026, the code largely written with AI; tried only in a virtual machine with a software TPM; no Czech; does not use the KWallet wallet; I found no graphical window for the administrator password wired in the code; websites see it as a security key, not as built-in authentication; the name may clash with Windows Hello (they themselves write medium risk).

**Recommendation:**
- Take it as the engine instead of our own `overeni` service and pass. Our own copy pinned to one version, changes small and separate so that their fixes can be taken. Do not rewrite the security core ourselves.
- What the person sees stays ours: both screens, lock, Settings, Czech, administrator password window.
- Until the first release only as an option marked "experimental", off by default. Turn on for everyone only after a test on a real TPM and an independent security review.
- Publishing the copy or contacting the author only with the owner's consent.

**Consequence: greetd instead of SDDM.** SDDM does not show the module's question and takes every error message as failure, which is why LinuxHello left it. The successor of SDDM from KDE does not support custom themes. greetd passes every question and message to the screen and the screen is a separate program, so the finger will work on the sign-in screen too. It is in Ubuntu 26.04 (0.10.3).
- Loss: ready-made SDDM themes from the internet cannot be used. "Add your own" will be a folder with a theme for our screen.
- Settings still shows reality: should someone switch to SDDM or another program, it is recognized and a return is offered.

## Choosing the screen in Settings
- The real state is read: which sign-in program the system starts (`display-manager.service`), what greetd starts (`/etc/greetd/config.toml`) and what theme our screen has. The files are watched. A third-party program or screen has its own tile and a return is offered.
- Writing through a service with the administrator password, then the result is read again.
- Wallpaper and colors are copied into a system folder for the sign-in screen, because it cannot see the home folder.
- A third-party theme runs code before sign-in: a warning, and when it does not come up, ours is used.

## Order of building
1. Both screens and the choice in Settings, password only.
2. Fingerprint on the lock, adding a finger in Settings, then instead of the administrator password. Tests with a stand-in for the reader.
3. Security key.
4. Face, once there is an infrared camera for testing. The camera reduces the risk of being fooled, it does not remove it.
5. PIN and smart card.
6. Finger directly on the sign-in screen, with all the conditions above and a new opponent review.

## How it will be verified
- Reader stand-in: recognizes, does not recognize, disconnects in the middle, does not respond, recognizes another person.
- Pass: cannot be used twice, after 10 s, for another account or from another program.
- Service killed at every step: the password keeps working.
- Real SDDM and a reader can be tried only on a computer.

- Unverified: the actual PAM files in Ubuntu 26.04 including `nullok`, `fprintd` rules, the wallet in combination with fingerprint.

## PIN as built (task T17, 28. 12. 2026)
The owner decided to use LinuxHello, frozen so that it does not update itself. Package `leven-hello` (`tools/hello/`), review in `docs/LINUXHELLO-REVIEW.md`. In the system image, with every use off; no image has been built with it yet.

- **PIN only.** Finger and face are not switched on in the module.
- **Three uses, all off after installing:** sign-in (`greetd`), unlocking (`kde`), administrator confirmation (`polkit-1`). One line is added to each PAM file and removed again; the password line is never touched.
- **An account counts only after it turned its PIN on** in Settings with its password (group `leven-hello`).
- **The password:** on a PIN question every screen offers "Use password". When the service is off or missing, the password is asked directly. When the PIN is locked, it is still asked: typing one fails and says why, "Use password" leads on.
- **Administrator confirmation** uses the module's `unlock` context, because polkit's helper runs outside any login session. A remote polkit question can therefore take the PIN too.
- Signing in with a PIN leaves the password wallet locked.
- The table above gives PIN only for unlocking. The owner's later decision to use LinuxHello is why sign-in and administrator confirmation are offered as switches; the owner can take them away.

## Sources
1. https://github.com/boltgolt/howdy
2. https://github.com/sddm/sddm/blob/develop/src/daemon/Display.cpp (`startAuth`)
3. https://github.com/KDE/kscreenlocker/blob/master/greeter/pamauthenticators.cpp
4. https://support.apple.com/guide/mac-help/use-touch-id-mchl16fbf90a/mac
5. https://ubuntu.com/desktop/docs/en/latest/how-to/log-in-using-a-smart-card/
6. https://chromium.googlesource.com/chromium/src/+/refs/heads/main/ash/login/ui/login_auth_factors_view.h
7. https://support.microsoft.com/en-us/windows/configure-windows-hello-dae28983-8242-bb2a-d3d1-87c9d265a5f0
