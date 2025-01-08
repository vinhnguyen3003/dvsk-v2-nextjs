import React from "react";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance } from "@/utils/format";

const BalanceDisplay = () => {
  const myWalletBalance = useAppSelector((state) =>
    formatCommaAndDotForBalance(state.marketPlace.myWalletBalance),
  );

  return (
    <div className="text-lg font-bold text-[#000500] md:text-2xl">
      {myWalletBalance}
    </div>
  );
};

export default BalanceDisplay;
