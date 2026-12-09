# AGENTS.md — ODP Specifications

The public guides in docs/wiki are informative. The normative English SPEC and generation-specific evidence remain authoritative.

## Route the task

- Protocol semantics, fields, roles, hashing, verification: read [SPEC.md](SPEC.md), then the relevant schemas and compiled ABI.
- Generation or deployment: read [chain/generations.json](chain/generations.json) and [Approved deployment build evidence](review/v07-abi8-release/README.md); authenticate live state independently.
- Client behavior: inspect the actual client revision and tests; specification requirements alone do not prove implementation.
- Plain-language documentation: read [Wiki source map](docs/wiki/Agent-Guide.md) and [editorial rules](docs/documentation-rules.md).
- External agent discovery: read [llms.txt](llms.txt) and [catalogue](docs/wiki-catalogue.json).
- Proposals: consult the roadmap and development branch; label planned behavior separately.

## Non-negotiable boundaries

English SPEC is normative; translations and Wiki are informative. v0.7 is the deployed protocol; v0.7.1 is the documentation and tooling release. Use exact machine identifiers from the authenticated deployment manifest only where required for compatibility, never as public version names. Do not invent new public or machine-readable version identifiers without explicit maintainer approval. Do not use version byte or passport ID alone to select a registry. Do not equate integrity, activation or institutional statements with authenticity or legal ownership. Report unsupported, missing, unavailable and revoked separately. The registry is an immutable Polygon contract, not an ODP service. Distinguish project/site/RPC shutdown from loss of original chain access or file bytes. See SPEC §15.3 for the no-fallback boundary; do not promise perpetual availability.

Keep approved source/build evidence, schemas, manifests and vectors unchanged during editorial work. Do not rewrite founder-approved text without approval. Never add editorial commentary, fact-check annotations, disclaimers attributed to the founder, or new first-person assertions to or alongside the signed founder text without explicit approval. Raise factual concerns privately in the review and request approval for any substantive correction before publication. Keep internal review, migration and publication notes out of reader-facing pages. Preserve factual technical limitations and user safety guidance in their appropriate documentation sections. Do not merge, deploy, sign, broadcast, publish to the live Wiki or change main without separate explicit authorization. Never request wallet secrets. Test vectors contain public test secrets only.

## Translation contributions

Use [translator guide](docs/add-language.md), [AI prompt](docs/translation-prompt.md) and [translation register](docs/TRANSLATIONS.md). Register every new locale and exact source fingerprint, preserve identifiers and author voice, keep English authoritative, and never mark human review complete on behalf of AI. Run `node --test tools/check-translations.test.mjs` and `node tools/check-translations.mjs --all` for translation changes.

## Local checks

Node.js >=22.10; run from chain/:
```bash
npm ci
npm run vectors
npm run check
```
These are repository tests, not proof of full client conformance. Do not run deployment scripts for documentation work.

From repository root run `node docs/check-wiki.mjs` to validate the documentation index, language pairs, internal links and anchors. Review actual rendered Markdown and run fresh-reader evaluations when updating documentation.

## Completion

Report files changed, source revisions, tests actually run, unverified claims and remaining publication blockers. Keep review changes separate from normative changes.
