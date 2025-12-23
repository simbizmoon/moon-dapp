// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import { Script } from "forge-std/Script.sol";
import { console } from "forge-std/console.sol";
import { MOONToken } from "../contracts/MOONToken.sol";
import { MOONTFaucet } from "../contracts/MOONTFaucet.sol";

contract Deploy is Script {
    function run() external {
        vm.startBroadcast();

        // 1. MOONToken 배포 — 인자 1개 전달
        // 아래 3개 중 실제 constructor에 맞는 하나만 남기고 나머지는 주석 처리하세요!

        // 경우 A: 초기 발행량 (가장 흔함, 예: 100만 MOON)
        MOONToken moonToken = new MOONToken(1_000_000 * 10**18);

        // 경우 B: owner 주소 전달 (Ownable 상속 시)
        // MOONToken moonToken = new MOONToken(msg.sender);

        // 경우 C: 다른 주소 전달 (예: faucet이나 treasury)
        // MOONToken moonToken = new MOONToken(address(0xYourAddressHere));

        // 2. MOONTFaucet 배포 — 이전 성공 패턴 유지 (token 주소 + owner)
        MOONTFaucet faucet = new MOONTFaucet(address(moonToken), msg.sender);

        vm.stopBroadcast();

        console.log("MOONToken deployed to:", address(moonToken));
        console.log("MOONTFaucet deployed to:", address(faucet));
    }
}
