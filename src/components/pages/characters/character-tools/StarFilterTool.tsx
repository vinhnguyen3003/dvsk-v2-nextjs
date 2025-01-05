"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { StarFilterList } from "@/constants/character";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { setCharacterProps } from "@/reduxs/CharacterSlice";
import { StarFilterType } from "@/types/character";

const StarFilterTool = () => {
  const dispatch = useAppDispatch();
  const starFilterValue = useAppSelector(
    (state) => state.character.starFilterValue,
  );

  const handleChangeStarFilter = (value: StarFilterType) => {
    dispatch(
      setCharacterProps({
        starFilterValue: value,
      }),
    );
  };

  useEffect(() => {
    return () => {
      dispatch(
        setCharacterProps({
          starFilterValue: StarFilterType.All,
        }),
      );
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <span className="hidden whitespace-nowrap text-lg italic text-[#6B0E01] sm:block lg:text-2xl">
        Sức mạnh
      </span>
      <div className="flex w-full flex-wrap gap-3 sm:w-fit sm:flex-nowrap">
        {StarFilterList.map((item) => (
          <Button
            key={item.value}
            variant={starFilterValue === item.value ? "primary" : "outline"}
            size="auto"
            className={cn(
              "flex-1 sm:flex-none",
              starFilterValue !== item.value &&
                "border-[#6B7F82] bg-[#F4F4ED] text-[#6B7F82]",
            )}
            onClick={() => handleChangeStarFilter(item.value)}
          >
            {item.name}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default StarFilterTool;
