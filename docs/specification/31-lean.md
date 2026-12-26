# 31. Lean 4 for code verification

Research at the owner's wish, 25. 12. 2026, done by a helper agent. **Recommendation: not now.** First cheaper tests, return to Lean only for a small computation that data depends on. The owner decides.

| Benefits | Drawbacks |
|---|---|
| A proof holds for all inputs, not only tested ones | It proves only what someone stated correctly. It does not reveal a wrong assumption about a third-party program |
| Free, Apache 2.0 licence, run by the non-profit Lean FRO [1] | The translation from Rust (Aeneas) handles only part of the language [2], C++ and Qt, that is most of the environment, not at all |
| AI can write proofs and Lean checks them itself | AI may inconspicuously weaken the statement and the owner will not recognize it in the code |
| Forces separating pure logic from the rest | A code change breaks the proof, more tools to maintain |
| Nothing reaches the user, the system does not slow down | It does not reduce the need for tests with a real system |

**An example from the same day:** removing a `.deb` reported success, because apt writes `Purg`, not `Remv`. A proof would pass and the bug would remain. A test with real apt found it.

## Where a bug would hurt and what to do about it
| Place | What must hold | With what |
|---|---|---|
| installer, free space (`pomocnik/src/disky.rs`) | never touches someone else's partition | random inputs (proptest) and Kani [3]; the best candidate for Lean |
| installer, disk selection | USB, a disk group and a disk in use are not offered | proptest |
| installer, deleting partitions | only own ones are deleted | virtual disk |
| backups (`beh.rs`, `obnova.rs`, `nazvy.rs`) | nothing is lost or overwritten | more interruption tests, proptest |
| reading third-party `.exe` (`platform/programy/windows/cteni`) | a damaged file does not cause a crash | cargo-fuzz |
| `.deb` into the system | apt removes nothing unapproved | real apt |
| updates and rollback | accounts and data survive | virtual machine |

## Who uses it
Microsoft verified encryption in SymCrypt through Aeneas: about 17 thousand lines of Rust needed over 200 thousand lines of Lean [4]. AWS Cedar proves the model in Lean, tests agreement with Rust by random tests [5].

## Smallest experiment
Pull the free-space computation out into a separate function, describe it with four sentences (does not touch a partition, is on the disk, is aligned, is the largest), run proptest and Kani and deliberately insert three bugs. Try Lean only when this is not enough.

## Sources
1. https://lean-lang.org/fro/about/
2. https://github.com/AeneasVerif/aeneas
3. https://model-checking.github.io/kani/rust-feature-support.html
4. https://arxiv.org/html/2609.15648v1 and https://www.microsoft.com/en-us/research/blog/verifying-rust-cryptography-in-symcrypt-from-standards-to-code/
5. https://lean-lang.org/use-cases/cedar/
