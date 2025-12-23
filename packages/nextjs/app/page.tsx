"use client";

import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();

  // 1. MOONToken 잔액 읽기
  const { data: moonBalance } = useScaffoldReadContract({
    contractName: "MOONToken",
    functionName: "balanceOf",
    args: [connectedAddress],
  });

  // 2. MOONTFaucet 쓰기 설정
  const { writeContractAsync: requestTokens, isPending } = useScaffoldWriteContract("MOONTFaucet");

  const handleFaucetRequest = async () => {
    // 함수 실행 직전에 변수를 정의하거나 직접 값을 넣습니다.
    // 5 MOONT를 인출하려는 경우 (18자리 소수점 포함)
    const amount = BigInt(5) * BigInt(10 ** 18);

    try {
      await requestTokens({
        functionName: "withdraw",
        args: [amount], 
      });
    } catch (e) {
      console.error("Faucet 요청 중 에러 발생:", e);
    }
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <div className="flex items-center flex-col flex-grow pt-10">
      <div className="px-5 w-full max-w-lg">
        <h1 className="text-center mb-8">
          <span className="block text-4xl font-bold text-primary">MOON DApp 🌙</span>
        </h1>


        <div className="flex justify-center items-center space-x-3 bg-base-300 p-4 rounded-2xl shadow-inner min-h-[70px]">
          <p className="my-0 font-medium text-base-content/70">연결된 지갑:</p>
          {connectedAddress ? (
            <div className="flex items-center gap-2 bg-base-100 px-4 py-2 rounded-xl border border-primary/20 shadow-sm">
              {/* 주소를 앞뒤 6자/4자로 잘라서 표시 */}
              <span className="font-mono text-sm md:text-base font-bold text-primary">
                {connectedAddress.slice(0, 6)}...{connectedAddress.slice(-4)}
              </span>
              {/* 클릭 시 주소 복사 버튼 (Scaffold-ETH 기본 스타일 활용) */}
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(connectedAddress);
                  alert("주소가 복사되었습니다!");
                }}
                className="btn btn-ghost btn-xs px-1 hover:bg-primary/10"
              >
                ✂️
              </button>
            </div>
          ) : (
            <div className="animate-pulse flex space-x-2 items-center">
              <div className="h-2 w-2 bg-error rounded-full"></div>
              <span className="text-error font-semibold text-sm">지갑을 먼저 연결해 주세요</span>
            </div>
          )}
        </div>

        <div className="mt-8 bg-base-100 p-10 rounded-[2.5rem] shadow-2xl border-2 border-primary/5">
          <div className="flex flex-col items-center">
            <p className="text-sm uppercase tracking-widest font-bold opacity-50 mb-2">My MOON Balance</p>
            <div className="flex items-baseline">
              <span className="text-6xl font-black text-primary">
                {moonBalance ? (Number(moonBalance) / 1e18).toFixed(2) : "0.00"}
              </span>
              <span className="text-xl ml-2 font-bold opacity-60">MOONT</span>
            </div>

            <div className="divider my-6"></div>

            <button
              className={`btn btn-primary btn-lg w-full rounded-2xl text-xl ${isPending ? "loading" : ""}`}
              onClick={handleFaucetRequest}
              disabled={isPending || !connectedAddress}
            >
              {isPending ? "전송 중..." : "5 MOON TOKEN 받기"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
