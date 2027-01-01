<p align="center"><img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" width="160" alt="ODP"></p>

<h2 align="center">Object Digital Passport — Specification</h2>

<p align="center">Open rules for creating, registering and checking digital object passports.</p>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-24292f?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7"><img src="https://img.shields.io/badge/Protocol-v0.7-0969da?style=flat-square" alt="Protocol: v0.7"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1"><img src="https://img.shields.io/badge/Release-v0.7.1-6746a0?style=flat-square" alt="Release: v0.7.1"></a>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json"><img src="https://img.shields.io/badge/Network-Polygon%20Mainnet-8247e5?style=flat-square" alt="Network: Polygon Mainnet"></a>
  <a href="https://odp.openrepos.org/"><img src="https://img.shields.io/endpoint?url=https://openrepos.org/status/odp.openrepos.org.json&amp;style=flat-square" alt="OpenRepos"></a>
</p>

<p align="center"><strong>🇬🇧 English</strong> · <a href="README.ru.md">🇷🇺 Русский</a><br><a href="docs/add-language.md">＋ Want to add a language?</a></p>

## Why this repository exists

A digital passport needs a common set of rules even when different applications create and read it. ODP makes it possible to document an object, register information about it and independently check supplied materials. This repository defines how that should work.

We separate the standard from any particular service: developers can build their own applications, while artists, brands and museums can choose where to keep their materials.

