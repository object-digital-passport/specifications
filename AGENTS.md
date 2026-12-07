# AGENTS.md — ODP Specifications editorial review

This branch contains draft documentation. The deployed protocol, main branch and live Wiki are not changed by this review.

## Route the task

- Protocol semantics, fields, roles, hashing, verification: read [SPEC.md](SPEC.md), then the relevant schemas and compiled ABI.
- Generation or deployment: read [chain/generations.json](chain/generations.json) and [ABI8 release evidence](review/v07-abi8-release/README.md); authenticate live state independently.
- Client behavior: inspect the actual client revision and tests; specification requirements alone do not prove implementation.
- Plain-language documentation: read [Wiki source map](editorial-review/wiki/Agent-Guide.md) and [editorial rules](editorial-review/documentation-rules.md).
- External agent discovery: read [llms.txt](llms.txt) and [catalogue](editorial-review/wiki-catalogue.json).
- Proposals: consult the roadmap and development branch; label planned behavior separately.

## Non-negotiable boundaries

English SPEC is normative; translations and Wiki are informative. v0.7 ABI 0.7-redesign-8 is the review baseline. Do not use version byte or passport ID alone to select a registry. Do not equate integrity, activation or institutional statements with authenticity or legal ownership. Report unsupported, missing, unavailable and revoked separately. The registry is an immutable Polygon contract, not an ODP service. Distinguish project/site/RPC shutdown from loss of original chain access or file bytes. See SPEC §15.3 for the no-fallback boundary; do not promise perpetual availability.

Keep approved source/build evidence, schemas, manifests and vectors unchanged during editorial work. Do not rewrite founder-approved text without approval. Do not merge, deploy, sign, broadcast, publish to the live Wiki or change main without separate explicit authorization. Never request wallet secrets. Test vectors contain public test secrets only.

## Local checks

Node.js >=22.10; run from chain/:
```bash
npm ci
npm run vectors
npm run check
```
These are repository tests, not proof of full client conformance. Do not run deployment scripts for documentation work.

From repository root run `node editorial-review/check-wiki.mjs` to validate the draft index, language pairs, internal links and anchors. Review actual rendered Markdown and run fresh-reader evaluations before publication.

## Completion

Report files changed, source revisions, tests actually run, unverified claims and remaining publication blockers. Keep review changes separate from normative changes.
