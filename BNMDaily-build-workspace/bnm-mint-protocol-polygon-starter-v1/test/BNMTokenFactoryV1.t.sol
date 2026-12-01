// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {BNMTokenFactoryV1} from "../src/BNMTokenFactoryV1.sol";
import {BNMTokenV1} from "../src/BNMTokenV1.sol";

contract BNMTokenFactoryV1Test is Test {
    BNMTokenFactoryV1 internal factory;
    address internal admin = address(0xA11CE);
    address internal creator = address(0xB0B);

    function setUp() public {
        factory = new BNMTokenFactoryV1(admin);
    }

    function testCreatesFixedSupplyToken() public {
        vm.prank(admin);
        address tokenAddress = factory.createToken(
            creator,
            "Creator Token",
            "CRT",
            1_000_000,
            18,
            "ipfs://creator-token",
            "Creator community utility"
        );

        BNMTokenV1 token = BNMTokenV1(tokenAddress);
        assertEq(token.balanceOf(creator), 1_000_000 ether);
        assertEq(token.totalSupply(), 1_000_000 ether);
        assertEq(token.creator(), creator);
        assertEq(token.metadataURI(), "ipfs://creator-token");
        assertEq(token.purpose(), "Creator community utility");
    }

    function testUnauthorizedCreationReverts() public {
        vm.prank(creator);
        vm.expectRevert();
        factory.createToken(
            creator,
            "Creator",
            "CRT",
            1000,
            18,
            "ipfs://creator-token",
            "Creator community utility"
        );
    }
}
