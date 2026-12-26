# R. Repositories and English

**Goal:** the project lives in separate repositories in the Leven-OS organisation, everything in English
**Gate:** a fresh download from GitHub passes the full test suite, builds an image and installs

This work runs beside the stages and was not in the original plan; the R numbers were assigned here on 2026-12-26. Details and reasons: [29](../specification/29-repositories.md).
How to read and update the table: [README](README.md).

| ID | What | Done when | Status | Finished, or waits for | Where it stands |
|---|---|---|---|---|---|
| R1 | Merge the separate work on software installation | merged, built, tests pass | done | 2026-12-25 | |
| R2 | Untangle the parts from each other | each of the 16 future repositories builds and passes its tests using only its own files | done | 2026-12-26 | Done before the renaming in R3; repeat it after R3 |
| R3 | Rename to Leven OS and convert the code to English | the full test suite passes after the change, nothing behaves differently | partial | waits: work | Code converted on 2026-12-26, tests are being repaired |
| R4 | Documents in English | no Czech document is left in the folders that go to the central repository | partial | waits: work | The roadmap is in English, the specifications are being translated |
| R5 | Central repository `docs` | rules, specifications, roadmap and changes are there and each document is maintained in one place only | partial | waits: work | Exists and is private since 2026-12-26; specifications are so far a copy from the project repository |
| R6 | Rules for work of several agents ([COLLABORATION](../COLLABORATION.md)) | approved by the owner | partial | waits: owner | Written as a proposal on 2026-12-26 |
| R7 | Packages split between repositories | each repository has its own package, `os` puts them together | not started | waits: work | |
| R8 | Last shared pieces between parts | the list of what opens what is in `os`, lock and sign-in use an internal library, messages between parts are described in `platform`, the shell says when an app is not installed | not started | waits: work | |
| R9 | One script for all repositories in `leven` | it creates them, tests them and releases them | not started | waits: work | A script that splits the project into folders already exists |
| R10 | Private repositories created and filled layer by layer | `design`, `platform`, `desktop`, `store`, the apps, `installer`, `os`, `leven` and `.github` exist, each with a licence file and a clean first commit | not started | waits: work | Needs R3 |
| R11 | Exact versions | repositories name exact versions of `platform` and `design`, one list in `os` says what makes up Leven OS | not started | waits: work | Can be tried only after R10 |
| R12 | Test of the whole | full test suite, fresh download from GitHub, new image and installation | not started | waits: work | |
| R13 | Today's repository kept as a private archive | nothing is developed in it any more, the whole history stays | not started | waits: work | Last step |
