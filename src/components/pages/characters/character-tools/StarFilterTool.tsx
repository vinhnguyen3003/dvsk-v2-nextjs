"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { StarFilterList } from "@/constants/character";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import { StarFilterType } from "@/types/character";

const StarFilterTool = () => {
  const { setCharacterProps } = useBoundActions();
  const starFilterValue = useAppSelector(
    (state) => state.character.starFilterValue,
  );

  const handleChangeStarFilter = (value: StarFilterType) => {
    setCharacterProps({
      starFilterValue: value,
    });
  };

  useEffect(() => {
    return () => {
      setCharacterProps({
        starFilterValue: StarFilterType.All,
      });
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <span className="hidden whitespace-nowrap text-lg font-semibold text-[#6B0E01] sm:block lg:text-2xl">
        Sức mạnh
      </span>
      <div className="flex w-full flex-wrap gap-3 sm:w-fit sm:flex-nowrap">
        {StarFilterList.map((item) => (
          <Button
            key={item.value}
            variant={starFilterValue === item.value ? "primary" : "outline"}
            size="auto"
            className={cn(
              "flex-1 rounded-lg !px-5 sm:flex-none",
              starFilterValue !== item.value &&
                "gap-0 border-[#BEC7C8] bg-[#F4F4ED] text-[#879799]",
            )}
            onClick={() => handleChangeStarFilter(item.value)}
          >
            <span className="text-base lg:text-2xl">{item.name}</span>
            <i
              className={cn(
                "text-base lg:text-2xl",
                !item.isHiddenIcon && "icon-star",
              )}
            />
          </Button>
        ))}
      </div>
    </div>
  );
};

export default StarFilterTool;
