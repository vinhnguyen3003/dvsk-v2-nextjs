import React from "react";
import CurrencyToggle from "./CurrencyToggle";
import GiftCodeInput from "./GiftCodeInput";
import TrxHashInput from "./TrxHashInput";
import TrxConfirmBtn from "./TrxConfirmBtn";

const TransactionConfirmation = () => {
  return (
    <div className="flex flex-1 flex-col justify-between gap-4 rounded-lg bg-[#F4F4ED] p-4 shadow md:gap-6">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-[#000500] md:text-2xl">
          Xác minh giao dịch
        </span>
        <CurrencyToggle />
      </div>
      <div className="flex flex-col gap-4">
        <GiftCodeInput />
        <TrxHashInput />
      </div>
      <TrxConfirmBtn />
    </div>
  );
};

export default TransactionConfirmation;
