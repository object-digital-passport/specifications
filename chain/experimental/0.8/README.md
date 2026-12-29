# 0.8 core prototype (experimental)

**Status: draft, experimental.** Not a release, not audited, not deployed, no compatibility promise. **Do not use it for real passports.** The deployed protocol is 0.7; nothing in this folder changes its contracts, schemas, ABI, vectors or build. Requirements come from issues #202 and #206 (text of 2026-12-22). Method names, delays, limits and storage layout are candidates.

## Contents

| Path | What it is |
| --- | --- |
| `contracts/ODPCorePrototype.sol` | The core: profiles, key rules, signed actions, passports. No administrator, proxy, delegatecall or call to an extension |
| `contracts/ODPSigners.sol` | Internal library: account, ERC-1271 and ERC-7913 checks. The only external call: `staticcall` with 7,500,000 gas, signer up to 4,096 bytes, signature up to 8,192 bytes, answer of exactly 32 bytes |
| `contracts/IODPCoreReads.sol` | Bounded reads for clients and extensions, ERC-165 |
| `contracts/test/` | Hostile signer, sample extension, broken extension, and a **stand-in** ERC-7913 verifier that is not cryptography |
| `support/key-rules.mjs` | Copy of the approved key-rule model. It differs from the original by the exported transitions, an added first comment line and the version label in the next comment, so it is not byte-identical. SHA-256 of the unmodified original, which is not in this repository: `0582a16b3977fa1efc7486d1d8e8a7541b4f7379f59c9d55bd1bf1b0b4cf08b4` |
| `measurements.md`, `measurements.json` | Size and gas, written by `measure.js` |

ID formatting and the UTC calendar are imported from the 0.7 `ODPPassportLib`.

## Run

From `chain/`, after `npm ci`. Compiler settings are those of the project; only a local simulated network is configured.

```bash
npx hardhat --config experimental/0.8/hardhat.config.ts compile
npx hardhat --config experimental/0.8/hardhat.config.ts test mocha --no-compile                               # all tests, about a minute
npx hardhat --config experimental/0.8/hardhat.config.ts test mocha --no-compile experimental/0.8/test/keys.test.js   # one file; files are independent
npx hardhat --config experimental/0.8/hardhat.config.ts run --no-compile experimental/0.8/measure.js
```

## How it works

- **Keys.** Each role (working, reserve) has a list of revisions with a start time. A pending change is the last entry with a start time `T` in the future. One function, "last entry that started by this time", answers current state, history and signature checks, so a change takes effect at `T` without a transaction.
- **Replay.** A message is spent by its EIP-712 digest. The reserve key also has its own counter. For issue the nonce is the operation ID.
- **Issue.** The request hash covers the content, issuing profile, operation ID and co-issuers, not the key or deadline. Repeating it returns the first passport without checking a signature, because nothing is written.
- **Time in one second.** Several key revisions can share a timestamp. Every record therefore stores its key revision and a global sequence number; do not derive the authorizing key from time.

## Tests

`keys`, `passports` (also signers and extensions) and two `model-*` files. The model comparison visits every state that the approved model reaches (320 with a reserve key, 193 without) and requires the contract to accept exactly the moves of the model. Not shown here: a real post-quantum verifier, a public test network, WalletConnect or other wallets, an independent security audit. The comparison covers the scenario of that model only: a thief who has the working key, whole days, one owner's transaction in flight.

## Open points

1. **Working-key nonce.** The requirement says "nonce". A sequential nonce would let a thief who holds the working key advance it and keep invalidating the owner's signed closure or cancellation, which contradicts the model. The prototype accepts any number and spends the digest.
2. **Unused signatures cannot be withdrawn one by one.** They end with the deadline or a change of the working key. A co-issuer is in the same position. Decide on a maximum deadline or a withdrawal action.
3. **Theft claim only in recovery.** Closure by the reserve key cannot record one; recover first, then close.
4. **An unusable reserve hash.** Nothing proves control of a reserve key when it is set. If the hash is wrong, the profile cannot be closed and the hash can be replaced only after 30 days.
5. **Equal keys.** The core compares signer descriptions. It cannot see that two descriptions have one controller.
6. **Cancelled proposals.** A key that never came into force can be proposed again.
7. **Joint records.** Only the issuing profile can revoke or finalize. At most 7 co-issuers. Both are choices of the prototype.
8. **Editions.** The activation contract must be a non-zero address; the core does not check its code. An edition without one cannot be declared.
9. **Accounts with delegated code (EIP-7702).** The account's own ECDSA key is accepted first, whatever the delegated code answers.
10. **Digest rule.** Algorithm numbers accompany the content, units and revocation-reason digests. Signer and request hashes are internal keccak256 values without a number.
11. **Verifier gas cap.** 7,500,000 lets two checks fit under 2^24 gas (EIP-7825). Whether it is enough for a real post-quantum verifier, and the limits of Polygon, are not verified.
12. **Signature downgrade.** A retired key never returns, but the core does not know which method is stronger: a profile may move from a post-quantum key back to ECDSA. No rule is defined.
13. **Acceptance of issue signatures.** `getAcceptance` covers every action except issue. For an issue the passport stores the key revision of each signer and the order; the signed digests are not stored, which saves about 22,000 gas per signer.
14. **Cost of joint issue in size.** 541 bytes: the core is 18,342 bytes with it and 17,801 without (one-off build of a reduced copy, not reproduced by `measure.js`).
15. **Listing passports of a profile** is left to event indexing; it is not among the required reads.
