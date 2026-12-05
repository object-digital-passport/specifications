# Object Digital Passport

**An open standard for documenting and independently verifying physical and digital objects.**

Give an artwork, collectible, product or archive item a digital passport. Keep the record portable and verifiable without depending on a single platform.

[**Verify a passport**](https://object-digital-passport.github.io/verify-07.html) · [Read the standard](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) · [Join the discussion](https://github.com/object-digital-passport/specifications/discussions)

<p align="center">
  <img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="ODP — original white mark on black" width="320">
</p>

## What ODP does

Anyone can check when a record was registered, which public profile registered it, and whether its files match the registered fingerprints.

The full record travels as a portable `.odpass` file. The public blockchain stores its commitments. No mandatory NFT, subscription or ODP account for verification. Registration requires a wallet and network fees; ODP charges no protocol fee.

A passport is evidence of a registered description, not a guarantee of authenticity, identity or ownership.

```mermaid
flowchart TB
    OBJ["Physical or digital object"] --> DOC["Document and register"]
    DOC --> FILE[".odpass<br/>Description and files"]
    DOC --> REG["Public registry<br/>Card and hashes"]
    FILE --> CHECK["Independent verification"]
    REG --> CHECK
```

## Help build ODP

We welcome contributors and independent projects interested in an open standard.

| Area | Where to start |
| --- | --- |
| Protocol & engineering | [Open tasks](https://github.com/object-digital-passport/specifications/issues) |
| Security & hardware | [NFC research](https://github.com/object-digital-passport/specifications/issues/119) · [Security model](https://github.com/object-digital-passport/specifications/blob/main/docs/SECURITY.md) |
| Design & accessibility | [Design Kit](https://github.com/object-digital-passport/design-kit) |
| Research & pilot testing | [Playground](https://github.com/object-digital-passport/playground) · [Research](https://github.com/object-digital-passport/research) |
| Documentation & languages | [Contributing guide](https://github.com/object-digital-passport/specifications/blob/main/docs/CONTRIBUTING.md) |

Start with a [discussion](https://github.com/object-digital-passport/specifications/discussions) or pick a [good first issue](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). You do not need to join the organization to contribute.

## Current status

| Version | Status |
| --- | --- |
| [v0.7](https://github.com/object-digital-passport/specifications/releases/tag/v0.7) | Live on Polygon mainnet; alpha, pending independent security audit |
| [v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) | Pre-release documentation and tooling for the same registry |
| [v0.8](https://github.com/object-digital-passport/specifications/releases/tag/v0.8) | Proposals and experiments, not deployed |
| v1.0 | Stable specification in planning |

[Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [Task board](https://github.com/orgs/object-digital-passport/projects/3) · [v1.0 readiness](https://github.com/object-digital-passport/specifications/issues/202)

## Explore the project

| Repository | Purpose |
| --- | --- |
| [Specifications](https://github.com/object-digital-passport/specifications) | Standard, contracts, schemas and test vectors |
| [Web App](https://github.com/object-digital-passport/object-digital-passport.github.io) | [Register a profile](https://object-digital-passport.github.io/profile-07.html), [issue](https://object-digital-passport.github.io/issue-07.html) and [verify](https://object-digital-passport.github.io/verify-07.html) passports |
| [Playground](https://github.com/object-digital-passport/playground) | Experimental integrations and pilot scenarios |
| [Research](https://github.com/object-digital-passport/research) | Technology and use cases |
| [Swift Core](https://github.com/object-digital-passport/swift-core) | Early-stage Swift library |
| [Design Kit](https://github.com/object-digital-passport/design-kit) | Labels and visual design |
| [Profile Directory](https://github.com/object-digital-passport/odp-profile-directory) | Independent profile discovery; domain claims are not identity verification |

An Apple client is in development (closed alpha). See the roadmap for other components. Older passports use their original registry: [legacy verifier](https://object-digital-passport.github.io/verify.html) · [v0.6 directory](https://github.com/object-digital-passport/odp-directory-v0.6).

[Website](https://object-digital-passport.github.io/) · [Deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json) · [Contract ABIs](https://github.com/object-digital-passport/specifications/tree/main/chain/abi)

The core standard and contracts are MIT-licensed.
