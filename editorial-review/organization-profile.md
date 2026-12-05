<img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="Object Digital Passport logo" width="96">

# Object Digital Passport

**An open standard for verifiable records about physical and digital objects.**

[Русский](organization-profile.ru.md)

## Why we are building ODP

<!-- AUTHOR EDIT: replace the following two paragraphs with the founder's own first-person account if desired. Describe actual experiences with objects, archives or lost documentation, and the motivation for starting ODP. Do not invent personal history; synchronize this version after the Russian author edit. -->

Objects can survive for decades or even centuries. The digital systems used to document them change much faster. Websites close, companies cease operating, formats become obsolete, and documents get lost when objects change hands.

Object Digital Passport (ODP) is being developed so that records about objects can be preserved, shared and independently checked without relying on a single application, website or company.

## What problems are we addressing?

| Problem | ODP's approach |
| --- | --- |
| A service shuts down | The public record does not require the ODP team to remain operational |
| Data can be changed unnoticed | Registered descriptions are bound to immutable cryptographic fingerprints |
| Information is locked to a platform | An open specification, independent applications and portable data |
| Materials are lost during handover | Self-managed storage and replaceable online locations |
| Registration and checking can be expensive | No protocol fee; reading requires no transaction |
| Supplied claims are difficult to assess | Independent data checks and separate supporting statements |

## What is a digital passport?

Imagine an artist handing a work to a museum. The museum receives a description, photographs and supporting documents. How can it check that these are the materials registered by the artist, and that they have not changed since registration?

ODP lets an issuer register a description of an object and assigns that record an identifier. The museum can find the public record and compare the materials it receives with the registered data.

The approach extends beyond art: products and editions, collections, second-hand devices, archives and digital works are potential areas of application, not a list of live integrations.

[**Open an existing passport**](https://object-digital-passport.github.io/verify-07.html) — no account or wallet required.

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

## ODP principles

- **Independence and openness.** Anyone can build their own application. Reading a record requires no NFT, ODP account or permission from the project team.
- **Immutability.** The v0.7 core has no privileged administrator who can rewrite or delete a registered card. Changes in status follow separate rules.
- **Portability.** Choose where to keep materials and share them independently of a particular application.
- **Affordability.** ODP charges no protocol fee and requires no subscription. Registration incurs only the Polygon network fee; reads and local comparisons require no paid transaction. Third-party storage and network access providers may charge.
- **Verifiability.** Matching hashes show correspondence with registered data. Separate statements by authors, experts and museums can supplement a record without rewriting it.

ODP is intended to complement existing catalogues and standards, not replace them. Long-term verification depends on access to the original registry and necessary materials.

## The project today

The v0.7 registry is live on Polygon mainnet. It remains alpha, pending an independent contract security audit. The browser verifier reads records and revocation status and checks supplied files with an archive. Full verification coverage, including hosted retrieval, requires separate assessment.

| Version | Status |
| --- | --- |
| v0.7 | Deployed alpha registry |
| v0.7.1 | Documentation and tooling pre-release for the same registry |
| v0.8 | Proposals and experiments; not deployed |
| v1.0 | Stable release criteria remain open |

[Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 criteria](https://github.com/object-digital-passport/specifications/issues/202) · [Deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json)

## Help shape the standard

We welcome independent developers, researchers, artists, designers and organizations, especially projects working on digital passports, object identification and preservation of object information.

| Area | First step |
| --- | --- |
| Development and interoperability | [Try the conformance vectors](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors) |
| Security and physical labels | [Explore research questions](https://github.com/object-digital-passport/research) |
| Art, archives and design | [Explore pilot scenarios](https://github.com/object-digital-passport/playground) |

[Discuss a proposal](https://github.com/object-digital-passport/specifications/discussions) · [Report a vulnerability privately](https://github.com/object-digital-passport/specifications/security/advisories/new)

Organization membership is not required.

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
