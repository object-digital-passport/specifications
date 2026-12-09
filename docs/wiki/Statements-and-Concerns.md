# Statements and concerns

**🇬🇧 English** · [🇷🇺 Русский](Statements-and-Concerns-ru.md) · [Home](Home.md)

Imagine a museum receives a painting, and later examination reveals information absent from the original description. ODP lets a new statement exist beside the original record rather than replacing it.

When an expert finds a mismatch, the original record cannot be rewritten. v0.7 provides separate statements instead.

## Prepare a statement or concern

1. Locate the original passport and generation. Compare the object, description and evidence.
2. Check profile permissions: registered P/M profiles can publish institutional proofs and concerns.
3. Prepare the document. A concern requires a nonzero SHA-256 reason-document hash; a URL is optional. An institutional proof may omit the hash, but a URL requires one.
4. In a compatible implementation, review what will be published and explicitly confirm the transaction. An institutional proof targets an existing nonrevoked passport; a concern may also target a revoked one.
5. When reading, check author, date, content and withdrawal independently. A concern's original raiser can withdraw it and later raise a new episode.

A concern means a profile reported a problem, not an automatic counterfeit verdict. Statement counts are not ratings.

[Concerns](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#concerns) · [Statement journal](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#statement-journal-normative-lifecycle).

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [How Verification Works](How-Verification-Works.md)
- [Profiles and Object ID](Object-ID-Profile.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#4-institutional-statements-and-affiliation) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** how-to · **Version:** v0.7 · **Status:** informative
