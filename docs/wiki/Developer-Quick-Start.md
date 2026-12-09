# Developer quick start

**🇬🇧 English** · [🇷🇺 Русский](Developer-Quick-Start-ru.md) · [Home](Home.md)

**Type:** tutorial · **Version:** v0.7 · **Status:** informative

Goal: reproduce reference document checks locally, without sending a transaction or connecting a wallet.

**What are reference examples (test vectors)?** They are prepared inputs and known correct results, such as an object description and its expected hash. When different applications produce the same correct result, this helps check that they follow the same standard rules.

## Prerequisites

Git, Node.js 22.10 or later, and npm. Use the pinned SPEC/source revision.

```bash
git clone https://github.com/object-digital-passport/specifications.git
cd specifications
git checkout 664455e981ccbbb62859ea5f78495fee316e32b5
cd chain
npm ci
npm run vectors
```

Expected result: the command exits with code 0. If it fails, retain the error output and check the Node version and revision. Installation fetches dependencies; the vector check needs no network write.

For the full local repository check use `npm run check`; this does not establish arbitrary client conformance to the entire SPEC.

## What to read next

[Vector documentation](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/schema/vectors/README.md) describes physical, digital, mixed and edition examples. Test vector secrets are public; never use them for real editions.

For client implementation, select the generation and read the client requirements first. Do not run deploy scripts for this tutorial.

## Related pages

- [AI agent source map](Agent-Guide.md)
- [Versions and Releases](Versions-and-Releases.md)

## Normative source

[SPEC v0.7, pinned revision](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#10-hashing-normative) · [Current SPEC](https://github.com/object-digital-passport/specifications/blob/main/SPEC.md)

This guide explains the rules; it does not replace the English SPEC. A standard capability is not evidence of client readiness.
