# Translation status

English SPEC is normative. Other languages are informative; English planning issues control their requirements.

This is the technical file inventory for all documentation languages in Specifications. Translators can start with the [short guide](add-language.md) and open a translation PR directly, or submit the actual draft in #116; agents and maintainers handle this table and source fingerprints. The checker reads the table below. Each translated document has one row per locale, not one column per language. Add another row to register a new locale; no script changes are needed. Use a canonical BCP 47 locale (for example fr, pt-BR, zh-Hans or ar).

## Status and source revisions

- **translated**: a translation exists; presence alone does not certify human review or freshness.
- **planned**: agreed work, not yet published; the translation cell is an em dash.
- **none: reason**: the English source is deliberately not included in the translation scope (locale en, or a specific target locale). A directory wildcard is permitted only for an English-only exclusion.
- **original only**: historical non-English source without an English counterpart.
- **Source SHA-256**: fingerprint of the exact English file bytes used for review. The checker flags a changed source, even if the translation file was touched later. For newly published translations this is required. A PR must also record the source commit and the human reviewer. Existing Russian pairs are migrated with `legacy` rather than fabricated review fingerprints; those are explicitly unpinned until individually reviewed.

To add a locale, use the existing file layout: `README.fr.md`, `docs/wiki/Home-fr.md`, `docs/fr/SPEC.md` or `docs/add-language.fr.md`. Preserve existing English and Russian paths. Use canonical locale case. Localize diagrams in separate SVG files and update actual language links. In Wiki, register the new locale in the relevant catalogue page's `files` and `titles` maps and add its sidebar link. Do not list translations that do not exist. Shared Issues use collapsed translations, not this file inventory; record their English source snapshot and review in the language's tracking Issue. The tracker is the live review workflow, this register is the published file inventory.

## Checks

Run from the repository root:

```bash
node tools/check-translations.mjs --source-hash docs/wiki/Home.md
node tools/check-translations.mjs --all
node docs/check-wiki.mjs
node --test tools/check-translations.test.mjs
```

Record the fingerprint from the exact English bytes actually translated (including final proposed navigation). Do not refresh a fingerprint merely to silence a warning. CI fails for invalid or missing registrations, files or Wiki links. It reports changed fingerprints, missing technical identifiers, and unpinned legacy translations without blocking English source changes. The legacy timestamp heuristic is only a warning, not proof of freshness. Use `--strict` to fail on review warnings when auditing a locale and `--locale fr` to limit review warnings to one locale; structural checks always cover the entire inventory. Human review remains mandatory.

## The table

