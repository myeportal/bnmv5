// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title BNMTokenV1
/// @notice Fixed-supply creator token. No hidden mint, blacklist, or transfer-tax logic.
contract BNMTokenV1 is ERC20 {
    uint8 private immutable _tokenDecimals;

    address public immutable creator;
    string public metadataURI;
    string public purpose;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply_,
        uint8 decimals_,
        address initialHolder_,
        string memory metadataURI_,
        string memory purpose_
    ) ERC20(name_, symbol_) {
        require(initialHolder_ != address(0), "holder=zero");
        require(decimals_ <= 18, "decimals>18");

        creator = initialHolder_;
        metadataURI = metadataURI_;
        purpose = purpose_;
        _tokenDecimals = decimals_;

        _mint(initialHolder_, initialSupply_ * (10 ** decimals_));
    }

    function decimals() public view override returns (uint8) {
        return _tokenDecimals;
    }
}
