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
  <a href="add-language.md"><strong>＋ Want to add a language?</strong></a>
</p>

## Why we are building ODP

<table width="100%">
  <tbody>
    <tr>
      <td width="900" valign="top">
        <p><strong>From the founder</strong></p>
        <p>I was struck by a problem I came across concerning the examination of works by none other than Leonardo da Vinci: what happens when the experts whose opinions carry legal weight pass away, and new experts are not there to take their place?</p>

        <p>This is a system we need to rethink. I make artworks myself. How, a hundred years from now, will someone be able to establish that I made them, rather than someone passing off a counterfeit as the original?</p>

        <p>Even outside art, think of everyday objects where we want to know whether we are looking at an original: limited collections, sneakers, blind boxes, whatever the product may be. I have lost count of the times when there was a security sticker, but when I actually tried to check authenticity, the website was down, the domain was for sale, or the link went nowhere. And this was official merchandise!</p>

        <p>Object Digital Passport (ODP) is a decentralized, MIT-licensed standard designed to make it possible to register a record about an object on a blockchain for a matter of cents, with no protocol fee for checking it. It sounds simple, but underneath are many details intended to address the needs of artists, brands, services, cultural institutions, consumers and others.</p>

        <p align="right"><strong>— Andrei Chernikov, founder of ODP</strong></p>
      </td>
    </tr>
  </tbody>
</table>

<!-- Translation of the founder's Russian introduction. Before publication: fact-check the Leonardo example and substantiate the cost example with a dated transaction. -->

---

## What problems are we addressing?

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="300" align="left">Problem</th><th width="600" align="left">ODP's approach</th></tr>
  </thead>
  <tbody>
    <tr><td>A service shuts down</td><td>The public record does not require the ODP team to remain operational</td></tr>
    <tr><td>Data can be changed unnoticed</td><td>Registered descriptions are bound to immutable cryptographic fingerprints</td></tr>
    <tr><td>Information is locked to a platform</td><td>An open specification, independent applications and portable data</td></tr>
    <tr><td>Materials are lost during handover</td><td>Self-managed storage and replaceable online locations</td></tr>
    <tr><td>Registration and checking can be expensive</td><td>No protocol fee; reading requires no transaction</td></tr>
    <tr><td>Supplied claims are difficult to assess</td><td>Independent data checks and separate supporting statements</td></tr>
  </tbody>
</table>
</div>


---

## What is a digital passport?

It is a record about an object with its own identifier, through which a reader can find the registered description and compare supplied materials with it.

Explore four ways ODP could be used, from creating an object to checking it years later. Expand the scenario that interests you.

<details>
<summary><img src="https://img.shields.io/badge/01-8250DF?style=flat-square" alt="1" align="middle"> &nbsp; <strong>You are an artist. From the studio to a future archive.</strong></summary>

```mermaid
flowchart LR
    A["Create"]
    B["Register"]
    C["Archive and label"]
    D["Handover"]
    E["Check years later"]
    A --> B --> C --> D --> E
    classDef journey fill:#F3E8FF,stroke:#8250DF,color:#482080,stroke-width:1.5px;
    class A,B,C,D,E journey;
```

You have finished a painting and want its documentation to survive a sale or handover.

1. **Create.** Register a creator profile (C) once. Describe the work: title, creation date, materials, dimensions, photographs and distinguishing features. For a digital work, preserve the original file.

2. **Register.** Issue a passport. The public registry records the card, registration date, your profile and digital fingerprints of the materials. You pay the network fee, not an ODP fee.

3. **Prepare the handover.** Keep the complete `.odpass` archive and a backup. Optionally publish the description and permitted materials online. If a label is needed, first check the registered record and confirm readiness for printing. Confirmed print finalization permanently closes revocation; the final QR label with a readable ID can then be exported.

4. **Sell or hand over.** Give the archive to the buyer, gallery or museum with the work. The recipient opens the card by ID or QR, compares available materials and examines the work against the description. Reading requires no wallet. Additional physical marking can use the protection layers described below.

5. **Years later.** A new holder or researcher can find the same record even if your website closes, provided the original registry is accessible. Preserved materials can be checked against registered hashes; later expert statements can be added separately.

**What ODP adds:** a verifiable starting point for the documentation of the work. The record establishes which profile registered the information and when, not authorship or physical authenticity by itself.

</details>

---

<details>
<summary><img src="https://img.shields.io/badge/02-0969DA?style=flat-square" alt="2" align="middle"> &nbsp; <strong>You are a brand. From a limited production run to the buyer.</strong></summary>

