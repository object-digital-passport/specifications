# Generations: v0.7 and legacy lines

Each ODP line is a **separate registry** (separate contracts, incompatible ABIs). Records do not migrate between lines. Authoritative sources: [`chain/generations.json`](https://github.com/object-digital-passport/specifications/blob/main/chain/generations.json) (approved v0.7 generations) and SPEC §7 (including the informative "Superseded lines" table).

## What identifies a generation

Take these from `chain/generations.json` for an approved v0.7 generation:

- `generationId`, `chainId`, `registry` address
- `registryRuntimeCodeHash` and `abiGeneration`
- `satellites[]`: role, address, runtime code hash, deployment block

SPEC §7 requires the manifest to bind the generation identifier to chain ID, registry address, runtime hashes, ABI identities, deployment blocks and source/build identity. SPEC §15 requires each issued `.odpass` to carry its generation and full contract addresses; an embedded manifest is an identification artifact, not its own trust root, so a client must authenticate the deployment independently.

## What does NOT identify a generation

- **Passport ID** (`ODP-YYYY-MM-NNNNNNNNN`): unique only within one registry and month. Full identity is `(chainId, registryAddress, passportId)` (SPEC §2).
- **Profile ID** (`C-…`, `B-…`, `P-…`, `M-…`): belongs to the generation that created it; the same wallet gets a different ID in a new generation (SPEC §7).
- **Version byte / `CONTRACT_VERSION`**: a historical packed value that cannot identify a build or ABI; different cores can report the same byte (SPEC §14).
- **Document `version`** or "v0.7" in a label: does not identify an ABI (SPEC §7).

**Never infer generation from a Passport ID or the version byte.** If you only have an ID, the generation is unknown until you have trusted chain/registry data. Say that, and ask for or look for the registry context (for example the `.odpass` `generation.json`/receipt, then authenticate it).

## v0.7

- Current protocol line; the approved generation is whatever `approvedGenerations` lists. Read the file; do not rely on addresses copied into any guide, including this one.
- A new generation means a new registry. Profiles and passports stay in the generation that created them.
- Documentation and tooling releases (for example the v0.7.1 documentation release) do not change the deployed protocol; see `docs/wiki/Versions-and-Releases.md`.

## Legacy (v0.6 and earlier)

- Listed in SPEC §7 "Superseded lines" (informative): separate registries, incompatible ABIs, records not migrated, still readable on chain.
- **Not** in `chain/generations.json`, which lists approved v0.7 generations only. Do not treat the manifest as a directory of all historical registries.
- A v0.7 client must not use legacy registries for issuance, must not substitute them for a v0.7 address, and must not report their records as verified v0.7 passports (SPEC §7).
- A document issued under a legacy line verifies against that line's own on-chain hashes (SPEC §7). Historical notes: `docs/V0.6.md`, `docs/RELEASE_v0.6.md`. Those notes describe v0.6 and are not v0.7 rules.
- Field names, formats and rules in v0.6 material can differ from v0.7. Do not carry v0.6 assumptions into v0.7 answers, or the reverse.

## Later versions

v0.8 and v1.0 are planned (see `docs/wiki/Roadmap.md`, `docs/wiki/V0.8.md`). They are proposals, not deployed behavior and not SPEC rules.

## Quick decision procedure

1. Do you have a trusted chain ID and registry address? If not, the generation is unknown.
2. Is that pair (and runtime code hash) in `approvedGenerations`? If yes: approved v0.7 generation. Still authenticate live state.
3. Is the chain ID 137 **and** does the registry address match one listed in SPEC §7 "Superseded lines"? Then it is legacy (an address alone is not enough: the same address on another chain is not that registry): answer from legacy sources and say so.
4. Neither: unsupported or unknown. Report it as such; do not guess.
