"use client";

import React from "react";
import SwapValueInput from "./SwapValueInput";
import SwapValueDisplay from "./SwapValueDisplay";
import SwapCurrencyToggle from "./SwapCurrencyToggle";

const SwapActionBox = () => {
  return (
    <div className="flex w-full flex-col items-center gap-3 md:flex-row">
      <SwapValueInput />
      <SwapCurrencyToggle />
      <SwapValueDisplay />
    </div>
  );
};

export default SwapActionBox;
