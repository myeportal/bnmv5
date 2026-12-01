// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {SafeCast} from "@openzeppelin/contracts/utils/math/SafeCast.sol";

/// @title BNMAssetV1
/// @notice Minimal ERC-721 minting primitive for BNM Mint Studio.
/// @dev Stores immutable identity primitives and metadata pointers, not large media.
contract BNMAssetV1 is ERC721, AccessControl, Pausable {
    using SafeCast for uint256;

    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    enum AssetType {
        ARTICLE,
        JOURNAL,
        BOOK,
        IMAGE,
        MUSIC,
        AUDIO,
        PODCAST,
        VIDEO,
        RESEARCH,
        CERTIFICATE,
        COLLECTIBLE,
        NFT,
        OTHER
    }

    struct AssetRecord {
        address creator;
        bytes32 contentHash;
        AssetType assetType;
        uint64 createdAt;
        string metadataURI;
    }

    uint256 private _nextTokenId = 1;
    mapping(uint256 => AssetRecord) private _assets;

    event BNMAssetMinted(
        uint256 indexed tokenId,
        address indexed creator,
        address indexed recipient,
        bytes32 contentHash,
        AssetType assetType,
        string metadataURI
    );

    constructor(address admin, string memory name_, string memory symbol_) ERC721(name_, symbol_) {
        require(admin != address(0), "admin=zero");
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(MINTER_ROLE, admin);
        _grantRole(PAUSER_ROLE, admin);
    }

    /// @notice User-signed mint path. The connected wallet becomes the recorded creator.
    function mint(
        address recipient,
        string calldata metadataURI,
        bytes32 contentHash_,
        AssetType assetType_
    ) external whenNotPaused returns (uint256 tokenId) {
        tokenId = _mintAsset(recipient, msg.sender, metadataURI, contentHash_, assetType_);
    }

    /// @notice Explicit platform-managed mint path for workflows that cannot use direct user minting.
    function adminMint(
        address recipient,
        address creator,
        string calldata metadataURI,
        bytes32 contentHash_,
        AssetType assetType_
    ) external whenNotPaused onlyRole(MINTER_ROLE) returns (uint256 tokenId) {
        tokenId = _mintAsset(recipient, creator, metadataURI, contentHash_, assetType_);
    }

    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    function creatorOf(uint256 tokenId) external view returns (address) {
        _requireOwned(tokenId);
        return _assets[tokenId].creator;
    }

    function contentHash(uint256 tokenId) external view returns (bytes32) {
        _requireOwned(tokenId);
        return _assets[tokenId].contentHash;
    }

    function contentHashOf(uint256 tokenId) external view returns (bytes32) {
        _requireOwned(tokenId);
        return _assets[tokenId].contentHash;
    }

    function assetType(uint256 tokenId) external view returns (AssetType) {
        _requireOwned(tokenId);
        return _assets[tokenId].assetType;
    }

    function assetTypeOf(uint256 tokenId) external view returns (AssetType) {
        _requireOwned(tokenId);
        return _assets[tokenId].assetType;
    }

    function createdAt(uint256 tokenId) external view returns (uint64) {
        _requireOwned(tokenId);
        return _assets[tokenId].createdAt;
    }

    function metadataURIOf(uint256 tokenId) external view returns (string memory) {
        _requireOwned(tokenId);
        return _assets[tokenId].metadataURI;
    }

    function assetRecord(uint256 tokenId) external view returns (AssetRecord memory) {
        _requireOwned(tokenId);
        return _assets[tokenId];
    }

    function nextTokenId() external view returns (uint256) {
        return _nextTokenId;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        return _assets[tokenId].metadataURI;
    }

    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        whenNotPaused
        returns (address)
    {
        return super._update(to, tokenId, auth);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    function _mintAsset(
        address recipient,
        address creator,
        string calldata metadataURI,
        bytes32 assetContentHash,
        AssetType assetType_
    ) internal returns (uint256 tokenId) {
        require(recipient != address(0), "recipient=zero");
        require(creator != address(0), "creator=zero");
        require(assetContentHash != bytes32(0), "hash=zero");
        require(bytes(metadataURI).length > 0, "metadata empty");

        tokenId = _nextTokenId++;
        _assets[tokenId] = AssetRecord({
            creator: creator,
            contentHash: assetContentHash,
            assetType: assetType_,
            createdAt: block.timestamp.toUint64(),
            metadataURI: metadataURI
        });
        emit BNMAssetMinted(
            tokenId,
            creator,
            recipient,
            assetContentHash,
            assetType_,
            metadataURI
        );

        _safeMint(recipient, tokenId);
    }
}
