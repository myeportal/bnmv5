// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// @title BNMCollectionV1
/// @notice Simple collection contract whose admin can mint related collection items.
contract BNMCollectionV1 is ERC721, AccessControl {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    uint256 private _nextTokenId = 1;

    address public immutable creator;
    string public description;
    string public imageURI;
    string public externalURL;
    string public bnmProjectId;

    event CollectionMinted(uint256 indexed tokenId, address indexed recipient);
    event CollectionMetadataUpdated(
        string description,
        string imageURI,
        string externalURL,
        string bnmProjectId
    );

    constructor(
        address admin,
        string memory name_,
        string memory symbol_,
        string memory description_,
        string memory imageURI_,
        string memory externalURL_,
        string memory bnmProjectId_
    ) ERC721(name_, symbol_) {
        require(admin != address(0), "admin=zero");
        creator = admin;
        description = description_;
        imageURI = imageURI_;
        externalURL = externalURL_;
        bnmProjectId = bnmProjectId_;

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(MINTER_ROLE, admin);
    }

    function mint(address recipient) external onlyRole(MINTER_ROLE) returns (uint256 tokenId) {
        require(recipient != address(0), "recipient=zero");
        tokenId = _nextTokenId++;
        emit CollectionMinted(tokenId, recipient);
        _safeMint(recipient, tokenId);
    }

    function nextTokenId() external view returns (uint256) {
        return _nextTokenId;
    }

    function updateCollectionMetadata(
        string calldata description_,
        string calldata imageURI_,
        string calldata externalURL_,
        string calldata bnmProjectId_
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        description = description_;
        imageURI = imageURI_;
        externalURL = externalURL_;
        bnmProjectId = bnmProjectId_;

        emit CollectionMetadataUpdated(description_, imageURI_, externalURL_, bnmProjectId_);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
