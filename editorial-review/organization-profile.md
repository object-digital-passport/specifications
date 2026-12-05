<p align="center">
  <img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="Object Digital Passport logo" width="160">
</p>

<h1 align="center">Object Digital Passport</h1>

<p align="center">
  <strong>An open standard for verifiable records about physical and digital objects.</strong>
</p>

<p align="center">
  <a href="organization-profile.md">🇬🇧 English</a> &nbsp;·&nbsp;
  <a href="organization-profile.ru.md">🇷🇺 Русский</a> &nbsp;·&nbsp;
  <a href="https://github.com/object-digital-passport/specifications/discussions"><strong>＋ Want to add a language?</strong></a>
</p>

<br>

## Why we are building ODP

<!-- Translation of the founder's Russian introduction. Before publication: fact-check the Leonardo example and substantiate the cost example with a dated transaction. -->

I was struck by a problem I came across concerning the examination of works by none other than Leonardo da Vinci: what happens when the experts whose opinions carry legal weight pass away, and new experts are not there to take their place?

<br>

This is a system we need to rethink. I make artworks myself. How, a hundred years from now, will someone be able to establish that I made them, rather than someone passing off a counterfeit as the original?

<br>

Even outside art, think of everyday objects where we want to know whether we are looking at an original: limited collections, sneakers, blind boxes, whatever the product may be. I have lost count of the times when there was a security sticker, but when I actually tried to check authenticity, the website was down, the domain was for sale, or the link went nowhere. And this was official merchandise!

<br>

Object Digital Passport (ODP) is a decentralized, MIT-licensed standard designed to make it possible to register a record about an object on a blockchain for a matter of cents, with no protocol fee for checking it. It sounds simple, but underneath are many details intended to address the needs of artists, brands, services, cultural institutions, consumers and others.

---

## What problems are we addressing?

| Problem | ODP's approach |
| --- | --- |
| A service shuts down | The public record does not require the ODP team to remain operational |
| Data can be changed unnoticed | Registered descriptions are bound to immutable cryptographic fingerprints |
| Information is locked to a platform | An open specification, independent applications and portable data |
| Materials are lost during handover | Self-managed storage and replaceable online locations |
| Registration and checking can be expensive | No protocol fee; reading requires no transaction |
| Supplied claims are difficult to assess | Independent data checks and separate supporting statements |

<sub>Network fees vary; third-party services may charge. Record availability depends on the original registry. Object authenticity requires separate evidence.</sub>

---

## What is a digital passport?

It is a record about an object with its own identifier, through which a reader can find the registered description and compare supplied materials with it.

Explore four ways ODP could be used, from creating an object to checking it years later. Expand the scenario that interests you.

<details open>
<summary><strong>1. You are an artist. From the studio to a future archive.</strong></summary>

You have finished a painting and want its documentation to survive a sale or handover.

1. **Create.** Register a creator profile (C) once. Describe the work: title, creation date, materials, dimensions, photographs and distinguishing features. For a digital work, preserve the original file.
2. **Register.** Issue a passport. The public registry records the card, registration date, your profile and digital fingerprints of the materials. You pay the network fee, not an ODP fee.
3. **Prepare the handover.** Keep the `.odpass` archive and a backup. Optionally publish the description and permitted materials on independent hosting. If a label is needed, add a QR and readable ID after confirmed print finalization. Finalization is irreversible.
4. **Sell or hand over.** Give the archive to the buyer, gallery or museum with the work. The recipient can open the card by ID, compare documents and examine the work against the description. Reading requires no wallet.
5. **Years later.** A new holder or researcher can find the same record even if your website closes, provided the original registry is accessible. Preserved materials can be checked against registered hashes; later expert statements can be added separately.

**What ODP adds:** a verifiable starting point for the documentation of the work. The record establishes which profile registered the information and when, not authorship or physical authenticity by itself.

</details>

<br>

<details>
<summary><strong>2. You are a brand. From a limited production run to the buyer.</strong></summary>

You are releasing 500 pairs of collectible sneakers and want the information about the edition to survive your website.

1. **Prepare.** Register a brand profile (B), document the run, materials and distinguishing features. Before issuance, prepare individual unit keys and preserve secrets separately from the public archive.
2. **Register the edition.** Issue one edition passport and open the edition with a fixed unit count. The v0.7 mechanism supports up to 1,048,576 units per run, without minting a passport for every unit.
3. **Label.** After confirmed minting, edition opening, commitment checks and print finalization, label the packaging. The outer label carries the ID and unit index, with a separate code under a tamper-evident covering. Publish permitted materials and arrange archive handover.
4. **Purchase.** A buyer checks edition information and unit index before purchase. After purchase, they may reveal the code and initiate a one-time activation in a compatible client; recording activation requires a transaction.
5. **After sale.** A subsequent buyer can read the registered information and, where available, activation time. If the brand changes websites, published material locations can be updated without changing hashes. A further production run needs a new passport and key set.

**What ODP adds:** one verifiable edition record and separate evidence of first access to a unit key. Labels can be copied and codes can leak; activation proves neither authenticity nor ownership.

</details>

<br>

<details>
<summary><strong>3. You are a museum. From accession to collection research.</strong></summary>

A museum receives a work with an artist's passport or without one.

1. **Accession.** If a passport exists, find it by ID, compare the archive and photographs against the registry, examine the object against the description and independently establish issuer identity. If none exists, the museum may register its own description under a museum profile (M).
2. **Document.** Preserve incoming originals and the archive, and record condition and examination results in the museum's collection system.
3. **Add independent evidence.** Where justified, the museum can register a separate statement about an existing passport. It has its own source, date and, when a document is supplied, hash. The artist's original card remains unchanged.
4. **Manage the collection.** Preserve materials on chosen hosting and in the museum's own archive; use the ID alongside the accession number. Publish separate statements for new research; earlier statements can be withdrawn while their history remains.
5. **Handover or migration.** When transferring an object or changing catalogue software, preserve the original ID and hand over verifiable materials. Another museum can read the same record without access to the first museum's internal database.

