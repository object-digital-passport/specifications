# Wiki review / Редакторское ревью

These are new bilingual drafts grounded in SPEC at `664455e981ccbbb62859ea5f78495fee316e32b5`. The existing wiki could not be fetched through the current connection (separate specifications.wiki.git repository). Page names were recovered from docs/scripts/update-wiki-nav.sh; current page contents were not inspected. No existing wiki page has been overwritten.

[Русская главная](Home-ru.md) · [English home](Home.md)

Before publication: clone the wiki locally, review every existing page and reconcile useful material with these drafts; review the diff and verify all links, diagrams and client claims. Do not copy REVIEW.md itself. Replace draft relative .md links in the Specifications README with published wiki URLs only after approval and publication. In wiki pages convert relative Markdown page links to wiki page URLs or extensionless page names, then test navigation. Preserve historical explanations where useful and clearly identify their generation. No changes to SPEC, releases, main or the live wiki are authorized here.

## Updated review structure

36 pages, 18 bilingual pairs. Public navigation follows reader goals and roles; the catalogue retains Diátaxis types and audience. [Editorial rules](../documentation-rules.md) · [Reader evaluation](../reader-tests.md) · [Agent index](../../llms.txt) · [Catalogue](../wiki-catalogue.json).

Run `node editorial-review/check-wiki.mjs` from the repository root before publication. Optional `--full` generates an English aggregate on demand. The root AGENTS.md and llms.txt in this branch are drafts; update paths and publish llms.txt at the website root only after approval. No automatic Wiki sync or public discovery endpoint was installed.

## Static diagram assets

When publishing the Wiki to the separate Wiki repository, copy `editorial-review/assets/hash-verification-{ru,en}.svg` and `editorial-review/assets/roadmap-flexible-{ru,en}.svg` into a Wiki `assets/` directory, update image paths from `../assets/` to `assets/`, and check actual rendering. For publishing organization and Specifications READMEs, carry the necessary assets and rewrite their relative paths to match their destinations. The current review paths intentionally work inside the review branch.

Public-facing pages omit editorial-draft wording in their navigation; the branch, catalogue and this review note retain the unpublished review status. Public release summaries avoid internal build identifiers, which remain in the agent guide, manifest and approved build evidence. Detailed safety and conformance evidence remains in technical sources.
