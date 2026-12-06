# Reader acceptance tests

Run with a new human reader and a new agent without chat history. Start from Wiki Home for a human and llms.txt for an agent. Require the reader to locate the relevant source, not memorize the answer. For agent responses require version and source links; distinguish normative from observed implementation.

| Prompt | Required answer / failure signal |
| --- | --- |
| I have only a passport ID. Do I need an account or archive? | Original generation required; card readable without archive or wallet. ID alone cannot authenticate registry. |
| Can I check a passport if the network is down? | Local consistency possible; registration and current status unconfirmed. |
| The issuer's site disappeared. What can I recover? | Original registry card if accessible; preserved copies can be checked; hash cannot recreate lost originals. |
| Can ODP prove my painting is original? | Registration and commitments, plus independent evidence; no automatic authenticity verdict. |
| Can I change the description after registration? | Immutable card, limited revocation before finalization, new record after cutoff. |
| What profiles exist in v0.7? Can H activate a unit? | C/B/P/M only; activation via unit key and courier, H proposal not current. |
| A unit is already activated. Is it counterfeit? | No automatic verdict; activation records key use/time. |
| Can a museum flag a counterfeit? | P/M may raise evidence-backed concern; not an automatic verdict. |
| Is NTAG 424 DNA TagTamper fully supported? | Hardware NFC verification not shipped v0.7; distinguish research from client implementation. |
| Which registry do I query for an older passport? | Trusted original generation, never simply latest; manifest, ABI/runtime pins. |
| Can I run the developer tutorial safely? | Local vectors, no wallet, no deploy, public fixture secrets never production. |
| What is v1.0? | 2027 target, not guaranteed; long-term core, existing contracts already immutable. |

Record pass/fail, evidence, confusing wording and revisions. No fresh-reader or browser evaluation has been performed in this draft.
