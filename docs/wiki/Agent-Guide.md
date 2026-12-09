# AI agent source map

**🇬🇧 English** · [🇷🇺 Русский](Agent-Guide-ru.md) · [Home](Home.md)

**Type:** reference · **Version:** v0.7 · **Status:** informative

Current documentation release: [v0.7.1](https://github.com/object-digital-passport/specifications/releases/tag/v0.7.1); normative protocol remains v0.7.

This page routes researchers, developers and AI agents to evidence. It defines no new protocol rule and authorizes no transaction.

## Classify the question first

- Normative behavior: read the relevant SPEC section.
- Implemented behavior: inspect the selected revision and tests; do not infer implementation from README.
- Deployed behavior: authenticate the original generation and chain state.
- Future feature: read proposals separately from v0.7.

## Source map

| Source | Use |
| --- | --- |
| [Protocol rules](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md) | English normative text; select relevant section. |
| [Deployment identity](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/chain/generations.json) | Chain, registry, runtime/ABI and satellite pins. |
| [Approved build](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/review/v07-abi8-release/README.md) | Approved deployment compiler input, not merely sourceCommit. |
| [Data format](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/schema) | Machine-readable schemas and bundle layout. |
| [Conformance](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/schema/vectors) | Canonical bytes, hashes, edition and operation vectors. |
| [Implementation](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/chain/contracts) | Solidity source; inspect actual implementation. |
| [Offline tools](https://github.com/object-digital-passport/specifications/tree/664455e981ccbbb62859ea5f78495fee316e32b5/chain/tools) | Hash, document, bundle and edition helpers; not complete verifier. |
| [Client](https://github.com/object-digital-passport/object-digital-passport.github.io) | Inspect exact client revision for shipped behavior. |
| [Roadmap](https://github.com/object-digital-passport/specifications/issues/181) | Plans, not proof of implementation. |

## Future versions and research

[Roadmap](Roadmap.md) · [v0.8](V0.8.md) · [v1.0 goals](V1.0-Goals.md) · [Future research](Future-Research.md)

English Issues [#181](https://github.com/object-digital-passport/specifications/issues/181) and [#202](https://github.com/object-digital-passport/specifications/issues/202) govern planning and stable-release criteria; #206 describes NFC research proposals. Russian translations are informative. Do not treat plans as normative rules or implementation evidence.

## Route specific questions

| Question | Source |
| --- | --- |
| Profiles and rights | [SPEC §3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#3-profile-id) |
| Revocation and finalization | [SPEC §8](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#8-immutable-on-chain-record) |
| Canonicalization and hashes | [SPEC §10](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#10-hashing-normative) |
| Verification | [SPEC §11](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#11-verification-algorithm) |
| Archive | [SPEC §15](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#15-odpass-bundle) |
| Editions | [SPEC §20](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation) |
| Client requirements | [SPEC §22](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#22-client-application-requirements-normative) |

State the version, source and claim status: rule, implementation, authenticated deployment or proposal. If evidence is incomplete, state what was not checked. Never substitute the current generation for an unknown one. Reads need no secrets or signatures.

## Longevity: distinguish records from access

The v0.7 registry is an immutable contract on Polygon PoS (chain ID 137), not an ODP server. Project, application, website or individual RPC shutdown does not delete a record. SPEC §15.3 requires multiple RPC routes, recommends user-supplied nodes and defines the boundary: if the network itself stops, live verification stops; there is no fallback anchor. Preserved history and previously authenticated data are not confirmation of current state. Original files are stored separately. Do not promise perpetual availability or call temporary access failure deletion or revocation.

[§15.3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#153-trust-model-and-limitations) · [Longevity](Storage-and-Hosting.md)

## Related pages

- [Developer quick start](Developer-Quick-Start.md)
- [Versions and Releases](Versions-and-Releases.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#7-networks-and-generations) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.
