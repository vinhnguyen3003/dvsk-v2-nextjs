"use client";

import { Input } from "@/components/ui/Input";
import { useAppSelector } from "@/hooks/store";

const RubyInputSwapPanel = () => {
  const rubyValue = useAppSelector((state) => state.profile.swapToRuby.ruby);

  return (
    <div className="flex w-full flex-col justify-center gap-4 rounded-lg bg-[#E7EBEB] px-3 py-4">
      <h3 className="text-xl font-bold text-[#A63B2C] lg:text-2xl">Ruby</h3>
      <Input
        type="text"
        placeholder="0.0"
        value={rubyValue}
        className="mt-2 rounded border-none p-2 text-lg shadow-none outline-none ring-0 lg:text-2xl"
        readOnly
      />
    </div>
  );
};

export default RubyInputSwapPanel;
