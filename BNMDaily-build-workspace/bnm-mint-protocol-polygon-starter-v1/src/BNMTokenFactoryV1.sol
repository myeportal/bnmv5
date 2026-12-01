// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {BNMTokenV1} from "./BNMTokenV1.sol";

/// @title BNMTokenFactoryV1
/// @notice Deploys standardized fixed-supply creator tokens.
contract BNMTokenFactoryV1 is AccessControl {
    bytes32 public constant CREATOR_ROLE = keccak256("CREATOR_ROLE");

    event TokenCreated(
        address indexed token,
        address indexed creator,
        string name,
        string symbol,
        uint256 totalSupply,
        uint8 decimals,
        string metadataURI,
        string purpose
    );

    constructor(address admin) {
        require(admin != address(0), "admin=zero");
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(CREATOR_ROLE, admin);
    }

    function createToken(
        address creator,
        string calldata name_,
        string calldata symbol_,
        uint256 initialSupply_,
        uint8 decimals_,
        string calldata metadataURI_,
        string calldata purpose_
    ) external onlyRole(CREATOR_ROLE) returns (address token) {
        require(creator != address(0), "creator=zero");
        require(bytes(name_).length > 0, "name empty");
        require(bytes(symbol_).length > 0, "symbol empty");
        require(initialSupply_ > 0, "supply=zero");

        token = address(
            new BNMTokenV1(
                name_,
                symbol_,
                initialSupply_,
                decimals_,
                creator,
                metadataURI_,
                purpose_
            )
        );

        emit TokenCreated(
            token,
            creator,
            name_,
            symbol_,
            initialSupply_,
            decimals_,
            metadataURI_,
            purpose_
        );
    }
}
