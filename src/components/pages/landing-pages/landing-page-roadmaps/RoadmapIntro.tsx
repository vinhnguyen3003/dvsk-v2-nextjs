"use client";

import React from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/utils";

const RoadmapIntro = () => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.4,
  });

  return (
    <div
      ref={ref}
      className="mb-12 flex flex-col items-center gap-3 lg:mb-24 lg:gap-0"
    >
      <div className="text-[40px] font-bold text-[#000500] lg:text-[160px]">
        Lộ trình ra mắt
      </div>
      <div
        className={cn(
          "origin-left scale-x-0 rounded-3xl bg-[#6B0E01] px-12 py-3 text-sm font-bold text-whiteBase transition-transform duration-500 lg:text-3xl",
          isIntersecting && "scale-x-100",
        )}
      >
        4 Năm / 48 Tháng / 28 Nhân vật
      </div>
    </div>
  );
};

export default RoadmapIntro;
