"use client";

import { Input } from "@/components/ui/Input";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { generateCurrencyDisplayName } from "@/utils";

const VpcInputSwapPanel = () => {
  const { updateSwapToRuby } = useBoundActions();
  const vpcValue = useAppSelector((state) => state.profile.swapToRuby.vpc);
  const depositRubyExchangeRate = useAppSelector(
    (state) => state.profile.wvpcToRubyRate,
  );
  const selectedCurrency = useAppSelector(
    (state) => state.profile.swapSelectedCurrency,
  );

  const handleChangeVpcValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value) ? Number(event.target.value) : 0;
    const rubyExchange = value * depositRubyExchangeRate;
    updateSwapToRuby({ vpc: value, ruby: rubyExchange });
  };

  return (
    <div className="flex w-full flex-col justify-center gap-4 rounded-lg bg-[#E7EBEB] px-3 py-4">
      <h3 className="text-xl font-bold text-[#A63B2C] lg:text-2xl">
        {generateCurrencyDisplayName(selectedCurrency)}
      </h3>
      <Input
        type="text"
        placeholder="0.0"
        value={vpcValue}
        onChange={handleChangeVpcValue}
        className="mt-2 rounded border-none p-2 text-lg shadow-none outline-none ring-0 lg:text-2xl"
        min={0}
      />
    </div>
  );
};

export default VpcInputSwapPanel;
