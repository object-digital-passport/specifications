---
name: odp-spec-navigator
description: Navigation aid for the Object Digital Passport (ODP) specification repository. Use when a task involves ODP, an ODP passport, .odpass bundles, Passport IDs (ODP-YYYY-MM-NNNNNNNNN), Profile IDs, the ODP registry contracts, SPEC.md, chain/generations.json, ODP test vectors or schemas, or when you must decide which ODP document is normative, which generation (v0.6 legacy vs v0.7) applies, or where a rule is defined and how to cite it.
license: MIT
metadata:
  repository: https://github.com/object-digital-passport/specifications
  navigation-aid-only: "true"
---

# ODP specification navigator

This skill helps you find your way around the ODP `specifications` repository. It is **a navigation aid, not a source of truth** and it contains no specification text.

- Source of truth: the `main` branch of <https://github.com/object-digital-passport/specifications> and the specification approved there (the English `SPEC.md`).
- If this skill and the repository disagree, the repository wins. Say so and use the repository.
- Do not invent requirements. If you cannot find a rule in the sources, say "I could not find this in the specification" rather than filling the gap from general knowledge about blockchains, NFTs or digital product passports.
- Say when you are uncertain, and say what you did not check.

## Rules to follow every time

1. **Read the primary source before answering.** Open the cited `SPEC.md` section (or file) and quote or paraphrase from it. Do not answer ODP rule questions from memory or from this skill.
2. **Classify every claim** as one of: *rule* (normative text), *explanation* (informative guide), *implementation* (what a given client or contract actually does), *deployment fact* (state of a specific chain or address), or *proposal* (not yet in force). State which one you are giving. See [references/sources-and-status.md](references/sources-and-status.md).
3. **Pick the generation from trusted data, never from an identifier.** A Passport ID, a Profile ID and the on-chain version byte (`CONTRACT_VERSION`) do **not** identify a generation. `chain/generations.json` is the authoritative list of approved v0.7 generations; it binds a generation to a chain ID, registry address, runtime code hash and ABI identity. See [references/generations.md](references/generations.md).
4. **Keep verification results separate.** ODP checks yield per-part results (chain record, file hashes, issuer, physical object), not a single "genuine" verdict. A record establishes registration and data commitments, not authenticity, ownership or real-world identity (SPEC §1, §22.16).
5. **Cite precisely.** Use `SPEC §N` / `§N.M` plus a link to the line or anchor on GitHub. See [references/cite-and-verify.md](references/cite-and-verify.md).
6. **Do not request or handle secrets.** Reads and offline checks need no wallet secret or signature. Test vectors contain public test keys only; never reuse them for real data.
7. **Planned is not implemented.** Roadmap items, research notes and later versions (for example v0.8) are proposals, not current behavior.

## Where to look first (task router)

| If the question is about… | Start at | Then |
|---|---|---|
| What a rule is (fields, roles, hashing, verification, limits) | [`SPEC.md`](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md), section from [references/spec-sections.md](references/spec-sections.md) | schema and vectors for exact bytes |
| Which generation / contract addresses / ABI | [`chain/generations.json`](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json) and SPEC §7 | [references/generations.md](references/generations.md) |
| Exact data shape | [`schema/`](https://github.com/object-digital-passport/specifications/tree/main/schema) | SPEC §9, §15 |
| Exact bytes / hashes | [`schema/vectors/`](https://github.com/object-digital-passport/specifications/tree/main/schema/vectors) | SPEC §10, §20; `chain/tools/` |
| What a contract actually does | [`chain/contracts/`](https://github.com/object-digital-passport/specifications/tree/main/chain/contracts) and [`chain/abi/`](https://github.com/object-digital-passport/specifications/tree/main/chain/abi) | SPEC §8, §13 |
| What a client app must do | SPEC §22, and the actual client's code and tests | do not assume a client is conformant |
| Plain-language explanation | [`docs/wiki/`](https://github.com/object-digital-passport/specifications/tree/main/docs/wiki) | confirm against SPEC |
| Existing agent entry points | [`AGENTS.md`](https://github.com/object-digital-passport/specifications/blob/main/AGENTS.md), [`llms.txt`](https://github.com/object-digital-passport/specifications/blob/main/llms.txt), [`docs/wiki/Agent-Guide.md`](https://github.com/object-digital-passport/specifications/blob/main/docs/wiki/Agent-Guide.md) | these are maintained by the project; prefer them if they differ from this skill |
| Roles and terms | SPEC §1.1 | [references/roles-and-terms.md](references/roles-and-terms.md) |
| Repository layout | [references/repo-map.md](references/repo-map.md) | |

## Normative vs informative, in one paragraph

Only the English `SPEC.md` is normative, together with the contract sources in `chain/contracts/` that it describes (SPEC header). Inside `SPEC.md`, parts marked "informative" (for example "Superseded lines" in §7 and the `did:odp` convention in §18.2) are not requirements. Translations (`docs/ru/`, `README.ru.md`), the wiki (`docs/wiki/`), other `docs/` pages, `review/` material and release notes are informative or historical. Schemas, vectors and offline tools support the specification; if they appear to contradict `SPEC.md`, report the discrepancy instead of choosing silently. Details: [references/sources-and-status.md](references/sources-and-status.md).

## Generations in one paragraph

ODP versions are separate registries. The approved generation of v0.7 is listed in `chain/generations.json`. Earlier lines (v0.6 and older) are **legacy**: they are separate registries with incompatible ABIs, their records do not migrate, and a v0.7 client does not report them as verified v0.7 passports (SPEC §7, "Superseded lines"). The same-looking `ODP-…` Passport ID can exist in more than one registry; full identity is `(chainId, registryAddress, passportId)` (SPEC §2). Never choose a registry from the ID shape or the version byte. When the generation is unknown, say it is unknown.

## How to verify a claim you are about to make

1. Find the section via [references/spec-sections.md](references/spec-sections.md).
2. Open the section on `main` and confirm the wording, including "MUST", "SHOULD" and "MAY".
3. For exact encodings, find the matching vector in `schema/vectors/` or the schema in `schema/`.
4. For deployment claims, read `chain/generations.json` and authenticate live state independently (chain, address, runtime code hash); the repository file alone does not prove current on-chain state.
5. For client claims, read that client's code and tests. A rule in SPEC §22 does not prove a client follows it.
6. Report what you checked and what you did not.

More: [references/cite-and-verify.md](references/cite-and-verify.md).

## Keeping this skill current

The skill stores section numbers, headings and file paths, not spec text, so it only goes stale when `SPEC.md` is renumbered or files move. After such a change, run from the repository root:

```bash
node skills/odp-spec-navigator/scripts/check-links.mjs
```

It checks that every `SPEC §N` heading listed in [references/spec-sections.md](references/spec-sections.md) still exists with the same title and that every repository path mentioned in the skill still exists. Fix any reported line, re-run, and keep the skill free of copied spec text. The script checks existence only; it does not check that the descriptions are still accurate, so re-read changed sections.
