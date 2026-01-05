"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useMemo } from "react";
import { useAccount } from "wagmi";

import { USDV_TO_RUBY_EXCHANGE_RATE } from "@/constants/commons";
import {
  RUBY_CONVERSION_SECTION_ID,
  WVPC_EXCHANGE_RATE,
} from "@/constants/profile";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import RubyInputSwapPanel from "./components/RubyInputSwapPanel";
import TokenExchangeButton from "./components/TokenExchangeButton";
import VerifyTxHashPanel from "./components/VerifyTxHashPanel";
import VpcInputSwapPanel from "./components/VpcInputSwapPanel";
import CurrencySelect from "./components/CurrencySelect";
import { generateCurrencyDisplayName } from "@/utils";
import { ACCEPTED_CURRENCY } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";

const RubyConversionPanel = () => {
  const { address } = useAccount();
  const { setProfileProps } = useBoundActions();
  const depositRubyExchangeRate = useAppSelector(
    (state) => state.profile.wvpcToRubyRate,
  );
  const scrolledElement = useAppSelector(
    (state) => state.profile.scrolledElement,
  );
  const selectedCurrency = useAppSelector(
    (state) => state.profile.swapSelectedCurrency,
  );

  const exchangeRateByCurrency = useMemo(() => {
    if (selectedCurrency === ACCEPTED_CURRENCY.WVPC) {
      return depositRubyExchangeRate;
    }
    return USDV_TO_RUBY_EXCHANGE_RATE;
  }, [selectedCurrency, depositRubyExchangeRate]);

  useLayoutEffect(() => {
    const foundElement = document.getElementById(scrolledElement);
    if (address && foundElement) {
      setTimeout(() => {
        foundElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        setProfileProps({
          scrolledElement: "",
        });
      }, 100);
    }
  }, [scrolledElement, address]);

  return (
    <section
      id={RUBY_CONVERSION_SECTION_ID}
      className="relative mt-6 flex h-full w-full flex-col justify-center gap-4 rounded-lg border-2 border-solid border-[#A2AFB1] bg-[#F4F4ED] px-4 py-4 lg:gap-6 lg:py-5"
    >
      <div>
        <h3 className="text-xl font-bold lg:text-center lg:text-[32px]">
          Quy đổi sang RUBY
        </h3>
        <div className="mb-6 mt-8 flex justify-center">
          <CurrencySelect />
        </div>
        <div className="-mb-4 flex w-full items-center justify-between">
          <p className="m-0 p-0 text-sm font-semibold lg:!text-2xl">
            {WVPC_EXCHANGE_RATE} {generateCurrencyDisplayName(selectedCurrency)}{" "}
            ≈ {formatCommaAndDotForBalance(exchangeRateByCurrency, 4)} RUBY
          </p>
          <Link
            href="/profile/history-swap"
            className="cursor-pointer text-sm font-semibold text-[#6B0E01] underline lg:!text-2xl"
          >
            Lịch sử quy đổi
          </Link>
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center lg:flex-row">
        <VpcInputSwapPanel />
        <ArrowRight className="m-4 w-[15%] rotate-90 text-center min-[992px]:rotate-0" />
        <RubyInputSwapPanel />
      </div>
      <TokenExchangeButton />
      <VerifyTxHashPanel />
    </section>
  );
};

export default RubyConversionPanel;
