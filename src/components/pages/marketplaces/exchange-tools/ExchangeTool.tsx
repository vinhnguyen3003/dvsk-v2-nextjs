import React from "react";
import ExchangeRateDisplay from "./ExchangeRateDisplay";
import SwapActionBox from "./SwapActionBox";
import ExchangeBtn from "./ExchangeBtn";

const ExchangeTool = () => {
  return (
    <div className="mt-6 flex w-full flex-col justify-between gap-4 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4">
      <div className="text-left text-xl font-bold text-[#000500] md:text-center md:text-3xl">
        Quy đổi USDT sang WVPC
      </div>
      <ExchangeRateDisplay />
      <SwapActionBox />
      <ExchangeBtn />
    </div>
  );
};

export default ExchangeTool;
