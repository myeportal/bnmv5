// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script} from "forge-std/Script.sol";
import {BNMAssetV1} from "../src/BNMAssetV1.sol";
import {BNMCollectionFactoryV1} from "../src/BNMCollectionFactoryV1.sol";
import {BNMTokenFactoryV1} from "../src/BNMTokenFactoryV1.sol";
import {BNMRegistryV1} from "../src/BNMRegistryV1.sol";

contract DeployBNM is Script {
    function run()
        external
        returns (
            BNMAssetV1 asset,
            BNMCollectionFactoryV1 collectionFactory,
            BNMTokenFactoryV1 tokenFactory,
            BNMRegistryV1 registry
        )
    {
        uint256 privateKey = vm.envUint("PRIVATE_KEY");
        address admin = vm.addr(privateKey);

        vm.startBroadcast(privateKey);

        asset = new BNMAssetV1(admin, "BNM Asset", "BNMA");
        collectionFactory = new BNMCollectionFactoryV1(admin);
        tokenFactory = new BNMTokenFactoryV1(admin);
        registry = new BNMRegistryV1(admin);

        vm.stopBroadcast();
    }
}
