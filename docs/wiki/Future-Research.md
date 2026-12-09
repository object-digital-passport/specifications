# Future research

**🇬🇧 English** · [🇷🇺 Русский](Future-Research-ru.md) · [Home](Home.md)

Research prepares future decisions; it does not establish a deployed capability. The research plan [#206](https://github.com/object-digital-passport/specifications/issues/206), hardware investigation [#119](https://github.com/object-digital-passport/specifications/issues/119) and release checklist [#202](https://github.com/object-digital-passport/specifications/issues/202) distinguish prototypes from mandatory stable-release gates.

## Security over decades

Evaluate post-quantum cryptography and the underlying blockchain separately. Explore owner-authorized migration between signature algorithms and external wallets, and safe recovery. The goal is to preserve passport identity and historical evidence without changing the stable core. No chain or algorithm is selected by this page.

## Physical identification beyond today's NFC

| Topic | Question |
| --- | --- |
| NTAG 424 DNA TagTamper | Test read-only ECC originality, safe enrollment, authenticated chip responses, tamper detection and recovery on real hardware. |
| Licensed LRP originality | Clarify NXP licensing, irreversible configuration, key custody and offline verification. Licensed enrollment checks must not become mandatory for public verification. |
| Alternative chips | Evaluate NTAG X DNA, Infineon OPTIGA Authenticate NBT, Java Card/JCOP and other available options: public challenge-response, non-exportable keys, price, availability, compatibility and physical protection. |
| Physical Identity Agility | Test an independently defined future NFC or non-NFC profile on an existing passport without changing the original core or its commitments. |
| Evidence and limitations | Separate manufacturer origin, fresh chip authentication, binding, tamper state and object comparison. Evaluate emulation, replay, relay, transfer and unpowered tamper risks. |

## Candidate architecture, not approved ABI

The proposed separation is a hardware-neutral immutable core, an isolated append-only binding journal, optional versioned profile discovery and primarily local independent verification modules. Compare reuse of the generic extension catalog and journal with dedicated satellites. Demonstrate enrollment, replacement including lost hardware, evidence renewal and direct verification without official services. Preserve historical bindings and disclose weaker continuity evidence.

## Other research

- Long-term archived registration evidence, cryptographic renewal and recovery if a chain fails.
- Independent extensions, new profile prefixes, resource limits and anti-spam measures.
- Open interoperability and economic accessibility, including sponsorship, university onboarding and a possible medicine-batch pilot.

[Research repository](https://github.com/object-digital-passport/research) · [Playground](https://github.com/object-digital-passport/playground) · [Detailed NFC plan #206](https://github.com/object-digital-passport/specifications/issues/206) · [v1.0 checklist #202](https://github.com/object-digital-passport/specifications/issues/202)

The choice of hardware, exact schemas and vendor terms remains open. Actual device results and independent security review are required; neither originality signatures nor scans alone prove object authenticity.

---

Plans and research are not normative rules. [English SPEC v0.7](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#14-versioning) defines the rules of the deployed generation. The English planning sources take precedence over translations.
