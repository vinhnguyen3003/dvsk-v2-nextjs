"use client";

import { MousePointer2 } from "lucide-react";
import { useRouter } from "next/navigation";

const PlotLineDetailBackBtn = () => {
  const route = useRouter();

  const handleBackToPlotLine = () => {
    route.push("/plotline");
  };

  return (
    <div
      className="absolute left-4 top-8 z-10 flex cursor-pointer items-center justify-center gap-1 lg:left-6 lg:top-[100px]"
      onClick={handleBackToPlotLine}
    >
      <MousePointer2 className="h-7 w-7 rotate-[-45deg] fill-[#D5C17E] text-[#D5C17E] lg:h-9 lg:w-9" />
      <p className="hidden font-garamond text-[#FFF2D3] sm:block lg:text-2xl">
        Trở về Cốt Truyện
      </p>
    </div>
  );
};

export default PlotLineDetailBackBtn;
