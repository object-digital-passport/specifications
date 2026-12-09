# How Verification Works

**🇬🇧 English** · [🇷🇺 Русский](How-Verification-Works-ru.md) · [Home](Home.md)

Suppose someone sends you a photograph of a painting and its passport. You need to answer two different questions: does this photo match the registered materials, and is the object in front of you the same painting? Digital checks can help with the first; the second requires examining the object.

A hash is a digital fingerprint of a file: if the file changes, its fingerprint normally changes. ODP verification is not a single yes/no verdict. It has separate results.

| Check | Meaning |
| --- | --- |
| Original registry | Information was registered with this ID, issuer and date; status can be read. |
| Document or file hash | Supplied bytes match the registered fingerprint. |
| Offline archive | Data are internally consistent; registration and current status remain unconfirmed. |
| Issuer | Profile and wallet are read from the registry; real-world identity is established independently. |
| Object | Compare with description, photographs and independent evidence. |

Missing files, inability to retrieve blockchain data, hash mismatch and revocation are different situations. An unavailable node does not mean the record has disappeared: the application must try other network nodes. None automatically establishes counterfeiting. Unsupported checks must be explicit.

A QR can be copied. It locates the record but cannot prove a physical object is bound to it. Compare a supplied photograph with the object itself, not just its hash.

Clients must use independently trusted original-generation information, not substitute the latest registry. Sources, observation time and separate results must be understandable.

[Normative §11](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#11-verification-algorithm) · [Trust boundaries §15.3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#153-trust-model-and-limitations)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [Storage and Hosting](Storage-and-Hosting.md)
- [Statements and concerns](Statements-and-Concerns.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#11-verification-algorithm) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** explanation · **Version:** v0.7 · **Status:** informative
