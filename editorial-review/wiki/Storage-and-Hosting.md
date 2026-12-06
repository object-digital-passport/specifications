# Storage and Hosting

[Русский](Storage-and-Hosting-ru.md) · [Home](Home.md)

Think of a passport as a public registry card with supporting materials that can be stored separately.

```mermaid
flowchart LR
    R["Public registry"] --> V["Read the card"]
    R --> C["Compare hashes"]
    H["Hosting"] --> C
    A[".odpass archive"] --> C
```

The registry stores a card and hashes, not photographs. The complete .odpass is the primary copy: description, originals, service files and receipt. Online publication is optional. HTTPS, IPFS and Arweave locations can be updated without changing registered fingerprints.

In v0.7 the decision to publish a lighter photo copy is made before minting; its hash cannot be added later. A full archive may also be published, but this exposes its files and metadata. Published data may remain accessible indefinitely.

A conforming client checks hashes before using fetched materials, treats hosting addresses as untrusted and handles files safely. An unavailable host means no online copy found, not a change in registry status.

Keep independent backups. A hash is not a backup and cannot reconstruct a file.

[SPEC §15](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#15-odpass-bundle) · [Publication §22.19](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#2219-photo-copy-storage-and-publication)

---

Plain-language guide to v0.7, not normative specification. Standard capabilities do not establish complete client readiness. [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)
