# How Verification Works

[Русский](How-Verification-Works-ru.md) · [Home](Home.md)

ODP verification is not a single yes/no verdict. It has separate results.

| Check | Meaning |
| --- | --- |
| Original registry | Information was registered with this ID, issuer and date; status can be read. |
| Document or file hash | Supplied bytes match the registered fingerprint. |
| Offline archive | Data are internally consistent; registration and current status remain unconfirmed. |
| Issuer | Profile and wallet are read from the registry; real-world identity is established independently. |
| Object | Compare with description, photographs and independent evidence. |

Missing files, unavailable registry, hash mismatch and revocation are different situations. None automatically establishes counterfeiting. Unsupported checks must be explicit.

A QR can be copied. It locates the record but cannot prove a physical object is bound to it. Compare a supplied photograph with the object itself, not just its hash.

Clients must use independently trusted original-generation information, not substitute the latest registry. Sources, observation time and separate results must be understandable.

[Normative §11](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#11-verification-algorithm) · [Trust boundaries §15.3](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md#153-trust-model-and-limitations)

---

Plain-language guide to v0.7, not normative specification. Standard capabilities do not establish complete client readiness. [SPEC.md](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)
