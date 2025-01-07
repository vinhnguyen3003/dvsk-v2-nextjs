import React from "react";
import ExchangeRateDisplay from "./ExchangeRateDisplay";
import SwapActionBox from "./SwapActionBox";
import ExchangeToolHeading from "./ExchangeToolHeading";

const ExchangeTool = () => {
  return (
    <div className="mt-6 flex w-full flex-col justify-between gap-4 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4">
      <ExchangeToolHeading />
      <ExchangeRateDisplay />
      <SwapActionBox />
    </div>
  );
};

export default ExchangeTool;
