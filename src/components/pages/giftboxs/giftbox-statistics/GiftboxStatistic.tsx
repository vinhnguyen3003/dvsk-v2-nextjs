import React from "react";
import BalanceStatistic from "./BalanceStatistic";
import WalletAddressStatistic from "./WalletAddressStatistic";
import AmountGiftboxStatistic from "./AmountGiftboxStatistic";

const GiftboxStatistic = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <BalanceStatistic />
      <WalletAddressStatistic />
      <AmountGiftboxStatistic />
    </div>
  );
};

export default GiftboxStatistic;
