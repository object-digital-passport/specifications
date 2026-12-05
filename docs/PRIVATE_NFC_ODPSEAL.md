# ODP 0.8 proposal: private NFC authentication and .odpseal

Status: experimental design, 2026-12-05. Not a deployed feature, not normative for 0.7, not a claim of hardware validation. Implement and review in Playground first. This proposal replaces the **public symmetric key** model of SPEC §6 for a future generation; never reinterpret an existing 0.7 anchor or mutate its commitments.

## 1. Goal and trust boundary

Use commercially available NTAG 424 DNA TagTamper stickers for private, server-independent live authentication. A public .odpass remains freely distributable. A separately encrypted .odpseal gives an authorized holder the ability to verify a live tag. No tag key is published on-chain, in a public bundle, URL, QR, API, logs, analytics or public fixture. No ODP-operated key server is required.

The original issuer performs live authentication before mint and reports the result; a registry commitment proves integrity of the report, not independent presence of hardware at mint. Anyone holding the symmetric key can emulate the response. A fresh authentication prevents passive replay and ordinary copying by outsiders without the secret, but not relay, invasive hardware compromise, malicious provisioning, transfer of an intact seal, or counterfeit contents. Manufacturer originality signatures are static evidence of chip origin, not live proof or object authenticity. Do not equate key possession, seal status or registration with legal ownership. Physical anchors and human comparison remain required.

## 2. Public anchor (candidate schema)

Use an explicit new profile, `odp-ntag424-ev2-private-v1`, model `NTAG424DNA_TAGTAMPER`, and the following data in the existing NFC anchor:
- `uid`: 7-byte real chip UID, 14 lowercase hex characters, obtained under authenticated GetCardUID (do not confuse randomized anticollision identifiers with UID).
- `sealId`: 32 random bytes, 64 lowercase hex characters, generated before mint and unique per binding.
- `keyCommitment`: SHA-256, 64 lowercase hex characters; calculation below.
- `profile`: exact profile string above; `keyNo`: integer 1 (dedicated verification application key).
- `model`, `installedAt` and optional notes describing installation; an optional registration observation may record the issuer-reported tamper status and UTC time. No raw AES key or reusable authentication transcript.
- Generation and issuer context are obtained from the validated bundle and registry receipt; schema review must ensure the pre-mint context is available independently.

Candidate commitment (bytes, not concatenated hex text):
```
SHA256(ASCII("ODP-SEAL-KEY-V1") || 0x00 ||
       uint256_be(chainId) || coreAddress20 || issuerWallet20 ||
       sealId32 || uid7 || 0x01 || Kverify16)
```
All lengths fixed; addresses are decoded 20-byte values; chainId is unsigned 32-byte big-endian. Kverify is generated uniformly with a cryptographic RNG, never a password or derived from UID. Domain identifies this exact profile. Commit via the existing canonical anchor and data hashes. No hash of encrypted file bytes: re-encryption must not invalidate an anchor. Validate with independently generated cross-language vectors before adoption. A commitment does not prove that the key was ever installed.

In 0.7 the assigned passportId is null in the hashed pre-mint document and allocated on mint. Do not hash the future ID or final dataHash into this pre-mint commitment. After mint, bind the private file and tag carrier to the actual receipt. Do not claim global UID uniqueness; a duplicate guard, if desired, needs separately reviewed scope and contract/index rules.

## 3. Portable companion file

Extension: .odpseal. Candidate v1 format: bounded UTF-8 JSON, no BOM, no duplicate keys, no unknown fields, no coercion. No ZIP or nested archive. Max file size 16 KiB; strict lowercase hex with exact lengths; reject malformed input before KDF. Never auto-upload, preview plaintext or open in a web verifier.

Envelope fields:
- `header`: object with `format: "odpseal"`, `version: 1`, `kdf: "argon2id-v19"`, `memoryKiB: 65536`, `iterations: 3`, `parallelism: 4`, `salt` (16 random bytes hex), `aead: "chacha20-poly1305"`, `nonce` (12 random bytes hex).
- `ciphertext`: lowercase hex of encrypted payload followed by the 16-byte AEAD tag. Reject short/oversized values.
- Associated data is the UTF-8 RFC 8785 canonical JSON of header; all header keys/values above are ASCII. Reject unsupported versions and parameter changes rather than allocating attacker-chosen resources.
- Argon2id v19 derives 32 bytes from UTF-8 NFC-normalized passphrase, no trimming, 16-byte salt, parameters above; use a high-entropy generated recovery phrase, not a PIN or account password. ChaCha20-Poly1305 RFC 8439 with derived key, fresh nonce and authenticated header. Fresh salt and nonce on every export; authenticate before parsing decrypted data. Use vetted libraries; benchmark mobile memory and interoperability.