**What ODP adds:** a way to bring independent statements from different participants together around one record, without replacing collection catalogues, expertise or legal documents.

</details>

<br>

<details>
<summary><strong>4. You are a consumer. From choosing an object to resale.</strong></summary>

You have found a rare collectible and want to understand what you can establish before paying.

1. **Find the record.** Scan the QR in a compatible ODP client or enter the readable ID. Reading requires no registration, wallet or signature.
2. **Read the details.** Review the card, registration date, issuer profile and status. Compare the full profile ID with the ID the brand or creator publishes through independently trusted channels.
3. **Compare materials.** If photographs and descriptions are published, a compatible client checks their hashes before use. Compare the pictures, dimensions, materials and features with the object; review separate expert statements when available.
4. **Decide.** For an edition, also check the unit index and activation state in a supporting client. After purchase, you can obtain the archive and, if there is a concealed code, initiate activation. A mismatch or missing evidence calls for investigation, not an automatic counterfeit verdict.
5. **Keep it for the future.** Retain the ID and archive. On resale, give them to the next buyer, who can check the record independently. If the seller's website closes, the card remains accessible as long as the original registry is available.

**What ODP adds:** a way to independently inspect registered information without relying on a shop or one application. A passport does not replace examination, proof of ownership or checking the seller.

</details>

These scenarios illustrate standard capabilities, not confirmed integrations or complete readiness of existing clients. Hardware NFC checks and full edition user flows require separate implementation assessment.

[**Open an existing passport**](https://object-digital-passport.github.io/verify-07.html) — no account or wallet required.

---

## How it works

The public registry holds a short object card, registration date, issuer identifier, record status and hashes (digital fingerprints of data).

Detailed descriptions, photographs and other materials can be kept separately, on independent hosting or in a portable `.odpass` archive. The archive provides a way to preserve and hand over the full description and original materials yourself. It is not required to read the public card.

```mermaid
flowchart TD
    O["Object description"] --> R["Public registry"]
    O --> H["Online storage"]
    O --> A["Local .odpass archive"]
    R --> V["Read the record"]
    R --> C["Compare materials"]
    H --> C
    A --> C
```

Hosting locations can change without changing the registered hashes. Applications must compare retrieved data with registry commitments and must not accept altered materials as verified. If supporting materials become unavailable, the public card can still be read while the original registry is accessible.

A passport helps establish what was registered and when. Object authenticity, ownership and the issuer's real-world identity require independent evidence.

---

## ODP principles

- **Independence and openness.** Anyone can build their own application. Reading a record requires no NFT, ODP account or permission from the project team.
- **Immutability.** The v0.7 core has no privileged administrator who can rewrite or delete a registered card. Changes in status follow separate rules.
- **Portability.** Choose where to keep materials and share them independently of a particular application.
- **Affordability.** ODP charges no protocol fee and requires no subscription. Registration incurs only the Polygon network fee; reads and local comparisons require no paid transaction. Third-party storage and network access providers may charge.
- **Verifiability.** Matching hashes show correspondence with registered data. Separate statements by authors, experts and museums can supplement a record without rewriting it.

ODP is intended to complement existing catalogues and standards, not replace them. Long-term verification depends on access to the original registry and necessary materials.

---

## The project today

The v0.7 registry is live on Polygon mainnet. It remains alpha, pending an independent contract security audit. The browser verifier reads records and revocation status and checks supplied files with an archive. Full verification coverage, including hosted retrieval, requires separate assessment.

| Version | Status |
| --- | --- |
| v0.7 | Deployed alpha registry |
| v0.7.1 | Documentation and tooling pre-release for the same registry |
| v0.8 | Proposals and experiments; not deployed |
| v1.0 | Stable release criteria remain open |

[Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 criteria](https://github.com/object-digital-passport/specifications/issues/202) · [Deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json)

---

## Help shape the standard

We welcome independent developers, researchers, artists, designers and organizations, especially projects working on digital passports, object identification and preservation of object information.

| Area | First step |
| --- | --- |
| Development and interoperability | [Try the conformance vectors](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors) |
| Security and physical labels | [Explore research questions](https://github.com/object-digital-passport/research) |
| Art, archives and design | [Explore pilot scenarios](https://github.com/object-digital-passport/playground) |

[Discuss a proposal](https://github.com/object-digital-passport/specifications/discussions) · [Report a vulnerability privately](https://github.com/object-digital-passport/specifications/security/advisories/new)

Organization membership is not required.

---

## Repositories

| Repository | Purpose |
| --- | --- |
| [Specifications](https://github.com/object-digital-passport/specifications) | Standard, contracts and conformance vectors |
| [Web App](https://github.com/object-digital-passport/object-digital-passport.github.io) | Browser client |
| [Playground](https://github.com/object-digital-passport/playground) | Experiments and pilots |
| [Research](https://github.com/object-digital-passport/research) | Research and interoperability |
| [Design Kit](https://github.com/object-digital-passport/design-kit) | Visual identity |
| [Swift Core](https://github.com/object-digital-passport/swift-core) | Early v0.6 Swift utilities |
| [Profile Directory](https://github.com/object-digital-passport/odp-profile-directory) | Independent directory format |

Earlier generations: [verifier](https://object-digital-passport.github.io/verify.html) · [v0.6 directory](https://github.com/object-digital-passport/odp-directory-v0.6).

[The standard and contracts are MIT-licensed](https://github.com/object-digital-passport/specifications/blob/main/LICENSE).
