# ODP documentation rules

Status: editorial proposal, 2026-12-06. English SPEC at 664455e981ccbbb62859ea5f78495fee316e32b5 is the current review baseline. This guide governs explanatory documentation, not protocol rules.

## Reader-oriented structure

Use Diátaxis to choose one primary purpose per page: tutorial (guided learning with a checkable result), how-to (one practical task), explanation (why/how a concept works), reference (lookup). Put the reader's goal first. Use short paragraphs, active voice, descriptive links and familiar terminology. Define terms before using them. Preserve exact protocol identifiers. Use diagrams only if they convey information; include equivalent text and left-to-right flows where appropriate. Keep language pairs aligned by stable file names and shared meanings.

## Agent-oriented structure

Keep AGENTS.md short; route tasks to specific sources instead of inlining the whole spec. llms.txt is a discovery index, not instructions to transact or an assurance that crawlers will read it. Link to raw Markdown, the exact normative revision and machine-readable schemas. The JSON catalogue identifies each page, type, translation and normative anchor. Avoid a manually maintained llms-full duplicate; generate a combined snapshot on demand from the catalogue and current files.

## Evidence and versioning

Every page states version, status and primary normative section; link additional relevant sections at the claims they support. Keep four evidence classes separate: normative rule, implemented behavior, authenticated deployed behavior, proposal. For code claims cite the actual file and revision after reading it. For live claims cite chain and observation block/time. A sourceCommit alone does not reproduce the approved deployment build. Unknowns stay unknown. Never use promotional prose, legacy docs or proposed H/NFC behavior as authority for v0.7.

## Review gate

1. Select page type, reader, goal and scope.
2. Check authoritative source and update both languages.
3. Run the link/catalogue check. For executable instructions verify commands against package scripts and actually run them in an isolated environment before claiming success.
4. Check GitHub rendering and accessibility in light/dark and mobile view. A diagram cannot be the only source of an instruction.
5. Ask a fresh human reader and fresh agent to answer the questions in [reader-tests.md](reader-tests.md) without prior ODP context. Record failures; correct and retest.
6. Compare live Wiki pages before migration, preserve relevant material, review diff and obtain publication approval. Update the index and its public URL with the publication.

## Sources consulted

