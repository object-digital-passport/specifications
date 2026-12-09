# Translate ODP into your language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

**[Copy the AI translation prompt](translation-prompt.md) and start translating.** No permission, advance comment or language issue is required.

## 1. Translate

Paste [the entire prompt](translation-prompt.md) into your AI assistant. Change the language on the first line.

| What to translate | Prompt settings |
| --- | --- |
| One page chosen by the AI | `MODE = ONE`, `PAGE = AUTO` |
| A specific document or Issue | `MODE = ONE`, catalogue code in `PAGE` |
| The full core Specifications plan | `MODE = ALL`, `PAGE = AUTO` |

Open a category in the [translation catalogue](#translation-catalogue). Copy the short code from the right column in place of `AUTO`. For example, `PAGE = repo:research`. Leave the rest of the prompt unchanged. Other repositories and the website interface have separate rules explained in the catalogue.

You can also translate manually: open the English original using its link. The AI checks existing translations and open PRs to avoid duplication. A short page may take 15–30 minutes including review.

## 2. Check the translation

Compare it with the English original. Make sure the meaning, warnings and technical terms are preserved. AI output is a draft until a fluent human reviews it.

## 3. Commit and open a pull request

Use the repository that contains the original document. If your AI assistant can work with GitHub, ask it to prepare the files and commit them to your fork or contributor branch. For Specifications, [fork the repository](https://github.com/object-digital-passport/specifications/fork), add the translated files to your fork, commit them and [open a pull request](https://github.com/object-digital-passport/specifications/compare) targeting `main` in the original repository. On the comparison page choose **compare across forks**, then your fork and branch. Click **Create pull request**. If the template is not prefilled, copy the [translation PR template](../.github/PULL_REQUEST_TEMPLATE/translation.md) into the description.

For other repositories, use **Fork** and **Pull requests** on their own pages. For an Issue translation, submit the text for review rather than committing to an Issue.

In the PR, state the language, source page(s) and review status; use English for the title and coordination notes (AI can help). A maintainer checks and merges the translation after human review. No separate issue is needed before submitting a PR.

**No Git experience?** Send the actual translated text or file in [the translation task](https://github.com/object-digital-passport/specifications/issues/116), with the language, source link and review status. We can help prepare the PR. No need to announce that you intend to translate.

## Translation catalogue

Open one of the five categories. Each document name links to the original. The short code in the `PAGE` column is the value to copy into the prompt. By default `ALL` covers 35 core items: 3 main pages, 22 Wiki pages, 4 Issues and 6 technical documents. Additional materials and other repositories require scope coordination.

<details>
<summary><strong>1. Main pages (3)</strong></summary>

| Document | `PAGE` |
| --- | --- |
| [Project README](../README.md) | `main:project` |
| [Organization profile](../.github/profile/README.md) | `main:org` |
| [Translator guide](add-language.md) | `main:guide` |

</details>

<details>
<summary><strong>2. Wiki — all pages (22)</strong></summary>

**Introduction and help**

| Document | `PAGE` |
| --- | --- |
| [Welcome to ODP](wiki/Home.md) | `wiki:home` |
| [Quick Start](wiki/Quick-Start.md) | `wiki:start` |
| [FAQ](wiki/FAQ.md) | `wiki:faq` |
| [Plain-language glossary](wiki/Glossary.md) | `wiki:glossary` |

**Passports and verification**

| Document | `PAGE` |
| --- | --- |
| [Prepare and issue a passport](wiki/Issue-a-Passport.md) | `wiki:issue` |
| [How Verification Works](wiki/How-Verification-Works.md) | `wiki:verify` |
| [Storage and Hosting](wiki/Storage-and-Hosting.md) | `wiki:storage` |
| [Physical protection and NFC](wiki/NFC-Seals.md) | `wiki:nfc` |

**Objects and profiles**

| Document | `PAGE` |
| --- | --- |
| [Profiles and Object ID](wiki/Object-ID-Profile.md) | `wiki:profiles` |
| [Editions and activation](wiki/Editions.md) | `wiki:editions` |
| [Statements and concerns](wiki/Statements-and-Concerns.md) | `wiki:concerns` |
| [Versions and Releases](wiki/Versions-and-Releases.md) | `wiki:versions` |

**For different readers**

| Document | `PAGE` |
| --- | --- |
| [I am an artist: why use ODP?](wiki/For-Artists.md) | `wiki:artists` |
| [I am a buyer: how do I check an object?](wiki/For-Buyers.md) | `wiki:buyers` |
| [I make products or editions](wiki/For-Brands.md) | `wiki:brands` |
| [I work with collections or expertise](wiki/For-Museums.md) | `wiki:museums` |

**Future versions**

| Document | `PAGE` |
| --- | --- |
| [ODP Roadmap](wiki/Roadmap.md) | `wiki:roadmap` |
| [v0.8 — next generation](wiki/V0.8.md) | `wiki:v0.8` |
| [v1.0 — stable standard goals](wiki/V1.0-Goals.md) | `wiki:v1.0` |
| [Future research](wiki/Future-Research.md) | `wiki:research` |

**For developers and agents**

| Document | `PAGE` |
| --- | --- |
| [Developer quick start](wiki/Developer-Quick-Start.md) | `wiki:developer` |
| [AI agent source map](wiki/Agent-Guide.md) | `wiki:agent` |

</details>

<details>
<summary><strong>3. Other public repositories (7) and website interface</strong></summary>

Copy the code from the right column into `PAGE`. Coordinate scope with maintainers for other repositories; open a PR in that repository. Swift Core is blocked until its English source is approved; Directory v0.6 is historical.

| Document | `PAGE` |
| --- | --- |
| [Playground](https://github.com/object-digital-passport/playground/blob/main/README.md) | `repo:playground` |
| [Research](https://github.com/object-digital-passport/research/blob/main/README.md) | `repo:research` |
| [Design Kit](https://github.com/object-digital-passport/design-kit/blob/main/README.md) | `repo:design` |
| [Profile Directory](https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md) | `repo:profiles` |
| [Swift Core](https://github.com/object-digital-passport/swift-core/blob/main/README.md) | `repo:swift` |
| [Directory v0.6](https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md) | `repo:directory` |
| [Reference website](https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md) | `repo:website` |

[Website interface translation — separate issue #8](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8). This covers interface strings, not Markdown; follow that issue. Not included in ALL by default.

</details>

<details>
<summary><strong>4. Important planning and research Issues (4)</strong></summary>

Copy the code from the right column into `PAGE`.

| Document | `PAGE` |
| --- | --- |
| [Product roadmap](https://github.com/object-digital-passport/specifications/issues/181) | `issue:181` |
| [v1.0 readiness checklist](https://github.com/object-digital-passport/specifications/issues/202) | `issue:202` |
| [NFC hardware research](https://github.com/object-digital-passport/specifications/issues/119) | `issue:119` |
| [NFC security and release gates](https://github.com/object-digital-passport/specifications/issues/206) | `issue:206` |

Prepare the translation separately for review; a maintainer updates the existing Issue.

</details>

<details>
<summary><strong>5. Technical and additional documentation (6 core + 19 optional)</strong></summary>

**Contribution and safety**

| Document | `PAGE` |
| --- | --- |
| [Contribution guide](CONTRIBUTING.md) | `doc:contribute` |
| [Code of conduct](CODE_OF_CONDUCT.md) | `doc:conduct` |
| [Security policy](SECURITY.md) | `doc:security` |

**Reference and standard**

| Document | `PAGE` |
| --- | --- |
| [Technical glossary](GLOSSARY.md) | `doc:glossary` |
| [Documentation index](README.md) | `doc:index` |
| [Specification (advanced)](../SPEC.md) | `doc:spec` |

Additional documents from the translation inventory: coordinate relevance and scope before translating. Some are historical; do not present them as current specification.

**Additional files 1**

| Document | `PAGE` |
| --- | --- |
| [Changelog](../CHANGELOG.md) | `doc:changelog` |
| [NTAG 424 hardware guide](ANDROID_NTAG424DNA_TAGTAMPER.md) | `doc:ntag424` |
| [Android verifier MVP](ANDROID_VERIFIER_MVP.md) | `doc:android` |
| [Edition issuer tool](EDITION_ISSUER_TOOL.md) | `doc:issuer` |
| [Edition unit keys](EDITION_UNIT_KEYS.md) | `doc:edition` |

**Additional files 2**

| Document | `PAGE` |
| --- | --- |
| [EIP-170 strategy](EIP170_STRATEGY.md) | `doc:eip170` |
| [Historical guide](GUIDE.md) | `doc:guide` |
| [Issuer NFC flow](ISSUER_NFC_FLOW.md) | `doc:nfc-flow` |
| [Object ID profile](OBJECTID_PROFILE.md) | `doc:objectid` |
| [Organization naming and site](ORG_NAMING_AND_SITE.md) | `doc:org-naming` |

**Additional files 3**

| Document | `PAGE` |
| --- | --- |
| [Protocol tracks](PROTOCOL_TRACKS.md) | `doc:tracks` |
| [Release v0.4.1](RELEASE_v0.4.1.md) | `doc:v0.4.1-rel` |
| [Release v0.6](RELEASE_v0.6.md) | `doc:v0.6-rel` |
| [Repository layout](REPOSITORY_LAYOUT.md) | `doc:layout` |
| [Version v0.3](V0.3.md) | `doc:v0.3` |

**Additional files 4**

| Document | `PAGE` |
| --- | --- |
| [Version v0.4](V0.4.md) | `doc:v0.4` |
| [Version v0.5](V0.5.md) | `doc:v0.5` |
| [Version v0.6](V0.6.md) | `doc:v0.6` |
| [Versioning and releases](VERSIONING_AND_RELEASES.md) | `doc:versioning` |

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
