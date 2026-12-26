# 31. Lean 4 k ověřování kódu

Výzkum na přání majitele, 25. 12. 2026, dělal ho pomocný agent. **Doporučení: teď ne.** Nejdřív levnější zkoušky, k Leanu se vrátit jen pro malý výpočet, na kterém závisí data. Rozhodne majitel.

| Benefity | Negativa |
|---|---|
| Důkaz platí pro všechny vstupy, ne jen zkoušené | Dokáže jen to, co někdo správně zadal. Špatný předpoklad o cizím programu neodhalí |
| Zdarma, licence Apache 2.0, vede ho neziskové Lean FRO [1] | Převod z Rustu (Aeneas) umí jen část jazyka [2], C++ a Qt, tedy většinu prostředí, vůbec |
| Důkazy umí psát AI a Lean je sám kontroluje | AI může zadání nenápadně oslabit a majitel to v kódu nepozná |
| Nutí oddělit čistou logiku od zbytku | Změna kódu rozbije důkaz, další nástroje na údržbu |
| K uživateli se nic nedostane, systém nezpomalí | Nezmenší potřebu zkoušek se skutečným systémem |

**Příklad z téhož dne:** odebrání `.deb` hlásilo úspěch, protože apt píše `Purg`, a ne `Remv`. Důkaz by prošel a chyba by zůstala. Našla ji zkouška se skutečným apt.

## Kde by chyba bolela a co na to
| Místo | Co má platit | Čím |
|---|---|---|
| instalátor, volné místo (`pomocnik/src/disky.rs`) | nikdy nezasáhne do cizího oddílu | náhodné vstupy (proptest) a Kani [3]; nejlepší kandidát na Lean |
| instalátor, výběr disku | USB, skupina disků a používaný disk se nenabídne | proptest |
| instalátor, mazání oddílů | smažou se jen vlastní | virtuální disk |
| zálohy (`beh.rs`, `obnova.rs`, `nazvy.rs`) | nic se neztratí ani nepřepíše | víc zkoušek přerušení, proptest |
| čtení cizích `.exe` (`platform/programy/windows/cteni`) | poškozený soubor nezpůsobí pád | cargo-fuzz |
| `.deb` do systému | apt neodebere nic neschváleného | skutečný apt |
| aktualizace a návrat | účty a data přežijí | virtuální stroj |

## Kdo to používá
Microsoft přes Aeneas ověřil šifrování v SymCrypt: asi 17 tisíc řádků Rustu potřebovalo přes 200 tisíc řádků Leanu [4]. AWS Cedar dokazuje v Leanu model, shodu s Rustem zkouší náhodnými testy [5].

## Nejmenší pokus
Výpočet volného místa vytáhnout do samostatné funkce, popsat čtyřmi větami (nezasahuje do oddílu, je na disku, je zarovnané, je největší), pustit proptest a Kani a schválně vložit tři chyby. Lean zkusit, až když tohle nebude stačit.

## Zdroje
1. https://lean-lang.org/fro/about/
2. https://github.com/AeneasVerif/aeneas
3. https://model-checking.github.io/kani/rust-feature-support.html
4. https://arxiv.org/html/2609.15648v1 a https://www.microsoft.com/en-us/research/blog/verifying-rust-cryptography-in-symcrypt-from-standards-to-code/
5. https://lean-lang.org/use-cases/cedar/
