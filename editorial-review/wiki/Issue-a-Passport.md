# Prepare and issue a passport

[Русский](Issue-a-Passport-ru.md) · [Home](Home.md)

If you want information about your work or product to survive and be checkable independently of your website, register your profile once, then issue a passport for the object. You will need a wallet, an application that lets you authorize writes to the network.

> [!WARNING]
> v0.7 runs on a real network. Independent contract auditing is pending. Use a dedicated test wallet and non-sensitive data. A profile is permanent and a registered card cannot be edited. Published data may remain available after a website copy is deleted.

1. Choose a [profile type](Object-ID-Profile.md). One wallet has one profile in this registry.
2. Prepare the description and files. Review spelling and the photo publication decision.
3. [Register a profile](https://object-digital-passport.github.io/profile-07.html) and [issue a passport](https://object-digital-passport.github.io/issue-07.html) if the required workflow is supported. Polygon charges a network fee for processing and recording each operation. This is a feature of the blockchain, not a payment to ODP.
4. After confirmation, keep the ID, complete archive and backup. An archive is not a wallet-key backup.
5. If you want to attach a label with a QR code and passport number, check all information. Confirm readiness for printing in a separate blockchain operation. Once it is confirmed, the application allows you to save the final label.

## Why confirm readiness for printing?

After registration there is a short window to revoke a mistaken passport: 72 hours for a creator (C), 24 hours for a brand, professional or museum (B/P/M). Revocation marks the record as revoked; it does not delete it. To prevent the issuer from revoking the passport after its QR label has been printed, the issuer separately confirms print readiness. This irreversible operation closes revocation even if the original window has not expired. It does not prove that a label was actually printed.

The confirmation is required for final label export even after the revocation deadline. For editions, the application also checks edition opening and the matching registered data. If a mistake is discovered later, issue a new passport with a separate explanation. Client workflow coverage requires separate assessment.

[What verification means](How-Verification-Works.md) · [SPEC §8 and §22](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#8-immutable-on-chain-record)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [Profiles and Object ID](Object-ID-Profile.md)
- [Storage and Hosting](Storage-and-Hosting.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#8-immutable-on-chain-record) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** how-to · **Version:** v0.7 · **Status:** informative, editorial draft
