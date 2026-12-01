// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {SafeCast} from "@openzeppelin/contracts/utils/math/SafeCast.sol";

/// @title BNMRegistryV1
/// @notice Minimal registry connecting BNM records to blockchain assets.
/// @dev Informational only. Does not establish legal ownership of off-chain assets.
contract BNMRegistryV1 is AccessControl, Pausable {
    using SafeCast for uint256;

    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    struct AssetRecord {
        uint256 tokenId;
        address creator;
        address collection;
        bytes32 contentHash;
        uint8 assetType;
        uint64 createdAt;
        bool active;
    }

    mapping(bytes32 => AssetRecord) private _records;

    event BNMAssetRegistered(
        bytes32 indexed bnmAssetId,
        address indexed creator,
        address indexed collection,
        uint256 tokenId,
        bytes32 contentHash,
        uint8 assetType
    );

    event BNMAssetStatusChanged(bytes32 indexed bnmAssetId, bool active);

    constructor(address admin) {
        require(admin != address(0), "admin=zero");
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(REGISTRAR_ROLE, admin);
        _grantRole(PAUSER_ROLE, admin);
    }

    function registerAsset(
        bytes32 bnmAssetId,
        address creator,
        address collection,
        uint256 tokenId,
        bytes32 contentHash,
        uint8 assetType
    ) external whenNotPaused onlyRole(REGISTRAR_ROLE) {
        require(bnmAssetId != bytes32(0), "assetId=zero");
        require(creator != address(0), "creator=zero");
        require(collection != address(0), "collection=zero");
        require(contentHash != bytes32(0), "hash=zero");
        require(!_assetExists(bnmAssetId), "asset exists");

        _records[bnmAssetId] = AssetRecord({
            tokenId: tokenId,
            creator: creator,
            collection: collection,
            contentHash: contentHash,
            assetType: assetType,
            createdAt: block.timestamp.toUint64(),
            active: true
        });

        emit BNMAssetRegistered(
            bnmAssetId,
            creator,
            collection,
            tokenId,
            contentHash,
            assetType
        );
    }

    function setAssetStatus(bytes32 bnmAssetId, bool active)
        external
        whenNotPaused
        onlyRole(REGISTRAR_ROLE)
    {
        require(_assetExists(bnmAssetId), "asset missing");
        _records[bnmAssetId].active = active;
        emit BNMAssetStatusChanged(bnmAssetId, active);
    }

    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    function getAsset(bytes32 bnmAssetId) external view returns (AssetRecord memory) {
        require(_assetExists(bnmAssetId), "asset missing");
        return _records[bnmAssetId];
    }

    function creatorOf(bytes32 bnmAssetId) external view returns (address) {
        require(_assetExists(bnmAssetId), "asset missing");
        return _records[bnmAssetId].creator;
    }

    function contentHashOf(bytes32 bnmAssetId) external view returns (bytes32) {
        require(_assetExists(bnmAssetId), "asset missing");
        return _records[bnmAssetId].contentHash;
    }

    function assetExists(bytes32 bnmAssetId) external view returns (bool) {
        return _assetExists(bnmAssetId);
    }

    function exists(bytes32 bnmAssetId) external view returns (bool) {
        return _assetExists(bnmAssetId);
    }

    function _assetExists(bytes32 bnmAssetId) internal view returns (bool) {
        return _records[bnmAssetId].createdAt != 0;
    }
}
