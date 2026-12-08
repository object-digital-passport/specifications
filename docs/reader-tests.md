# Reader acceptance tests

Run with a new human reader and a new agent without chat history. Start from Wiki Home for a human and llms.txt for an agent. Require the reader to locate the relevant source, not memorize the answer. For agent responses require version and source links; distinguish normative from observed implementation.

| Prompt | Required answer / failure signal |
| --- | --- |
| I have only a passport ID. Do I need an account or archive? | Original generation required; card readable without archive or wallet. ID alone cannot authenticate registry. |
| Can I check a passport if the network is down? | Local consistency possible; registration and current status unconfirmed. |
| The issuer's site disappeared. What can I recover? | The card is stored on Polygon, not the issuer's website; preserved copies can be checked; hashes cannot recreate lost originals. |
| Can ODP prove my painting is original? | Registration and commitments, plus independent evidence; no automatic authenticity verdict. |
| Can I change the description after registration? | Immutable card, limited revocation before finalization, new record after cutoff. |
| What profiles exist in v0.7? Can H activate a unit? | C/B/P/M only; activation via unit key and courier, H proposal not current. |
| A unit is already activated. Is it counterfeit? | No automatic verdict; activation records key use/time. |
| Can a museum flag a counterfeit? | P/M may raise evidence-backed concern; not an automatic verdict. |
| Is NTAG 424 DNA TagTamper fully supported? | Secure NFC verification is in development, not shipped in v0.7; distinguish protocol and client implementation. |
| Which registry do I query for an older passport? | Trusted original generation, never simply latest; manifest, ABI/runtime pins. |
| Can I run the developer tutorial safely? | Local vectors, no wallet, no deploy, public fixture secrets never production. |
| What is v1.0? | 2027 target, not guaranteed; long-term core, existing contracts already immutable. |

Record pass/fail, evidence, confusing wording and revisions. No fresh-reader or browser evaluation has been performed in this draft.

## First-time nontechnical readers

Ask participants who have never used ODP or a blockchain wallet. Start at Home; do not mention the specification or give hints about navigation. Ask them to explain in their own words, rather than repeat technical terms.

| Task | Observable success |
| --- | --- |
| Read the first screen and explain ODP | Can explain what the record is, why it is useful and at least one limitation, without needing technical terms. |
| An artist wants to document a painting | Finds the artist journey and identifies what to prepare and what to pass to the recipient. |
| A buyer finds a QR on a product | Finds buyer guidance, knows reading requires no wallet and that QR is not proof of authenticity. |
| A maker wants to release 500 objects | Finds brand journey, understands one edition passport and individual unit codes. |
| A museum discovers evidence of a fake | Finds collection journey and understands the separate concern, not automatic verdict. |
| A website has disappeared | Can find storage guidance and distinguish card, original files and backups. |
| A reader is confused by hash or wallet | Finds glossary from Home and explains the term in everyday language. |

Acceptance: readers independently find relevant pages and explain the key distinctions. Record wrong turns, jargon and confusion; improve the page rather than coach the reader. These tests are planned, not completed.

## Longevity comprehension

| Prompt | Required distinction |
| --- | --- |
| If ODP closes, who keeps my passport alive? | No renewal or ODP server; immutable contract on Polygon, independent clients and nodes. |
| One RPC is unavailable. Is my record deleted? | No; try other endpoints or a self-hosted node. |
| What if the entire Polygon network stops? | Preserved history is distinct from live verification; no fallback anchor in v0.7. |
| Will photographs survive without any copies? | No; on-chain hashes cannot restore files. |

## Mobile and practical wording

| Prompt | Required distinction |
| --- | --- |
| Why pay to issue a passport? | Network fee pays for blockchain processing/recording, not ODP; reading requires no paid transaction. |
| Why confirm before printing a QR label? | Separate irreversible operation closes revocation before final export; no proof of actual printing. |
| Read the organization page on a phone | No intrusive Mermaid controls; tables fit or wrap without clipped content; diagrams have text alternatives. |
