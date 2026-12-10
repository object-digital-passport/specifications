# Normative vs informative sources

Use this to decide how much weight a source carries and how to label a claim.

## Order of authority

1. **`SPEC.md` (English)**: the only normative text. It states that translations are informative and may contain mistakes. It is normative "for the sources in `chain/contracts/`".
2. **`chain/generations.json`**: authoritative for which v0.7 generations are approved and how each is identified (chain ID, registry, runtime code hash, ABI generation, satellites). SPEC §7 describes the same deployment; if the two ever differ, report the discrepancy.
3. **Contract sources and ABIs** (`chain/contracts/`, `chain/abi/`): what the deployed code does. Live on-chain state must still be authenticated separately.
4. **Schemas, vectors, offline tools** (`schema/`, `chain/tools/`): support SPEC. The vectors README says documentation must not drive vector edits; a mismatch is a finding to report, not something to silently resolve.
5. **Informative**: `docs/wiki/`, `docs/*.md`, glossary, ADRs, release notes, translations, `llms.txt`, `AGENTS.md`. Helpful for orientation. Where they disagree with SPEC, SPEC wins (the glossary says so explicitly).
6. **Historical**: `review/` material, `docs/archive/`, v0.6 and earlier release notes. Not current requirements.

## Claim labels to use in answers

| Label | Meaning | Evidence |
|---|---|---|
| Rule | Required or allowed by the specification | `SPEC §N` text on `main` |
| Explanation | A guide's reading of the rule | Wiki/docs page; confirm with SPEC |
| Implementation | What code does | The code and tests at a named revision |
| Deployment fact | State on a chain or at an address | `chain/generations.json` plus independent chain authentication |
| Proposal | Planned or researched, not in force | Roadmap, discussions, branches |

## Things that are easy to get wrong

- A standard capability is not evidence that a client implements it. Check the client.
- Offline checks establish internal consistency of the supplied bytes, not registration or current status.
- "Missing", "unavailable", "unsupported" and "revoked" are different results; do not merge them.
- ODP records establish registration and hash commitments, not authenticity, ownership or real-world identity.
- Future versions (for example v0.8) are not deployed; treat anything about them as a proposal.
- Machine-readable identifiers in the manifest (such as an ABI generation string) exist for compatibility. Do not present them as public release names, and do not invent new version identifiers.
