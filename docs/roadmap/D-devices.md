# D. Devices

**Goal:** devices and hardware
**Gate:** out of the hundred most widespread devices the basics work for 95 % and the options for 95 % of the chosen brands; what we have not tried does not count

Details in [19](../specification/19-devices.md).
How to read and update the table: [README](README.md).

| ID | What | Done when | Status | Finished, or waits for | Where it stands |
|---|---|---|---|---|---|
| D0 | **Settings › Devices** (Logitech, headphones, battery), network firmware in the image | options can be changed without commands; a sentence says what we cannot do | not started | waits: work, computer | |
| D1 | List of the hundred most common devices and the first measured percentage | each has a source and a result | not started | waits: work | |
| D2 | **Bluetooth headphones with a microphone** | a call switches by itself, the sound returns after the call, the person knows why | not started | waits: computer | |
| D3 | Printers and scanners | print and scan without a driver, an older printer with a driver | partial | waits: work, computer | Printers tried only against a stand-in; older printers with a driver and scanners are left |
| D4 | Mice, keyboards, game controllers | for every model on the D1 list the buttons and DPI can be changed in Settings | not started | waits: computer | Needs D1 |
| D5 | Firmware through fwupd | offered with an explanation, does not start on battery | not started | waits: work, computer | |
| D6 | Docks, USB-C monitors, sound cards, tablets | plugging and unplugging while running | not started | waits: computer | |
| D7 | Fingerprint, face, security key, PIN, smart card ([21](../specification/21-sign-in.md)) | lock, sign-in and administrator password, always with the password as a fallback | not started | waits: work, computer | Design only |
| D8 | Phone: files, notifications, clipboard | Leven Connect after Z1 to Z3 ([5](../specification/05-zima-connect.md)): 100 transfers without loss, even with a full disk | partial | waits: work, computer | Receiving and sending work with a stand-in phone only; phone notifications and a real phone are left; "Everyone" with LocalSend is on branch `claude/localsend`, tried with the official client on a virtual network |
