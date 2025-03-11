import { ArrowRightLeft } from "lucide-react";

import RubyInputSwapPanel from "./components/RubyInputSwapPanel";
import VpcInputSwapPanel from "./components/VpcInputSwapPanel";
import TokenExchangeButton from "./components/TokenExchangeButton";
import { RUBY_EXCHANGE_RATE, WVPC_EXCHANGE_RATE } from "@/constants/profile";

const RubyConversionPanel = () => {
  return (
    <section className="relative mt-6 flex h-full w-full flex-col justify-center gap-4 rounded-lg border-2 border-solid border-[#A2AFB1] bg-[#F4F4ED] px-4 py-4 lg:gap-6 lg:py-5">
      <div className="space-y-1">
        <h3 className="text-xl font-bold lg:text-center lg:text-[32px]">
          Quy đổi WVPC sang RUBY
        </h3>
        <p className="text-sm font-semibold lg:text-2xl">
          {WVPC_EXCHANGE_RATE} WVPC = {RUBY_EXCHANGE_RATE} RUBY
        </p>
      </div>
      <div className="flex w-full flex-col items-center justify-center lg:flex-row">
        <VpcInputSwapPanel />
        <ArrowRightLeft className="w-[15%] text-center" />
        <RubyInputSwapPanel />
      </div>
      <TokenExchangeButton />
    </section>
  );
};

export default RubyConversionPanel;
