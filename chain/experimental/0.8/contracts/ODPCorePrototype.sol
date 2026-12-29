// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ODPPassportLib} from "../../../contracts/ODPPassportLib.sol";
import {ODPSigners} from "./ODPSigners.sol";
import {IERC165, IODPCoreReads} from "./IODPCoreReads.sol";

/// @notice 0.8 core prototype (experimental). Not a release, not audited, not deployed.
/// @dev No administrator, proxy, delegatecall or call to an extension. Every action is authorized by an EIP-712
///      signature of a profile key; the sender only pays.
contract ODPCorePrototype is IODPCoreReads, IERC165 {
    uint256 public constant SHORT_DELAY = 7 days;
    uint256 public constant LONG_DELAY = 30 days;
    uint256 public constant REVOCATION_PERIOD = 72 hours;
    uint256 public constant MAX_THEFT_AGE = 90 days;
    uint256 public constant MAX_CO_ISSUERS = 7;

    // ─── Signed messages ──────────────────────────────────────────────────────

    /// @dev `profileId` of the signed Authority is taken from the action, not from here.
    struct Auth {
        uint32 keyRevision;
        uint256 nonce;      // working key: any unused number; reserve key: `reserveNonce`; issue: the operation ID
        uint64 deadline;    // last valid second
        address executor;   // only allowed sender; zero = anyone
        bytes signer;       // 20-byte address, or ERC-7913 `verifier || key`
        bytes signature;
    }

    struct PassportRequest {
        string profileId;
        bytes32 operationId;
        string title;             // 1..128 bytes
        string shortDescription;  // 1..256 bytes
        uint32 contentAlgorithm;
        bytes32 contentDigest;
        uint64 editionQuantity;   // type B only; 0 = no edition
        uint32 unitsAlgorithm;
        bytes32 unitsDigest;
        address activationContract;
        string[] coIssuers;       // strictly ascending; every one of them signs
    }

    bytes32 private constant DOMAIN_TYPEHASH =
        keccak256("EIP712Domain(string name,uint256 chainId,address verifyingContract)");
    bytes32 private constant NAME_HASH = keccak256("ODP 0.8 core prototype (experimental)");
    bytes32 private constant AUTHORITY_TYPEHASH = keccak256(
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant REGISTER_TYPEHASH = keccak256(
        "Register(Authority authority,bytes1 profileType,bytes32 workingKey,bytes32 reserveKey)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant CHANGE_WORKING_TYPEHASH = keccak256(
        "ChangeWorkingKey(Authority authority,bytes32 newKey)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant CHANGE_RESERVE_TYPEHASH = keccak256(
        "ChangeReserveKey(Authority authority,bytes32 newKey)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant CANCEL_TYPEHASH = keccak256(
        "CancelKeyChange(Authority authority,uint40 requestId)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant RECOVER_TYPEHASH = keccak256(
        "Recover(Authority authority,bytes32 newWorkingKey,bytes32 newReserveKey,uint40 theftFrom)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant CLOSE_TYPEHASH = keccak256(
        "CloseProfile(Authority authority)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant REVOKE_TYPEHASH = keccak256(
        "RevokePassport(Authority authority,string passportId,uint32 reasonAlgorithm,bytes32 reasonDigest)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant FINALIZE_TYPEHASH = keccak256(
        "FinalizePrint(Authority authority,string passportId)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)");
    bytes32 private constant ISSUE_TYPEHASH = keccak256(
        "Issue(Authority authority,PassportRequest request)"
        "Authority(string profileId,uint32 keyRevision,uint256 nonce,uint64 deadline,address executor)"
        "PassportRequest(string profileId,bytes32 operationId,string title,string shortDescription,"
        "uint32 contentAlgorithm,bytes32 contentDigest,uint64 editionQuantity,uint32 unitsAlgorithm,"
        "bytes32 unitsDigest,address activationContract,string[] coIssuers)");
    bytes32 private constant REQUEST_TYPEHASH = keccak256(
        "PassportRequest(string profileId,bytes32 operationId,string title,string shortDescription,"
        "uint32 contentAlgorithm,bytes32 contentDigest,uint64 editionQuantity,uint32 unitsAlgorithm,"
        "bytes32 unitsDigest,address activationContract,string[] coIssuers)");

    // ─── Storage ──────────────────────────────────────────────────────────────

    /// @dev One entry per revision. A pending change is the last entry with `from` in the future.
    struct Key {
        bytes32 signerHash;
        uint40 from;
        uint40 requestId;
    }

    struct Profile {
        uint40 createdAt;
        uint40 closedAt;
        uint32 reserveNonce;
        Key[][2] keys;                    // by Role; revision = index + 1
        TheftMark[] theftMarks;
        mapping(bytes32 => bool) known;   // every key of either role that is, was or is about to be in force
    }

    struct Operation {
        bytes32 requestHash;
        bytes21 passportId;
    }

    mapping(bytes17 => Profile) private _profiles;
    mapping(bytes21 => Passport) private _passports;
    mapping(bytes17 => mapping(bytes32 => Operation)) private _operations;
    mapping(bytes32 => Acceptance) private _accepted;
    uint40 private _order;                // sequence number of accepted actions

    // ─── Events and errors ────────────────────────────────────────────────────

    event ProfileRegistered(bytes17 indexed profileId, bytes32 indexed workingKey, bytes32 reserveKey, uint40 order);
    event KeyChange(bytes17 indexed profileId, Role indexed role, uint256 revision, bytes32 signerHash,
        uint256 effectiveAt, uint40 requestId);
    event KeyChangeCancelled(bytes17 indexed profileId, uint40 indexed requestId);
    event ProfileRecovered(bytes17 indexed profileId, uint40 theftFrom, uint32 lastRevision, uint40 order);
    event ProfileClosed(bytes17 indexed profileId, Role by, uint32 keyRevision, uint40 order);
    event PassportIssued(bytes21 indexed passportId, bytes17 indexed profileId, bytes32 indexed operationId,
        uint32 keyRevision, uint40 order, uint32 contentAlgorithm, bytes32 contentDigest);
    event CoIssued(bytes21 indexed passportId, bytes17 indexed profileId, uint32 keyRevision);
    event PassportRevoked(bytes21 indexed passportId, uint32 keyRevision, uint40 order,
        uint32 reasonAlgorithm, bytes32 reasonDigest);
    event PassportFinalizedForPrint(bytes21 indexed passportId, uint32 keyRevision, uint40 order);

    error InvalidProfileType();
    error UnknownProfile();
    error ProfileIsClosed();
    error Expired();
    error WrongExecutor();
    error KeyNotInForce();
    error InvalidSignature();
    error InvalidNewKeySignature();
    error AlreadyAccepted();
    error WrongNonce();
    error InvalidKey();
    error KeyAlreadyKnown();
    error ChangePending();
    error NoSuchPendingChange();
    error InvalidTheftDate();
    error UnknownRevision();
    error FutureTime();
    error UnknownPassport();
    error OperationConflict(bytes21 passportId);
    error InvalidText();
    error InvalidDigest();
    error InvalidEdition();
    error InvalidCoIssuers();
    error PassportIsRevoked();
    error PassportIsFinalized();
    error RevocationPeriodOver();
    error NoFreeId();

    // ─── Profiles ─────────────────────────────────────────────────────────────

    /// @notice The profile ID does not exist yet, so the signed Authority has an empty `profileId` and revision 1.
    function register(bytes1 profileType, bytes32 reserveKey, Auth calldata a)
        external returns (string memory profileId)
    {
        if (profileType != "A" && profileType != "B" && profileType != "C") revert InvalidProfileType();
        bytes32 workingKey = keccak256(a.signer);
        if (a.keyRevision != 1) revert KeyNotInForce();
        _checkEnvelope(a);
        bytes32 digest = _digest(keccak256(abi.encode(
            REGISTER_TYPEHASH, _authority("", a), profileType, workingKey, reserveKey)));
        if (!ODPSigners.isValid(a.signer, digest, a.signature)) revert InvalidSignature();

        uint40 order = _accept(digest, 1);
        bytes17 id = _newProfileId(profileType, order);
        Profile storage p = _profiles[id];
        p.createdAt = uint40(block.timestamp);
        emit ProfileRegistered(id, workingKey, reserveKey, order);
        _install(id, p, Role.Working, workingKey, 0, order);
        if (reserveKey != 0) _install(id, p, Role.Reserve, reserveKey, 0, order);
        return _profileText(id);
    }

    /// @notice Immediate if a reserve key is in force, otherwise after SHORT_DELAY. The new key signs the same message.
    function changeWorkingKey(
        string calldata profileId, Auth calldata a, bytes calldata newSigner, bytes calldata newSignature
    ) external {
        (bytes17 id, Profile storage p) = _profile(profileId);
        bytes32 newKey = keccak256(newSigner);
        bytes32 digest = _digest(keccak256(abi.encode(CHANGE_WORKING_TYPEHASH, _authority(profileId, a), newKey)));
        _checkAuth(p, Role.Working, a, digest);
        if (!ODPSigners.isValid(newSigner, digest, newSignature)) revert InvalidNewKeySignature();
        uint40 order = _accept(digest, a.keyRevision);
        if (_revisionAt(p, Role.Reserve, block.timestamp) == 0) {
            _requireNoPending(p);
            _install(id, p, Role.Working, newKey, SHORT_DELAY, order);
        } else {
            _dropPending(id, p);
            _install(id, p, Role.Working, newKey, 0, order);
        }
    }

    /// @notice Request by the working key: SHORT_DELAY to add the first reserve key, LONG_DELAY to replace it.
    function changeReserveKey(string calldata profileId, Auth calldata a, bytes32 newKey) external {
        (bytes17 id, Profile storage p) = _profile(profileId);
        bytes32 digest = _digest(keccak256(abi.encode(CHANGE_RESERVE_TYPEHASH, _authority(profileId, a), newKey)));
        _checkAuth(p, Role.Working, a, digest);
        _requireNoPending(p);
        uint256 delay = _revisionAt(p, Role.Reserve, block.timestamp) == 0 ? SHORT_DELAY : LONG_DELAY;
        _install(id, p, Role.Reserve, newKey, delay, _accept(digest, a.keyRevision));
    }

    /// @notice Possible only before the change takes effect.
    function cancelKeyChange(string calldata profileId, Auth calldata a, uint40 requestId) external {
        (bytes17 id, Profile storage p) = _profile(profileId);
        bytes32 digest = _digest(keccak256(abi.encode(CANCEL_TYPEHASH, _authority(profileId, a), requestId)));
        _checkAuth(p, Role.Working, a, digest);
        (bool found, Role role) = _pending(p);
        if (!found || _last(p, role).requestId != requestId) revert NoSuchPendingChange();
        _accept(digest, a.keyRevision);
        _dropPending(id, p);
    }

    /// @notice Reserve key installs both new keys at once and drops a pending change.
    /// Independent of the working-key revision, so the working key cannot block it by acting first.
    /// @param theftFrom claimed start of the theft, not more than MAX_THEFT_AGE back; 0 = no claim
    function recover(
        string calldata profileId, Auth calldata a, bytes calldata newSigner, bytes calldata newSignature,
        bytes32 newReserveKey, uint40 theftFrom
    ) external {
        (bytes17 id, Profile storage p) = _profile(profileId);
        bytes32 newKey = keccak256(newSigner);
        bytes32 digest = _digest(keccak256(abi.encode(
            RECOVER_TYPEHASH, _authority(profileId, a), newKey, newReserveKey, theftFrom)));
        _checkAuth(p, Role.Reserve, a, digest);
        if (!ODPSigners.isValid(newSigner, digest, newSignature)) revert InvalidNewKeySignature();
        if (theftFrom != 0 && (theftFrom > block.timestamp || theftFrom + MAX_THEFT_AGE < block.timestamp)) {
            revert InvalidTheftDate();
        }
        _useReserveNonce(p, a);
        uint40 order = _accept(digest, a.keyRevision);
        uint32 lastRevision = uint32(_revisionAt(p, Role.Working, block.timestamp));
        if (theftFrom != 0) {
            p.theftMarks.push(TheftMark(theftFrom, uint40(block.timestamp), lastRevision, order));
        }
        emit ProfileRecovered(id, theftFrom, lastRevision, order);
        _dropPending(id, p);
        _install(id, p, Role.Working, newKey, 0, order);
        _install(id, p, Role.Reserve, newReserveKey, 0, order);
    }

    /// @notice Permanent. Signed by the reserve key if one is in force, otherwise by the working key.
    function closeProfile(string calldata profileId, Auth calldata a) external {
        (bytes17 id, Profile storage p) = _profile(profileId);
        bytes32 digest = _digest(keccak256(abi.encode(CLOSE_TYPEHASH, _authority(profileId, a))));
        Role role = _revisionAt(p, Role.Reserve, block.timestamp) == 0 ? Role.Working : Role.Reserve;
        _checkAuth(p, role, a, digest);
        if (role == Role.Reserve) _useReserveNonce(p, a);
        uint40 order = _accept(digest, a.keyRevision);
        _dropPending(id, p);
        p.closedAt = uint40(block.timestamp);
        emit ProfileClosed(id, role, a.keyRevision, order);
    }

    // ─── Passports ────────────────────────────────────────────────────────────

    /// @notice `auths[0]` is the issuing profile, then one per co-issuer in the order of `r.coIssuers`.
    /// Repeating an accepted request returns the first passport and needs no valid signature: nothing is written.
    function issue(PassportRequest calldata r, Auth[] calldata auths) external returns (string memory passportId) {
        (bytes17 lead, Profile storage p) = _profile(r.profileId);
        bytes32 requestHash = _requestHash(r);
        Operation storage op = _operations[lead][r.operationId];
        if (op.passportId != 0) {
            if (op.requestHash != requestHash) revert OperationConflict(op.passportId);
            return _passportText(op.passportId);
        }
        _checkRequest(r, lead);
        uint256 count = r.coIssuers.length;
        if (count > MAX_CO_ISSUERS || auths.length != count + 1) revert InvalidCoIssuers();
        _checkIssueAuth(p, r.profileId, r.operationId, requestHash, auths[0]);
        bytes17 previous;
        for (uint256 i = 0; i < count; i++) {
            (bytes17 id, Profile storage co) = _profile(r.coIssuers[i]);
            if (id == lead || id <= previous) revert InvalidCoIssuers();
            previous = id;
            _checkIssueAuth(co, r.coIssuers[i], r.operationId, requestHash, auths[i + 1]);
        }

        // Every signature is verified; no external call after this line.
        uint40 order = ++_order;
        bytes21 pid = _newPassportId(order);
        _operations[lead][r.operationId] = Operation(requestHash, pid);
        Passport storage s = _passports[pid];
        s.profileId = lead;
        s.issuedAt = uint40(block.timestamp);
        s.keyRevision = auths[0].keyRevision;
        s.order = order;
        s.contentAlgorithm = r.contentAlgorithm;
        s.contentDigest = r.contentDigest;
        s.title = r.title;
        s.shortDescription = r.shortDescription;
        if (r.editionQuantity != 0) {
            s.editionQuantity = r.editionQuantity;
            s.activationContract = r.activationContract;
            s.unitsAlgorithm = r.unitsAlgorithm;
            s.unitsDigest = r.unitsDigest;
        }
        emit PassportIssued(pid, lead, r.operationId, auths[0].keyRevision, order, r.contentAlgorithm, r.contentDigest);
        for (uint256 i = 0; i < count; i++) {
            bytes17 id = bytes17(bytes(r.coIssuers[i]));
            s.coIssuers.push(CoIssuer(id, auths[i + 1].keyRevision));
            emit CoIssued(pid, id, auths[i + 1].keyRevision);
        }
        return _passportText(pid);
    }

    /// @notice By the issuing profile, up to and including REVOCATION_PERIOD after issue.
    function revokePassport(
        string calldata passportId, uint32 reasonAlgorithm, bytes32 reasonDigest, Auth calldata a
    ) external {
        (bytes21 pid, Passport storage s) = _passport(passportId);
        if (s.revokedAt != 0) revert PassportIsRevoked();
        if (s.finalizedAt != 0) revert PassportIsFinalized();
        if (block.timestamp > s.issuedAt + REVOCATION_PERIOD) revert RevocationPeriodOver();
        if (reasonDigest == 0) revert InvalidDigest();
        bytes32 digest = _digest(keccak256(abi.encode(REVOKE_TYPEHASH, _authority(_profileText(s.profileId), a),
            keccak256(bytes(passportId)), reasonAlgorithm, reasonDigest)));
        _checkAuth(_profiles[s.profileId], Role.Working, a, digest);
        uint40 order = _accept(digest, a.keyRevision);
        s.revokedAt = uint40(block.timestamp);
        s.revokedByRevision = a.keyRevision;
        s.reasonAlgorithm = reasonAlgorithm;
        s.reasonDigest = reasonDigest;
        emit PassportRevoked(pid, a.keyRevision, order, reasonAlgorithm, reasonDigest);
    }

    /// @notice Closes revocation permanently.
    function finalizePrint(string calldata passportId, Auth calldata a) external {
        (bytes21 pid, Passport storage s) = _passport(passportId);
        if (s.revokedAt != 0) revert PassportIsRevoked();
        if (s.finalizedAt != 0) revert PassportIsFinalized();
        bytes32 digest = _digest(keccak256(abi.encode(FINALIZE_TYPEHASH, _authority(_profileText(s.profileId), a),
            keccak256(bytes(passportId)))));
        _checkAuth(_profiles[s.profileId], Role.Working, a, digest);
        uint40 order = _accept(digest, a.keyRevision);
        s.finalizedAt = uint40(block.timestamp);
        s.finalizedByRevision = a.keyRevision;
        emit PassportFinalizedForPrint(pid, a.keyRevision, order);
    }

    // ─── Reads ────────────────────────────────────────────────────────────────

    function getProfile(string calldata profileId) external view returns (ProfileView memory v) {
        (, Profile storage p) = _profile(profileId);
        v.createdAt = p.createdAt;
        v.closedAt = p.closedAt;
        v.reserveNonce = p.reserveNonce;
        v.theftMarks = uint32(p.theftMarks.length);
        (v.workingKey, v.workingRevision) = _keyAt(p, Role.Working, block.timestamp);
        (v.reserveKey, v.reserveRevision) = _keyAt(p, Role.Reserve, block.timestamp);
        (bool found, Role role) = _pending(p);
        if (found) {
            Key storage k = _last(p, role);
            v.pendingId = k.requestId;
            v.pendingRole = role;
            v.pendingKey = k.signerHash;
            v.pendingEffectiveAt = k.from;
        }
    }

    /// @notice Period of a revision that is or was in force. `until` = 0 while it is in force.
    function getKey(string calldata profileId, Role role, uint32 revision)
        external view returns (bytes32 signerHash, uint40 from, uint40 until)
    {
        (, Profile storage p) = _profile(profileId);
        Key[] storage keys = p.keys[uint256(role)];
        if (revision == 0 || revision > keys.length) revert UnknownRevision();
        Key storage k = keys[revision - 1];
        if (k.from > block.timestamp) revert UnknownRevision();
        (signerHash, from, until) = (k.signerHash, k.from, p.closedAt);
        if (revision < keys.length && keys[revision].from <= block.timestamp) until = keys[revision].from;
    }

    /// @notice Key in force at the end of the given second. Several revisions can share a second;
    /// records therefore carry their own revision.
    function getKeyAt(string calldata profileId, Role role, uint256 time)
        external view returns (bytes32 signerHash, uint32 revision)
    {
        if (time > block.timestamp) revert FutureTime();
        (, Profile storage p) = _profile(profileId);
        return _keyAt(p, role, time);
    }

    function getTheftMark(string calldata profileId, uint256 index) external view returns (TheftMark memory) {
        (, Profile storage p) = _profile(profileId);
        return p.theftMarks[index];
    }

    function getPassport(string calldata passportId) external view returns (Passport memory) {
        (, Passport storage s) = _passport(passportId);
        return s;
    }

    /// @notice An unused operation ID returns zero and an empty string.
    function getOperation(string calldata profileId, bytes32 operationId)
        external view returns (bytes32 requestHash, string memory passportId)
    {
        (bytes17 id,) = _profile(profileId);
        Operation storage op = _operations[id][operationId];
        if (op.passportId != 0) (requestHash, passportId) = (op.requestHash, _passportText(op.passportId));
    }

    function getAcceptance(bytes32 digest) external view returns (Acceptance memory) {
        return _accepted[digest];
    }

    function isAuthorized(
        string calldata profileId, uint32 keyRevision, bytes calldata signer, bytes32 digest, bytes calldata signature
    ) external view returns (bool) {
        (, Profile storage p) = _profile(profileId);
        return _isKey(p, Role.Working, keyRevision, signer) && ODPSigners.isValid(signer, digest, signature);
    }

    function checkSignature(bytes calldata signer, bytes32 digest, bytes calldata signature)
        external view returns (bool)
    {
        return ODPSigners.isValid(signer, digest, signature);
    }

    function supportsInterface(bytes4 interfaceId) external pure returns (bool) {
        return interfaceId == type(IERC165).interfaceId || interfaceId == type(IODPCoreReads).interfaceId;
    }

    // ─── Key rule ─────────────────────────────────────────────────────────────

    /// @dev The one rule for keys in force: the last revision that started at or before `time`; none after closure.
    function _revisionAt(Profile storage p, Role role, uint256 time) private view returns (uint256) {
        if (p.closedAt != 0 && time >= p.closedAt) return 0;
        Key[] storage keys = p.keys[uint256(role)];
        uint256 high = keys.length;
        if (high == 0 || keys[high - 1].from <= time) return high;
        high--; // a pending change is a single entry, so a current lookup ends here
        if (high == 0 || keys[high - 1].from <= time) return high;
        uint256 low = 0;
        while (low < high) {
            uint256 middle = (low + high) / 2;
            if (keys[middle].from <= time) low = middle + 1;
            else high = middle;
        }
        return low;
    }

    function _keyAt(Profile storage p, Role role, uint256 time) private view returns (bytes32, uint32) {
        uint256 revision = _revisionAt(p, role, time);
        return revision == 0 ? (bytes32(0), 0) : (p.keys[uint256(role)][revision - 1].signerHash, uint32(revision));
    }

    function _isKey(Profile storage p, Role role, uint32 revision, bytes calldata signer) private view returns (bool) {
        (bytes32 signerHash, uint32 current) = _keyAt(p, role, block.timestamp);
        return current != 0 && revision == current && signerHash == keccak256(signer);
    }

    function _last(Profile storage p, Role role) private view returns (Key storage) {
        Key[] storage keys = p.keys[uint256(role)];
        return keys[keys.length - 1];
    }

    function _pending(Profile storage p) private view returns (bool, Role) {
        if (_last(p, Role.Working).from > block.timestamp) return (true, Role.Working);
        return (p.keys[1].length != 0 && _last(p, Role.Reserve).from > block.timestamp, Role.Reserve);
    }

    function _requireNoPending(Profile storage p) private view {
        (bool found,) = _pending(p);
        if (found) revert ChangePending();
    }

    /// @dev A key that never came into force may be proposed again.
    function _dropPending(bytes17 id, Profile storage p) private {
        (bool found, Role role) = _pending(p);
        if (!found) return;
        Key storage k = _last(p, role);
        emit KeyChangeCancelled(id, k.requestId);
        delete p.known[k.signerHash];
        p.keys[uint256(role)].pop();
    }

    function _install(bytes17 id, Profile storage p, Role role, bytes32 signerHash, uint256 delay, uint40 order)
        private
    {
        if (signerHash == 0) revert InvalidKey();
        if (p.known[signerHash]) revert KeyAlreadyKnown();
        p.known[signerHash] = true;
        uint256 from = block.timestamp + delay;
        p.keys[uint256(role)].push(Key(signerHash, uint40(from), order));
        emit KeyChange(id, role, p.keys[uint256(role)].length, signerHash, from, order);
    }

    // ─── Authorization ────────────────────────────────────────────────────────

    function _checkEnvelope(Auth calldata a) private view {
        if (block.timestamp > a.deadline) revert Expired();
        if (a.executor != address(0) && a.executor != msg.sender) revert WrongExecutor();
    }

    function _checkAuth(Profile storage p, Role role, Auth calldata a, bytes32 digest) private view {
        if (p.closedAt != 0) revert ProfileIsClosed();
        _checkEnvelope(a);
        if (!_isKey(p, role, a.keyRevision, a.signer)) revert KeyNotInForce();
        if (!ODPSigners.isValid(a.signer, digest, a.signature)) revert InvalidSignature();
    }

    function _checkIssueAuth(
        Profile storage p, string calldata profileId, bytes32 operationId, bytes32 requestHash, Auth calldata a
    ) private view {
        if (a.nonce != uint256(operationId)) revert WrongNonce();
        _checkAuth(p, Role.Working, a,
            _digest(keccak256(abi.encode(ISSUE_TYPEHASH, _authority(profileId, a), requestHash))));
    }

    /// @dev A message is spent by its digest, not by its nonce: with a counter, a thief holding the working key
    ///      could advance it and keep invalidating the owner's signed closure or cancellation.
    function _accept(bytes32 digest, uint32 keyRevision) private returns (uint40 order) {
        if (_accepted[digest].order != 0) revert AlreadyAccepted();
        order = ++_order;
        _accepted[digest] = Acceptance(order, uint40(block.timestamp), keyRevision);
    }

    function _useReserveNonce(Profile storage p, Auth calldata a) private {
        if (a.nonce != p.reserveNonce) revert WrongNonce();
        p.reserveNonce++;
    }

    function _authority(string memory profileId, Auth calldata a) private pure returns (bytes32) {
        return keccak256(abi.encode(
            AUTHORITY_TYPEHASH, keccak256(bytes(profileId)), a.keyRevision, a.nonce, a.deadline, a.executor));
    }

    function _digest(bytes32 structHash) private view returns (bytes32) {
        bytes32 domain = keccak256(abi.encode(DOMAIN_TYPEHASH, NAME_HASH, block.chainid, address(this)));
        return keccak256(abi.encodePacked("\x19\x01", domain, structHash));
    }

    function _requestHash(PassportRequest calldata r) private pure returns (bytes32) {
        bytes32[] memory co = new bytes32[](r.coIssuers.length);
        for (uint256 i = 0; i < co.length; i++) co[i] = keccak256(bytes(r.coIssuers[i]));
        return keccak256(abi.encode(
            REQUEST_TYPEHASH, keccak256(bytes(r.profileId)), r.operationId, keccak256(bytes(r.title)),
            keccak256(bytes(r.shortDescription)), r.contentAlgorithm, r.contentDigest, r.editionQuantity,
            r.unitsAlgorithm, r.unitsDigest, r.activationContract, keccak256(abi.encodePacked(co))));
    }

    function _checkRequest(PassportRequest calldata r, bytes17 lead) private pure {
        uint256 title = bytes(r.title).length;
        uint256 description = bytes(r.shortDescription).length;
        if (title == 0 || title > 128 || description == 0 || description > 256) revert InvalidText();
        if (r.contentDigest == 0) revert InvalidDigest();
        if (r.editionQuantity == 0) {
            if (r.unitsAlgorithm != 0 || r.unitsDigest != 0 || r.activationContract != address(0)) {
                revert InvalidEdition();
            }
        } else if (lead[0] != "B" || r.unitsDigest == 0 || r.activationContract == address(0)) {
            revert InvalidEdition();
        }
    }

    // ─── Identifiers ──────────────────────────────────────────────────────────

    function _profile(string calldata profileId) private view returns (bytes17 id, Profile storage p) {
        id = bytes17(bytes(profileId));
        p = _profiles[id];
        if (bytes(profileId).length != 17 || p.createdAt == 0) revert UnknownProfile();
    }

    function _passport(string calldata passportId) private view returns (bytes21 id, Passport storage s) {
        id = bytes21(bytes(passportId));
        s = _passports[id];
        if (bytes(passportId).length != 21 || s.issuedAt == 0) revert UnknownPassport();
    }

    function _profileText(bytes17 id) private pure returns (string memory) {
        return string(abi.encodePacked(id));
    }

    function _passportText(bytes21 id) private pure returns (string memory) {
        return string(abi.encodePacked(id));
    }

    /// @dev Same formats and non-security entropy as 0.7. A number is never shared by two profile types.
    function _newProfileId(bytes1 profileType, uint40 order) private view returns (bytes17 id) {
        for (uint256 i = 0; i < 25; i++) {
            uint64 n = uint64(_entropy(order, i) % 1_000_000_000_000);
            bytes17 number = bytes17(bytes(ODPPassportLib.buildCreatorId(0, n)));
            if (_profiles[number | bytes17("A")].createdAt == 0 && _profiles[number | bytes17("B")].createdAt == 0
                && _profiles[number | bytes17("C")].createdAt == 0) return number | bytes17(profileType);
        }
        revert NoFreeId();
    }

    function _newPassportId(uint40 order) private view returns (bytes21 id) {
        (uint32 year, uint8 month) = ODPPassportLib.utcYearMonthFromTimestamp(block.timestamp);
        for (uint256 i = 0; i < 25; i++) {
            uint32 n = uint32(_entropy(order, i) % 1_000_000_000);
            id = bytes21(bytes(ODPPassportLib.formatOdpPassportId(year, month, n)));
            if (_passports[id].issuedAt == 0) return id;
        }
        revert NoFreeId();
    }

    function _entropy(uint40 order, uint256 attempt) private view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.timestamp, block.prevrandao, msg.sender, order, attempt, gasleft())));
    }
}
