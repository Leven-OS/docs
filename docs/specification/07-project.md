# 7. Running the project

## What needs to be decided at the start

Criterion: what is expensive to change later. Decided by the technical lead unless stated otherwise.

| Matter | Decision | What a later change costs |
|---|---|---|
| Base | Plasma 6.6, Kubuntu 26.04 | very expensive, hence the conditions in the prototype |
| Wayland only | yes, we do not support X11. Plasma 6.8 no longer has it either | medium |
| Licence | GPL-3.0-or-later | expensive, after the first outside contribution everyone's consent is needed |
| Technical name `<ID>` | one source, filled in at build time | expensive after release: users' settings are lost |
| Public name | **the owner decides**, before the first publication | expensive |
| Settings format with a version number | from day one | expensive |
| Texts outside code, source in English | from day one | expensive |
| Accessibility | from day one | expensive |
| Tokens as the only source of the look | done | medium |
| Interfaces between the shell and services | yes | medium |
| No data collection | yes | trust does not come back |
| Processor architecture | x86-64 for now | cheap |

## Licence

- Code GPL-3.0-or-later, because of the tie to KDE and the same as Leven Connect. Own graphics and wallpapers CC BY-SA 4.0. Documentation too.
- Every file has a header according to the REUSE rules.
- Used: Albert Sans (SIL OFL), Lucide in mockups (ISC), Papirus (GPL-3.0). Verify the licences again at the source before publication and attach them.
- Contributions with a sign-off of origin (DCO), without transfer of rights.
- The green concept from the screenshot is someone else's work. We take only the principles. Before publication, compare to make sure it is not an imitation.

## Name

None yet. Conditions: can be said in Czech and English, without diacritics, does not contain KDE, Plasma, Mint or Zima, free domain and package.
I do not recommend the word "Zima" because of the trademark applications of the ZimaBoard maker, see [5](05-zima-connect.md). We may use the words Mint, Cinnamon and KDE only descriptively ("controls similar to Cinnamon").

## Versions and releases

- Numbers `year.month.patch`, so that even a layperson can tell the age. Until part 5 of the brief is first met it is called "trial".
- Two channels: **stable** and **trial**. Stable gets what has run in trial for 14 days.
- Security and data loss fixes at any time, new things at most once every two months.
- Distribution as a deb package from our own signed repository. Key outside GitHub, backup in two places.
- Installation with one command, uninstallation with one command. Both tested on a clean system for every release.
- Our tests follow up on a Plasma update. If they do not pass, we hold it back in our repository.

## Path to an OS

| Stage | Content | Condition |
|---|---|---|
| O1 | package on Kubuntu 26.04 | P1 done |
| O2 | own image: Kubuntu + our package + a selection of apps | a week of use without a crash on a real PC |
| O3 | our sign-in, installer, wizard | test with five people passed |
| O4 | updates with rollback (disk snapshots) | O3 |

- **Sign-in:** SDDM with our look. The new Plasma Login Manager does not support a custom look, Breeze is hard-coded [1].
- Until O2 we write nothing that would make an OS impossible: no manual steps, everything is in the package.
- An image with the name Ubuntu has trademark rules. Check before O2.

## Money and missing things

We spend nothing now. Before publishing starts:

| Need | When | Estimate |
|---|---|---|
| A real test laptop | before P1, without it smoothness cannot be promised | used, price not verified |
| Domain | with the name | not verified |
| Relay servers for devices | before the public P2 | according to the iroh price list or own server |
| Google Play account | before the public P2 | not verified |
| Security review | before the public P2 | the biggest item, try grants for open software |

## Biggest risks

| Risk | Defense |
|---|---|
| It looks like Plasma | own components, a screenshot test with people who know Linux |
| The scope outgrows one person with AI | P1 has a fixed list, new ideas go into the plan |
| AI-written code that nobody understands | small parts, tests, written reasons, no code without running it |
| Changes in Plasma | version 6.6, own interface between the shell and KDE |
| Paid maintenance of 6.6 ends early | it is a company's commitment. We try moving to a newer Plasma every six months |
| Leven Connect does not mature | the `Devices1` interface, KDE Connect as a replacement |
| A virtual machine hides problems | no release without a real PC |

## Order of work

1. **Test Linux** in VirtualBox or on a second machine. Requires the owner's consent, a system image is downloaded.
2. **Prototype**: eight questions from [architecture](04-architecture.md). The first three decide the base.
3. **P1** in steps: skeleton and tokens → panel → menu → notifications and quick settings → desktop and widgets → decoration and lock → Settings → first run.
4. In parallel, independently: Leven Connect Z1 and Z2.
5. Test with five people, adjustments, **P2** (Shelf with devices, simple mode), first public release.

The Shelf basics are in P1 after the desktop and widgets.

## Sources

1. [Fedora: Plasma Login Manager](https://fedoraproject.org/wiki/Changes/PlasmaLoginManager), [KDE: 6.6 beta release](https://mail.kde.org/pipermail/plasma-devel/2026-January/123857.html), through search results
2. [Plasma 6.8 without X11](https://www.omgubuntu.co.uk/2025/11/kde-plasma-6-8-no-x11-wayland-only), through search results
