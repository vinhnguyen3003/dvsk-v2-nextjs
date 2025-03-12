"use client";

import React from "react";
import { useAccount } from "wagmi";
import ReferralClaimBtns from "./ReferralClaimBtns";
import YourRefCodeDisplay from "./YourRefCodeDisplay";
import RefCodeInput from "./RefCodeInput";
import ReferralClaimDisplay from "./ReferralClaimDisplay";
import { useAppSelector } from "@/hooks/store";

const ReferralInformation = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="flex flex-1 flex-col justify-between gap-4 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 md:gap-6">
      <div className="text-xl font-bold text-[#000500] md:text-2xl">
        Giới thiệu
      </div>
      <div className="mt-2 text-sm text-[#000500] md:text-xl">
        Bạn sẽ nhận được{" "}
        <span className="font-bold text-[#BF0D0D]">5% hoa hồng</span> WVPC từ
        những người tham gia mua WVPC với link giới thiệu của chính bạn
      </div>
      {address && isConnectedWallet && (
        <>
          <div className="flex flex-col gap-4 md:flex-row">
            <YourRefCodeDisplay />
            <RefCodeInput />
          </div>
          <ReferralClaimDisplay />
          <ReferralClaimBtns />
        </>
      )}
    </div>
  );
};

export default ReferralInformation;
