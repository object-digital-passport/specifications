# SPEC.md section index

Section numbers and headings of the English [`SPEC.md`](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md) on `main`. This is an index, not a summary: open the section before relying on it. The "Read when" column is a pointer for finding the section, not a statement of what it requires.

Status is a reading aid: **N** = part of the normative text unless the section marks a part as informative, **I** = informative, **N/I** = mixed (the section marks which parts). Confirm in the section.

The checker script verifies the number and heading in columns 1 and 2. If a heading changes, update the row.

| § | Heading | Status | Read when |
|---|---|---|---|
| §1 | Overview | N/I | You need the scope: what ODP does and does not establish. |
| §1.1 | Terminology | N | You need a defined term (Passport ID, Generation, Mint, Activation, …). |
| §2 | Passport ID | N | ID format, how it is assigned, what full identity is. |
| §3 | Profile ID | N | Issuer profile types, registration, direct issuance, repeat protection. |
| §4 | Institutional statements and affiliation | N | Statements by institutional profiles about passports. |
| §5 | Verification label | N | Printed labels and what they do not prove. |
| §6 | Physical seal | N/I | Seal anchors; the `nfc` anchor is informative until NFC verification ships. |
| §7 | Networks and generations | N/I | Which deployment is approved; "Superseded lines" is informative. |
| §8 | Immutable on-chain record | N | Mint entrypoints, record contents, revocation, print finalization. |
| §9 | Passport JSON | N | Document fields; pair with `schema/passport-0.7.schema.json`. |
| §10 | Hashing (normative) | N | Canonical serialization, `dataHash`, byte-exact rules. |
| §11 | Verification algorithm | N | Order and content of verification checks. |
| §12 | Locators and QR | N | `odp://` locators and QR payloads. |
| §13 | SDK and satellite requirements | N | Satellite contracts (hosting, directory, concerns, attestation, journal). |
| §14 | Versioning | N | `CONTRACT_VERSION`, document `version`, what they cannot identify. |
| §15 | `.odpass` bundle | N | Archive format, bundle verification rules, trust model and limits (§15.3). |
| §16 | Limits and external statements | N | What the protocol does not adjudicate; durable hosting (§16.1). |
| §17 | Wallet and key management | N | Issuer keys, recovery limits. |
| §18 | Interoperability | I | Relation to other standards; §18.2 `did:odp` is informative. |
| §19 | Availability and client policy | N | Offline vs live checks, RPC and hosting availability. |
| §20 | Edition keys and activation | N | Editions, unit keys, Merkle tree, activation, lifecycle. |
| §21 | Validation boundaries for v0.7 | N | Input validation limits and deployment-evidence boundary. |
| §22 | Client application requirements (normative) | N | What a client app must do (`CA-…` requirements). |

## Subsections that are frequently needed

| § | Heading | Read when |
|---|---|---|
| §15.1 | Format | Layout of an `.odpass` file. |
| §15.2 | Verification rules | Checking a bundle offline. |
| §15.3 | Trust model and limitations | What survives if services shut down; the no-fallback boundary. |
| §20.3 | Merkle tree | Edition membership proofs. |
| §20.5 | Key derivation v2 | Unit key derivation. |
| §21.1 | Reference statement validation and ABI errors | Error codes and statement validation. |
| §22.13 | Importing untrusted `.odpass` files (A9) | Handling untrusted archives. |
| §22.14 | QR payloads and external links (A10) | Link and QR handling in clients. |
| §22.16 | No overall verdict (A12) | Why results are reported per part. |

## `CA-…` identifiers

`CA-N.M` labels (for example `CA-12.1`) are client-application requirement identifiers. They are defined where §22 (and related sections) state them; search `SPEC.md` for the exact label (`grep -n "CA-12.1" SPEC.md`) rather than guessing its meaning.

## Related files that are not in `SPEC.md`

- `CHANGELOG.md`: change history; SPEC names it as part of the record.
- `docs/GLOSSARY.md`, `docs/wiki/Glossary.md`: informative term lists. SPEC §1.1 wins on conflict.
- `docs/V0.6.md`, `docs/RELEASE_v0.6.md`: historical notes on the v0.6 line.
