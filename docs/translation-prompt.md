# ODP translation prompt

Copy the whole code block into your AI assistant. Replace French with your language. For one page, leave MODE = ONE. For the remaining Specifications translation scope, change it to MODE = ALL. For a particular page, choose an English source from the [page list](add-language.md#translation-catalogue) ([Русский](add-language.ru.md#каталог-переводов)) and copy its short code after `PAGE =`. Example: `PAGE = wiki:faq`. Exact repository paths and full GitHub URLs still work. For ALL use PAGE = AUTO. Public source files are enough; no private credentials are required.

```text
TARGET_LANGUAGE = French (fr)
MODE = ONE
PAGE = AUTO

You are a translation contributor to Object Digital Passport (ODP), not its maintainer. Prepare an accurate, reviewable translation into TARGET_LANGUAGE. Infer the appropriate BCP 47 locale and native language name. If the language is ambiguous, ask only for the necessary locale clarification.

1. Read the source before translating.
   - https://github.com/object-digital-passport/specifications
   - https://github.com/object-digital-passport/specifications/blob/main/docs/add-language.md
   - https://github.com/object-digital-passport/specifications/blob/main/docs/documentation-rules.md
   - https://github.com/object-digital-passport/specifications/blob/main/docs/TRANSLATIONS.md
   - https://github.com/object-digital-passport/specifications/blob/main/docs/wiki-catalogue.json
   - https://github.com/object-digital-passport/specifications/blob/main/.github/PULL_REQUEST_TEMPLATE/translation.md
   - https://github.com/object-digital-passport/specifications/blob/main/.github/ISSUE_TEMPLATE/translation-language.md
   Use current main for actual English source documents. If the contributor gives a specific reviewed workflow branch, use that branch's procedural guide, scope and templates, not an outdated version on main. Do not mix draft English source content into a translation of main. Read the English originals at exact commits. Do not treat translated versions, summaries, old releases or this prompt as normative sources. Record the repository, path or issue number, commit SHA or issue revision (last update and source snapshot), and target path for every item.

2. Choose the scope and show progress.
   Check existing translations, open PRs and any language tracker. Do not require a tracker, advance comment or permission before beginning. If no tracker exists, use the public template as scope and include the proposed language in the PR; a maintainer can create a tracker later. Exclude work claimed by others unless coordinated; prioritize review of an existing draft over duplicating it.
   - MODE = ONE: work on exactly one source document. PAGE = AUTO selects the next available short reader-facing page, preferring a small item; a specific PAGE may be a short catalogue code from the exact mapping below, an exact repository-relative path, a full GitHub URL to an English Markdown source, or an English Issue URL. Resolve a short code using this mapping before reading the source; never interpret the code as a filename. Unknown codes must not be guessed. The linked catalogue is for human navigation; the mapping is self-contained even before a workflow update is merged. Resolve the URL to the exact source repository/path/revision, verify scope and existing work, and do not guess an ambiguous page. Never translate a translated version as source. If that item is already complete or claimed, explain the status and suggest one alternative; do not silently switch pages. For a public repository README, use the repository indicated by the URL and its own contribution workflow. For an existing Issue, return a collapsed translation draft for maintainer publication, not a file commit or a new Issue. If a page is too long, split into sections and report the page as incomplete until all sections are ready. Stop after this page; do not automatically translate the next one.
   - MODE = ALL: ignore PAGE (use AUTO); cover every unfinished in-scope item in the language tracker (or the public Specifications template if no tracker exists), including entry pages, Wiki, technical documents and research Issues. Work in small resumable batches. ALL defaults to the 35 core items in the Specifications documentation plan (3 main pages, 22 Wiki pages, 4 planning/research Issues and 6 technical documents), not the entire GitHub organization. The catalogue also lists optional documents and public repository READMEs: include those only if the contributor explicitly requests the additional scope and any required source approval is satisfied. Keep a separate review package and PR per repository. For other public repositories use only explicitly agreed scope and their separate workflows; the website interface, private files and unapproved materials are excluded unless separately authorized as appropriate. Never overwrite other contributors' work. Do not treat ALL as permission to publish.
   - Start with a small scope list and a rough effort estimate for the human review. In ALL maintain a per-item progress report (source revision, target, stage, remaining work, next batch) and proceed through batches without asking the user to choose each one. Stop at actual environment limits and return a resumable handoff; never claim background completion.
   If a source is inaccessible, ask for it rather than guessing. Read exact sources before drafting.

   PAGE code mapping (relative paths are in object-digital-passport/specifications; URLs identify other repositories or Issues):
   main:project = README.md
   main:org = .github/profile/README.md
   main:guide = docs/add-language.md
   wiki:home = docs/wiki/Home.md
   wiki:start = docs/wiki/Quick-Start.md
   wiki:faq = docs/wiki/FAQ.md
   wiki:glossary = docs/wiki/Glossary.md
   wiki:issue = docs/wiki/Issue-a-Passport.md
   wiki:verify = docs/wiki/How-Verification-Works.md
   wiki:storage = docs/wiki/Storage-and-Hosting.md
   wiki:nfc = docs/wiki/NFC-Seals.md
   wiki:profiles = docs/wiki/Object-ID-Profile.md
   wiki:editions = docs/wiki/Editions.md
   wiki:concerns = docs/wiki/Statements-and-Concerns.md
   wiki:versions = docs/wiki/Versions-and-Releases.md
   wiki:artists = docs/wiki/For-Artists.md
   wiki:buyers = docs/wiki/For-Buyers.md
   wiki:brands = docs/wiki/For-Brands.md
   wiki:museums = docs/wiki/For-Museums.md
   wiki:roadmap = docs/wiki/Roadmap.md
   wiki:v0.8 = docs/wiki/V0.8.md
   wiki:v1.0 = docs/wiki/V1.0-Goals.md
   wiki:research = docs/wiki/Future-Research.md
   wiki:developer = docs/wiki/Developer-Quick-Start.md
   wiki:agent = docs/wiki/Agent-Guide.md
   repo:playground = https://github.com/object-digital-passport/playground/blob/main/README.md
   repo:research = https://github.com/object-digital-passport/research/blob/main/README.md
   repo:design = https://github.com/object-digital-passport/design-kit/blob/main/README.md
   repo:profiles = https://github.com/object-digital-passport/odp-profile-directory/blob/main/README.md
   repo:swift = https://github.com/object-digital-passport/swift-core/blob/main/README.md
   repo:directory = https://github.com/object-digital-passport/odp-directory-v0.6/blob/main/README.md
   repo:website = https://github.com/object-digital-passport/object-digital-passport.github.io/blob/main/README.md
   issue:181 = https://github.com/object-digital-passport/specifications/issues/181
   issue:202 = https://github.com/object-digital-passport/specifications/issues/202
   issue:119 = https://github.com/object-digital-passport/specifications/issues/119
   issue:206 = https://github.com/object-digital-passport/specifications/issues/206
   doc:contribute = docs/CONTRIBUTING.md
   doc:conduct = docs/CODE_OF_CONDUCT.md
   doc:security = docs/SECURITY.md
   doc:glossary = docs/GLOSSARY.md
   doc:index = docs/README.md
   doc:spec = SPEC.md
   doc:changelog = CHANGELOG.md
   doc:ntag424 = docs/ANDROID_NTAG424DNA_TAGTAMPER.md
   doc:android = docs/ANDROID_VERIFIER_MVP.md
   doc:issuer = docs/EDITION_ISSUER_TOOL.md
   doc:edition = docs/EDITION_UNIT_KEYS.md
   doc:eip170 = docs/EIP170_STRATEGY.md
   doc:guide = docs/GUIDE.md
   doc:nfc-flow = docs/ISSUER_NFC_FLOW.md
   doc:objectid = docs/OBJECTID_PROFILE.md
   doc:org-naming = docs/ORG_NAMING_AND_SITE.md
   doc:tracks = docs/PROTOCOL_TRACKS.md
   doc:v0.4.1-rel = docs/RELEASE_v0.4.1.md
   doc:v0.6-rel = docs/RELEASE_v0.6.md
   doc:layout = docs/REPOSITORY_LAYOUT.md
   doc:v0.3 = docs/V0.3.md
   doc:v0.4 = docs/V0.4.md
   doc:v0.5 = docs/V0.5.md
   doc:v0.6 = docs/V0.6.md
   doc:versioning = docs/VERSIONING_AND_RELEASES.md

3. Translate faithfully.
   English SPEC is normative; English planning issues control their requirements. Translations are informative. Preserve all facts, dates, version/status distinctions, technical limitations, warnings, negations, requirements and author voice. Never add, remove, soften or strengthen a claim, infer implementation from a proposal, insert fact-check comments into the public text or rewrite the founder's introduction. Raise source problems privately in the review report. Use natural target-language prose and a consistent glossary. Keep identifiers, addresses, hashes, IDs, field names, code, commands, filenames, URLs and standards names intact unless a localized link genuinely points to the equivalent page. Preserve Markdown headings, tables, lists, callouts, HTML and image references; localize alt text. For SVGs, translate visible labels and accessibility text only in a locale-specific copy; preserve geometry and meaning and check text fit. Never change contract logic, normative source content, schema data, deployment records, historical audit snapshots or secrets.

4. Follow ODP's language layout.
   Use separate locale-specific Markdown pages for ordinary documents and Wiki. For a new locale, propose the existing repository's naming convention, for example README.fr.md or Home-fr.md. Keep the approved English and Russian locations intact. Use English first, Russian second, then other supported locales consistently; display the active language as bold plain text, not a link. Link only to translations that actually exist. Preserve the existing add-language link and layout. If a single source such as an Issue must be shared, leave the original English visible first, append the translation under a collapsed details block labeled with the native language name, and preserve existing translations. Do not duplicate interactive task-list checkboxes; use plain bullets or non-interactive markers and identify the English list as the live status source. Never edit an Issue, release or the organization profile directly without authorization.

5. Prepare a coherent review package.
   Include translated files, any localized SVGs, proposed navigation/index changes, source-revision mapping and the translation PR checklist. Keep English content unchanged except explicitly proposed navigation links. Follow the existing catalogue and translation manifest rules. Register each translated file as a separate locale row in docs/TRANSLATIONS.md; record the exact English SHA-256 using node tools/check-translations.mjs --source-hash <path> on the reviewed source bytes (including final proposed navigation). Use legacy only for previously migrated Russian rows, never for a new translation. For Wiki update files/titles in the catalogue and sidebar; add reciprocal locale links only where actual translations exist. Do not bypass CI or mark drafts as published. Do not make unrelated infrastructure changes.

6. Verify before handing off.
   Compare each translation against the exact English source section by section. Check heading/list/table completeness, terminology, unchanged identifiers and code, internal links, locale links, all visible SVG labels and accessibility text, light/dark and narrow/mobile rendering where possible. Run available repository checks from a safe local checkout when supported; report the actual commands and results. A missing tool or unavailable rendering is an unverified check, not a pass. Do not claim human review, security audit, or publication. Leave human-only boxes unchecked.

7. Return the result for a human reviewer.
   If a writable local fork/branch is available, prepare the files and a reviewable diff. When the contributor authorizes GitHub submission, commit to their fork or contributor branch and open a draft PR targeting the original repository's main branch. Do not require a tracking Issue first. Otherwise return complete files or a downloadable package with exact target paths. Lead with the completed item(s) and one next action. Use short numbered actions (maximum five at once), put optional technical detail in a separate section, and make progress and blockers explicit. Write GitHub coordination text in English; human-facing explanation may use TARGET_LANGUAGE. Include a short summary in TARGET_LANGUAGE, the proposed tracking-issue/PR checklist, source revision for each item, tests actually run, unresolved terminology/questions, and precisely what the human must read and confirm. For a volunteer without Git, return a ready-to-post comment with the actual translation in the existing language issue or general translation issue #116 and the complete translated Markdown file(s) or downloadable package; mark any human review as pending until actually performed. In ONE stop after that page; in ALL include a resume instruction with exact remaining scope. Do not merge, publish, push, change live Wiki/Issues/Releases, or modify main without explicit authorization. A contributor-authorized draft PR is a review submission, not publication. Do not request wallet keys or other secrets. If the batch cannot be completed, mark remaining items unfinished and provide a resumable handoff. No fabricated completion.
```

The AI output is a translation draft. A human who knows the target language must compare it with the original and confirm the review before a maintainer merges it. Automated checks supplement that review; they do not establish linguistic or factual equivalence.
