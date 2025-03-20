import React from "react";
import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { TypeFilterList } from "@/constants/character";
import { CharacterPhaseType } from "@/types/character";
import { cn } from "@/utils";

const PhaseFilterControls = () => {
  const { setProfileProps } = useBoundActions();

  const phaseFilterValue = useAppSelector(
    (state) => state.profile.phaseFilterValue,
  );

  const handleChangeStarFilter = (value: CharacterPhaseType) => {
    setProfileProps({
      phaseFilterValue: value,
    });
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <span className="hidden whitespace-nowrap text-lg font-semibold text-[#6B0E01] sm:block lg:text-2xl">
        NFTs
      </span>
      <div className="flex w-full flex-wrap gap-3 sm:w-fit sm:flex-nowrap">
        {TypeFilterList.map((item) => (
          <Button
            key={item.value}
            variant={phaseFilterValue === item.value ? "primary" : "outline"}
            size="auto"
            className={cn(
              "flex-1 rounded-lg !px-5 text-base sm:flex-none lg:text-2xl",
              phaseFilterValue !== item.value &&
                "gap-0 border-[#BEC7C8] bg-[#E7EBEB] text-[#879799]",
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

export default PhaseFilterControls;
