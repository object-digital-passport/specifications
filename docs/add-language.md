# 🌐 Add a language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

**Start with [your language's task](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+translation).** No programming or blockchain experience is needed for reader-facing pages.

## 1. Choose your language

Find an existing language task. If there isn't one, [request a new language](https://github.com/object-digital-passport/specifications/issues/new?template=translation-language.md). Sign in to GitHub to comment. Say which page or group you want to work on so we can avoid duplicate work.

## 2. Translate

[Copy the AI translation prompt](translation-prompt.md) into your AI assistant and change the language on its first line. Choose a mode:

| Mode | What you get |
| --- | --- |
| **ONE** (default) | One page. Leave the page selection on AUTO to get the next available page, or enter a specific source path. |
| **ALL** | Drafts for all agreed unfinished documents, in manageable batches. You can stop and resume from the progress report. |

For ONE, start with a short reader page; allow roughly 15–30 minutes for a first page including review (length and technical content vary). For ALL, the AI estimates scope per batch; the full set may take multiple sessions. You can also translate manually.

**Read each draft against the English original.** AI may help with formatting, but a fluent human must check meaning before publication. Do not claim that unchanged data proves the object is authentic.

## 3. Send your result

- **No Git experience:** comment in your language task. Paste the translation or attach the Markdown file(s), and include the source link/revision, what you reviewed, and any questions. You can send an AI draft for help; label it as unreviewed.
- **Comfortable with Git:** [open a pull request](https://github.com/object-digital-passport/specifications/compare) from your fork or branch using the [translation PR template](../.github/PULL_REQUEST_TEMPLATE/translation.md).

A maintainer can help prepare the files, navigation and checks. No organization membership is required. A page is complete when reviewed and published; you do not need to finish the whole language.

<details>
<summary><strong>Technical instructions for agents and maintainers</strong></summary>

### Scope and progress

One tracking issue per language. Choose the next unclaimed item, or agree a full scope with a maintainer. The tracker groups entry pages, reader Wiki, future versions/research, technical guides and other public repositories. Other repositories and the [website interface](https://github.com/object-digital-passport/object-digital-passport.github.io/issues/8) have separate publication workflows. A full batch must not silently expand into private or unapproved material.

Stages: Not started → In progress → Draft ready → Human review → Published. Use Needs update if the English source changes. Check off only reviewed, published items.

### Before publishing

1. Read the approved English source at an exact revision. English SPEC is normative; translations are informative. Preserve meaning, warnings, technical identifiers and author voice; report uncertainties separately.
2. Follow the [documentation rules](documentation-rules.md) and [Wiki catalogue](wiki-catalogue.json). Use the existing language filenames, reciprocal navigation, localized SVG/alt text and catalogue/sidebar entries. Keep original English Issue text and its live task checkboxes; use collapsed translations without duplicate checkboxes.
3. Record exact source revisions and target paths. Update the [translation file inventory](TRANSLATIONS.md) with the canonical locale and exact English SHA-256 (including final navigation); agents/maintainers handle this, not casual volunteers. Preserve legacy warnings until actual review.
4. Report actual checks, including links, Markdown, mobile/light/dark rendering where available, and repository commands `node --test tools/check-translations.test.mjs`, `node tools/check-translations.mjs --all`, and `node docs/check-wiki.mjs`. Do not mark unrun checks as passed.
5. Record fluent human review and resolve or flag questions in the PR. Maintainers merge approved translations and coordinate separate live Wiki and organization profile publication.

</details>

**Next:** [choose your language task](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+translation).
