"use client";

import React from "react";
import { useAccount } from "wagmi";
import TrxHashInput from "./TrxHashInput";
import TrxConfirmBtn from "./TrxConfirmBtn";
import GiftCodeInput from "./GiftCodeInput";

const TransactionConfirmation = () => {
  const { address } = useAccount();

  if (!address) return;

  return (
    <div className="flex flex-1 flex-col justify-between gap-3 md:gap-4">
      <div className="flex flex-col gap-4">
        <GiftCodeInput />
        <TrxHashInput />
      </div>
      <TrxConfirmBtn />
    </div>
  );
};

export default TransactionConfirmation;
