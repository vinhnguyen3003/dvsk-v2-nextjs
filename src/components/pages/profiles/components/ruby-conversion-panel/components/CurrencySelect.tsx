import React from "react";
import { Button } from "@/components/ui/Button";
import { ACCEPTED_CURRENCY } from "@/types/profile";
import { cn, generateCurrencyDisplayName } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const CurrencySelect = () => {
  const { setProfileProps, resetSwapToRuby } = useBoundActions();
  const selectedCurrency = useAppSelector(
    (state) => state.profile.swapSelectedCurrency,
  );

  const currencyList = [
    {
      value: ACCEPTED_CURRENCY.WVPC,
      name: generateCurrencyDisplayName(ACCEPTED_CURRENCY.WVPC),
    },
    {
      value: ACCEPTED_CURRENCY.USDV,
      name: generateCurrencyDisplayName(ACCEPTED_CURRENCY.USDV),
    },
  ];

  const handleChangeCurrency = (value: ACCEPTED_CURRENCY) => {
    setProfileProps({
      swapSelectedCurrency: value,
    });
    resetSwapToRuby();
  };

  return (
    <div className="flex w-full flex-wrap gap-3 sm:w-fit sm:flex-nowrap">
      {currencyList.map((item) => (
        <Button
          key={item.value}
          variant={selectedCurrency === item.value ? "primary" : "outline"}
          size="auto"
          className={cn(
            "flex-1 gap-0 rounded-lg !px-5 sm:flex-none",
            selectedCurrency !== item.value &&
              "border-[#BEC7C8] bg-[#E7EBEB] text-[#879799]",
          )}
          onClick={() => handleChangeCurrency(item.value)}
        >
          {item.name}
        </Button>
      ))}
    </div>
  );
};

export default CurrencySelect;
