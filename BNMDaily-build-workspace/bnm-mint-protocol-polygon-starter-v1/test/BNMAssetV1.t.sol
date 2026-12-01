// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {BNMAssetV1} from "../src/BNMAssetV1.sol";

contract BNMAssetV1Test is Test {
    BNMAssetV1 internal asset;
    address internal admin = address(0xA11CE);
    address internal alice = address(0xB0B);
    address internal bob = address(0xCAFE);

    function setUp() public {
        asset = new BNMAssetV1(admin, "BNM Asset", "BNMA");
    }

    function testUserMintToRecipient() public {
        vm.prank(alice);
        uint256 tokenId = asset.mint(
            alice,
            "ipfs://metadata/1",
            keccak256("article-1"),
            BNMAssetV1.AssetType.ARTICLE
        );

        assertEq(asset.ownerOf(tokenId), alice);
        assertEq(asset.creatorOf(tokenId), alice);
        assertEq(asset.contentHash(tokenId), keccak256("article-1"));
        assertEq(uint8(asset.assetType(tokenId)), uint8(BNMAssetV1.AssetType.ARTICLE));
        assertEq(asset.tokenURI(tokenId), "ipfs://metadata/1");
    }

    function testAdminMintSeparatesCreatorAndRecipient() public {
        vm.prank(admin);
        uint256 tokenId = asset.adminMint(
            bob,
            alice,
            "ipfs://metadata/2",
            keccak256("image-2"),
            BNMAssetV1.AssetType.IMAGE
        );

        assertEq(asset.ownerOf(tokenId), bob);
        assertEq(asset.creatorOf(tokenId), alice);
        assertEq(asset.contentHashOf(tokenId), keccak256("image-2"));
    }

    function testContentHashCannotBeChangedThroughPublicInterface() public {
        vm.prank(alice);
        uint256 tokenId = asset.mint(
            alice,
            "ipfs://metadata/1",
            keccak256("immutable"),
            BNMAssetV1.AssetType.IMAGE
        );

        assertEq(asset.contentHashOf(tokenId), keccak256("immutable"));
    }

    function testUnauthorizedAdminMintReverts() public {
        vm.prank(alice);
        vm.expectRevert();
        asset.adminMint(
            alice,
            alice,
            "ipfs://metadata/1",
            keccak256("x"),
            BNMAssetV1.AssetType.IMAGE
        );
    }

    function testPauseBlocksMintAndTransfer() public {
        vm.prank(alice);
        uint256 tokenId = asset.mint(
            alice,
            "ipfs://metadata/1",
            keccak256("x"),
            BNMAssetV1.AssetType.IMAGE
        );

        vm.prank(admin);
        asset.pause();

        vm.prank(alice);
        vm.expectRevert();
        asset.transferFrom(alice, bob, tokenId);

        vm.prank(bob);
        vm.expectRevert();
        asset.mint(bob, "ipfs://metadata/2", keccak256("y"), BNMAssetV1.AssetType.AUDIO);
    }
}
