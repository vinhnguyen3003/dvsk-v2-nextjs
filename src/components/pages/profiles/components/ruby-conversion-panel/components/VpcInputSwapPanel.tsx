"use client";

import { Input } from "@/components/ui/Input";
import { USDV_TO_RUBY_EXCHANGE_RATE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { ACCEPTED_CURRENCY } from "@/types/profile";
import { generateCurrencyDisplayName } from "@/utils";

const VpcInputSwapPanel = () => {
  const { updateSwapToRuby } = useBoundActions();
  const inputValue = useAppSelector((state) => state.profile.swapToRuby.input);
  const depositRubyExchangeRate = useAppSelector(
    (state) => state.profile.wvpcToRubyRate,
  );
  const selectedCurrency = useAppSelector(
    (state) => state.profile.swapSelectedCurrency,
  );

  const handleChangeInputValue = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = Number(event.target.value || 0);
    const exchangeRateByCurrency =
      selectedCurrency === ACCEPTED_CURRENCY.WVPC
        ? depositRubyExchangeRate
        : USDV_TO_RUBY_EXCHANGE_RATE;
    const rubyExchange = value * exchangeRateByCurrency;

    updateSwapToRuby({ input: value, output: rubyExchange });
  };

  return (
    <div className="flex w-full flex-col justify-center gap-4 rounded-lg bg-[#E7EBEB] px-3 py-4">
      <h3 className="text-xl font-bold text-[#A63B2C] lg:text-2xl">
        {generateCurrencyDisplayName(selectedCurrency)}
      </h3>
      <Input
        type="text"
        placeholder="0.0"
        value={inputValue}
        onChange={handleChangeInputValue}
        className="mt-2 rounded border-none p-2 text-lg shadow-none outline-none ring-0 lg:text-2xl"
        min={0}
      />
    </div>
  );
};

export default VpcInputSwapPanel;
