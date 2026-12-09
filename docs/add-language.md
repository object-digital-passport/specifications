# Translate ODP into your language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

**[Copy the AI translation prompt](translation-prompt.md) and start translating.** No permission, advance comment or language issue is required.

## 1. Translate

Paste [the entire prompt](translation-prompt.md) into your AI assistant. Change the language on the first line.

| What to translate | Prompt settings |
| --- | --- |
| One page chosen by the AI | `MODE = ONE`, `PAGE = AUTO` |
| A specific document or Issue | `MODE = ONE`, `PAGE =` plus the path or URL from the catalogue below |
| The full core Specifications plan | `MODE = ALL`, `PAGE = AUTO` |

Open a category in the [translation catalogue](#translation-catalogue). Copy the value in the right column and replace `AUTO` on the `PAGE = AUTO` line. Leave the rest of the prompt unchanged. Other repositories and the website interface have separate rules explained in the catalogue.

You can also translate manually: open the English original using its link. The AI checks existing translations and open PRs to avoid duplication. A short page may take 15–30 minutes including review.

## 2. Check the translation

Compare it with the English original. Make sure the meaning, warnings and technical terms are preserved. AI output is a draft until a fluent human reviews it.

## 3. Commit and open a pull request

Use the repository that contains the original document. If your AI assistant can work with GitHub, ask it to prepare the files and commit them to your fork or contributor branch. For Specifications, [fork the repository](https://github.com/object-digital-passport/specifications/fork), add the translated files to your fork, commit them and [open a pull request](https://github.com/object-digital-passport/specifications/compare) targeting `main` in the original repository. On the comparison page choose **compare across forks**, then your fork and branch. Click **Create pull request**. If the template is not prefilled, copy the [translation PR template](../.github/PULL_REQUEST_TEMPLATE/translation.md) into the description.

For other repositories, use **Fork** and **Pull requests** on their own pages. For an Issue translation, submit the text for review rather than committing to an Issue.

In the PR, state the language, source page(s) and review status; use English for the title and coordination notes (AI can help). A maintainer checks and merges the translation after human review. No separate issue is needed before submitting a PR.

**No Git experience?** Send the actual translated text or file in [the translation task](https://github.com/object-digital-passport/specifications/issues/116), with the language, source link and review status. We can help prepare the PR. No need to announce that you intend to translate.

## Translation catalogue

All choices are grouped into five collapsed categories. Open the one you need. By default `ALL` covers 35 core items: 3 main pages, 22 Wiki pages, 4 Issues and 6 technical documents. Additional materials and other repositories require scope coordination.

<details>
<summary><strong>1. Main pages (3)</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Project README](../README.md) | `README.md` |
| [Organization profile](../.github/profile/README.md) | `.github/profile/README.md` |
| [Translator guide](add-language.md) | `docs/add-language.md` |

</details>

<details>
<summary><strong>2. Wiki — all pages (22)</strong></summary>

<details>
<summary><strong>Introduction and help</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Welcome to ODP](wiki/Home.md) | `docs/wiki/Home.md` |
| [Quick Start](wiki/Quick-Start.md) | `docs/wiki/Quick-Start.md` |
| [FAQ](wiki/FAQ.md) | `docs/wiki/FAQ.md` |
| [Plain-language glossary](wiki/Glossary.md) | `docs/wiki/Glossary.md` |

</details>

<details>
<summary><strong>Passports and verification</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Prepare and issue a passport](wiki/Issue-a-Passport.md) | `docs/wiki/Issue-a-Passport.md` |
| [How Verification Works](wiki/How-Verification-Works.md) | `docs/wiki/How-Verification-Works.md` |
| [Storage and Hosting](wiki/Storage-and-Hosting.md) | `docs/wiki/Storage-and-Hosting.md` |
| [Physical protection and NFC](wiki/NFC-Seals.md) | `docs/wiki/NFC-Seals.md` |

</details>

<details>
<summary><strong>Objects and profiles</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Profiles and Object ID](wiki/Object-ID-Profile.md) | `docs/wiki/Object-ID-Profile.md` |
| [Editions and activation](wiki/Editions.md) | `docs/wiki/Editions.md` |
| [Statements and concerns](wiki/Statements-and-Concerns.md) | `docs/wiki/Statements-and-Concerns.md` |
| [Versions and Releases](wiki/Versions-and-Releases.md) | `docs/wiki/Versions-and-Releases.md` |

