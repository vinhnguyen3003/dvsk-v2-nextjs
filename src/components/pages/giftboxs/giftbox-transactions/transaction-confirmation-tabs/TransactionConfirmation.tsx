import React from "react";
import TrxHashInput from "./TrxHashInput";
import TrxConfirmBtn from "./TrxConfirmBtn";
import GiftCodeInput from "./GiftCodeInput";

const TransactionConfirmation = () => {
  return (
    <div className="flex flex-col justify-between gap-3 md:gap-4">
      <div className="flex flex-col gap-4">
        <GiftCodeInput />
        <TrxHashInput />
      </div>
      <TrxConfirmBtn />
    </div>
  );
};

export default TransactionConfirmation;
