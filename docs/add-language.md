# 🌐 Add a language

**🇬🇧 English** · [🇷🇺 Русский](add-language.ru.md)

Help make ODP accessible in your language. You do not need to be a developer or blockchain expert. Start with one document or a small group of related pages.

## Start with AI or translate manually

1. Check [existing translation tasks](https://github.com/object-digital-passport/specifications/issues?q=is%3Aissue+translation) and the [translation register](TRANSLATIONS.md). Find the tracker for your language or propose one using the [language tracking template](../.github/ISSUE_TEMPLATE/translation-language.md). Do not duplicate existing work.
2. **Using AI?** Open the [ready-to-copy translation prompt](translation-prompt.md), change only the target language, and give it access to the public repository or the source files. It prepares the translations, formatting, proposed links and review report. You can also translate the same batch manually.
3. Read the result against the English original. Confirm that meaning, terminology, technical limitations and the author's voice are preserved. Resolve or report any uncertainty before marking review complete.
4. Save the changes on a fork or branch. Use the [translation pull request template](../.github/PULL_REQUEST_TEMPLATE/translation.md) and [open a pull request](https://github.com/object-digital-passport/specifications/compare). Select the source branch and target branch. A maintainer reviews and merges approved changes.

## Follow the progress

One tracking Issue per language, with a checklist of documents or small batches. Keep one live checklist rather than duplicating tasks. Each entry is complete only after human review and publication.

| Stage | Meaning |
| --- | --- |
| Not started | No translation prepared for the selected English revision. |
| In progress | A contributor is working on it. |
| Draft ready | Translation and formatting prepared; review is still needed. |
| Human review | A fluent reader is comparing the translation with the source. |
| Published | Accepted and merged; source revision recorded. |
| Needs update | The English source changed; review the affected content again. |

## Translation order

| Priority | Material |
| --- | --- |
| 1 | Organization profile and Specifications README; language contribution guide. |
| 2 | Wiki: getting started, verification, reader journeys and glossary. |
| 3 | Roadmap, v0.8, v1.0 goals and future research. |
| 4 | Developer guides, security, contribution instructions, normative SPEC translation. |
| 5 | Other public repositories and technical documents, after coordinating scope with the maintainer. |

Use the [Wiki catalogue](wiki-catalogue.json) and translation register to choose exact files. Translate from the approved English source, not a translation of a translation. Record its commit or Issue revision. English SPEC remains normative; other languages are informative. For Issues, preserve the original English and place translations in collapsed sections. Follow the [documentation rules](documentation-rules.md).

## Before requesting review

- [ ] All agreed sections are translated, without added claims or editorial notes.
- [ ] Technical identifiers, code, warnings, version status and meaning are preserved.
- [ ] Language navigation, links, Markdown and localized diagrams are checked.
- [ ] Source revisions and actual automated check results are recorded.
- [ ] A human fluent in the target language has reviewed the translation against the English original.
- [ ] Unresolved questions are reported separately and the PR is ready for maintainer review.

The checklist above is a guide; record real progress in the tracking Issue and PR. New locales use the same [translation register](TRANSLATIONS.md). Add the locale, translated file and fingerprint of the English source; follow the existing naming rules. Run the translation and Wiki checks before submitting a PR. No new checker code is needed.

The comparison form does not create a PR automatically: you need an actual branch with changes. You can start with one file; there is no obligation to translate the entire project.
