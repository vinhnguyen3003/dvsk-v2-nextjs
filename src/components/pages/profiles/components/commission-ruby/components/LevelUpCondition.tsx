import Image from "next/image";
import React, { useMemo } from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { LEVEL_UP_REQUIREMENTS_WITH_BENEFITS } from "@/constants/profile";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import RankBenefitsDisplay from "./RankBenefitsDisplay";
import { utmThuPhapThienAn } from "@/constants/fonts";

const LevelUpCondition: React.FC = () => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const { totalMember, externalBranchRevenueTotal, mainBranchRevenueTotal } =
    useAppSelector((state) => state.profile.referralData);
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
      totalMember >= nextLevel.totalMemberF1 &&
      mainBranchRevenueTotal >= nextLevel.totalRubyInMainBranch &&
      externalBranchRevenueTotal >= nextLevel.totalRubyInOtherBranch
    );
  }, [
    totalMember,
    mainBranchRevenueTotal,
    externalBranchRevenueTotal,
    nextLevel,
  ]);

  // if (currentLevel === 5) {
  //   return (
  //     <div className="flex h-full w-full flex-col items-center justify-center gap-6 2xl:flex-row">
  //       <RankBenefitsDisplay canLevelUp={canLevelUp} />
  //     </div>
  //   );
  // }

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
              <div className="flex w-full flex-col items-center justify-center gap-4 xl:flex-row">
                <LevelUpConditionItem
                  condition="Có 5 thành viên F1"
                  currentValue={totalMember}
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
                  currentValue={mainBranchRevenueTotal}
                  totalValue={nextLevel.totalRubyInMainBranch}
                  className={cn(
                    currentLevel > 1
                      ? "xl:px-8 xl:text-base"
                      : "xl:text-xl 2xl:text-2xl",
                    canLevelUp && "xl:h-[237px] xl:px-12",
                    currentLevel > 1 && canLevelUp && "xl:h-[68px] xl:px-8",
                  )}
                />
                <LevelUpConditionItem
                  condition="Doanh số các nhánh còn lại đạt"
                  currentValue={externalBranchRevenueTotal}
                  totalValue={nextLevel.totalRubyInOtherBranch}
                  className={cn(
                    currentLevel > 1
                      ? "xl:px-8 xl:text-base"
                      : "xl:min-w-[214px] xl:text-xl 2xl:text-2xl",
                    canLevelUp && "xl:h-[237px] xl:px-12",
                    currentLevel > 1 && canLevelUp && "xl:h-[68px] xl:px-8",
                  )}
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
              className={`${utmThuPhapThienAn.className} text mt-10 text-[40px] font-bold text-[#EDCC7F] [text-shadow:0_0_10_0_#FFFFFF66] md:mt-20 md:text-[72px] xl:mt-16 xl:text-[56px]`}
            >
              {level?.label?.split(" ").map((word, index) => (
                <div className="xl:py-4" key={index}>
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
}

const LevelUpConditionItem = ({
  condition,
  currentValue,
  totalValue,
  className,
}: LevelUpConditionItemProps) => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);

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
        "relative flex w-full flex-1 items-center justify-center rounded-2xl bg-gradient-radial-to-middle px-4 py-6 xl:h-[92px] xl:px-20 xl:py-10",
        styleByLevel,
        className,
      )}
    >
      <div className="">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>
      <h4
        className={cn(
          "z-10 text-center font-extrabold text-[#F4F4ED]",
          currentLevel > 1 ? "text-black" : "text-white",
        )}
      >
        {condition} <br />
        {currentValue}/
        <span
          className={cn(currentLevel > 1 ? "text-[#6B0E01]" : "text-[#F0BDC0]")}
        >
          {totalValue}
        </span>
      </h4>
    </div>
  );
};
