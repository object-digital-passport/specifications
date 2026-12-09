# Translate ODP into your language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

**[Copy the AI translation prompt](translation-prompt.md) and start translating.** No permission, advance comment or language issue is required.

## 1. Translate

Paste the entire prompt into your AI assistant and replace the example language with yours.

| Setting | What to translate |
| --- | --- |
| `MODE = ONE` | One page. Leave `PAGE = AUTO` or specify a page. |
| `MODE = ALL` | All remaining in-scope documentation, in resumable batches. |

You can also translate manually. Start with a short page in [the reader Wiki](wiki/Home.md). Check existing translations and open PRs first; the AI does this for you. A short page may take 15–30 minutes including review.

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