- [Diátaxis](https://diataxis.fr/), [Google technical writing](https://developers.google.com/tech-writing/one/audience), [GitHub Wiki docs](https://docs.github.com/en/communities/documenting-your-project-with-wikis): audience, structure, navigation.
- [GitHub documentation-writer, pinned](https://github.com/github/awesome-copilot/blob/43a11657b19afaa96568f4736a14f80583b8f583/skills/documentation-writer/SKILL.md): classify documentation and maintain consistent language.
- [Matt Pocock writing-for-agents, pinned](https://github.com/mattpocock/skills/blob/c31e1691f9d22911b0819d8bf8e4624fdf190a9f/skills/productivity/writing-for-agents/SKILL.md): concise context routing, source ownership and checkable completion.
- [Microsoft wiki-page-writer](https://github.com/microsoft/skills/blob/47eb3888eb42aef074fcb617931bf6e5934e45d9/.github/plugins/deep-wiki/skills/wiki-page-writer/SKILL.md), [wiki-llms-txt](https://github.com/microsoft/skills/blob/47eb3888eb42aef074fcb617931bf6e5934e45d9/.github/plugins/deep-wiki/skills/wiki-llms-txt/SKILL.md): evidence, cross-links, index. Adapted for GitHub Wiki rather than VitePress; no mandatory diagram count or full-text duplication.
- [AGENTS.md](https://agents.md/), [llms.txt proposal](https://llmstxt.org/): predictable discovery and format.
- [Anthropic doc-coauthoring](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring): fresh-reader evaluation idea; not a completed evaluation.

Third-party skills were consulted as editorial references; no external skill package or executable was installed.

## Nontechnical entry path

The first screen of Home must answer: what is it, why would I care, and what should I do next? Start with a concrete everyday situation, not the version, architecture or Diátaxis labels. Organize navigation around reader goals and roles. Keep metadata and normative citations at the bottom of public-facing pages; the catalogue retains page type and audience for agents. Explain a term on first use and link the glossary. Keep costs and relevant safety limits near the actions they affect. Preserve a separate developer/agent entry. Do not equate adding more pages with comprehension; evaluate with novice readers using reader-tests.md.

## Longevity wording

Longevity is a central ODP design principle, not a generic service-availability disclaimer. Introduce the registry as an immutable contract on the public Polygon blockchain; distinguish the project team, applications, websites, RPC providers, blockchain history and independently stored files. Do not say 'while the registry works' or imply the ODP team operates a switchable registry. Closure of the team, website or application does not delete records, and no routine renewal or ODP subscription is required. Explain original-chain availability, preserved history, multi-RPC requirements, no v0.7 fallback anchor and missing original bytes together in the storage/longevity guide (SPEC §1, §7, §15.3, §16.1). Link this explanation where relevant instead of repeating vague caveats. Never promise eternal availability or equate access failure with deletion/revocation. Retain the distinction between record persistence and current verification, and between immutable card content and separate lifecycle state.

## Mobile and product-language review

Public pages must remain readable on a narrow phone screen. Use proportional table widths rather than fixed pixel widths; keep labels short and prefer two columns over three. Use compact static SVG diagrams with meaningful alt text instead of Mermaid viewers whose zoom/navigation controls obscure content on mobile. Check actual GitHub rendering before publication. Keep images alongside the document or migrate asset paths when publishing the Wiki. Explain network fees as blockchain processing/recording costs, not ODP revenue. Explain print readiness through the practical problem of a printed label referencing a revocable passport; include the separate confirmed transaction and its irreversible effect. Describe secure NFC as in development, not shipped in v0.7; do not present it as a completed capability. Reserve detailed technical limits for the relevant guide.

## Open participation and release communication

Welcome feedback from anyone, including first-time readers with no technical skills. Offer Issues and Discussions as a way to ask how to help. Explain test vectors as reference examples with known correct outputs; use plain language in public navigation. Use only maintainer-approved public version names (v0.7 for the deployed protocol, v0.7.1 for the documentation and tooling release). Do not introduce additional public version labels or change machine-readable identifiers without explicit maintainer approval. Keep existing machine identifiers only where exact compatibility, historical audit evidence or reproducibility requires them; do not present them as release names. Do not rewrite issued archives, pinned deployment records or finalized release tags to rename a version. Show that intermediate releases may follow v0.8, without committing to a fixed sequence or date. Feedback can shape future features and plans, not rewrite already deployed immutable records. Put the add-language link on its own centered line. Keep editorial status in review metadata rather than public-facing navigation.

## Author approval and public copy

Treat the signed founder introduction as approved authored material, not a place for agent commentary. Preserve the approved wording and faithful translations. Do not append fact-check notes, editorial qualifications, new personal claims, or statements in the founder's voice without explicit approval. Report factual concerns to the founder separately, with evidence and proposed changes; seek approval before publishing any substantive correction. Keep migration, publication, review and testing-process notes in maintainer documentation, PR descriptions or review reports, not public onboarding text. This does not authorize removal of accurate protocol limitations or safety instructions. Before publication, inspect both languages of all affected reader-facing pages for unauthorized additions, internal annotations, and consistency with the approved content.

## Language navigation

Where a document has multiple language versions, use a consistent language switcher. List English first, Russian second. The current language is bold plain text, not a link; other languages link to the corresponding document. Keep the add-language link on a separate line where present. Do not mark one language as active on a shared bilingual index. Preserve normative text and historical evidence.

## Bilingual planning and single-page sources

Keep English as the normative language of SPEC and the authoritative language of planning issues. Provide separate linked English and Russian pages for Wiki and ordinary documents. When a source has to remain one page (for example an Issue), keep the complete English original visible first and put the Russian translation in a collapsed `<details>` block with `<summary><strong>🇷🇺 Русский</strong></summary>`. Treat the translation as informative; never add requirements through translation. For task lists use non-interactive translated status markers or plain bullets, not a second set of GitHub checkboxes. Keep the English list as the single source of live completion status. Reconcile translations when source text or checklist status changes. Public roadmap summaries must link to the current English planning issues; do not duplicate authoritative acceptance criteria as a separately maintained checklist or confuse them with normative protocol rules.

## Additional locales

Use one registry row per English source and target locale in TRANSLATIONS.md. Record the SHA-256 of the reviewed English bytes and source commit in the PR; legacy Russian rows remain unpinned until reviewed. A changed source produces a review warning even if the translation file was subsequently edited. For Wiki, add locale files and titles to the catalogue, reciprocal language links and sidebar links. Use the per-language tracker for progress, including single-page Issues. Automated validation cannot establish human review or linguistic equivalence.

## Separate GitHub Wiki publication

The catalogue and `docs/wiki/` on main are the reviewed source. GitHub Wiki is a separate Git repository; repository CI does not prove live publication. The [Synchronize GitHub Wiki workflow](https://github.com/object-digital-passport/specifications/actions/workflows/wiki.yml) creates a preview before the first migration. Review the complete diff and retained unmanaged entries in the job log. Then run manually on main with the exact `approved_wiki_head` and `approved_source` from that preview. Do not approve stale or unreviewed diffs. Subsequent relevant pushes to main automatically synchronize only when every previously managed file matches its recorded hash. Unexpected live edits, deletions or new-page collisions stop automatic publication. Unmanaged files are retained; ordinary non-force Git pushes preserve history and reject concurrent updates. Propose direct Wiki changes against the source repository instead.

Local preview: `bash docs/scripts/update-wiki-nav.sh`. Publish a reviewed diff using your existing Git credentials: `bash docs/scripts/update-wiki-nav.sh apply WIKI_SHA SOURCE_SHA`. The source checkout must be clean. The workflow uses its repository-scoped GitHub token; if the host denies Wiki access, report the failure. Links among catalogue pages use live Wiki URLs; relative images use raw URLs pinned to the reviewed source commit. Inspect actual rendered navigation, language links and images after publication.
