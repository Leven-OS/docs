# 30. Base: Ubuntu, Arch, or CachyOS

Survey of 25. 12. 2026 at the owner's wish, done by a helper agent. **Conclusion: stay on Ubuntu 26.04 LTS.** The owner decided the same in the meantime. CachyOS as a base, no.

| Point | Ubuntu LTS | Arch | CachyOS |
|---|---|---|---|
| Secure Boot | signed bootloader, our image uses it | the installation medium does not support it [1] (from a search result) | own keys and a change in the firmware [2] |
| Manual interventions | within an LTS normally none (unverified) | 9 announcements requiring intervention from 6/2025 to 9/2026 [3] | inherits from Arch (inferred) |
| NVIDIA | pre-signed modules | newer, but in 12/2025 Pascal and older cards dropped out [4] | unverified |
| Newness | KWin 6.6.7 [5] | KWin 6.8.4 [6] | additionally sped-up kernels |
| eObčanka (Czech electronic ID card) | the authority supports only Ubuntu, states 24.04 to 25.10, **26.04 no** [7] | unofficial package [8] | the same |
| Trademark | a modified system only with approval, otherwise remove the marks and rebuild the packages [9] | "based on Arch" [10] | forbids distributing its packages in another distribution [11] |

**In favor of Arch** are newer hardware and KWin and fixes straight from the authors. But we would have to hold back and test updates ourselves, as SteamOS and Manjaro do.
**CachyOS speed:** Phoronix against Ubuntu 26.04 about 1 to 14 % depending on the machine, in a summary of performance tests, not in desktop smoothness. Only from a search result.
**Middle way:** a newer kernel and Mesa from Ubuntu point releases.

## What it changed for us
- **KWin and Qt are in Ubuntu in the `universe` part** [5], not in `main`. The sentences "paid maintenance until April 2029" (`ROZHODNUTI.md`) and "Ubuntu supplies fixes" (`22-dependencies.md`) may be too strong, check.
- Try eObčanka and NVIDIA on 26.04 on a real computer.

## When to reopen the question
Canonical does not give reasonable terms for the trademark, eObčanka will not work on 26.04, or the target becomes mainly gamers and the newest hardware. Then also check Debian.

## Sources
1. https://gitlab.archlinux.org/archlinux/archiso/-/work_items/69
2. https://wiki.cachyos.org/configuration/secure_boot_setup/
3. https://archlinux.org/news/
4. https://archlinux.org/news/nvidia-590-driver-drops-pascal-support-main-packages-switch-to-open-kernel-modules/
5. https://launchpad.net/ubuntu/+source/kwin
6. https://archlinux.org/packages/extra/x86_64/kwin/
7. https://info.identita.gov.cz/eop/InstalaceLinux.aspx
8. https://aur.archlinux.org/packages/eobcanka
9. https://canonical.com/legal/intellectual-property-policy
10. https://terms.archlinux.org/docs/trademark-policy/
11. https://wiki.cachyos.org/policy/repository_policy/
