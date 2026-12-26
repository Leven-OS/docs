# Constitution of the Leven OS project

**Version:** 1.0
**Status:** Approved by the founder on 2026-12-25. In force once published.
**Binding text:** from publication, English; Czech as a translation.

## Preamble
Leven OS is an operating system for ordinary people. It should give them a calm, understandable and beautiful computer that belongs to them.
The constitution says who decides what, what we promise users and what happens if the founder cannot go on. It is short on purpose: what can be settled by agreement, it leaves alone.

**The project** is the operating system **Leven OS**, the desktop environment **Leven Desktop** and all repositories in the `Leven-OS` organisation.

## Article I: What we promise users
1. **No advertising** and no paid places in the system or in the Store.
2. **No data collection.** Nothing is sent without explicit consent, and what would be sent is always shown first.
3. **No required account.** The whole computer works without signing in to anything.
4. **Everything we write is free software**, and the system stays free to download. Only third-party drivers and firmware without which a computer would not work may be closed. No feature or security fix is for paying users only.
5. **Data belongs to the person.** An update must not endanger it, and the system can return to the last working version.
6. **We tell the truth.** We publish known bugs and limits and never call untested things finished.

## Article II: How the product is decided
1. **Order of values.** In a dispute: stability, clarity, speed, beauty, amount of settings.
2. **The base of the system** is a long-term supported Ubuntu release, so from the Debian family. Changing the base is a major change under Article V.
3. **Separate layers.** Leven Desktop does not depend on the installation, image or updates of Leven OS and should be buildable on another distribution. We officially support Leven OS only; the community maintains the rest.
4. **One look.** Elements, colours and motion live in one repository only. Apps do not make their own copies.

## Article III: Who has what say
### 1. The founder
The founder has the final word on vision, looks, architecture, releases and administration of repositories. The founder may accept, change or reject any proposal or vote result, and gives a short reason for a rejection. The founder may entrust part of the project to someone else and take it back.
The founder is bound by the promises in Article I until they are changed under Article VIII.

### 2. Maintainers
The founder appoints as maintainer someone who has contributed well over a long time. A maintainer approves changes in the entrusted repository, except major ones. Whoever the founder removes, or who is silent for half a year, loses the rights; their credit stays.
Artificial intelligence cannot be a maintainer.

### 3. Supporters' council
Anyone who supports the project with at least **5 USD a month** is a member.
- Once a month it votes on the order of tasks the founder selected beforehand, separately for Leven Desktop and for the system. One member, one vote, whatever the amount.
- The result is a **recommendation**. If the founder does not follow it, they say publicly why.
- It has its own place for discussion. Decisions are published for everyone.
- A contribution gives no claim to a feature or a fix. **Bugs are ordered by severity only, not by who reported them.**
- The council starts when it has at least five members.

### 4. Community
Anyone may report bugs, propose, translate and send code. They do not vote, but have a right to a substantive answer and to the reason a proposal was declined.

## Article IV: Contributing
1. **Certificate of origin.** Each commit confirms that its author may provide it (Developer Certificate of Origin). Copyright stays with the author.
2. **Licences.** The project is GPL-3.0-or-later, libraries meant for other apps LGPL-3.0-or-later. Nobody, the founder included, can change the licence of others' contributions without their consent.
3. **Artificial intelligence** may be used, and the project itself is made with it. A person is always responsible for a contribution: they know what the change does to the user, have tried it and say that they used AI. Changes to passwords, encryption, disks and administrator rights need a separate review.
4. **A design proposal** needs a sketch, a demo or a clear description. Otherwise it may be closed with a request to complete it.
5. **Done means tried.** A change passes the tests and, for looks, comes with a screenshot.
6. **Decency.** The rules in `CODE_OF_CONDUCT.md` apply. The founder or an appointed person deals with breaches.

## Article V: Decision procedures
1. **An ordinary change** alters neither architecture nor basic behaviour. The repository maintainer decides, otherwise the founder. With several maintainers, one approval and **72 hours** without a reasoned objection are enough.
2. **A major change** alters the base of the system, the licence, basic controls or interfaces between repositories. It needs a written proposal: the problem, the solution, and the effect on the user, speed and maintenance. Discussion lasts at least **14 days**, the founder decides.
3. **A security fix** waits for none of this. Vulnerabilities are reported privately under `SECURITY.md` and published after the fix is released. Not even the council sees the closed discussion.
4. **Release freeze.** The founder announces a period in which only bug fixes and translations are accepted.
5. **Fixes belong at the source.** A bug in a third-party part is reported to and solved with its authors first. We keep our own patch only when necessary, with the reason and a link to the report.

## Article VI: Money and identity
1. **Donations** are managed by the founder. They pay for operation, security, legal matters and development time.
2. **Donors' names** are published only with their consent.
3. **Conflicts of interest.** Whoever benefits personally from a decision says so beforehand. Money does not buy a place in the system or the Store.
4. **Name, logo and domains** are held by the founder. Anyone may modify and share the code, but their version must not present itself as the official Leven OS.

## Article VII: If the founder cannot go on
1. If the founder contributes nothing for more than **6 months**, answers neither a public nor a private call and hands administration to no one, the official repositories and releases pass to the three most active maintainers. If there are fewer, to the most active contributors of the past year.
2. These three elect a new lead and publish the decision.
3. If there is no one to hand over to, the repositories stay public and anyone may continue under their own name.
4. The founder makes sure that access, signing keys and domains can be handed over in such a case.

## Article VIII: Changing the constitution
1. The founder changes the constitution. A change is published with its reason at least **14 days** ahead.
2. The promises to users (Article I) and this article can be weakened only after **60 days** and a public discussion. A change never applies backwards.
3. Fixes of typos and links need not wait.

## History
| Version | Date | What |
|---|---|---|
| 0.1 | 2026-12-25 | draft from the founder's outline, answers and a critical review |
| 1.0 | 2026-12-25 | approved without changes |