Encrypted payload (canonical JSON, exact fields):
```json
{
  "profile": "odp-ntag424-ev2-private-v1",
  "chainId": "80002",
  "coreAddress": "0x<40 lowercase hex>",
  "issuerWallet": "0x<40 lowercase hex>",
  "passportId": "<actual assigned ID>",
  "dataHash": "<64 lowercase hex>",
  "sealId": "<64 lowercase hex>",
  "uid": "<14 lowercase hex>",
  "keyNo": 1,
  "verificationKey": "<32 lowercase hex>"
}
```
Example placeholders are not valid fixtures. chainId is canonical unsigned decimal string without leading zeroes, bounded to uint256; passportId validated by the pinned generation. Compare all fields to independently validated passport and receipt, recompute commitment in constant time before any NFC operation. No master, write or recovery administration key in this verification-only file. Local Keychain item must be scoped by generation, dataHash and sealId; device-only storage by default, explicit encrypted export/backup with consent. No secrets in crash reports, debug APDUs, clipboard or public .odpass exports. File password rotation only re-encrypts the same key; it does not revoke previous copies.

## 4. Safe provisioning state machine

Only an explicit issuer action may provision. Read-only verification never changes a tag. Use disposable test tags and official NXP documentation. No production mutation until physical acceptance. Never assume a blank-looking sticker has factory keys.

1. PRECHECK: obtain consent to inspect; select correct application, identify model/version, original signature and real UID, inspect key versions, file access rights, communication mode, tamper configuration/status and failure-counter policy. Authenticate only with explicitly known authorized credentials; never brute-force. Abort on unexpected or pre-personalized state. Verify physical installation, intact loop and NDEF capacity. Show irreversible actions separately; bind consent to UID, intended settings and sealId. No writes before that consent.
2. RECOVERY_PREPARED: generate independent random AES keys for slots 0–4; reserve key 0 for administration, key 1 only for verification; remaining slots private and unused by baseline profile. Persist encrypted old and intended new credentials, UID, settings and per-step journal before mutation. Verify recovery copy can be decrypted. Administrative recovery is a separately protected local record or encrypted backup, not .odpseal. No global derivation key, no secret in public artifacts.
3. PERSONALIZE: use authenticated secure messaging and NXP-defined ChangeKey, read back via fresh authentication after each mutation; record outcomes durably. Change master last after other credentials and access policy are validated. Never repeatedly guess old/new keys after an ambiguous response: pause, use known recovery state and documented failure limits. Do not expose keys in diagnostics. Confirm irreversible TagTamper activation explicitly; only activate on verified intact suitable labels. If already enabled, inspect rather than re-enable. Never claim that opening is reversible.
4. PREMINT_VERIFIED: provision a protected binding record containing sealId and version in available protected file (candidate: file 03, exact layout/access matrix to be validated). Require authenticated full-mode read for that record and GetTTStatus; verify command MAC, encryption, status and response integrity. Verify read/write/change rights; no verification key write/admin rights. Fresh EV2 authentication with key 1, real UID, sealId and authenticated intact status. Record issuer observation, not raw reusable proof. Avoid chain/network requests while NFC session is open. If read-back fails, stop; no mint.
5. MINT_PENDING: close NFC session, construct canonical .odpass commitments and mint only after explicit user approval in the selected environment. Persist transaction hash and pending state before retries; resolve receipt/finality and reorgs before finalization; do not mint twice. No mainnet in Playground.
6. FINALIZE: reopen NFC with known authorized credentials, confirm same authenticated UID and sealId; write correct generation-specific carrier (camera-compatible URI only if adopted). Verify exact NDEF and then set read public / write and read-write never / change never if supported by validated policy. Check both actual file rights and CC interoperability; a read-only CC alone is insufficient. Verify protected binding record and tamper status after fresh key-1 authentication. If irreversible locking makes key rotation or replacement impossible, disclose that before approval. Do not present an incompletely finalized passport as a fully verified seal. If mint succeeded but tag finalization failed, resume against same receipt or mark incomplete; never silently replace tag.
7. EXPORT: generate final encrypted .odpseal using assigned passport ID and dataHash; verify round trip and commitment; store separate admin recovery; show user explicit public/private export options. Only after all checks report finalized.

