"use client";

import React from "react";
import { LockKeyhole } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/utils";

const ClockedRoadmapDisplay = ({ year }: { year: string }) => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.4,
  });

  return (
    <div ref={ref} className="relative inline-block">
      <span className="font-oswald text-[100px] font-bold leading-none lg:text-[164px]">
        {year}
      </span>
      <span className="absolute left-1/2 top-0 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full bg-[#EDADC7] lg:h-20 lg:w-20">
        <LockKeyhole
          width={32}
          height={32}
          color="#000000"
          className="h-6 w-6 rotate-[20deg] lg:h-8 lg:w-8"
        />
      </span>
      <div
        className={cn(
          "absolute bottom-0 left-1/2 w-fit origin-left -translate-x-1/2 translate-y-1/2 -rotate-[4deg] scale-x-0 whitespace-nowrap rounded-lg bg-[#EDADC7] px-4 py-2 text-base font-bold text-black transition-transform duration-500 lg:text-xl",
          isIntersecting && "scale-x-100",
        )}
      >
        Mở khóa 1-2 tuần sau khi được tiết lộ
      </div>
    </div>
  );
};

export default ClockedRoadmapDisplay;
