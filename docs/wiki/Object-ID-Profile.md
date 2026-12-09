# Profiles and Object ID

**🇬🇧 English** · [🇷🇺 Русский](Object-ID-Profile-ru.md) · [Home](Home.md)

When an artist, shop or museum creates a passport, readers need to distinguish the person or organization registering information from the described object. That is why profiles and passports have separate identifiers.

A profile answers “who registered the information?” A passport answers “which object was described?”

| v0.7 profile | Intended for |
| --- | --- |
| C | Creator |
| B | Brand |
| P | Professional |
| M | Museum or collection |

The wallet holder chooses the type. It does not establish profession, identity or institutional status. Profiles are permanent; do not publish secrets. Only B can issue editions; the other types issue unique passports. Recipients need no profile to read records.

Physical descriptions use the [ICOM Object ID](https://icom.museum/en/resources/standards-guidelines/objectid/) approach: record features that help identify an item. Describe title, materials, dimensions, distinguishing features and photograph; preserve the original file and hash for digital objects. Exact required fields depend on passport type; see SPEC §9.

P/M expert statements are added separately without altering the issuer's record. Independent directories help associate profiles with organizations but are not central identity authorities. A client may display an organization name only for an active listing with the directory operator identified.

[SPEC §3](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#3-profile-id) · [Passport §9](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#9-passport-json) · [Directories](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#2210-institution-identity-and-independent-directories-a6)

Unfamiliar terms? [Plain-language glossary](Glossary.md).

## Related pages

- [Prepare and issue a passport](Issue-a-Passport.md)
- [Statements and concerns](Statements-and-Concerns.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#3-profile-id) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.

**Type:** reference · **Version:** v0.7 · **Status:** informative