Exact APDU encoding, access matrix, tamper status byte semantics (including historical/open/invalid/unsupported) and recovery procedure MUST be tested against each supported chip revision and official datasheet before production. No speculative permanent writes or disabling of hardware protections. Maintain separation of NFC session and wallet/network work.

## 5. Private live verification

1. Validate bundle, generation, canonical hashes and registry receipt (or show cached/offline integrity separately; no fresh chain-status claim offline).
2. Import/decrypt companion locally; compare all identifiers and commitment, reject mismatched or unsupported files before NFC.
3. Start fresh NFC session; AuthenticateEV2First key 1 with fresh CSPRNG challenge, validate both authentication steps; use verified secure messaging with correct transaction identifier/counter and MAC. No captured-response acceptance. GetCardUID, protected sealId and GetTTStatus with authenticated response; check expected carrier and access policy where possible. Do not retry unknown keys automatically.
4. Distinguish current intact loop, historical opening, invalid/unsupported, read failure, missing key and verified status. Require both intact current and no recorded opening for intact result, where supported; never infer intact from NDEF mirror alone. If protected data or authenticated tamper result is missing, report partial verification, not full success.
5. Report separately: passport integrity, chain registration freshness, holder-key match, live AES authentication, authenticated UID/binding, tamper state, carrier/lock status and human object comparison. Without .odpseal, show private NFC check unavailable, not invalid passport. No public green “genuine” stamp.

## 6. Transfer, loss and replacement

A verification credential is not an ownership token. Sharing .odpseal transfers verification ability, not exclusive control; the former holder may retain a copy. Never share administrative recovery by default. If key lost, public passport remains readable; distinguish unrecoverable verification from fraud. If leaked, treat that binding as compromised. For initial prototype no key rotation/rebinding: do not rewrite immutable commitments or silently accept new keys. Future signed append-only re-sealing/revocation with explicit authority, epoch, previous/new commitment and conflict handling needs separate protocol review; test whether chosen lock policy permits it. Re-encrypting the same companion does not revoke a key.

Legacy 0.7 anchors with published AES keys are publicly forgeable by key holders; deleting a file does not make an already-disclosed key secret. Never silently upgrade them to private assurance. New binding requires explicitly approved future mechanism or new passport according to generation rules.

## 7. Acceptance gates and implementation plan

- Schema/Swift Core: versioned anchor/profile, strict parser, canonical vectors, commitment and AEAD known-answer vectors, cross-language export/import, no changes to 0.7 vectors or ABI.
- Apple App: separate private export/import and Keychain, protected recovery journal, UID-bound consent, no network in NFC session; state machine with interruption recovery and truthful independent status labels (Russian UI localization).
- Playground: synthetic wallet-free flow first, then Localnet/Amoy with pinned source commit, ABI, SDK, chainId and addresses; actual sticker tests separately with test keys only. No secrets in repo even for real test tags.
- Negative cases: tampered header/ciphertext, wrong password, wrong passport/chain/issuer/UID/sealId/key, malformed or oversized envelope, public export leakage, default key remaining, wrong key lockout risk, NFC interruption at every write and after mint, repeated mint, replay, unauthenticated tamper text, loop open/reclosed, label removal, NDEF overwrite attempts and recovery from backup. Demonstrate that a key holder can simulate a valid response; never claim resistance against that adversary. Record which tests are simulated vs real.
- Release gate: two implementations agree on vectors, independent cryptography/security review, repeated real iPhone tests on actual tags, physical installation tests, recoverability and failure handling verified. No stable release or mainnet deployment implied.

## References

- NXP NT4H2421Tx: https://www.nxp.com/docs/en/data-sheet/NT4H2421Tx.pdf
- NXP AN12196: https://www.nxp.com/docs/en/application-note/AN12196.pdf
- RFC 9106: https://www.rfc-editor.org/rfc/rfc9106
- RFC 8439: https://www.rfc-editor.org/rfc/rfc8439
- RFC 8785: https://www.rfc-editor.org/rfc/rfc8785
- Research issue: https://github.com/object-digital-passport/specifications/issues/119