[ODP overview](https://github.com/object-digital-passport) · [Normative specification](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

## Start with what you need

<table width="100%">
<thead>
<tr><th width="32%" align="left">Task</th><th width="68%" align="left">Where to go</th></tr>
</thead>
<tbody>
<tr><td><strong>Understand ODP without technical knowledge</strong></td><td><a href="docs/wiki/Home.md">Wiki — ODP for first-time readers</a></td></tr>
<tr><td><strong>Read an existing passport</strong></td><td><a href="https://object-digital-passport.github.io/verify-07.html">Web verifier — no wallet</a></td></tr>
<tr><td><strong>Issue a passport</strong></td><td><a href="docs/wiki/Issue-a-Passport.md">Step-by-step guide and precautions</a></td></tr>
<tr><td><strong>Build an application</strong></td><td><a href="https://github.com/object-digital-passport/specifications/blob/main/SPEC.md">SPEC.md</a> · <a href="https://github.com/object-digital-passport/specifications/tree/main/schema/vectors">Reference examples for testing apps</a></td></tr>
<tr><td><strong>Research or propose an improvement</strong></td><td><a href="https://github.com/object-digital-passport/research">Research</a> · <a href="https://github.com/object-digital-passport/playground">Playground</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Discussions</a></td></tr>
</tbody>
</table>

---

## From an object to a verifiable record

An artist, brand, professional or museum describes an object. At registration the registry assigns a passport ID and stores a short card, issuer information, date and digital fingerprints (hashes) of the data.

<p align="center"><img src="docs/assets/hash-verification-en.svg" width="550" alt="At registration, the same materials are hashed for Polygon and preserved in .odpass, completed with the receipt after confirmation. Verification compares recomputed hashes with registered commitments."></p>

Before registration, the application hashes the prepared description and files. After confirmation, it completes the `.odpass` archive with the same materials, the receipt and service files. [What is inside the archive?](docs/wiki/Storage-and-Hosting.md#inside-an-odpass-archive)

**The central principle of ODP:** it does not matter whether materials come from a website or an `.odpass` archive. The application recalculates hashes of the description and available committed files and compares them with the corresponding hashes on the blockchain. A match confirms integrity of the checked data; a mismatch fails the check. Missing materials remain unchecked.

<table width="100%">
<thead>
<tr><th width="32%" align="left">Where data reside</th><th width="68%" align="left">What this provides</th></tr>
</thead>
<tbody>
<tr><td><strong>Public registry</strong></td><td>Card, status, hashes and registration information are readable without an archive.</td></tr>
<tr><td><strong>.odpass archive</strong></td><td>Full description, original files and receipt for independent storage and handover.</td></tr>
<tr><td><strong>Independent hosting</strong></td><td>Optional publication of materials. Locations can change without changing registered hashes.</td></tr>
</tbody>
</table>

Hosting is a retrieval route, not a source of trust. A conforming client checks retrieved materials against the registry and does not present mismatching data as verified. Offline checks establish internal consistency, not registration or current status.

[Verification explained](docs/wiki/How-Verification-Works.md) · [Storage and publication](docs/wiki/Storage-and-Hosting.md)

---

**Longevity.** The registry is an immutable contract on Polygon, not an ODP-operated service. Records require no renewal and do not disappear when an app or website closes. Independent clients can use their own or third-party nodes; material hosts are replaceable. [Longevity model and its boundaries](docs/wiki/Storage-and-Hosting.md#why-a-passport-does-not-depend-on-one-service).

## Architecture

An immutable core sits at the centre of the current generation. Nine satellite contracts add features without the ability to rewrite the original card.

<p align="center"><img src="docs/assets/architecture-en.svg" width="550" alt="Applications access the core and nine satellites; satellites read the core."></p>

<table width="100%">
<thead>
<tr><th width="36%" align="left">Contract</th><th width="64%" align="left">Function</th></tr>
</thead>
<tbody>
<tr><td><strong>Editions</strong></td><td>Editions, individual units and their activation.</td></tr>
<tr><td><strong>Author Attestation</strong></td><td>Signed authorship attestation.</td></tr>
<tr><td><strong>Concerns</strong></td><td>Concerns and reports of discrepancies from professionals and museums.</td></tr>
<tr><td><strong>Hosting</strong></td><td>Publication and updating of material storage locations.</td></tr>
<tr><td><strong>Profile Directory</strong></td><td>Association of domain names with profiles.</td></tr>
<tr><td><strong>Relations</strong></td><td>Relationships between profiles and organizations.</td></tr>
<tr><td><strong>Institutional Proofs</strong></td><td>Statements from professionals and museums.</td></tr>
<tr><td><strong>Document Anchor</strong></td><td>Registration of digital fingerprints of individual documents.</td></tr>
<tr><td><strong>Statement Journal</strong></td><td>Additional statements, clarifications and their revision history.</td></tr>
</tbody>
</table>

All nine contracts extend ODP without modifying the original records in the core.

- **Independence:** no administrator, owner, proxy or global pause in the core.
- **Extensibility:** editions, statements, concerns, relations, hosting and other functions remain separate.
- **Affordability:** no ODP fee; the network charges for processing and recording writes, while reads require no transaction.
- **Interoperability:** ODP complements existing catalogues and standards rather than requiring their replacement.
- **Verifiability:** checks are separate; object authenticity and issuer identity require independent evidence.

[Core architecture and rules](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#8-immutable-on-chain-record) · [Satellite contracts](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#13-sdk-and-satellite-requirements)

---

## Current version and development

<p align="center"><img src="docs/assets/roadmap-aligned-en.svg" width="550" alt="v0.7.1 (protocol v0.7), v0.8, possible intermediate versions, v1.0 — 2027 goal"></p>

[v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) is the current documentation and tooling release (9 December 2026); the deployed protocol remains v0.7. v0.7 is deployed on Polygon mainnet. Additional intermediate versions may follow v0.8. A new generation introduces a new contract; historical records remain in their original registry. Documentation and application patches do not require a new core. The v1.0 goal is a long-term core without routine generation replacement.

> [!NOTE]
> The project is in active development. Plans, features of future versions and priorities may change in response to feedback.

[Release history](https://github.com/object-digital-passport/specifications/releases) · [Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 readiness](https://github.com/object-digital-passport/specifications/issues/202) · [How versions work](docs/wiki/Versions-and-Releases.md)

---

## For developers

[AI agent source map](docs/wiki/Agent-Guide.md) · [llms.txt](llms.txt) · [First local test](docs/wiki/Developer-Quick-Start.md) · [Agent Skill: odp-skill](https://github.com/object-digital-passport/odp-skill)

1. Read the English [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md), which defines the normative rules.
2. Select the generation using the [deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json), not a version number alone.
3. Run the [reference example checks](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors). These are ready-made data sets with known correct results, such as an object description and its expected hash. They help ensure different apps process the same data according to the same rules. One passing test does not establish full conformance.

```bash
cd chain
npm ci
npx hardhat clean
npm run check
```

<table width="100%">
<thead>
<tr><th width="32%" align="left">Resource</th><th width="68%" align="left">Purpose</th></tr>
</thead>
<tbody>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/chain">chain/</a></strong></td><td>Contracts, interfaces, tests and utilities</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/schema">schema/</a></strong></td><td>Data schemas and reference examples</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/review/v07-abi8-release/README.md">Deployment build evidence</a></strong></td><td>Approved compiler input for reproducing deployed bytecode; sourceCommit identifies the base revision and is not a substitute for the input.</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/SECURITY.md">Security model</a></strong></td><td>Trust boundaries and threats</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/README.md">Documentation</a></strong></td><td>Technical material and historical versions</td></tr>
</tbody>
</table>

---

## Contribute

> [!IMPORTANT]
> We welcome any help at all. Whether you are a developer, researcher, artist, designer, part of an organization, or someone discovering ODP for the first time, your perspective matters. Even if you simply read the documentation and found something confusing, your feedback is valuable.
>
> Independent engineering review, security auditing and alternative implementations are also important. The initial implementation was AI-assisted.

Not sure how you can help? Open [Issues](https://github.com/object-digital-passport/specifications/issues) or [Discussions](https://github.com/object-digital-passport/specifications/discussions) and simply write: “I want to help, but I don't know how.” We can find a suitable task together. Organization membership is not required.

<p align="center"><a href="https://github.com/object-digital-passport/specifications/issues">Open tasks</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Discussions</a> · <a href="https://github.com/object-digital-passport/specifications/blob/main/docs/CONTRIBUTING.md">Contribution guide</a> · <a href="https://github.com/object-digital-passport/specifications/security/advisories/new">Report a vulnerability privately</a></p>

<p align="center">Standard and contracts: <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE">MIT</a>. English SPEC.md is normative; translations are informative.</p>
