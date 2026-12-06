# Quick Start

[Русский](Quick-Start-ru.md) · [Home](Home.md)

## If someone gives you a passport

1. Obtain the passport ID and original generation. Keep the archive if supplied.
2. Open the [v0.7 verifier](https://object-digital-passport.github.io/verify-07.html) for v0.7 records. Use the appropriate [historical verifier](https://object-digital-passport.github.io/verify.html) for earlier generations.
3. Read the card, date and status. Compare the full issuer profile ID with independently trusted sources published by that issuer.
4. Import the archive if available and inspect the results. Compare the photographs and description with the object.

Reading needs no wallet, signature or paid transaction. Never disclose a recovery phrase.

## If you want to register an object

> [!WARNING]
> v0.7 runs on a real network. Independent contract auditing is pending. Use a dedicated test wallet and non-sensitive data. A profile is permanent and a registered card cannot be edited. Published data may remain available after a website copy is deleted.

1. Choose a [profile type](Object-ID-Profile.md). One wallet has one profile in this registry.
2. Prepare the description and files. Review spelling and the photo publication decision.
3. [Register a profile](https://object-digital-passport.github.io/profile-07.html) and [issue a passport](https://object-digital-passport.github.io/issue-07.html) if the required workflow is supported. Each write incurs a network fee.
4. After confirmation, keep the ID, complete archive and backup. An archive is not a wallet-key backup.
5. Before final label export, check the record: confirmed print finalization irrevocably closes revocation.

In v0.7 the original issuer can revoke once before finalization: 72 hours for C, 24 for B/P/M. Later corrections require a new record. Client workflow coverage requires separate assessment.

[What verification means](How-Verification-Works.md) · [SPEC §8 and §22](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#8-immutable-on-chain-record)

---

Plain-language guide to v0.7, not normative specification. Standard capabilities do not establish complete client readiness. [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)
