# 19. Devices and accessories

The owner's wish of 24. 12. 2026: the system should work with all devices, or at least with 95 %. They expect trouble mainly with Logitech and Nothing accessories. State: design, none of it is built or tried.

## What 95 % means
Two levels, measured separately:

| Level | Example | Target |
|---|---|---|
| **The basics work right after connecting** | the mouse moves the pointer, headphones play, the printer prints | 95 % of the devices people have |
| **What has a vendor program on Windows works too** | mouse buttons and DPI, noise cancelling, equalizer | 95 % for the selected brands below, elsewhere as far as possible |

The percentage is counted by how many people have the device, not by the number of models. We do not know today's figure. Older data speak of 20 to 30 % of people with at least one unsupported device [1], but they are from 2020 and from an undated page and concern people, not devices. **Until we measure it, we promise nobody 95 %.**

## How we will build it
The rule from the system map applies here too: a ready-made project serves the device, we make one understandable place. Settings › **Devices** shows what is connected, the battery and only those options the device really supports. The person should not notice which project is behind it.

| Device | What to build on | What we know | Order |
|---|---|---|---|
| Logitech: mice and keyboards with a Unifying, Bolt, Lightspeed receiver | Solaar [2] | pairing, battery, some functions. The protocol is closed, so it differs from model to model and the battery is sometimes off | 1 |
| Gaming mice (Logitech G and others) | libratbag [3] | DPI, buttons, lights; list of supported models | 2 |
| Razer | OpenRazer | check | 2 |
| Nothing and CMF: headphones | BudsLink [4] or EarA [5] | noise cancelling, equalizer, battery. The vendor does not support Linux, the protocol is reverse-engineered. Only one program at a time may control them | 2 |
| AirPods, Galaxy Buds | BudsLink [4] | the same project, check the scope | 2 |
| Other Bluetooth headphones | BlueZ, PipeWire | quality sound and microphone during a call, battery | 1 |
| Vendor fixes (firmware) | fwupd [6] | over 140 vendors including Logitech receivers | 1 |
| Printers and scanners | CUPS, SANE | printers in progress, scanners waiting | 1 |
| Game controllers | kernel, Steam | check Xbox, PlayStation, 8BitDo | 2 |
| Wi-Fi and Bluetooth in a laptop | kernel and firmware package | without a network a person cannot install anything, it must be in the image | 1 |
| Fingerprint readers | fprintd | only some models, password sign-in must always work | 2 |
| Webcams, docks, USB sound cards, graphics tablets | kernel, libwacom | check | 2 |
| Nothing and other phones | Leven Connect, MTP | files over cable and linking | 2 |

## Headphones that also have a microphone
Owner 24. 12.: trouble when headphones are to play and record voice at the same time.

**Why it happens:** older Bluetooth has two modes. One plays in quality stereo, but without a microphone. The other can do the microphone, but plays mono and in lower quality. Both at once is not possible on Windows or Linux [7]. A program that merely reaches for the microphone therefore degrades the music too [8].

How we will solve it (design, untried):
1. **Computer's microphone, headphones for listening.** When the computer has its own microphone, it is used during a call and the sound stays in quality. The headphones' microphone can be turned on with one tap in quick settings.
2. **When there is no other microphone,** it switches to call mode by itself and after the call the quality sound always returns. A short message says why.
3. **The best available voice:** newer codecs for calls turned on (mSBC, LC3-SWB), when the headphones support them. Verify support in 26.04.
4. **Bluetooth LE Audio** can do both at once in stereo, but needs new headphones and new Bluetooth in the computer [7]. Turn it on once it is reliable on Linux.
5. An app that merely keeps the microphone open does not degrade quality permanently. It will be visible which one it is.

WirePlumber controls the switching (`bluetooth.autoswitch-to-headset-profile`), we set rules for it and make understandable controls. User reports say that merely turning off switching is not enough for all programs [8].
**Done when:** on three different pairs of headphones a call runs through Meet and Discord, after it music plays in quality again and the microphone never fails silently.

## Watches
The owner has a **CMF Watch 2**, the family almost nothing from Logitech or Nothing. Watches pair with a phone, not with a computer, so the system has nothing to break on them. The freely available Gadgetbridge for Android lists Watch Pro 2 as mostly supported, we found nothing about the Watch 2 model [9]. Possible benefit for us: notifications and music control on the computer via the phone and Leven Connect. Low priority.

## Rules
- A connected device must not require the command line or downloading a driver.
- When we cannot do something, the system says so in human terms: what works, what does not and whether there is an app for it in the Store. Staying silent is worse than admitting it.
- Device permissions are set in the system image, only for the person sitting at the computer.
- Two programs must not fight over one device.
- The list of supported devices will be public and only from what somebody really tried.
- We do not send data about the computer anywhere by ourselves. A "this does not work for me" report only on a click and with a preview.

## Procedure
1. List the devices people in Czechia have most: sales in shops and open hardware data [1]. From that a hundred items as a yardstick.
2. For each verify at the source what Linux 26.04 supports. The first real percentage will result.
3. Settings › Devices with Logitech receivers, then Nothing headphones and gaming mice.
4. Tests with a real device. That does not work in WSL: we need booting from a USB stick and borrowed accessories. First in line is what the owner and family have at home.

## Sources
From search results 24. 12. 2026, the project pages and model lists themselves have not been read yet.
1. https://github.com/linuxhw/hw-probe, https://github.com/linuxhw/HardwareSupport, https://wiki.ubuntu.com/Hardware_probe
2. https://github.com/pwr-Solaar/Solaar
3. https://flathub.org/apps/org.freedesktop.Piper (window on top of libratbag)
4. https://maniacx.github.io/BudsLink/nothingcmf
5. https://www.linuxlinks.com/eara-manage-nothing-cmf-earbuds/
6. https://blogs.gnome.org/hughsie/
7. https://techcommunity.microsoft.com/blog/windowsosplatform/cutting-the-wire-without-cutting-the-audio-quality/4447942
8. https://bugs.kde.org/show_bug.cgi?id=491511, https://pipewire.pages.freedesktop.org/wireplumber/daemon/configuration/bluetooth.html
9. https://gadgetbridge.org/gadgets/wearables/nothing
