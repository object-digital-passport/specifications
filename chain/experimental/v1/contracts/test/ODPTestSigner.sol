// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @dev Local test fixture: an ERC-1271 account and ERC-7913 verifier that can misbehave in every way of interest.
contract ODPTestSigner {
    enum Mode { Owner, Always, Wrong, Revert, BurnGas, HugeReturn, LongReturn, Reenter, Heavy }

    address private immutable owner;
    Mode public mode;
    address private target;
    bytes private data;

    constructor(address owner_) { owner = owner_; }

    function setMode(Mode mode_) external { mode = mode_; }
    function setCallback(address target_, bytes calldata data_) external { (target, data) = (target_, data_); }

    // Deliberately not `view`: the caller must enforce the static context.
    function isValidSignature(bytes32 hash, bytes calldata signature) external returns (bytes4) {
        return _answer(hash, signature);
    }
    function verify(bytes calldata, bytes32 hash, bytes calldata signature) external returns (bytes4) {
        return _answer(hash, signature);
    }

    function _answer(bytes32 hash, bytes calldata signature) private returns (bytes4) {
        Mode m = mode;
        if (m == Mode.Owner) {
            address recovered = ecrecover(
                hash, uint8(signature[64]), bytes32(signature[:32]), bytes32(signature[32:64]));
            return recovered == owner ? msg.sig : bytes4(0);
        }
        if (m == Mode.Wrong) return bytes4(0xffffffff);
        if (m == Mode.Revert) revert("no");
        if (m == Mode.BurnGas) while (true) {}
        if (m == Mode.HugeReturn || m == Mode.LongReturn) {
            uint256 size = m == Mode.HugeReturn ? 1_000_000 : 64;
            bytes32 magic = bytes32(msg.sig);
            assembly { mstore(0, magic) return(0, size) }
        }
        if (m == Mode.Reenter) {
            (bool ok,) = target.call(data);
            if (ok) return bytes4(0);
        }
        if (m == Mode.Heavy) {
            uint256 start = gasleft();
            while (start - gasleft() < 1_000_000) {}
        }
        return msg.sig;
    }
}

/// @dev STAND-IN, NOT CRYPTOGRAPHY. Has the interface and data sizes of a post-quantum verifier and accepts
///      `keccak256(key || hash) || padding`. Anyone can forge it; it only measures the cost of carrying the data.
contract ODPTestVerifierStandIn {
    function verify(bytes calldata key, bytes32 hash, bytes calldata signature) external pure returns (bytes4) {
        return bytes32(signature[:32]) == keccak256(abi.encodePacked(key, hash)) ? msg.sig : bytes4(0);
    }
}
