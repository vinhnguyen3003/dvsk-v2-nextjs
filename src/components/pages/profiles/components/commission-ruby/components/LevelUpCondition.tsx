import Image from "next/image";
import React from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { LEVEL_UP_CONDITIONS } from "@/constants/profile";

const LevelUpCondition = () => {
  const currentLevel = 1;
  const currentTotalRubyInMainBranch = 0;
  const currentTotalRubyInOtherBranch = 0;
  const nextLevel = LEVEL_UP_CONDITIONS.find(
    (condition) => condition.level === currentLevel + 1,
  );

  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-2xl bg-[#E7EBEB] p-6">
      <h3 className="text-lg font-bold text-[#A63B2C]">
        Điều kiện thăng cấp lên {nextLevel?.label || "N/A"}
      </h3>

      {nextLevel && (
        <>
          <LevelUpConditionItem>Có 5 thành viên F1</LevelUpConditionItem>
          <LevelUpConditionItem>
            Tổng doanh số 5 nhánh mạnh nhất đạt {currentTotalRubyInMainBranch}/
            {nextLevel.totalRubyInMainBranch}
          </LevelUpConditionItem>
          <LevelUpConditionItem>
            Doanh số các nhánh còn lại đạt {currentTotalRubyInOtherBranch}/
            {nextLevel.totalRubyInOtherBranch}
          </LevelUpConditionItem>
        </>
      )}
    </div>
  );
};

export default LevelUpCondition;

const LevelUpConditionItem = ({ children }: { children: React.ReactNode }) => {
  return (
    <li className="relative flex w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#404C4E80] to-[#404C4E] px-4 py-6">
      <div className="absolute h-full w-full opacity-30">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>
      <h4 className="text-center text-base font-extrabold text-[#F4F4ED]">
        {children}
      </h4>
    </li>
  );
};
