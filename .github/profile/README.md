<p align="center">
  <img src="https://raw.githubusercontent.com/object-digital-passport/design-kit/a72e506b0c89c1cbc6474db59439c172b122c91d/brand/odp-mark-black.png" alt="Object Digital Passport logo" width="160">
</p>

<h2 align="center">Object Digital Passport</h2>

<p align="center">An open standard for verifiable records about physical and digital objects.</p>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-24292f?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7"><img src="https://img.shields.io/badge/Protocol-v0.7-0969da?style=flat-square" alt="Protocol: v0.7"></a>
  <a href="https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1"><img src="https://img.shields.io/badge/Release-v0.7.1-6746a0?style=flat-square" alt="Release: v0.7.1"></a>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json"><img src="https://img.shields.io/badge/Network-Polygon%20Mainnet-8247e5?style=flat-square" alt="Network: Polygon Mainnet"></a>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/SPEC.md"><img src="https://img.shields.io/badge/Standard-Open-555555?style=flat-square" alt="Standard: Open"></a>
</p>

<p align="center">
  <strong>🇬🇧 English</strong> &nbsp;·&nbsp;
  <a href="https://github.com/object-digital-passport/specifications/blob/main/.github/profile/README.ru.md">🇷🇺 Русский</a><br>
  <a href="https://github.com/object-digital-passport/specifications/blob/main/docs/add-language.md"><strong>＋ Want to add a language?</strong></a>
</p>

## Why we are building ODP

<table width="100%">
<tbody>
<tr>
<td width="100%" valign="top">
<p>I was struck by the fact that there is apparently a problem with authenticating the works of… Leonardo da Vinci! The experts whose assessments carry legal weight are passing away, and no new experts are taking their place…</p>
<p>This is a system we need to rethink. For example, as an artist, I create paintings: how can someone prove in 100 years that I was the one who created them, rather than someone else passing off a counterfeit as the original?</p>
<p>Even outside art, think of more everyday things where we need to know whether we are looking at the genuine article — limited-edition collections, sneakers, blind boxes — whatever it may be. I've had countless experiences where there was even a security sticker, but as soon as you try (the key word) to verify authenticity, you find that the website is down, the domain is for sale, or the link simply leads nowhere. And this is official merchandise!</p>
<p>Object Digital Passport (ODP) is a decentralized standard under the MIT license that allows you to create a blockchain record about any object for just a few cents, with free verification. It sounds simple, but under the hood there are many nuances designed to address the needs of everyone involved: artists, brands, services, institutions, consumers, and so on.</p>
<p align="right"><strong>— Andrei Chernikov, founder of ODP</strong></p>
</td>
</tr>
</tbody>
</table>

---

## What problems are we addressing?

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="32%" align="left">Problem</th><th width="68%" align="left">ODP's approach</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>A service shuts down</strong></td><td>The record is stored on the Polygon blockchain, independent of the service or ODP team</td></tr>
    <tr><td><strong>Data can be changed unnoticed</strong></td><td>Registered descriptions are bound to immutable cryptographic fingerprints</td></tr>
    <tr><td><strong>Information is locked to a platform</strong></td><td>An open specification, independent applications and portable data</td></tr>
    <tr><td><strong>Materials are lost during handover</strong></td><td>Self-managed storage and replaceable online locations</td></tr>
    <tr><td><strong>Registration and checking can be expensive</strong></td><td>No ODP fee; the network charges for processing writes, while reading requires no transaction</td></tr>
    <tr><td><strong>Supplied claims are difficult to assess</strong></td><td>Independent data checks and separate supporting statements</td></tr>
  </tbody>
</table>
</div>


---

## What is a digital passport?

It is a record about an object with its own identifier, through which a reader can find the registered description and compare supplied materials with it.

Explore four ways ODP could be used, from creating an object to checking it years later. Expand the scenario that interests you.

<details>
<summary>🟪 <strong>01 · You are an artist. From the studio to a future archive.</strong></summary>

<br>

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/journey-1-en.svg" width="874" alt="Create → Register → Archive and label → Handover → Check years later"></p>

You have finished a painting and want its documentation to survive a sale or handover.

1. **Create.** Register a creator profile (C) once. Describe the work: title, creation date, materials, dimensions, photographs and distinguishing features. For a digital work, preserve the original file.

2. **Register.** Issue a passport. The public registry records the card, registration date, your profile and digital fingerprints of the materials. Polygon charges a network fee to process and record the operation — a feature of the blockchain, not a fee paid to ODP.

