"use client";

import { Button } from "@/components/ui/Button";
import { StarFilterList } from "@/constants/character";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { StarFilterType } from "@/types/character";
import { cn } from "@/utils";

const StarFilterControls = () => {
  const { setProfileProps } = useBoundActions();

  const starFilterValue = useAppSelector(
    (state) => state.profile.starFilterValue,
  );

  const handleChangeStarFilter = (value: StarFilterType) => {
    setProfileProps({
      starFilterValue: value,
    });
  };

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

export default StarFilterControls;
