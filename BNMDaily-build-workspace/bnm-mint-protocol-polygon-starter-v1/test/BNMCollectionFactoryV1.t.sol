// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {BNMCollectionFactoryV1} from "../src/BNMCollectionFactoryV1.sol";
import {BNMCollectionV1} from "../src/BNMCollectionV1.sol";

contract BNMCollectionFactoryV1Test is Test {
    BNMCollectionFactoryV1 internal factory;
    address internal admin = address(0xA11CE);
    address internal creator = address(0xB0B);

    function setUp() public {
        factory = new BNMCollectionFactoryV1(admin);
    }

    function testCreatesCollection() public {
        BNMCollectionFactoryV1.CollectionConfig memory config = BNMCollectionFactoryV1.CollectionConfig({
            name: "BNM Articles",
            symbol: "BNMA",
            description: "Long-form collection",
            imageURI: "ipfs://collection-image",
            externalURL: "https://blocknewsmedia.com/projects/bnm-articles",
            projectId: "BNM-PROJECT-001"
        });

        vm.prank(admin);
        address collectionAddress = factory.createCollection(creator, config);

        BNMCollectionV1 collection = BNMCollectionV1(collectionAddress);
        assertEq(collection.creator(), creator);
        assertEq(collection.description(), "Long-form collection");
        assertEq(collection.imageURI(), "ipfs://collection-image");
        assertEq(collection.externalURL(), "https://blocknewsmedia.com/projects/bnm-articles");
        assertEq(collection.bnmProjectId(), "BNM-PROJECT-001");
    }
}