3. **Prepare the handover.** Keep the complete `.odpass` archive and a backup. Optionally publish the description and permitted materials online. If you want to attach a label with a QR code and passport number, check the information again. During the first 72 hours the creator can revoke a passport if an error is discovered. To prevent a printed label from pointing to a passport the creator can still revoke, the app asks for separate confirmation that it is ready to print. Once that operation is confirmed on the blockchain, revocation is no longer possible and the final label can be saved for printing.

4. **Sell or hand over.** Give the archive to the buyer, gallery or museum with the work. The recipient opens the card by ID or QR, compares available materials and examines the work against the description. Reading requires no wallet. Additional physical marking can use the protection layers described below.

5. **Years later.** A new holder or researcher can find the same record directly on the blockchain, independently of whether your website still exists. Preserved materials can be checked against registered hashes; later expert statements can be added separately.

**What ODP adds:** a verifiable starting point for the documentation of the work. The record establishes which profile registered the information and when, not authorship or physical authenticity by itself.

</details>

---

<details>
<summary>🟦 <strong>02 · You are a brand. From a limited production run to the buyer.</strong></summary>

<br>

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/journey-2-en.svg" width="874" alt="Prepare edition → Register one passport → Label units → Purchase and activate → Resale"></p>

You are releasing 500 pairs of collectible sneakers and want the information about the edition to survive your website.

1. **Prepare.** Register a brand profile (B), document the run, materials and distinguishing features. Before issuance, prepare individual unit keys and preserve secrets separately from the public archive.

2. **Register the edition.** Issue one edition passport and open the edition with a fixed unit count. The v0.7 mechanism supports up to 1,048,576 units per run, without minting a passport for every unit.

3. **Label.** Check the registered and opened edition, then confirm readiness for printing to prevent later passport revocation. After the operation is confirmed on the blockchain, save the labels and mark the packaging. The outer label carries the ID and unit index, with a separate code under a tamper-evident covering. Publish permitted materials and arrange archive handover.

4. **Purchase.** A buyer checks edition information and unit index before purchase. After purchase, they may reveal the code and initiate a one-time activation in a compatible client; recording activation requires a transaction.

5. **After sale.** A subsequent buyer can read the registered information and, where available, activation time. If the brand changes websites, published material locations can be updated without changing hashes. A further production run needs a new passport and key set.

**What ODP adds:** one verifiable edition record and separate evidence of first access to a unit key.

</details>

---

<details>
<summary>🟨 <strong>03 · You are a museum. From accession to collection research.</strong></summary>

<br>

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/journey-3-en.svg" width="874" alt="Accession → Check and archive → Statement or concern → Manage collection → Handover"></p>

A museum receives a work with an artist's passport or without one.

1. **Accession.** If a passport exists, find it by ID, compare the archive and photographs against the registry, examine the object against the description and independently establish issuer identity. If none exists, the museum may register its own description under a museum profile (M).

2. **Document.** Preserve incoming originals and the archive, and record condition and examination results in the museum's collection system.

3. **Add independent evidence.** Where justified, the museum can register a separate statement about an existing passport. If examination identifies signs of counterfeiting or mismatch, the museum can publish an evidence-backed Concern with a document hash and optional link. The original card remains unchanged; a concern is shown separately and is not an automatic counterfeit verdict.

4. **Manage the collection.** Preserve materials on chosen hosting and in the museum's own archive; use the ID alongside the accession number. Publish separate statements for new research; earlier statements can be withdrawn while their history remains.

5. **Handover or migration.** When transferring an object or changing catalogue software, preserve the original ID and hand over verifiable materials. Another museum can read the same record without access to the first museum's internal database.

**What ODP adds:** a way to bring independent statements from different participants together around one record, without replacing collection catalogues, expertise or legal documents.

</details>

---

<details>
<summary>🟩 <strong>04 · You are a consumer. From choosing an object to resale.</strong></summary>

<br>

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/journey-4-en.svg" width="874" alt="Find passport → Check details → Compare object → Purchase decision → Keep records"></p>

You have found a rare collectible and want to understand what you can establish before paying.

1. **Find the record.** Scan the QR in a compatible ODP client or enter the readable ID. Reading requires no registration, wallet or signature.

2. **Read the details.** Review the card, registration date, issuer profile and status. Compare the full profile ID with the ID the brand or creator publishes through independently trusted channels.

3. **Compare materials.** If photographs and descriptions are published, a compatible client checks their hashes before use. Compare the pictures, dimensions, materials and features with the object; review separate expert statements when available.

4. **Decide.** For an edition, also check the unit index and activation state in a supporting client. After purchase, you can obtain the archive and, if there is a concealed code, initiate activation. A mismatch or missing evidence calls for investigation, not an automatic counterfeit verdict.

5. **Keep it for the future.** Retain the ID and archive. On resale, give them to the next buyer, who can check the record independently. Closing the seller's website does not remove the card from the blockchain.