</details>

<details>
<summary><strong>For different readers</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [I am an artist: why use ODP?](wiki/For-Artists.md) | `docs/wiki/For-Artists.md` |
| [I am a buyer: how do I check an object?](wiki/For-Buyers.md) | `docs/wiki/For-Buyers.md` |
| [I make products or editions](wiki/For-Brands.md) | `docs/wiki/For-Brands.md` |
| [I work with collections or expertise](wiki/For-Museums.md) | `docs/wiki/For-Museums.md` |

</details>

<details>
<summary><strong>Future versions</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [ODP Roadmap](wiki/Roadmap.md) | `docs/wiki/Roadmap.md` |
| [v0.8 — next generation](wiki/V0.8.md) | `docs/wiki/V0.8.md` |
| [v1.0 — stable standard goals](wiki/V1.0-Goals.md) | `docs/wiki/V1.0-Goals.md` |
| [Future research](wiki/Future-Research.md) | `docs/wiki/Future-Research.md` |

</details>

<details>
<summary><strong>For developers and agents</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Developer quick start](wiki/Developer-Quick-Start.md) | `docs/wiki/Developer-Quick-Start.md` |
| [AI agent source map](wiki/Agent-Guide.md) | `docs/wiki/Agent-Guide.md` |

</details>

</details>

<details>
<summary><strong>3. Other public repositories (7) and website interface</strong></summary>

Choose a repository README and copy its full URL. Coordinate scope with maintainers for other repositories; open a PR in that repository. Swift Core is blocked until its English source is approved; Directory v0.6 is historical.

