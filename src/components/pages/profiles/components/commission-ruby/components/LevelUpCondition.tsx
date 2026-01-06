import Image from "next/image";
import React, { useMemo } from "react";

import {
  EMPTY_DISPLAY_PATTERN,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import { LEVEL_UP_REQUIREMENTS_WITH_BENEFITS } from "@/constants/profile";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import RankBenefitsDisplay from "./RankBenefitsDisplay";
import { utmThuPhapThienAn } from "@/constants/fonts";
import { formatCommaAndDotForBalance } from "@/utils/format";

const LevelUpCondition: React.FC = () => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const { f1Count, otherBranchSales, leaderBranchSales } = useAppSelector(
    (state) => state.profile.commissionData,
  );
  const level = LEVEL_UP_REQUIREMENTS_WITH_BENEFITS.find(
    (item) => item.level === currentLevel,
  );

  const nextLevel = LEVEL_UP_REQUIREMENTS_WITH_BENEFITS.find(
    (condition) => condition.level === currentLevel + 1,
  );
  const canLevelUp = useMemo(() => {
    if (!nextLevel) {
      return false;
    }
    return (
      f1Count >= nextLevel.totalMemberF1 &&
      leaderBranchSales >= nextLevel.totalRubyInMainBranch &&
      otherBranchSales >= nextLevel.totalRubyInOtherBranch
    );
  }, [f1Count, leaderBranchSales, otherBranchSales, nextLevel]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 xl:flex-row">
      <div
        className={cn(
          "flex w-full flex-1 flex-col items-center justify-center gap-6 xl:w-1/2",
          canLevelUp && "gap-4 xl:flex-col",
        )}
      >
        {currentLevel > 1 && <RankBenefitsDisplay canLevelUp={canLevelUp} />}
        {currentLevel < 5 && (
          <div
            className={cn(
              "flex w-full flex-col items-center justify-center gap-6 rounded-2xl bg-[#E7EBEB] p-2",
              canLevelUp && "gap-4",
            )}
          >
            <h3
              className={cn(
                "text-lg font-bold text-[#A63B2C] xl:text-[32px]",
                canLevelUp && "xl:text-2xl",
              )}
            >
              Điều kiện thăng cấp lên {nextLevel?.label || "N/A"}
            </h3>

            {nextLevel && (
              <div className="flex w-full flex-col flex-wrap items-center justify-center gap-4 xl:flex-row">
                <LevelUpConditionItem
                  condition="Có 5 thành viên F1"
                  currentValue={f1Count}
                  totalValue={nextLevel.totalMemberF1}
                  className={cn(
                    currentLevel > 1
                      ? "xl:px-8 xl:text-base"
                      : "xl:text-xl 2xl:text-2xl",
                    canLevelUp && "xl:h-[237px] xl:px-12",
                    currentLevel > 1 && canLevelUp && "xl:h-[68px] xl:px-8",
                  )}
                />
                <LevelUpConditionItem
                  condition="Tổng doanh số 5 nhánh mạnh nhất đạt"
                  currentValue={leaderBranchSales}
                  totalValue={nextLevel.totalRubyInMainBranch}
                  className={cn(
                    currentLevel > 1
                      ? "xl:px-8 xl:text-base"
                      : "xl:text-xl 2xl:text-2xl",
                    canLevelUp && "xl:h-[237px] xl:px-12",
                    currentLevel > 1 && canLevelUp && "xl:h-[68px] xl:px-8",
                  )}
                  suffix="Ruby"
                />
                <LevelUpConditionItem
                  condition="Doanh số các nhánh còn lại đạt"
                  currentValue={otherBranchSales}
                  totalValue={nextLevel.totalRubyInOtherBranch}
                  className={cn(
                    currentLevel > 1
                      ? "xl:px-8 xl:text-base"
                      : "xl:min-w-[214px] xl:text-xl 2xl:text-2xl",
                    canLevelUp && "xl:h-[237px] xl:px-12",
                    currentLevel > 1 && canLevelUp && "xl:h-[68px] xl:px-8",
                  )}
                  suffix="Ruby"
                />
              </div>
            )}
          </div>
        )}
      </div>
      {currentLevel > 1 && (
        <div className="relative flex w-full flex-1 flex-col items-center justify-center rounded-2xl xl:h-full xl:w-1/2 xl:py-10">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-up-banner-${currentLevel}.svg`}
            alt="level-up"
            width={400}
            height={600}
            className="z-[1] h-full w-full rounded-2xl object-contain"
          />
          <div className="absolute z-[2] flex w-[69px] flex-col items-center justify-center gap-3 px-4 text-center xl:px-20 xl:pt-4">
            <h3
              className={`${utmThuPhapThienAn.className} text text-[40px] font-bold text-[#EDCC7F] [text-shadow:0_0_10_0_#FFFFFF66] md:text-[72px] xl:text-[56px]`}
            >
              {level?.label?.split(" ").map((word, index) => (
                <div className="xl:py-2" key={index}>
                  {word}
                </div>
              ))}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelUpCondition;

interface LevelUpConditionItemProps {
  condition: string;
  currentValue: number;
  totalValue: number;
  className?: string;
  suffix?: string;
}

const LevelUpConditionItem = ({
  condition,
  currentValue,
  totalValue,
  className,
  suffix,
}: LevelUpConditionItemProps) => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const formattedCurrentValue = currentValue
    ? formatCommaAndDotForBalance(currentValue)
    : "0";
  const formattedTotalValue = totalValue
    ? formatCommaAndDotForBalance(totalValue)
    : EMPTY_DISPLAY_PATTERN;

  const styleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "from-[#404C4E80] to-[#404C4E]";
      case 2:
        return "from-[#68B68433] to-[#A4D3B5]";
      case 3:
        return "from-[#769CDA33] to-[#99B8EA]";
      case 4:
        return "from-[#E169FF33] to-[#E4C8FF]";
    }
  }, [currentLevel]);

  return (
    <div
      className={cn(
        "relative flex w-full flex-1 items-center justify-center rounded-2xl bg-gradient-radial-to-middle px-4 py-6 xl:h-[92px] xl:px-8 xl:py-4",
        styleByLevel,
        className,
      )}
    >
      <div className="">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
          alt="background"
          fill
          className="object-cover opacity-25"
        />
      </div>
      <h4
        className={cn(
          "z-10 whitespace-nowrap text-center font-extrabold text-[#F4F4ED]",
          currentLevel > 1 ? "text-black" : "text-white",
        )}
      >
        {condition} <br />
        {formattedCurrentValue}/
        <span
          className={cn(currentLevel > 1 ? "text-[#6B0E01]" : "text-[#F0BDC0]")}
        >
          {formattedTotalValue}
        </span>
        {suffix && <span className="ml-2">{suffix}</span>}
      </h4>
    </div>
  );
};
