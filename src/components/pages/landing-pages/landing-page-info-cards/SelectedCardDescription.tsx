"use client";

import React from "react";
import { INFO_CARD_LIST } from "@/constants/landingPage";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";

const SelectedCardDescription = ({
  isIntersecting,
}: {
  isIntersecting: boolean;
}) => {
  const currentInfoCard = useAppSelector(
    (state) => state.landingPage.currentInfoCard,
  );

  return (
    <div className="relative z-[3] min-h-[260px] min-w-[300px] lg:min-h-[400px] lg:min-w-[580px]">
      {INFO_CARD_LIST.map((card) => (
        <div
          className={cn(
            "absolute left-0 top-0 animate-fade flex-col gap-5 lg:gap-10",
            currentInfoCard === card.id ? "flex" : "hidden",
          )}
          key={card.id}
        >
          <div className="flex items-center gap-2 font-bold text-whiteBase lg:gap-6">
            <span className="font-oswald text-[40px] leading-none lg:text-[140px]">
              0{card.id}
            </span>
            <span
              className={cn(
                "inline-flex h-[40px] min-w-[80px] origin-left scale-x-0 items-center bg-[#6B0E01] pl-4 pr-6 text-xl leading-none transition-transform duration-500 [clip-path:polygon(0_0,100%_0%,94%_100%,0%_100%)] lg:h-[130px] lg:min-w-[260px] lg:pl-6 lg:pr-10 lg:text-[70px]",
                isIntersecting && "scale-x-100",
              )}
            >
              {card?.title}
            </span>
          </div>
          <p className="max-w-[320px] text-base font-bold leading-relaxed text-whiteBase lg:max-w-[450px] lg:text-2xl">
            {card?.content}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SelectedCardDescription;
