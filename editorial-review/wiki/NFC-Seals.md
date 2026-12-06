# Physical protection and NFC

[Русский](NFC-Seals-ru.md) · [Home](Home.md)

A passport alone does not protect an object against counterfeiting. Several independent identification methods can be combined.

| Method | What it does and does not establish |
| --- | --- |
| Description, photos, hashes | Help compare information and objects. Hashes do not prove physical authenticity. |
| QR and readable ID | Locate a record; can be copied. |
| Numbered seal | Adds a physical characteristic; may be transferred. |
| Concealed edition code | One-time unit-key activation; not proof of ownership. |
| Secure NFC tag | Research into cryptographic tag checks; secure attachment to the object is necessary. |

These are explanatory methods, not official protection grades. Hardware NFC authentication is not shipped in v0.7. NTAG 424 DNA TagTamper and the proposed private .odpseal format remain research. A symmetric-secret holder can emulate a tag response; clone-proof claims are inappropriate.

Professional and museum profiles can publish separate statements and evidence-backed concerns. These supplement checks, not automatic verdicts.

[SPEC §6](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#6-physical-seal) · [Editions §20](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#20-edition-keys-and-activation) · [NFC research](https://github.com/object-digital-passport/specifications/issues/119)

---

Plain-language guide to v0.7, not normative specification. Standard capabilities do not establish complete client readiness. [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)