**What ODP adds:** a way to independently inspect registered information without relying on a shop or one application. A passport does not replace examination, proof of ownership or checking the seller.

</details>

<br>

<p align="center"><a href="https://object-digital-passport.github.io/verify-07.html"><strong>Open an existing passport</strong></a> — no account or wallet required.</p>

---

## How it works

The public registry holds a short object card, registration date, issuer identifier, record status and hashes (digital fingerprints of data).

Detailed descriptions, photographs and other materials can be kept separately, on independent hosting or in a portable `.odpass` archive. The archive provides a way to preserve and hand over the full description and original materials yourself. It is not required to read the public card.

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/hash-verification-en.svg" width="550" alt="At registration, the same materials are hashed for Polygon and preserved in .odpass, completed with the receipt after confirmation. Verification compares recomputed hashes with registered commitments."></p>

Before registration, the application hashes the prepared description and files. After confirmation, it completes the `.odpass` archive with the same materials, the receipt and service files. [What is inside the archive?](https://github.com/object-digital-passport/specifications/blob/main/docs/wiki/Storage-and-Hosting.md#inside-an-odpass-archive)

**The central principle of ODP:** it does not matter whether materials come from a website or an `.odpass` archive. The application recalculates hashes of the description and available committed files and compares them with the corresponding hashes on the blockchain. A match confirms integrity of the checked data; a mismatch fails the check. Missing materials remain unchecked.

Hosting locations can change without changing the registered hashes. Applications must compare retrieved data with registry commitments and must not accept altered materials as verified. Even if every online copy of supporting materials disappears, the card and its digital fingerprints remain in blockchain history.

A passport helps establish what was registered and when. Object authenticity, ownership and the issuer's real-world identity require independent evidence.

---

## Designed for longevity

ODP is designed for objects that may outlive their creators, companies and digital services. The core record is stored on the public Polygon blockchain, not an ODP server. The deployed core is immutable: the project team cannot switch it off, delete a record or rewrite it. No mandatory subscription or passport renewal is required.

Other applications can read the same records through independent network nodes. Full materials can be kept independently and moved between hosts without changing the registered fingerprints.

[How longevity works and where its technical boundaries lie](https://github.com/object-digital-passport/specifications/blob/main/docs/wiki/Storage-and-Hosting.md#why-a-passport-does-not-depend-on-one-service).

---

## Layers of object protection

A digital passport alone does not prevent an object from being copied. ODP makes it possible to combine identification methods: the more independent characteristics a counterfeit has to reproduce, the harder it becomes to make a convincing copy.

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="32%" align="left">Layer</th><th width="68%" align="left">What it adds</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1.&nbsp;Description</strong></td><td>Photographs, materials, dimensions, distinguishing features and digital fingerprints; for a digital object, the original file hash.</td></tr>
    <tr><td><strong>2.&nbsp;Marking</strong></td><td>QR, readable ID and an optional numbered seal. They connect the object to a record and can help reveal signs of label transfer.</td></tr>
    <tr><td><strong>3.&nbsp;Concealed code</strong></td><td>A separate unit key, one-time activation and its recorded time.</td></tr>
    <tr><td><strong>4.&nbsp;NFC tag</strong></td><td>Additional tag checks using a cryptographic response and, where supported, evidence of tampering.</td></tr>
  </tbody>
</table>
</div>

These are explanatory layers, not official ODP certification classes. They can be combined; a QR can be copied, a concealed code can leak or be copied, and an NFC tag requires secure physical binding. Secure NFC verification is in development.

Hash checks establish correspondence with registered data; activation records first confirmed access to a unit key, not object authenticity or ownership. Professional and museum profiles can publish independent statements and evidence-backed concerns, supplementing verification rather than issuing an automatic verdict.

---

## ODP principles

- **Independence and openness.** Anyone can build their own application. Reading a record requires no NFT, ODP account or permission from the project team.
- **Immutability.** The v0.7 core has no privileged administrator who can rewrite or delete a registered card. Changes in status follow separate rules.
- **Portability.** Choose where to keep materials and share them independently of a particular application.
- **Affordability.** ODP charges no protocol fee and requires no subscription. Polygon charges a network fee to process and record registration; reads and local comparisons require no paid transaction. Third-party storage and network access providers may charge.
- **Verifiability.** Matching hashes show correspondence with registered data. Separate statements by authors, experts and museums can supplement a record without rewriting it.

ODP is intended to complement existing catalogues and standards, not replace them. 

---

## The project today

ODP is developed in the open. Records are already registered on Polygon mainnet, where the protocol operates with real transactions and network fees.

<p align="center"><img src="https://github.com/object-digital-passport/specifications/blob/main/docs/assets/roadmap-aligned-en.svg" width="550" alt="v0.7.1 (protocol v0.7), v0.8, possible intermediate versions, v1.0 — 2027 goal"></p>

### How releases work

[v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1) is the current documentation and tooling release (9 December 2026); the deployed protocol remains v0.7.

Before the stable release, we develop the protocol through generations. Additional intermediate versions may follow v0.8, depending on results and feedback. Changes to core rules require a new contract; profiles and passports of the new generation are registered anew, while historical records remain in their original registry. Documentation and application updates, such as v0.7.1, do not require a new core contract.

Testing begins in an isolated environment. Deploying a prepared generation to mainnet allows us to evaluate real-world operation, but does not replace testing or independent security review.

**Our goal is a stable release in 2027.** The v1.0 core is intended as a long-term foundation that does not require routine replacement as applications and extensions evolve. Deployed cores are already immutable; stability means ending routine generation changes, not modifying previously deployed contracts.

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/releases">Release history</a> ·
  <a href="https://github.com/object-digital-passport/specifications/issues/181">Roadmap</a> ·
  <a href="https://github.com/object-digital-passport/specifications/issues/202">Stable release criteria</a>
</p>

---

## Help shape the standard

> [!IMPORTANT]
> We welcome any help at all. Whether you are a developer, researcher, artist, designer, part of an organization, or someone discovering ODP for the first time, your perspective matters. Even if you simply read the documentation and found something confusing, your feedback is valuable.
>
> We are especially interested in collaborating with projects working on digital passports, object identification and preservation of object information.

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="32%" align="left">Area</th><th width="68%" align="left">First step</th></tr>
  </thead>
  <tbody>
    <tr><td>Anyone</td><td><a href="https://github.com/object-digital-passport/specifications/discussions">Share feedback, a question or an idea</a></td></tr>
    <tr><td>Development and interoperability</td><td><a href="https://github.com/object-digital-passport/specifications/tree/main/schema/vectors">Check an app against reference examples</a></td></tr>
    <tr><td>Security and physical labels</td><td><a href="https://github.com/object-digital-passport/research">Explore research questions</a></td></tr>
    <tr><td>Art, archives and design</td><td><a href="https://github.com/object-digital-passport/playground">Explore pilot scenarios</a></td></tr>
  </tbody>
</table>
</div>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/discussions">Discuss a proposal</a> ·
  <a href="https://github.com/object-digital-passport/specifications/security/advisories/new">Report a vulnerability privately</a>
</p>

Not sure how you can help? Open [Issues](https://github.com/object-digital-passport/specifications/issues) or [Discussions](https://github.com/object-digital-passport/specifications/discussions) and simply write: “I want to help, but I don't know how.” We can find a suitable task together. Organization membership is not required.

---

## ODP skill for AI agents

[ODP skill](https://github.com/object-digital-passport/odp-skill) is a public [Agent Skill](https://agentskills.io) that helps AI agents find their way around the ODP specification: what is normative, where things live, how generations differ, and how to cite and verify.

It is a navigation aid only and copies no specification text. If the skill disagrees with the approved specification on the `main` branch of the [specifications repository](https://github.com/object-digital-passport/specifications), the specification wins.

To install it, copy `skills/odp-skill/` from the repository into your agent's skills directory, such as `.claude/skills/` or `~/.claude/skills/`, or use an Agent Skills installer that accepts a GitHub repository. Licensed under MIT.

---

## Repositories

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="32%" align="left">Repository</th><th width="68%" align="left">Purpose</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://github.com/object-digital-passport/specifications">Specifications</a></td><td>Standard, contracts and reference examples for testing applications</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/object-digital-passport.github.io">Web App</a></td><td>Browser client</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/playground">Playground</a></td><td>Experiments and pilots</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/research">Research</a></td><td>Research and interoperability</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/design-kit">Design Kit</a></td><td>Visual identity</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/swift-core">Swift Core</a></td><td>Swift library for working with the protocol</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/odp-profile-directory">Profile Directory</a></td><td>Independent directory format</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/odp-skill">ODP skill</a></td><td>Agent Skill: navigation aid to the specification for AI agents</td></tr>
  </tbody>
</table>
</div>

---

<h3 align="center">Open under the MIT license</h3>

<table width="100%">
<tbody>
<tr><td width="32%"><strong>Permissions</strong></td><td width="68%">Use, copy, modify and distribute the standard and contracts, including commercially.</td></tr>
<tr><td><strong>Conditions</strong></td><td>Retain copyright and permission notices in copies and substantial portions.</td></tr>
<tr><td><strong>Limitations</strong></td><td>No warranty; authors' liability is limited under the license terms.</td></tr>
</tbody>
</table>

<p align="center"><a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE">Full license text</a></p>
