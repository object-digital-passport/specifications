<img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="Object Digital Passport logo" width="96">

# Object Digital Passport — Specification

**An open protocol for registering and independently checking records about physical and digital objects.**

[Русский](specifications-readme.ru.md) · [Normative specification](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

## Why this standard?

Information about an object often outlives changes in ownership, applications and storage. Yet a surviving description may be difficult to connect to the original record or check for changes.

ODP separates registration from storage. Applications can change, materials can move, and registered data remain immutable. This repository defines shared rules for independent implementations.

## From an object to a passport

A creator, brand or museum (the issuer) describes an object. For a physical object, this may include photographs, dimensions, materials and distinguishing features; for a digital object, a description and the original file.

At registration, the public registry assigns an ID and stores a short card, issuer ID and wallet, date, classifications and cryptographic hashes. A hash is a digital fingerprint against which a supplied document or file can be compared.

[**Open a v0.7 passport**](https://object-digital-passport.github.io/verify-07.html) — no wallet or archive is required to read the record.

## Storage and verification

ODP separates the immutable record from the ways in which materials can be retrieved.

```mermaid
flowchart LR
    I["Issuer describes an object"] --> R["Registry: card and hashes"]
    I --> H["Online: description and materials"]
    I --> A[".odpass: complete local copy"]
    R --> V["Read the record"]
    R --> C["Compare materials"]
    H --> C
    A --> C
```

| Where data reside | What is stored |
| --- | --- |
| Public registry | Card, registration information, classifications, hashes and status |
| Independent hosting | Canonical `passport.json` or an `.odpass` archive; separately, the committed public photo copy |
| Local `.odpass` | Full description, original files, required supporting materials and receipt |

Online publication is optional. The `ODPHosting` satellite allows the original issuer or its authorized agent to update storage locations (HTTPS, IPFS, Arweave) without changing core hashes. The standard recommends independent retrieval routes rather than one service.

A storage address is not a source of trust. Clients must check the canonical document and files against registered SHA-256 commitments, compare card fields and verify other commitments. An archive is checked through its contents and receipt, not a hash of the entire ZIP. Mismatching data must not be accepted as verified; content must be handled safely without executing active code. If hosting is unavailable, the client shows the available card and identifies missing materials.

[Hosting](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#hosting) · [Durable storage](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#161-durable-hosting-normative-should) · [Publication and retrieval](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#2219-photo-copy-storage-and-publication)

## What does a check establish?

| Available evidence | Possible result |
| --- | --- |
| Original registry | Registration, issuer ID and wallet, date, card and status |
| Registry and a separate file | Whether the file matches its registered hash, when one is provided |
| Archive alone | Internal consistency; registration and current status are unconfirmed |
| Registry and materials from archive or hosting | Whether the description and available files match registered data |

Results are shown separately. Registration confirmation requires authenticated state from the original registry generation. Object authenticity, ownership and the issuer's real-world identity require independent evidence and comparison with the object.

[Verification algorithm](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#11-verification-algorithm) · [Trust model](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#153-trust-model-and-limitations)

## Why the protocol is built this way

- **Independent core.** The deployed v0.7 core has no administrator, owner, proxy or global pause. Cards, classifications and hashes are immutable.
- **Development without rewriting the past.** Nine satellite contracts read a pinned core, hold separate state and cannot change its records. New generations do not replace historical addresses.
- **Independent evidence.** Institutional statements, author attestations, concerns and a statement journal supplement records. Statement withdrawal has its own lifecycle and does not change the card.
- **Scale.** A B edition passport can cover up to 1,048,576 units with individual keys and separate activation. Units do not have their own passports. Activation does not establish ownership.
- **Interoperability.** Physical object descriptions follow [ICOM Object ID](https://icom.museum/en/resources/standards-guidelines/objectid/) principles. ODP is designed to sit beside GS1, IIIF, C2PA and institutional catalogues; full integrations need separate work. ODP is not a regulatory EU DPP.

```mermaid
flowchart LR
    A["Independent applications"] --> C["ODP Core"]
    A --> S["9 satellite contracts"]
    S -->|read pinned core| C
```

<details>
<summary>Lifecycle rules and extensions</summary>

The original issuer can revoke once before print finalization, within 72 hours for C or 24 hours for B/P/M. After the window or finalization, corrections require a new passport and a separate explanation. Finalization is irreversible; the core does not control physical printing.

Satellites: editions, author attestations, concerns, hosting, profile directory, relations, institutional statements, document anchoring and statement journal.

[Core](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#8-immutable-on-chain-record) · [Extensions](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#13-sdk-and-satellite-requirements) · [Editions](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#20-edition-keys-and-activation)

</details>

## Cost of use

ODP charges no protocol fee. The current generation uses Polygon, allowing low network costs, although fees vary.

| Action | Cost |
| --- | --- |
| Profile registration and passport issuance | Network fee |
| Reading and checking without a network write | No paid transaction |
| Local archive storage and sharing | No protocol fee |
| Publishing materials | Terms of the chosen storage provider |

Third-party RPC, service and hosting providers may charge. Verification requires no mandatory subscription, NFT or ODP account.

## Try it

**[Read an existing passport](https://object-digital-passport.github.io/verify-07.html).** The browser client reads records and revocation status and checks supplied files with an archive; complete §11 result coverage and hosted retrieval implementation require separate assessment. [Earlier generations](https://object-digital-passport.github.io/verify.html) use their original registries.

**Issue a passport.** v0.7 is alpha, pending an independent contract security audit. Use a dedicated test wallet and non-sensitive data. One wallet can register one permanent profile in this registry.

| Type | Intended use |
| --- | --- |
| C | Creator |
| B | Brand |
| P | Professional |
| M | Museum or collection |

Types are self-declared. C/P/M issue unique passports only; only B can issue editions.

[Register a profile](https://object-digital-passport.github.io/profile-07.html) · [Issue a passport](https://object-digital-passport.github.io/issue-07.html)

## Development status

| Version | Status |
| --- | --- |
| v0.7 | Alpha on Polygon mainnet since 25 September 2026 |
| v0.7.1 | Documentation and tooling pre-release for the same registry |
| v0.8 | Proposals and experiments; not deployed |
| v1.0 | Stable release criteria remain open |

Hardware NFC verification is not shipped in v0.7. The proposed private `.odpseal` remains an experiment without validated hardware results; a holder of the symmetric secret can emulate a tag response.

[Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 readiness](https://github.com/object-digital-passport/specifications/issues/202) · [Deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json) · [Core contract](https://polygonscan.com/address/0x3281492981DCD492cc2F7c17398134e1D3B5CA1F#code)

## For developers

Start with [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) or reproduce a [conformance vector](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors). Vectors check individual protocol components, not complete client conformance.

```bash
cd chain
npm ci
npx hardhat clean
npm run check
```

| Resource | Contents |
| --- | --- |
| [chain/](https://github.com/object-digital-passport/specifications/tree/main/chain) | Contracts, ABIs and tests |
| [schema/](https://github.com/object-digital-passport/specifications/tree/main/schema) | Schemas and vectors |
| [Security model](https://github.com/object-digital-passport/specifications/blob/main/docs/SECURITY.md) | Threats and limitations |
| [Documentation](https://github.com/object-digital-passport/specifications/blob/main/docs/README.md) | Guides and release history |

The [web client](https://github.com/object-digital-passport/object-digital-passport.github.io) is a separate implementation, not the normative standard.

## Contribute

ODP was started by Andrei Chernikov, an artist and archivist without a formal programming background. The initial implementation was AI-assisted; independent engineering review, security auditing and alternative implementations are especially important.

[Open tasks](https://github.com/object-digital-passport/specifications/issues) · [Discussions](https://github.com/object-digital-passport/specifications/discussions) · [NFC research](https://github.com/object-digital-passport/specifications/issues/119) · [Contribution guide](https://github.com/object-digital-passport/specifications/blob/main/docs/CONTRIBUTING.md) · [Report a vulnerability privately](https://github.com/object-digital-passport/specifications/security/advisories/new)

Organization membership is not required.

[MIT license](https://github.com/object-digital-passport/specifications/blob/main/LICENSE). The English SPEC.md is normative; translations are informative.
