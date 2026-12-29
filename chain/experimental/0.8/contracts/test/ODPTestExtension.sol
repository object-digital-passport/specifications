// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IODPCoreReads} from "../IODPCoreReads.sol";

/// @dev Local test fixture: an extension deployed after the core. Records one claim per signed message.
contract ODPTestExtension {
    IODPCoreReads private immutable core;
    mapping(bytes32 => bool) private spent;
    mapping(bytes32 => bytes32) public claims; // keccak256(profileId, passportId) => data

    bytes32 private constant CLAIM_TYPEHASH = keccak256(
        "Claim(address core,string profileId,uint32 keyRevision,string passportId,bytes32 data,uint256 nonce,uint64 deadline)");

    struct Claim {
        string profileId;
        uint32 keyRevision;
        string passportId;
        bytes32 data;
        uint256 nonce;
        uint64 deadline;
        bytes signer;
        bytes signature;
    }

    constructor(IODPCoreReads core_) { core = core_; }

    function claim(Claim calldata c) external {
        core.getPassport(c.passportId); // reverts for an unknown passport
        _spend(c);
        claims[keccak256(abi.encodePacked(c.profileId, c.passportId))] = c.data;
    }

    function _spend(Claim calldata c) private {
        require(block.timestamp <= c.deadline, "expired");
        bytes32 domain = keccak256(abi.encode(
            keccak256("EIP712Domain(string name,uint256 chainId,address verifyingContract)"),
            keccak256("ODP test extension"), block.chainid, address(this)));
        bytes32 digest = keccak256(abi.encodePacked("\x19\x01", domain, keccak256(abi.encode(
            CLAIM_TYPEHASH, address(core), keccak256(bytes(c.profileId)), c.keyRevision,
            keccak256(bytes(c.passportId)), c.data, c.nonce, c.deadline))));
        require(!spent[digest], "spent");
        require(core.isAuthorized(c.profileId, c.keyRevision, c.signer, digest, c.signature), "not authorized");
        spent[digest] = true;
    }

    /// @dev Issue and an own record in one transaction; the core signature names this contract as executor.
    ///      The passport ID is not known when signing: the claim leaves it empty and its nonce is the operation ID.
    function issueAndClaim(bytes calldata coreCall, Claim calldata c) external returns (string memory passportId) {
        (bool ok, bytes memory result) = address(core).call(coreCall);
        if (!ok) assembly { revert(add(result, 32), mload(result)) }
        passportId = abi.decode(result, (string));
        (, string memory issued) = core.getOperation(c.profileId, bytes32(c.nonce));
        require(bytes(c.passportId).length == 0 && keccak256(bytes(issued)) == keccak256(bytes(passportId)), "other issue");
        _spend(c);
        claims[keccak256(abi.encodePacked(c.profileId, passportId))] = c.data;
    }
}

/// @dev Burns all gas on any call.
contract ODPTestBrokenExtension {
    fallback() external payable { while (true) {} }
}
