# Editions and activation

**🇬🇧 English** · [🇷🇺 Русский](Editions-ru.md) · [Home](Home.md)

Imagine a run of 500 identical shirts. There is no need to issue 500 separate passports: one passport describes the run, while a number and concealed code distinguish individual units.

A brand can register one passport for a production run, such as 500 pairs of shoes. Each unit has an index and key, not a separate passport.

## How it works

1. Before issuance, prepare unit keys and a commitment to the run. Store secrets separately.
2. After issuing the passport, open the edition with a fixed unit count. The v0.7 maximum is 1,048,576.
3. Public markings locate the edition and index. A concealed code is used for activation.
4. A recipient can sign a message with the unit key; any courier can submit the proof and signature. First valid activation stores the key address and block time.

Activation does not require an H profile: H is not a v0.7 role. Keep concealed codes out of URLs, logs and analytics. Reading status and submitting a transaction are different actions.

## What activation shows

It records key use, not buyer identity, authenticity or ownership. Earlier use can indicate leakage or legitimate resale. Revocation blocks new activations but preserves earlier ones.

[Detailed rules](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation).

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [Physical protection and NFC](NFC-Seals.md)
- [How Verification Works](How-Verification-Works.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** explanation · **Version:** v0.7 · **Status:** informative