| English document | Locale | Translation | Status | Source SHA-256 |
| --- | --- | --- | --- | --- |
| `SPEC.md` | ru | `docs/ru/SPEC.md` | translated | legacy |
| `README.md` | ru | `README.ru.md` | translated | legacy |
| `CHANGELOG.md` | ru | `docs/ru/CHANGELOG.md` | translated | legacy |
| `docs/ANDROID_NTAG424DNA_TAGTAMPER.md` | ru | `docs/ru/ANDROID_NTAG424DNA_TAGTAMPER.md` | translated | legacy |
| `docs/ANDROID_VERIFIER_MVP.md` | ru | `docs/ru/ANDROID_VERIFIER_MVP.md` | translated | legacy |
| `docs/CODE_OF_CONDUCT.md` | ru | `docs/ru/CODE_OF_CONDUCT.md` | translated | legacy |
| `docs/CONTRIBUTING.md` | ru | `docs/ru/CONTRIBUTING.md` | translated | legacy |
| `docs/EDITION_ISSUER_TOOL.md` | ru | `docs/ru/EDITION_ISSUER_TOOL.md` | translated | legacy |
| `docs/EDITION_UNIT_KEYS.md` | ru | `docs/ru/EDITION_UNIT_KEYS.md` | translated | legacy |
| `docs/EIP170_STRATEGY.md` | ru | `docs/ru/EIP170_STRATEGY.md` | translated | legacy |
| `docs/GLOSSARY.md` | ru | `docs/ru/GLOSSARY.md` | translated | legacy |
| `docs/GUIDE.md` | ru | `docs/ru/GUIDE.md` | translated | legacy |
| `docs/ISSUER_NFC_FLOW.md` | ru | `docs/ru/ISSUER_NFC_FLOW.md` | translated | legacy |
| `docs/OBJECTID_PROFILE.md` | ru | `docs/ru/OBJECTID_PROFILE.md` | translated | legacy |
| `docs/ORG_NAMING_AND_SITE.md` | ru | `docs/ru/ORG_NAMING_AND_SITE.md` | translated | legacy |
| `docs/PROTOCOL_TRACKS.md` | ru | `docs/ru/PROTOCOL_TRACKS.md` | translated | legacy |
| `docs/README.md` | ru | `docs/ru/README-docs.md` | translated | legacy |
| `docs/RELEASE_v0.4.1.md` | ru | `docs/ru/RELEASE_v0.4.1.md` | translated | legacy |
| `docs/RELEASE_v0.6.md` | ru | `docs/ru/RELEASE_v0.6.md` | translated | legacy |
| `docs/REPOSITORY_LAYOUT.md` | ru | `docs/ru/REPOSITORY_LAYOUT.md` | translated | legacy |
| `docs/SECURITY.md` | ru | `docs/ru/SECURITY.md` | translated | legacy |
| `docs/V0.3.md` | ru | `docs/ru/V0.3.md` | translated | legacy |
| `docs/V0.4.md` | ru | `docs/ru/V0.4.md` | translated | legacy |
| `docs/V0.5.md` | ru | `docs/ru/V0.5.md` | translated | legacy |
| `docs/V0.6.md` | ru | `docs/ru/V0.6.md` | translated | legacy |
| `docs/VERSIONING_AND_RELEASES.md` | ru | `docs/ru/VERSIONING_AND_RELEASES.md` | translated | legacy |
| `docs/wiki/Home.md` | ru | `docs/wiki/Home-ru.md` | translated | legacy |
| `docs/wiki/Quick-Start.md` | ru | `docs/wiki/Quick-Start-ru.md` | translated | legacy |
| `docs/wiki/Issue-a-Passport.md` | ru | `docs/wiki/Issue-a-Passport-ru.md` | translated | legacy |
| `docs/wiki/How-Verification-Works.md` | ru | `docs/wiki/How-Verification-Works-ru.md` | translated | legacy |
| `docs/wiki/Storage-and-Hosting.md` | ru | `docs/wiki/Storage-and-Hosting-ru.md` | translated | legacy |
| `docs/wiki/NFC-Seals.md` | ru | `docs/wiki/NFC-Seals-ru.md` | translated | legacy |
| `docs/wiki/Object-ID-Profile.md` | ru | `docs/wiki/Object-ID-Profile-ru.md` | translated | legacy |
| `docs/wiki/Editions.md` | ru | `docs/wiki/Editions-ru.md` | translated | legacy |
| `docs/wiki/Statements-and-Concerns.md` | ru | `docs/wiki/Statements-and-Concerns-ru.md` | translated | legacy |
| `docs/wiki/Versions-and-Releases.md` | ru | `docs/wiki/Versions-and-Releases-ru.md` | translated | legacy |
| `docs/wiki/FAQ.md` | ru | `docs/wiki/FAQ-ru.md` | translated | legacy |
| `docs/wiki/Developer-Quick-Start.md` | ru | `docs/wiki/Developer-Quick-Start-ru.md` | translated | legacy |
| `docs/wiki/Agent-Guide.md` | ru | `docs/wiki/Agent-Guide-ru.md` | translated | legacy |
| `docs/wiki/For-Artists.md` | ru | `docs/wiki/For-Artists-ru.md` | translated | legacy |
| `docs/wiki/For-Buyers.md` | ru | `docs/wiki/For-Buyers-ru.md` | translated | legacy |
| `docs/wiki/For-Brands.md` | ru | `docs/wiki/For-Brands-ru.md` | translated | legacy |
| `docs/wiki/For-Museums.md` | ru | `docs/wiki/For-Museums-ru.md` | translated | legacy |
| `docs/wiki/Glossary.md` | ru | `docs/wiki/Glossary-ru.md` | translated | legacy |
| `docs/wiki/Glossary.md` | fr | `docs/wiki/Glossary-fr.md` | translated | 67504693976b14648f23a0af893ce330e86ff5ac802cfbc5b454e0cdbe5a3a0b |
| `docs/wiki/Roadmap.md` | ru | `docs/wiki/Roadmap-ru.md` | translated | legacy |
| `docs/wiki/V0.8.md` | ru | `docs/wiki/V0.8-ru.md` | translated | legacy |
| `docs/wiki/V1.0-Goals.md` | ru | `docs/wiki/V1.0-Goals-ru.md` | translated | legacy |
| `docs/wiki/Future-Research.md` | ru | `docs/wiki/Future-Research-ru.md` | translated | legacy |
| `.github/profile/README.md` | ru | `.github/profile/README.ru.md` | translated | legacy |
| `docs/add-language.md` | ru | `docs/add-language.ru.md` | translated | legacy |
| `AGENTS.md` | en | — | none: canonical machine-facing repository instructions; bilingual Agent Guide provides reader-facing navigation | — |
| `docs/translation-prompt.md` | en | — | none: shared English AI prompt with a configurable target locale | — |
| `docs/documentation-rules.md` | en | — | none: internal editorial maintenance rules, not a public tutorial | — |
| `docs/reader-tests.md` | en | — | none: internal editorial acceptance-test checklist | — |
| `docs/wiki/README.md` | en | — | none: bilingual index in one file | — |
| `docs/wiki/_Sidebar.md` | en | — | none: bilingual navigation in one file | — |
| `docs/wiki/_Footer.md` | en | — | none: shared bilingual footer | — |
| `docs/TRANSLATIONS.md` | en | — | none: a file list this script reads; a second copy in Russian would be one more pair to keep in step, which is the problem this file exists to solve | — |
| `docs/adr/*` | en | — | none: decision records are engineering history, and the reasoning a reader needs is in `docs/ru/EDITION_UNIT_KEYS.md` | — |
| `docs/releases/*` | en | — | none: short announcements published to GitHub Releases in English, generated against `.github/RELEASE_TEMPLATE.md` | — |
| `docs/archive/*` | en | — | none: superseded working documents, kept for history | — |
| — | ru | `docs/ru/REQUIREMENTS_FIELDS_V0.6.md` | original only | — |
| — | ru | `docs/ru/IDEAS_V1.md` | original only | — |
| — | ru | `docs/ru/RELEASE_v0.3.md` | original only | — |
| — | ru | `docs/ru/RELEASE_v0.4.md` | original only | — |
| `.github/profile/PUBLISH.md` | en | — | none: internal publishing instructions | — |

## Historical material

The Russian v0.6 storage requirements, v1 ideas and v0.3/v0.4 release notes have no equivalent English original. Preserve them as historical working material, not normative rules. Historical reviews remain tracked in #118 and its children. The earlier stale v0.5 registry description in the v0.6 guide is why we check translation drift.