```mermaid
flowchart LR
    A["Prepare edition"]
    B["Register one passport"]
    C["Label units"]
    D["Purchase and activate"]
    E["Resale"]
    A --> B --> C --> D --> E
    classDef journey fill:#E7F1FF,stroke:#0969DA,color:#164B87,stroke-width:1.5px;
    class A,B,C,D,E journey;
```

You are releasing 500 pairs of collectible sneakers and want the information about the edition to survive your website.

1. **Prepare.** Register a brand profile (B), document the run, materials and distinguishing features. Before issuance, prepare individual unit keys and preserve secrets separately from the public archive.

2. **Register the edition.** Issue one edition passport and open the edition with a fixed unit count. The v0.7 mechanism supports up to 1,048,576 units per run, without minting a passport for every unit.

3. **Label.** After confirmed minting, edition opening, commitment checks and print finalization, label the packaging. The outer label carries the ID and unit index, with a separate code under a tamper-evident covering. Publish permitted materials and arrange archive handover.

4. **Purchase.** A buyer checks edition information and unit index before purchase. After purchase, they may reveal the code and initiate a one-time activation in a compatible client; recording activation requires a transaction.

5. **After sale.** A subsequent buyer can read the registered information and, where available, activation time. If the brand changes websites, published material locations can be updated without changing hashes. A further production run needs a new passport and key set.

**What ODP adds:** one verifiable edition record and separate evidence of first access to a unit key.

</details>

---

<details>
<summary><img src="https://img.shields.io/badge/03-9A6700?style=flat-square" alt="3" align="middle"> &nbsp; <strong>You are a museum. From accession to collection research.</strong></summary>

```mermaid
flowchart LR
    A["Accession"]
    B["Check and archive"]
    C["Statement or concern"]
    D["Manage collection"]
    E["Handover"]
    A --> B --> C --> D --> E
    classDef journey fill:#FFF3D6,stroke:#9A6700,color:#6D4800,stroke-width:1.5px;
    class A,B,C,D,E journey;
```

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
<summary><img src="https://img.shields.io/badge/04-1A7F37?style=flat-square" alt="4" align="middle"> &nbsp; <strong>You are a consumer. From choosing an object to resale.</strong></summary>

```mermaid
flowchart LR
    A["Find passport"]
    B["Check details"]
    C["Compare object"]
    D["Purchase decision"]
    E["Keep records"]
    A --> B --> C --> D --> E
    classDef journey fill:#E7F6EB,stroke:#1A7F37,color:#15572B,stroke-width:1.5px;
    class A,B,C,D,E journey;
```

You have found a rare collectible and want to understand what you can establish before paying.

1. **Find the record.** Scan the QR in a compatible ODP client or enter the readable ID. Reading requires no registration, wallet or signature.

2. **Read the details.** Review the card, registration date, issuer profile and status. Compare the full profile ID with the ID the brand or creator publishes through independently trusted channels.

3. **Compare materials.** If photographs and descriptions are published, a compatible client checks their hashes before use. Compare the pictures, dimensions, materials and features with the object; review separate expert statements when available.

4. **Decide.** For an edition, also check the unit index and activation state in a supporting client. After purchase, you can obtain the archive and, if there is a concealed code, initiate activation. A mismatch or missing evidence calls for investigation, not an automatic counterfeit verdict.

5. **Keep it for the future.** Retain the ID and archive. On resale, give them to the next buyer, who can check the record independently. If the seller's website closes, the card remains accessible as long as the original registry is available.

**What ODP adds:** a way to independently inspect registered information without relying on a shop or one application. A passport does not replace examination, proof of ownership or checking the seller.

</details>

