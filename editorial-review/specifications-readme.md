<p align="center"><img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" width="160" alt="ODP"></p>

<h2 align="center">Object Digital Passport — Specification</h2>

<p align="center">Open rules for creating, registering and checking digital object passports.</p>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-24292f?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7"><img src="https://img.shields.io/badge/Protocol-v0.7-0969da?style=flat-square" alt="Protocol: v0.7"></a>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json"><img src="https://img.shields.io/badge/Network-Polygon%20Mainnet-8247e5?style=flat-square" alt="Network: Polygon Mainnet"></a>
</p>

<p align="center"><a href="specifications-readme.md">🇬🇧 English</a> · <a href="specifications-readme.ru.md">🇷🇺 Русский</a> · <a href="add-language.md">＋ Want to add a language?</a></p>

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
<tr><td><strong>Understand ODP without technical knowledge</strong></td><td><a href="wiki/Home.md">Wiki — ODP for first-time readers (draft)</a></td></tr>
<tr><td><strong>Read an existing passport</strong></td><td><a href="https://object-digital-passport.github.io/verify-07.html">Web verifier — no wallet</a></td></tr>
<tr><td><strong>Issue a passport</strong></td><td><a href="wiki/Issue-a-Passport.md">Step-by-step guide and precautions</a></td></tr>
<tr><td><strong>Build an application</strong></td><td><a href="https://github.com/object-digital-passport/specifications/blob/main/SPEC.md">SPEC.md</a> · <a href="https://github.com/object-digital-passport/specifications/tree/main/schema/vectors">Conformance vectors</a></td></tr>
<tr><td><strong>Research or propose an improvement</strong></td><td><a href="https://github.com/object-digital-passport/research">Research</a> · <a href="https://github.com/object-digital-passport/playground">Playground</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Discussions</a></td></tr>
</tbody>
</table>

---

## From an object to a verifiable record

An artist, brand, professional or museum describes an object. At registration the registry assigns a passport ID and stores a short card, issuer information, date and digital fingerprints (hashes) of the data.

<p align="center"><img src="assets/hash-verification-en.svg" width="550" alt="Polygon stores reference hashes. The application calculates hashes of data from online storage or .odpass and compares them with the corresponding registered hashes. A match confirms the checked data's integrity; a mismatch fails the check."></p>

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

[Verification explained](wiki/How-Verification-Works.md) · [Storage and publication](wiki/Storage-and-Hosting.md)

---

**Longevity.** The registry is an immutable contract on Polygon, not an ODP-operated service. Records require no renewal and do not disappear when an app or website closes. Independent clients can use their own or third-party nodes; material hosts are replaceable. [Longevity model and its boundaries](wiki/Storage-and-Hosting.md#why-a-passport-does-not-depend-on-one-service).

## Architecture

An immutable core sits at the centre of the current generation. Nine satellite contracts add features without the ability to rewrite the original card.

<p align="center"><img src="assets/architecture-en.svg" width="550" alt="Applications access the core and nine satellites; satellites read the core."></p>

- **Independence:** no administrator, owner, proxy or global pause in the core.
- **Extensibility:** editions, statements, concerns, relations, hosting and other functions remain separate.
- **Affordability:** no ODP fee; the network charges for processing and recording writes, while reads require no transaction.
- **Interoperability:** ODP complements existing catalogues and standards rather than requiring their replacement.
- **Verifiability:** checks are separate; object authenticity and issuer identity require independent evidence.

[Core architecture and rules](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#8-immutable-on-chain-record) · [Satellite contracts](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#13-sdk-and-satellite-requirements)

---

## Current version and development

<p align="center"><img src="assets/roadmap-en.svg" width="550" alt="v0.7 now, v0.8, v1.0 — 2027 goal"></p>

v0.7 (ABI 0.7-redesign-8) is deployed on Polygon mainnet. A new generation introduces a new contract; historical records remain in their original registry. Documentation and application patches do not require a new core. The v1.0 goal is a long-term core without routine generation replacement.

> [!NOTE]
> v0.7 remains in development, pending independent contract security review. Full client conformance is not established. Secure NFC authentication is in development.

[Release history](https://github.com/object-digital-passport/specifications/releases) · [Roadmap](https://github.com/object-digital-passport/specifications/issues/181) · [v1.0 readiness](https://github.com/object-digital-passport/specifications/issues/202) · [How versions work](wiki/Versions-and-Releases.md)

---

## For developers

[AI agent source map](wiki/Agent-Guide.md) · [llms.txt](../llms.txt) · [First local test](wiki/Developer-Quick-Start.md)

1. Read the English [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md), which defines the normative rules.
2. Select the generation using the [deployment manifest](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json), not a version number alone.
3. Reproduce a [conformance vector](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors). One passing vector does not establish full client conformance.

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
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/chain">chain/</a></strong></td><td>Contracts, ABIs, tests and utilities</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/tree/main/schema">schema/</a></strong></td><td>Data schemas and conformance vectors</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/review/v07-abi8-release/README.md">ABI8 release bundle</a></strong></td><td>Approved compiler input for reproducing deployed bytecode; sourceCommit identifies the base revision and is not a substitute for the input.</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/SECURITY.md">Security model</a></strong></td><td>Trust boundaries and threats</td></tr>
<tr><td><strong><a href="https://github.com/object-digital-passport/specifications/blob/main/docs/README.md">Documentation</a></strong></td><td>Technical material and historical versions</td></tr>
</tbody>
</table>

---

## Contribute

> [!IMPORTANT]
> Independent engineering review, security auditing, research and alternative implementations are especially important to ODP. The initial implementation was AI-assisted.

<p align="center"><a href="https://github.com/object-digital-passport/specifications/issues">Open tasks</a> · <a href="https://github.com/object-digital-passport/specifications/discussions">Discussions</a> · <a href="https://github.com/object-digital-passport/specifications/blob/main/docs/CONTRIBUTING.md">Contribution guide</a> · <a href="https://github.com/object-digital-passport/specifications/security/advisories/new">Report a vulnerability privately</a></p>

<p align="center">Standard and contracts: <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE">MIT</a>. English SPEC.md is normative; translations are informative.</p>
