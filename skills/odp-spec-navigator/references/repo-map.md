# Repository map

Repository: <https://github.com/object-digital-passport/specifications> (branch `main`). Paths below are relative to the repository root. Status uses the terms of [sources-and-status.md](sources-and-status.md).

| Path | What it is | Status |
|---|---|---|
| `SPEC.md` | English specification | Normative |
| `chain/contracts/` | Solidity sources the spec describes | Normative for contract behavior (SPEC header) |
| `chain/abi/` | Compiled ABIs of the contracts | Machine-readable interface |
| `chain/generations.json` | Authenticated manifest of approved generations | Authoritative for generation identity |
| `chain/deploy/` | Deployment scripts, output records, verification helpers | Evidence / tooling; do not run for documentation tasks |
| `chain/tools/` | Offline helpers (canonical JSON, hashing, bundle, edition) and their README | Tooling, not a complete verifier |
| `schema/passport-0.7.schema.json`, `schema/statement-0.7.schema.json` | JSON Schemas for the document and statement payload | Machine-readable shape |
| `schema/bundle-0.7/` | `.odpass` service-file schemas and README | Machine-readable shape |
| `schema/vectors/` | Conformance vectors (canonical bytes, hashes, edition fixtures) and README | Fixtures; secrets in them are public test values |
| `schema/examples/0.7/` | Example passport documents | Examples |
| `review/v07-abi8-release/` | Approved deployment build evidence | Evidence |
| `review/` (rest) | Audit and review working material | Historical, informative |
| `docs/wiki/` | Plain-language guides, including `Agent-Guide.md` | Informative |
| `docs/` (rest) | Design notes, ADRs, security model, release notes, glossary, contributing | Informative |
| `docs/ru/`, `README.ru.md`, `*-ru.md` | Russian translations | Informative; English wins |
| `AGENTS.md`, `llms.txt`, `docs/wiki-catalogue.json` | Project-maintained entry points for agents | Informative routing |
| `tools/` | Spec-site renderer and documentation checks | Tooling |
| `skills/odp-spec-navigator/` | This skill | Navigation aid only |

Related repositories live under <https://github.com/object-digital-passport>. Their contents are not covered by this skill; read the code and tests of the exact revision when you need client behavior.

If `docs/REPOSITORY_LAYOUT.md` differs from this table, trust that file and update this one.
