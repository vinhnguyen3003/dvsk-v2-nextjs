import React from "react";
import BalanceStatistic from "./BalanceStatistic";
import AmountGiftboxStatistic from "./AmountGiftboxStatistic";

const GiftboxStatistic = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <BalanceStatistic />
      <AmountGiftboxStatistic />
    </div>
  );
};

export default GiftboxStatistic;
