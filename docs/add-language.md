# Translate ODP into your language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

Help translate one page or the entire documentation. No programming experience needed.

## 1. Tell us your language (2 minutes)

Choose where to leave a comment:

| Language | Open the task |
| --- | --- |
| Français / French | [French translation](https://github.com/object-digital-passport/specifications/issues/220) |
| Русский / Russian | [Russian translation review](https://github.com/object-digital-passport/specifications/issues/118) |
| Any other language | [Request your language](https://github.com/object-digital-passport/specifications/issues/116) |

Sign in to GitHub. On that page, scroll to the comment field, paste this message, replace Spanish with your language, and click **Comment**.

```text
I can translate ODP into Spanish.
```

For a new language, a maintainer will help create or find its task. No template or language code needed.

## 2. Translate one page or everything

[Open the AI prompt](translation-prompt.md). Copy the entire code block into your AI assistant.

Change the language and choose:

| Setting | Result |
| --- | --- |
| `MODE = ONE` | One page (about 15–30 minutes including review). |
| `MODE = ALL` | All agreed unfinished documents, in resumable batches. |

Leave `PAGE = AUTO` unless you want a specific page. You can also translate manually. Tell the people in your language task which work you are taking so nobody duplicates it.

## 3. Send your translation

Compare the draft with the English original. Post the translated text or file in the same language task from step 1. Include the source link and say whether you have reviewed it.

A maintainer handles the technical steps. You can send an unreviewed draft for help; label it as such. A fluent human must review it before publication.

<details>
<summary><strong>If you already use Git</strong></summary>

[Open a pull request](https://github.com/object-digital-passport/specifications/compare) from your fork or branch using the [translation PR template](../.github/PULL_REQUEST_TEMPLATE/translation.md). Otherwise just use the comment route in step 3.

</details>

<details>
<summary><strong>Optional: create a language task yourself</strong></summary>

1. Check the [task list](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+is%3Aopen+in%3Atitle+translation) for your language.
2. Open the [Translation — language tracker template](https://github.com/object-digital-passport/specifications/issues/new?template=translation-language.md). GitHub pre-fills the issue body.
3. In **Title**, replace the example with your language, e.g. `[translation] Español / Spanish (es)`. In the **Language / locale** section, write the language name (the code is optional; a maintainer can add it). Leave the rest of the checklist unchanged.
4. Click **Create** or **Submit new issue**, depending on the GitHub interface. Keep the link to your new issue.

</details>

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
