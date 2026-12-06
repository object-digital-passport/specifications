# Physical protection and NFC

[Русский](NFC-Seals-ru.md) · [Home](Home.md)

Imagine a QR sticker on a painting or box. Someone can photograph it and print a copy. That is why combining identification methods is useful rather than relying on a sticker alone.

A passport alone does not protect an object against counterfeiting. Several independent identification methods can be combined.

| Method | What it does and does not establish |
| --- | --- |
| Description, photos, hashes | Help compare information and objects. Hashes do not prove physical authenticity. |
| QR and readable ID | Locate a record; can be copied. |
| Numbered seal | Adds a physical characteristic; may be transferred. |
| Concealed edition code | One-time unit-key activation; not proof of ownership. |
| Secure NFC tag | Research into cryptographic tag checks; secure attachment to the object is necessary. |

NFC is a tag that can be read at close range. Secure models can perform cryptographic checks, but this depends on the specific hardware. These are explanatory methods, not official protection grades. Hardware NFC authentication is not shipped in v0.7. NTAG 424 DNA TagTamper and the proposed private .odpseal format remain research. A symmetric-secret holder can emulate a tag response; clone-proof claims are inappropriate.

Professional and museum profiles can publish separate statements and evidence-backed concerns. These supplement checks, not automatic verdicts.

[SPEC §6](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#6-physical-seal) · [Editions §20](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation) · [NFC research](https://github.com/object-digital-passport/specifications/issues/119)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [Editions and activation](Editions.md)
- [How Verification Works](How-Verification-Works.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#6-physical-seal) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** explanation · **Version:** v0.7 · **Status:** informative, editorial draft
