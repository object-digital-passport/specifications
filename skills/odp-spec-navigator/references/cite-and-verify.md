# Citing and verifying

## How to cite

- Form: `SPEC §N` or `SPEC §N.M` (add the heading if it helps: `SPEC §15.3 Trust model and limitations`). For client requirement labels use the label as written (for example `CA-12.1`) together with its section.
- Link to a stable location. Moving target: `https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#<anchor>`. For a durable reference, replace `main` with a commit SHA or tag and state it.
- Anchors follow GitHub's heading slugs: lowercase, punctuation removed, spaces to hyphens (for example `## 15. \`.odpass\` bundle` becomes `#15-odpass-bundle`). Check the rendered page; if an anchor does not jump, cite the section number and heading text instead.
- Raw text for reading or searching: `https://raw.githubusercontent.com/object-digital-passport/specifications/main/SPEC.md`.
- Files: link `blob/main/<path>` for a file and `tree/main/<path>` for a directory.
- Always say which revision you read (branch or commit) when the answer may be relied on later.

Paraphrase or quote short passages; do not paste large parts of the specification into an answer or into this skill.

## How to verify a claim

| Claim type | Do this |
|---|---|
| "The spec requires X" | Open the section; confirm the keyword (MUST/SHOULD/MAY) and the exact scope. Search with `grep -n "<term>" SPEC.md` to find other sections that qualify it. |
| "The format is X" | Check the schema in `schema/` and the vector in `schema/vectors/`; SPEC §9, §10, §15 for rules the schema cannot express. |
| "The hash/bytes are X" | Reproduce with the offline tools in `chain/tools/` (see `chain/tools/README.md`) or compare with the vectors. |
| "The contract does X" | Read the source in `chain/contracts/` and the ABI in `chain/abi/`; find tests with `git ls-files chain | grep -i test`. |
| "Generation X is deployed / approved" | `chain/generations.json`, then independent chain authentication. |
| "The app does X" | The app's code and tests at a named revision. |
| "It is planned" | Roadmap/discussions; label as proposal. |

Repository checks (from `AGENTS.md`; they are repository tests, not proof of client conformance): from `chain/`, `npm ci` then `npm run check`; from the repository root, `node docs/check-wiki.mjs` for the documentation index and links.

## When sources conflict

1. SPEC wins over guides, translations and this skill.
2. `chain/generations.json` wins over any copied address or hash.
3. If SPEC, schema, vectors or contracts disagree with each other, report the discrepancy with both locations. Do not pick one silently and do not edit vectors to match prose.
4. If you cannot resolve it, say so.

## Answer checklist

- Which generation does this apply to, and how do I know?
- Is each statement a rule, explanation, implementation, deployment fact or proposal?
- Did I read the section on `main`, or am I recalling it?
- What did I not check?
