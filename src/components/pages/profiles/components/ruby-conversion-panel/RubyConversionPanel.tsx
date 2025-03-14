"use client";

import { ArrowRightLeft } from "lucide-react";
import Link from "next/link";

import { WVPC_EXCHANGE_RATE } from "@/constants/profile";
import { useAppSelector } from "@/hooks/store";
import { SYSTEM_CONFIG } from "@/types/profile";
import RubyInputSwapPanel from "./components/RubyInputSwapPanel";
import TokenExchangeButton from "./components/TokenExchangeButton";
import VerifyTxHashPanel from "./components/VerifyTxHashPanel";
import VpcInputSwapPanel from "./components/VpcInputSwapPanel";
import { EMPTY_DISPLAY_PATTERN } from "@/constants/commons";

const RubyConversionPanel = () => {
  const depositRubyExchangeRate = useAppSelector((state) => {
    const depositConfig = state.profile.systemConfig.find(
      (config) => config.name === SYSTEM_CONFIG.DEPOSIT,
    );
    return depositConfig?.metadata?.wvpc2rubyRate || 0;
  });

  return (
    <section className="relative mt-6 flex h-full w-full flex-col justify-center gap-4 rounded-lg border-2 border-solid border-[#A2AFB1] bg-[#F4F4ED] px-4 py-4 lg:gap-6 lg:py-5">
      <div className="space-y-1">
        <h3 className="text-xl font-bold lg:text-center lg:text-[32px]">
          Quy đổi WVPC sang RUBY
        </h3>
        <div className="flex w-full items-center justify-between">
          <p className="m-0 p-0 text-sm font-semibold lg:!text-2xl">
            {WVPC_EXCHANGE_RATE} WVPC ={" "}
            {depositRubyExchangeRate || EMPTY_DISPLAY_PATTERN} RUBY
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
        <ArrowRightLeft className="m-4 w-[15%] rotate-90 text-center min-[992px]:rotate-0" />
        <RubyInputSwapPanel />
      </div>
      <TokenExchangeButton />
      <VerifyTxHashPanel />
    </section>
  );
};

export default RubyConversionPanel;
