# R. Repositories and English

**Goal:** the project lives in separate repositories in the Leven-OS organisation, everything in English
**Gate:** a fresh download from GitHub passes the full test suite, builds an image and installs

This work runs beside the stages and was not in the original plan; the R numbers were assigned here on 2026-12-26. Details and reasons: [29](../specification/29-repositories.md).
How to read and update the table: [README](README.md).

| ID | What | Done when | Status | Finished, or waits for | Where it stands |
|---|---|---|---|---|---|
| R1 | Merge the separate work on software installation | merged, built, tests pass | done | 2026-12-25 | |
| R2 | Untangle the parts from each other | each of the 16 future repositories builds and passes its tests using only its own files | done | 2026-12-26 | All 16 build alone and pass their tests after the renaming too |
| R3 | Rename to Leven OS and convert the code to English | the full test suite passes after the change, nothing behaves differently | done | 2026-12-26 | Code in English. Image, updates and installer fixes are checked by reading only, see R12 |
| R4 | Documents in English | no Czech document is left in the folders that go to the central repository | done | 2026-12-27 | Czech remains only in examples of texts shown to the user |
| R5 | Central repository `docs` | rules, specifications, roadmap and changes are there and each document is maintained in one place only | partial | waits: work | Exists since 2026-12-26, public since 2026-12-27; specifications are so far a copy from the project repository |
| R6 | Rules for work of several agents ([COLLABORATION](../COLLABORATION.md)) | approved by the owner | partial | waits: owner | Written as a proposal on 2026-12-26 |
| R7 | Packages split between repositories | each repository has its own package, `os` puts them together | not started | waits: work | |
| R8 | Last shared pieces between parts | the list of what opens what is in `os`, lock and sign-in use an internal library, messages between parts are described in `platform`, the shell says when an app is not installed | not started | waits: work | |
| R9 | One script for all repositories in `leven` | it creates them, tests them and releases them | not started | waits: work | A script that splits the project into folders already exists |
| R10 | Private repositories created and filled layer by layer | `design`, `platform`, `desktop`, `store`, the apps, `installer`, `os`, `leven` and `.github` exist, each with a licence file and a clean first commit | done | 2026-12-26 | 19 private repositories filled from a clean first commit; the fresh download is checked under R12 |
| R11 | Exact versions | repositories name exact versions of `platform` and `design`, one list in `os` says what makes up Leven OS | not started | waits: work | Repositories fetch `platform` and `design` from `main` |
| R12 | Test of the whole | full test suite, fresh download from GitHub, new image and installation | partial | waits: work | On 2026-12-27: full suite, build of the fresh download, new image, live boot, installation (whole disk, beside Windows) and six update cases passed. The image was built from the single repository, not yet from the parts (R7) |
| R13 | Today's repository kept as a private archive | nothing is developed in it any more, the whole history stays | not started | waits: work | Last step |
