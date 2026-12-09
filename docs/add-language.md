# Translate ODP into your language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

**[Copy the AI translation prompt](translation-prompt.md) and start translating.** No permission, advance comment or language issue is required.

## 1. Translate

Paste [the entire prompt](translation-prompt.md) into your AI assistant. Change the language on the first line.

**Want one page?** Choose it below. Links open the English originals.

| Page | Copy this line into the prompt |
| --- | --- |
| [Welcome to ODP](wiki/Home.md) | `PAGE = docs/wiki/Home.md` |
| [Quick Start](wiki/Quick-Start.md) | `PAGE = docs/wiki/Quick-Start.md` |
| [FAQ](wiki/FAQ.md) | `PAGE = docs/wiki/FAQ.md` |
| [I am an artist: why use ODP?](wiki/For-Artists.md) | `PAGE = docs/wiki/For-Artists.md` |

For example, to translate the FAQ into Spanish, replace the first three lines of the prompt with:

```text
TARGET_LANGUAGE = Spanish
MODE = ONE
PAGE = docs/wiki/FAQ.md
```

Leave the rest of the prompt unchanged. You can also paste the full English page URL after `PAGE =`.

**Prefer not to choose?** Leave `PAGE = AUTO` — the AI finds the next available page.

**Want to translate everything?** Set `MODE = ALL` and `PAGE = AUTO`. The AI handles the remaining in-scope documents in batches.

<details>
<summary><strong>All Wiki pages and main documents (26)</strong></summary>

| Page (English original) | Value after PAGE = |
| --- | --- |
| [Project README](../README.md) | `README.md` |
| [Organization profile](../.github/profile/README.md) | `.github/profile/README.md` |
| [Translator guide](add-language.md) | `docs/add-language.md` |
| [Specification](../SPEC.md) | `SPEC.md` |
| [Welcome to ODP](wiki/Home.md) | `docs/wiki/Home.md` |
| [Quick Start](wiki/Quick-Start.md) | `docs/wiki/Quick-Start.md` |
| [Prepare and issue a passport](wiki/Issue-a-Passport.md) | `docs/wiki/Issue-a-Passport.md` |
| [How Verification Works](wiki/How-Verification-Works.md) | `docs/wiki/How-Verification-Works.md` |
| [Storage and Hosting](wiki/Storage-and-Hosting.md) | `docs/wiki/Storage-and-Hosting.md` |
| [Physical protection and NFC](wiki/NFC-Seals.md) | `docs/wiki/NFC-Seals.md` |
| [Profiles and Object ID](wiki/Object-ID-Profile.md) | `docs/wiki/Object-ID-Profile.md` |
| [Editions and activation](wiki/Editions.md) | `docs/wiki/Editions.md` |
| [Statements and concerns](wiki/Statements-and-Concerns.md) | `docs/wiki/Statements-and-Concerns.md` |
| [Versions and Releases](wiki/Versions-and-Releases.md) | `docs/wiki/Versions-and-Releases.md` |
| [FAQ](wiki/FAQ.md) | `docs/wiki/FAQ.md` |
| [Developer quick start](wiki/Developer-Quick-Start.md) | `docs/wiki/Developer-Quick-Start.md` |
| [AI agent source map](wiki/Agent-Guide.md) | `docs/wiki/Agent-Guide.md` |
| [I am an artist: why use ODP?](wiki/For-Artists.md) | `docs/wiki/For-Artists.md` |
| [I am a buyer: how do I check an object?](wiki/For-Buyers.md) | `docs/wiki/For-Buyers.md` |
| [I make products or editions](wiki/For-Brands.md) | `docs/wiki/For-Brands.md` |
| [I work with collections or expertise](wiki/For-Museums.md) | `docs/wiki/For-Museums.md` |
| [Plain-language glossary](wiki/Glossary.md) | `docs/wiki/Glossary.md` |
| [ODP Roadmap](wiki/Roadmap.md) | `docs/wiki/Roadmap.md` |
| [v0.8 — next generation](wiki/V0.8.md) | `docs/wiki/V0.8.md` |
| [v1.0 — stable standard goals](wiki/V1.0-Goals.md) | `docs/wiki/V1.0-Goals.md` |
| [Future research](wiki/Future-Research.md) | `docs/wiki/Future-Research.md` |

For other documents and Issues, use the English source URL from the [translation scope](../.github/ISSUE_TEMPLATE/translation-language.md). The AI checks whether it is in scope.

</details>

You can also translate manually. The AI checks existing translations and open PRs to avoid duplication. A short page may take 15–30 minutes including review.

## 2. Check the translation

Compare it with the English original. Make sure the meaning, warnings and technical terms are preserved. AI output is a draft until a fluent human reviews it.

## 3. Commit and open a pull request

If your AI assistant can work with GitHub, ask it to prepare the files and commit them to your fork or contributor branch. Otherwise, [fork the repository](https://github.com/object-digital-passport/specifications/fork), add the translated files to your fork, commit them and [open a pull request](https://github.com/object-digital-passport/specifications/compare) targeting `main` in the original repository. Use the [translation PR template](../.github/PULL_REQUEST_TEMPLATE/translation.md).

In the PR, state the language, source page(s) and review status. A maintainer checks and merges the translation after human review. No separate issue is needed before submitting a PR.

**No Git experience?** Send the actual translated text or file in [the translation task](https://github.com/object-digital-passport/specifications/issues/116), with the language, source link and review status. We can help prepare the PR. No need to announce that you intend to translate.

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
