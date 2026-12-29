// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC1271 {
    function isValidSignature(bytes32 hash, bytes calldata signature) external view returns (bytes4);
}

interface IERC7913 {
    function verify(bytes calldata key, bytes32 hash, bytes calldata signature) external view returns (bytes4);
}

/// @dev Signature check for `address` (account or ERC-1271) and `verifier || key` (ERC-7913) signers.
///      The only external call of the core: a static call with bounded gas, input and output.
library ODPSigners {
    uint256 internal constant MAX_SIGNER = 4096;
    uint256 internal constant MAX_SIGNATURE = 8192;
    /// Two capped checks (recovery) fit in one transaction under the EIP-7825 limit of 2^24 gas.
    uint256 internal constant GAS_CAP = 7_500_000;

    error InsufficientVerificationGas();

    function isValid(bytes calldata signer, bytes32 digest, bytes calldata signature)
        internal view returns (bool ok)
    {
        if (signer.length < 20 || signer.length > MAX_SIGNER || signature.length > MAX_SIGNATURE) return false;
        address target = address(bytes20(signer));
        bytes memory data;
        if (signer.length == 20) {
            // ECDSA first, so that an account with delegated code (EIP-7702) keeps its own key.
            if (signature.length == 65) {
                address recovered =
                    ecrecover(digest, uint8(signature[64]), bytes32(signature[:32]), bytes32(signature[32:64]));
                if (recovered != address(0) && recovered == target) return true;
            }
            data = abi.encodeCall(IERC1271.isValidSignature, (digest, signature));
        } else {
            data = abi.encodeCall(IERC7913.verify, (signer[20:], digest, signature));
        }
        if (target.code.length == 0) return false;
        // Both standards return their own selector. The whole word is compared: an echoed input is not an answer.
        bytes32 magic = bytes32(bytes4(data));
        uint256 cap = GAS_CAP;
        assembly ("memory-safe") {
            mstore(0, 0)
            let success := staticcall(cap, target, add(data, 32), mload(data), 0, 32)
            ok := and(and(success, eq(returndatasize(), 32)), eq(mload(0), magic))
        }
        // A caller who supplies too little gas must not turn a valid signature into an invalid one.
        if (!ok && gasleft() < cap / 63) revert InsufficientVerificationGas();
    }
}
