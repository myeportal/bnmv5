// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {BNMRegistryV1} from "../src/BNMRegistryV1.sol";

contract BNMRegistryV1Test is Test {
    BNMRegistryV1 internal registry;
    address internal admin = address(0xA11CE);
    address internal creator = address(0xB0B);
    address internal collection = address(0xC011);
    bytes32 internal id = keccak256("BNM-1");
    bytes32 internal hash = keccak256("content");

    function setUp() public {
        registry = new BNMRegistryV1(admin);
    }

    function testRegisterAndRead() public {
        vm.prank(admin);
        registry.registerAsset(id, creator, collection, 1, hash, 0);

        BNMRegistryV1.AssetRecord memory r = registry.getAsset(id);
        assertEq(r.creator, creator);
        assertEq(r.collection, collection);
        assertEq(r.tokenId, 1);
        assertEq(r.contentHash, hash);
        assertTrue(r.active);
        assertEq(registry.creatorOf(id), creator);
        assertEq(registry.contentHashOf(id), hash);
        assertTrue(registry.assetExists(id));
    }

    function testDuplicateRegistrationReverts() public {
        vm.startPrank(admin);
        registry.registerAsset(id, creator, collection, 1, hash, 0);
        vm.expectRevert();
        registry.registerAsset(id, creator, collection, 2, hash, 0);
        vm.stopPrank();
    }

    function testPauseBlocksWrites() public {
        vm.prank(admin);
        registry.pause();

        vm.prank(admin);
        vm.expectRevert();
        registry.registerAsset(id, creator, collection, 1, hash, 0);
    }
}