<details>
<summary><strong>Project repositories</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Playground](https://github.com/object-digital-passport/playground/blob/main/README.md) | `https://github.com/object-digital-passport/playground/blob/main/README.md` |
| [Research](https://github.com/object-digital-passport/research/blob/main/README.md) | `https://github.com/object-digital-passport/research/blob/main/README.md` |
| [Design Kit](https://github.com/object-digital-passport/design-kit/blob/main/README.md) | `https://github.com/object-digital-passport/design-kit/blob/main/README.md` |
| [Profile Directory](https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md) | `https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md` |

</details>

<details>
<summary><strong>Libraries and website</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Swift Core](https://github.com/object-digital-passport/swift-core/blob/main/README.md) | `https://github.com/object-digital-passport/swift-core/blob/main/README.md` |
| [Directory v0.6](https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md) | `https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md` |
| [Reference website](https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md) | `https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md` |

</details>

[Website interface translation — separate issue #8](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8). This covers interface strings, not Markdown; follow that issue. Not included in ALL by default.

</details>

<details>
<summary><strong>4. Important planning and research Issues (4)</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Product roadmap](https://github.com/object-digital-passport/specifications/issues/181) | `https://github.com/object-digital-passport/specifications/issues/181` |
| [v1.0 readiness checklist](https://github.com/object-digital-passport/specifications/issues/202) | `https://github.com/object-digital-passport/specifications/issues/202` |
| [NFC hardware research](https://github.com/object-digital-passport/specifications/issues/119) | `https://github.com/object-digital-passport/specifications/issues/119` |
| [NFC security and release gates](https://github.com/object-digital-passport/specifications/issues/206) | `https://github.com/object-digital-passport/specifications/issues/206` |

Prepare the translation separately for review; a maintainer updates the existing Issue.

</details>

<details>
<summary><strong>5. Technical and additional documentation (6 core + 19 optional)</strong></summary>

<details>
<summary><strong>Contribution and safety</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Contribution guide](CONTRIBUTING.md) | `docs/CONTRIBUTING.md` |
| [Code of conduct](CODE_OF_CONDUCT.md) | `docs/CODE_OF_CONDUCT.md` |
| [Security policy](SECURITY.md) | `docs/SECURITY.md` |

</details>

<details>
<summary><strong>Reference and standard</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [Technical glossary](GLOSSARY.md) | `docs/GLOSSARY.md` |
| [Documentation index](README.md) | `docs/README.md` |
| [Specification (advanced)](../SPEC.md) | `SPEC.md` |

</details>

Additional documents from the translation inventory: coordinate relevance and scope before translating. Some are historical; do not present them as current specification.

<details>
<summary><strong>Additional files 1</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [CHANGELOG.md](../CHANGELOG.md) | `CHANGELOG.md` |
| [ANDROID_NTAG424DNA_TAGTAMPER.md](ANDROID_NTAG424DNA_TAGTAMPER.md) | `docs/ANDROID_NTAG424DNA_TAGTAMPER.md` |
| [ANDROID_VERIFIER_MVP.md](ANDROID_VERIFIER_MVP.md) | `docs/ANDROID_VERIFIER_MVP.md` |
| [EDITION_ISSUER_TOOL.md](EDITION_ISSUER_TOOL.md) | `docs/EDITION_ISSUER_TOOL.md` |
| [EDITION_UNIT_KEYS.md](EDITION_UNIT_KEYS.md) | `docs/EDITION_UNIT_KEYS.md` |

</details>

<details>
<summary><strong>Additional files 2</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [EIP170_STRATEGY.md](EIP170_STRATEGY.md) | `docs/EIP170_STRATEGY.md` |
| [GUIDE.md](GUIDE.md) | `docs/GUIDE.md` |
| [ISSUER_NFC_FLOW.md](ISSUER_NFC_FLOW.md) | `docs/ISSUER_NFC_FLOW.md` |
| [OBJECTID_PROFILE.md](OBJECTID_PROFILE.md) | `docs/OBJECTID_PROFILE.md` |
| [ORG_NAMING_AND_SITE.md](ORG_NAMING_AND_SITE.md) | `docs/ORG_NAMING_AND_SITE.md` |

</details>

<details>
<summary><strong>Additional files 3</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [PROTOCOL_TRACKS.md](PROTOCOL_TRACKS.md) | `docs/PROTOCOL_TRACKS.md` |
| [RELEASE_v0.4.1.md](RELEASE_v0.4.1.md) | `docs/RELEASE_v0.4.1.md` |
| [RELEASE_v0.6.md](RELEASE_v0.6.md) | `docs/RELEASE_v0.6.md` |
| [REPOSITORY_LAYOUT.md](REPOSITORY_LAYOUT.md) | `docs/REPOSITORY_LAYOUT.md` |
| [V0.3.md](V0.3.md) | `docs/V0.3.md` |

</details>

<details>
<summary><strong>Additional files 4</strong></summary>

| English original | Copy after `PAGE =` |
| --- | --- |
| [V0.4.md](V0.4.md) | `docs/V0.4.md` |
| [V0.5.md](V0.5.md) | `docs/V0.5.md` |
| [V0.6.md](V0.6.md) | `docs/V0.6.md` |
| [VERSIONING_AND_RELEASES.md](VERSIONING_AND_RELEASES.md) | `docs/VERSIONING_AND_RELEASES.md` |

</details>

</details>

<details>
<summary><strong>Technical instructions for agents and maintainers</strong></summary>

### Scope and progress

Tracking issues are maintained for each language when needed; contributors may start and submit PRs without one. Check existing work and follow the public translation scope. The tracker groups entry pages, reader Wiki, future versions/research, technical guides and other public repositories. Other repositories and the [website interface](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8) have separate publication workflows. A full batch must not silently expand into private or unapproved material.

Stages: Not started → In progress → Draft ready → Human review → Published. Use Needs update if the English source changes. Check off only reviewed, published items.

### Before publishing

1. Read the approved English source at an exact revision. English SPEC is normative; translations are informative. Preserve meaning, warnings, technical identifiers and author voice; report uncertainties separately.
2. Follow the [documentation rules](documentation-rules.md) and [Wiki catalogue](wiki-catalogue.json). Use the existing language filenames, reciprocal navigation, localized SVG/alt text and catalogue/sidebar entries. Keep original English Issue text and its live task checkboxes; use collapsed translations without duplicate checkboxes.
3. Record exact source revisions and target paths. Update the [translation file inventory](TRANSLATIONS.md) with the canonical locale and exact English SHA-256 (including final navigation); agents/maintainers handle this, not casual volunteers. Preserve legacy warnings until actual review.
4. Report actual checks, including links, Markdown, mobile/light/dark rendering where available, and repository commands `node --test tools/check-translations.test.mjs`, `node tools/check-translations.mjs --all`, and `node docs/check-wiki.mjs`. Do not mark unrun checks as passed.
5. Record fluent human review and resolve or flag questions in the PR. Maintainers merge approved translations and coordinate separate live Wiki and organization profile publication.

</details>
