# Storage and Hosting

[Русский](Storage-and-Hosting-ru.md) · [Home](Home.md)

You may have a passport number, a photo on a website, and original documents on your computer. ODP does not require one company to store all of these. What matters is finding the original record and checking preserved files.

Think of a passport as a public registry card with supporting materials that can be stored separately.

```mermaid
flowchart LR
    R["Public registry"] --> V["Read the card"]
    R --> C["Compare hashes"]
    H["Hosting"] --> C
    A[".odpass archive"] --> C
```

The registry stores a card and digital fingerprints (hashes), not photographs. The complete .odpass is the primary copy: description, originals, service files and receipt. Online publication is optional. HTTPS, IPFS and Arweave locations can be updated without changing registered fingerprints.

In v0.7 the decision to publish a lighter photo copy is made before minting; its hash cannot be added later. A full archive may also be published, but this exposes its files and metadata. Published data may remain accessible indefinitely.

A conforming client checks hashes before using fetched materials, treats hosting addresses as untrusted and handles files safely. An unavailable host means no online copy found, not a change in registry status.

Keep independent backups. A hash is not a backup and cannot reconstruct a file.

[SPEC §15](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#15-odpass-bundle) · [Publication §22.19](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#2219-photo-copy-storage-and-publication)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [How Verification Works](How-Verification-Works.md)
- [Prepare and issue a passport](Issue-a-Passport.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#2219-photo-copy-storage-and-publication) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** explanation · **Version:** v0.7 · **Status:** informative, editorial draft
