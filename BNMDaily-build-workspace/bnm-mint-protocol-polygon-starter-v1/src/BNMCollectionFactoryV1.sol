// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {BNMCollectionV1} from "./BNMCollectionV1.sol";

/// @title BNMCollectionFactoryV1
/// @notice Deploys standardized BNM collections without hidden post-deploy control.
contract BNMCollectionFactoryV1 is AccessControl, ReentrancyGuard {
    bytes32 public constant CREATOR_ROLE = keccak256("CREATOR_ROLE");

    struct CollectionConfig {
        string name;
        string symbol;
        string description;
        string imageURI;
        string externalURL;
        string projectId;
    }

    event CollectionCreated(
        address indexed collection,
        address indexed creator,
        string name,
        string symbol,
        string projectId
    );

    constructor(address admin) {
        require(admin != address(0), "admin=zero");
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(CREATOR_ROLE, admin);
    }

    function createCollection(address creator, CollectionConfig calldata config)
        external
        nonReentrant
        onlyRole(CREATOR_ROLE)
        returns (address collection)
    {
        require(creator != address(0), "creator=zero");
        require(bytes(config.name).length > 0, "name empty");
        require(bytes(config.symbol).length > 0, "symbol empty");

        collection = address(
            new BNMCollectionV1(
                creator,
                config.name,
                config.symbol,
                config.description,
                config.imageURI,
                config.externalURL,
                config.projectId
            )
        );

        // Emitting after deployment is intentional so the log contains the real contract address.
        // The factory deploys a known local implementation and is guarded against re-entry.
        // forge-lint: disable-next-line(reentrancy-events)
        emit CollectionCreated(collection, creator, config.name, config.symbol, config.projectId);
    }
}
