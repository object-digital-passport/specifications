// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC165 {
    function supportsInterface(bytes4 interfaceId) external view returns (bool);
}

/// @notice Bounded reads for clients and extensions. IDs in structs are the ASCII bytes of the public ID.
interface IODPCoreReads {
    enum Role { Working, Reserve }

    struct ProfileView {
        uint40 createdAt;
        uint40 closedAt;          // 0 = open. A closed profile has no key in force.
        bytes32 workingKey;       // keccak256 of the signer description
        uint32 workingRevision;
        bytes32 reserveKey;
        uint32 reserveRevision;   // 0 = no reserve key in force
        uint32 reserveNonce;
        uint40 pendingId;         // 0 = no pending change
        Role pendingRole;
        bytes32 pendingKey;
        uint40 pendingEffectiveAt;
        uint32 theftMarks;
    }

    /// Issuer's claim, recorded by the reserve key: covers everything authorized by working-key revisions
    /// up to `lastRevision` at or after `from`. Revokes nothing.
    struct TheftMark {
        uint40 from;
        uint40 recordedAt;
        uint32 lastRevision;
        uint40 order;
    }

    struct CoIssuer {
        bytes17 profileId;
        uint32 keyRevision;
    }

    struct Passport {
        bytes17 profileId;
        uint40 issuedAt;
        uint32 keyRevision;
        uint40 order;
        uint40 revokedAt;
        uint32 revokedByRevision;
        uint40 finalizedAt;
        uint32 finalizedByRevision;
        uint32 contentAlgorithm;  // stored and signed, never interpreted by the core
        uint32 reasonAlgorithm;
        bytes32 contentDigest;
        bytes32 reasonDigest;
        uint64 editionQuantity;   // 0 = no edition
        address activationContract;
        uint32 unitsAlgorithm;
        bytes32 unitsDigest;
        string title;
        string shortDescription;
        CoIssuer[] coIssuers;     // empty = not a joint record
    }

    struct Acceptance {
        uint40 order;             // 0 = never accepted
        uint40 acceptedAt;
        uint32 keyRevision;
    }

    function getProfile(string calldata profileId) external view returns (ProfileView memory);
    function getKey(string calldata profileId, Role role, uint32 revision)
        external view returns (bytes32 signerHash, uint40 from, uint40 until);
    function getKeyAt(string calldata profileId, Role role, uint256 time)
        external view returns (bytes32 signerHash, uint32 revision);
    function getTheftMark(string calldata profileId, uint256 index) external view returns (TheftMark memory);
    function getPassport(string calldata passportId) external view returns (Passport memory);
    function getOperation(string calldata profileId, bytes32 operationId)
        external view returns (bytes32 requestHash, string memory passportId);
    /// @notice Accepted messages other than issue. For an issue the passport itself stores revisions and order.
    function getAcceptance(bytes32 digest) external view returns (Acceptance memory);
    /// @notice True if `signer` is the working key in force with this revision and signed `digest`.
    /// The caller composes `digest` for its own address and consumes its own nonce.
    function isAuthorized(
        string calldata profileId, uint32 keyRevision, bytes calldata signer, bytes32 digest, bytes calldata signature
    ) external view returns (bool);
    /// @notice Trial check of any signer through the verification path of the core.
    function checkSignature(bytes calldata signer, bytes32 digest, bytes calldata signature)
        external view returns (bool);
}
