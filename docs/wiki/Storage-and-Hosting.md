# Storage and Hosting

**🇬🇧 English** · [🇷🇺 Русский](Storage-and-Hosting-ru.md) · [Home](Home.md)

You may have a passport number, a photo on a website, and original documents on your computer. ODP does not require one company to store all of these. What matters is finding the original record and checking preserved files.

Think of a passport as a public registry card with supporting materials that can be stored separately.

<p align="center"><img src="../assets/hash-verification-en.svg" width="550" alt="At registration the same prepared materials are hashed for Polygon and preserved in .odpass, completed after confirmation with the receipt and service files. Verification compares recomputed hashes with registered commitments; missing materials remain unchecked."></p>

**The central principle of ODP:** it does not matter whether materials come from a website or an `.odpass` archive. The application recalculates hashes of the description and available committed files and compares them with the corresponding hashes on the blockchain. A match confirms integrity of the checked data; a mismatch fails the check. Missing materials remain unchecked.

In v0.7, the description hash is calculated from canonical `passport.json`. File hashes cover exact bytes; the original photo and its lighter public copy have separate hashes. The `.odpass` ZIP container and service documents are not covered in their entirety by the description hash; they undergo the separate checks defined by the standard.

The registry stores a card and digital fingerprints (hashes), not photographs. The complete .odpass is the primary copy: description, originals, service files and receipt. Online publication is optional. HTTPS, IPFS and Arweave locations can be updated without changing registered fingerprints.

In v0.7 the decision to publish a lighter photo copy is made before minting; its hash cannot be added later. A full archive may also be published, but this exposes its files and metadata. Published data may remain accessible indefinitely.

A conforming client checks hashes before using fetched materials, treats hosting addresses as untrusted and handles files safely. An unavailable host means no online copy found, not a change in registry status.

Keep independent backups. A hash is not a backup and cannot reconstruct a file.

## Inside an .odpass archive

Before registration, the application prepares the full canonical description and original files and calculates their SHA-256 hashes. After confirmation, it adds the registration receipt and manifest to complete the archive without changing the prepared description or original files. The archive is a portable ZIP container, not a file stored on the blockchain.

| File or folder | Contents |
| --- | --- |
| `passport.json` | Full canonical description, identification anchors and file hashes. Its `passportId` remains `null`. |
| `generation.json` | Network, generation and contract identities. |
| `receipt.json` | Assigned passport ID and registration transaction details. |
| `manifest.json` | Payload paths, SHA-256 hashes and byte lengths. |
| `files/` | Required original files, named by their SHA-256 hex digest; includes the committed preview if present and the address list for editions. |

The archive is not a wallet backup. A hash cannot restore a lost file. The ZIP itself is not the registered description hash, and a receipt alone does not prove registration. [Exact format: SPEC §15](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#15-odpass-bundle) · [Bundle schemas and layout](https://github.com/object-digital-passport/specifications/tree/main/schema/bundle-0.7).

## Why a passport does not depend on one service

ODP is designed to maximize the longevity of object information, not tie it to the lifespan of an application.

| What might happen | What happens to the passport |
| --- | --- |
| An artist's or shop's website closes | The card and registered fingerprints are not deleted from the blockchain. |
| The ODP team stops working | No central administrator can switch off the core. Other applications can read it through Polygon nodes. |
| An application stops working | Another implementation of the open standard can be used. |
| Photo hosting disappears | The card remains in network history. Files can be retrieved from a personal copy or another host and compared with fingerprints. |
| A new ODP version arrives | The old passport stays in its own registry generation; its data are not automatically migrated or rewritten. |

## Technical boundary of longevity

A blockchain removes reliance on one operator, but cannot guarantee that any network will exist forever. If one Polygon node or access provider is unavailable, an application must try other nodes; users may run their own node. This is an access problem, not disappearance or revocation of a passport.

If Polygon PoS itself stops, records remain in its history insofar as that history is preserved, but live verification stops. v0.7 has no fallback anchor on another network. Without access to original chain state, a reader can check internal archive consistency and compare with previously authenticated data, stating the observation time, but cannot newly confirm registration and current status.

ODP longevity therefore combines three things: an immutable record on a public network, open reading rules and independent preservation of original materials. Hashes cannot reconstruct lost files.

[Exact rules: SPEC §1](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#1-overview) · [§15.3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#153-trust-model-and-limitations) · [§16.1](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#161-durable-hosting-normative-should).

[SPEC §15](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#15-odpass-bundle) · [Publication §22.19](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#2219-photo-copy-storage-and-publication)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [How Verification Works](How-Verification-Works.md)
- [Prepare and issue a passport](Issue-a-Passport.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#2219-photo-copy-storage-and-publication) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** explanation · **Version:** v0.7 · **Status:** informative
