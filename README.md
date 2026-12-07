# Object Digital Passport

**An open standard for verifiable records about physical and digital objects.**

[**Verify a passport**](https://object-digital-passport.github.io/verify-07.html) · [Read the specification](SPEC.md) · [Contribute](docs/CONTRIBUTING.md) · [Русский](README.ru.md)

[![MIT license](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE) [![v0.7 alpha](https://img.shields.io/badge/spec-v0.7%20alpha-orange.svg)](SPEC.md) [![CI](https://github.com/object-digital-passport/specifications/actions/workflows/ci.yml/badge.svg)](https://github.com/object-digital-passport/specifications/actions/workflows/ci.yml)

<p align="center">
  <img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="ODP — original white mark on black" width="320">
</p>

## What is ODP?

Give an object a portable digital passport. With the original registry and files, anyone can check:

- When the description was registered.
- Which public profile registered it.
- Whether the files match the registered fingerprints.

A passport records evidence. It does not automatically prove authenticity, real-world identity, possession or legal ownership.

No mandatory NFT. No ODP account or protocol fee for verification; RPC and storage providers may charge. Issuance requires a wallet and network fees.

## Try it

**[Check an existing passport](https://object-digital-passport.github.io/verify-07.html)** — no wallet required. The reference web verifier checks registration/status and supplied files; full SPEC §11 result reporting remains under review.

**Issue on Polygon:** unaudited alpha. Use a dedicated test wallet and non-sensitive data; transactions incur network fees. A wallet can register one permanent profile in this registry. Types are self-declared; C/P/M issue unique passports only, and only B can issue editions.

[Register a profile](https://object-digital-passport.github.io/profile-07.html) · [Issue a passport](https://object-digital-passport.github.io/issue-07.html) · [Earlier generations](https://object-digital-passport.github.io/verify.html)

## How it works

| Step | What happens |
| --- | --- |
| Document | The issuer records photos, dimensions, materials and distinguishing features for a physical object. |
| Register | The registry records the issuer profile, a readable card and cryptographic commitments, including `dataHash` and `anchorsHash`. |
| Keep | The portable `.odpass` bundle holds the description, files and registration receipt. |
| Verify | A reader checks the original registry, compares hashes, and evaluates issuer identity and physical evidence separately. |

<p align="center"><img src="docs/assets/verification-en.svg" width="580" alt="The registry establishes registration and status; the archive and registry support file checks; independent evidence concerns the issuer and object."></p>

These are separate results. Without the files, the registry can still be read, but file integrity is unconfirmed. With the archive alone, check internal consistency; registration and current status require authenticated chain evidence.

ODP follows [ICOM Object ID](https://icom.museum/en/resources/standards-guidelines/objectid/) principles for describing physical objects. The card and hashes stay fixed. Only the original issuer can revoke once before print finalization, within 72 hours for C or 24 hours for B/P/M. After the window or finalization, corrections use a new passport and a separate explanation.

The deployed v0.7 core has no administrator, proxy or global pause. Nine satellites have separate state and operation-specific permissions; they cannot write to the core. Independent implementations can read the public registry directly. Long-term verification depends on preserving the original files and access to the original chain; no specific lifetime is guaranteed.

<p align="center"><img src="docs/assets/architecture-en.svg" width="580" alt="A client accesses the core and nine satellites; satellites read the pinned core."></p>

Satellites: editions, statement journal, institutional statements, concerns, author attestation, relations, hosting, directory and document anchoring.

## Project status

| Version | Status |
| --- | --- |
| [v0.7](docs/releases/v0.7.md) | Live on Polygon mainnet since 25 September 2026; alpha, pending independent audit |
| [v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) | Pre-release documentation and tooling for the same registry |
| [v0.8](https://github.com/object-digital-passport/specifications/releases/tag/v0.8) | Proposal preview, not deployed |
| v1.0 | Stable release criteria remain open |

[Deployment manifest](chain/generations.json) · [Verified v0.7 core](https://polygonscan.com/address/0x3281492981DCD492cc2F7c17398134e1D3B5CA1F#code) · [Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 readiness](https://github.com/object-digital-passport/specifications/issues/202)

NFC hardware verification is research, not a shipped v0.7 feature. The private `.odpseal` is an experimental proposal without validated hardware results; a symmetric key holder can emulate a tag response. Research is ongoing in [Playground](https://github.com/object-digital-passport/playground/tree/main/scenarios/private-nfc).

## Build and read the standard

```bash
cd chain && npm ci && npx hardhat clean && npm run check
```

| Resource | Content |
| --- | --- |
| [SPEC.md](SPEC.md) | Normative protocol, verification, roles and security boundaries |
| [chain/](chain/) | Solidity contracts, ABIs and tests |
| [schema/](schema/) | JSON schemas, examples and conformance vectors |
| [Security model](docs/SECURITY.md) | Threats and limitations; [report a vulnerability privately](https://github.com/object-digital-passport/specifications/security/advisories/new) |
| [Documentation](docs/README.md) | Guides, release history and repository layout |

The [reference web app](https://github.com/object-digital-passport/object-digital-passport.github.io) is separate. See the [organization profile](https://github.com/object-digital-passport) for other implementations and research.

## Contribute

ODP was started by Andrei Chernikov, an artist and archivist without a formal programming background. The initial implementation uses AI-assisted development; independent engineering and security review are especially welcome.

- [Find a first issue](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22).
- [Discuss a proposal](https://github.com/object-digital-passport/specifications/discussions) or explore [NFC research](https://github.com/object-digital-passport/specifications/issues/119).
- Read the [contribution guide](docs/CONTRIBUTING.md) before opening a pull request.

Developers, security researchers, hardware engineers, designers, translators, artists and institutions are welcome. No organization membership is required.

[MIT license](LICENSE)
