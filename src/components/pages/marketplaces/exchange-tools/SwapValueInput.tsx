import React, { ChangeEvent, KeyboardEvent } from "react";
import { Input } from "@/components/ui/Input";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { isNumberAndDot } from "@/utils";
import { formatDecimalNumber } from "@/utils/format";
import { genCurrencyDisplay } from "@/utils/marketPlace";

const SwapValueInput = () => {
  const { setMarketPlaceProps } = useBoundActions();
  const currencyInputValue = useAppSelector(
    (state) => state.marketPlace.currencyInputValue,
  );
  const selectedCurrencyDisplay = useAppSelector((state) =>
    genCurrencyDisplay(state.marketPlace.selectedCurrency),
  );

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setMarketPlaceProps({
      currencyInputValue: Number(e.target.value) > 0 ? e.target.value : "",
    });
  };

  const handleBlurInput = () => {
    const validatedValue = isNumberAndDot(currencyInputValue)
      ? String(formatDecimalNumber(currencyInputValue, 4))
      : "";

    setMarketPlaceProps({
      currencyInputValue: validatedValue,
    });
  };

  const handlePreventKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (["+", "-"].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className="w-full rounded-md bg-[#E7EBEB] p-4 md:flex-1">
      <span className="text-xl font-bold text-[#A63B2C]">
        {selectedCurrencyDisplay}
      </span>
      <Input
        placeholder="0.0000"
        type="number"
        className="mt-4 border-none pl-0 text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
        min={0}
        onWheel={(e) => (e.target as HTMLElement).blur()}
        value={currencyInputValue}
        onChange={handleChangeInput}
        onBlur={handleBlurInput}
        onKeyDown={handlePreventKey}
      />
    </div>
  );
};

export default SwapValueInput;
