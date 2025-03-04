import React from "react";
import { useAppSelector } from "@/hooks/store";
import { RecruitmentInfoViewType } from "@/types/landingPage";
import { cn } from "@/utils";

const DevidedBackground = () => {
  const recruitmentInfoViewType = useAppSelector(
    (state) => state.landingPage.recruitmentInfoViewType,
  );

  return (
    <div className="absolute left-0 top-0 flex h-full w-full">
      <div
        className={cn(
          "h-full w-[calc(50%-35px)] bg-[#512D38] transition-all duration-500 ease-in-out",
          recruitmentInfoViewType === RecruitmentInfoViewType.Left &&
            "w-[calc(65%-35px)]",
          recruitmentInfoViewType === RecruitmentInfoViewType.Right &&
            "w-[calc(35%-35px)]",
        )}
      />
      <div className="recruitment-devided-bg w-[70px]" />
      <div
        className={cn(
          "h-full w-[calc(50%-35px)] bg-[#1B4965] transition-all duration-500 ease-in-out",
          recruitmentInfoViewType === RecruitmentInfoViewType.Right &&
            "w-[calc(65%-35px)]",
          recruitmentInfoViewType === RecruitmentInfoViewType.Left &&
            "w-[calc(35%-35px)]",
        )}
      />
    </div>
  );
};

export default DevidedBackground;
