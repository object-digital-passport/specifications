# Roles and terms (pointers)

The definitions live in SPEC §1.1 (Terminology) and the sections named below. This page only orients you; it does not replace them. For plain-language wording see `docs/wiki/Glossary.md` and `docs/GLOSSARY.md` (informative).

## Actors

| Role | Where defined | Notes |
|---|---|---|
| Issuer / creator | SPEC §3, §8 | A wallet registered once as a profile. Profile type is self-selected, not accreditation. |
| Profile types `C`, `B`, `P`, `M` | SPEC §3 (table) | Individual creator, brand/company, expert/certification body, museum/collection. Contract-enforced differences are listed in that table; only `B` issues editions. |
| Institutional profile (`P`, `M`) | SPEC §4, §13 | Makes institutional statements and concerns. A statement is not proof of authenticity. |
| Author (attestation) | SPEC §13 "Author and wallet attestations" | Separate attestation role; no mint delegation. |
| Relayer | SPEC §1.1, §19 | Submits someone else's signed activation; gains no rights over the unit. |
| Client application / verifier | SPEC §11, §22 | Software that prepares, issues, reads or verifies. Its obligations are in §22 and are not proof of what a given client does. |
| Holder of an object | SPEC §1, §20 | The protocol does not establish ownership or possession. |

## Core terms (all in SPEC §1.1 unless noted)

Passport ID (§2) · Profile ID (§3) · Registration · Mint (§8) · Generation (§7) · Passport · `passport.json` (§9, §10) · `.odpass` (§15) · Verification (§11) · Revocation window and Print finalization (§8) · Edition passport, Unit, Unit key, Activation (§20) · Gas.

## Contracts

The registry ("core", `ObjectDigitalPassport`) and its satellites (editions, author attestation, concerns, hosting, profile directory, relations, institutional proofs, wallet document anchor, statement journal). Names, roles and addresses for the approved generation are in `chain/generations.json` and SPEC §7; the satellite requirements are in SPEC §13; the Solidity is in `chain/contracts/`.

## Hash fields

`dataHash`, `anchorsHash`, `imageHash`, `previewHash` and related commitments: byte-level definitions are in SPEC §8 and §10, schemas in `schema/`, worked values in `schema/vectors/`. Do not recompute from memory; use the vectors or `chain/tools/`.