[**Open an existing passport**](https://object-digital-passport.github.io/verify-07.html) — no account or wallet required.

---

## How it works

The public registry holds a short object card, registration date, issuer identifier, record status and hashes (digital fingerprints of data).

Detailed descriptions, photographs and other materials can be kept separately, on independent hosting or in a portable `.odpass` archive. The archive provides a way to preserve and hand over the full description and original materials yourself. It is not required to read the public card.

```mermaid
flowchart LR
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

## Layers of object protection

A digital passport alone does not prevent an object from being copied. ODP makes it possible to combine identification methods: the more independent characteristics a counterfeit has to reproduce, the harder it becomes to make a convincing copy.

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="300" align="left">Layer</th><th width="600" align="left">What it adds</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Description and digital fingerprints</strong></td><td>Photographs, materials, dimensions and distinguishing features; for a digital object, the original file hash.</td></tr>
    <tr><td><strong>2. Physical marking</strong></td><td>QR, readable ID and an optional numbered seal. They connect the object to a record and can help reveal signs of label transfer.</td></tr>
    <tr><td><strong>3. Individual concealed edition code</strong></td><td>A separate unit key, one-time activation and its recorded time.</td></tr>
    <tr><td><strong>4. Cryptographic NFC tag — research</strong></td><td>Additional tag checks using a cryptographic response and, where supported, evidence of tampering.</td></tr>
  </tbody>
</table>
</div>

These are explanatory layers, not official ODP certification classes. They can be combined; a QR can be copied, a concealed code can leak or be copied, and an NFC tag requires secure physical binding. Secure NFC authentication (including research into NTAG 424 DNA TagTamper) is not a shipped v0.7 feature. [NFC research](https://github.com/object-digital-passport/specifications/issues/119).

Hash checks establish correspondence with registered data; activation records first confirmed access to a unit key, not object authenticity or ownership. Professional and museum profiles can publish independent statements and evidence-backed concerns, supplementing verification rather than issuing an automatic verdict.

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

ODP is developed in the open. Records are already registered on Polygon mainnet, where the protocol operates with real transactions and network fees.

<div align="center">

```mermaid
flowchart LR
    A["v0.7 · now"] --> B["v0.8"] --> C["v1.0<br/>2027 goal"]
    style A stroke-width:3px
```

</div>

### How releases work

Before the stable release, we develop the protocol through generations: v0.7, v0.8 and onward. Changes to core rules require a new contract; profiles and passports of the new generation are registered anew, while historical records remain in their original registry. Documentation and application updates, such as v0.7.1, do not require a new core contract.

Testing begins in an isolated environment. Deploying a prepared generation to mainnet allows us to evaluate real-world operation, but does not replace testing or independent security review.

**Our goal is a stable release in 2027.** The v1.0 core is intended as a long-term foundation that does not require routine replacement as applications and extensions evolve. Deployed cores are already immutable; stability means ending routine generation changes, not modifying previously deployed contracts.

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/releases">Release history</a> ·
  <a href="https://github.com/object-digital-passport/specifications/issues/181">Roadmap</a> ·
  <a href="https://github.com/object-digital-passport/specifications/issues/202">Stable release criteria</a>
</p>

---

## Help shape the standard

We welcome independent developers, researchers, artists, designers and organizations, especially projects working on digital passports, object identification and preservation of object information.

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="300" align="left">Area</th><th width="600" align="left">First step</th></tr>
  </thead>
  <tbody>
    <tr><td>Development and interoperability</td><td><a href="https://github.com/object-digital-passport/specifications/tree/main/schema/vectors">Try the conformance vectors</a></td></tr>
    <tr><td>Security and physical labels</td><td><a href="https://github.com/object-digital-passport/research">Explore research questions</a></td></tr>
    <tr><td>Art, archives and design</td><td><a href="https://github.com/object-digital-passport/playground">Explore pilot scenarios</a></td></tr>
  </tbody>
</table>
</div>

<p align="center">
  <a href="https://github.com/object-digital-passport/specifications/discussions">Discuss a proposal</a> ·
  <a href="https://github.com/object-digital-passport/specifications/security/advisories/new">Report a vulnerability privately</a>
</p>

<p align="center">Organization membership is not required.</p>

---

## Repositories

<div align="center">
<table width="100%">
  <thead>
    <tr><th width="300" align="left">Repository</th><th width="600" align="left">Purpose</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://github.com/object-digital-passport/specifications">Specifications</a></td><td>Standard, contracts and conformance vectors</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/object-digital-passport.github.io">Web App</a></td><td>Browser client</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/playground">Playground</a></td><td>Experiments and pilots</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/research">Research</a></td><td>Research and interoperability</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/design-kit">Design Kit</a></td><td>Visual identity</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/swift-core">Swift Core</a></td><td>Swift library for working with the protocol</td></tr>
    <tr><td><a href="https://github.com/object-digital-passport/odp-profile-directory">Profile Directory</a></td><td>Independent directory format</td></tr>
  </tbody>
</table>
</div>

---

<div align="center">

### Open under the MIT license

<a href="https://github.com/object-digital-passport/specifications/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f" alt="MIT License"></a>

The standard and contracts may be freely used, copied, modified and distributed, including in commercial projects. Copies or substantial portions must retain the copyright and permission notices. The license provides no warranty; the authors are not liable for damages under its terms.

[Full license text](https://github.com/object-digital-passport/specifications/blob/main/LICENSE)

</div>
