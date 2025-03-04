import React from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { RecruitmentInfoViewType } from "@/types/landingPage";
import { useAppSelector } from "@/hooks/store";

const ToggleButtons = () => {
  const recruitmentInfoViewType = useAppSelector(
    (state) => state.landingPage.recruitmentInfoViewType,
  );
  const { setLandingPageProps } = useBoundActions();

  const handleChooseViewType = (type: RecruitmentInfoViewType) => {
    if (recruitmentInfoViewType === type) {
      setLandingPageProps({
        recruitmentInfoViewType: RecruitmentInfoViewType.None,
      });
      return;
    }
    setLandingPageProps({
      recruitmentInfoViewType: type,
    });
  };

  return (
    <div className="absolute bottom-0 left-[8%] right-[8%] z-[4] flex h-[18%] justify-between">
      <div
        onClick={() => handleChooseViewType(RecruitmentInfoViewType.Left)}
        className="flex h-[132px] w-[132px] cursor-pointer items-center justify-center rounded-full bg-[#0A3A88] transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110"
      >
        {recruitmentInfoViewType === RecruitmentInfoViewType.Left ? (
          <X width={60} height={60} color="#F4F4ED" />
        ) : (
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/left-seal.png`}
            alt="seal-icon"
            width={70}
            height={70}
            className="h-auto w-[70px]"
          />
        )}
      </div>
      <div
        onClick={() => handleChooseViewType(RecruitmentInfoViewType.Right)}
        className="flex h-[132px] w-[132px] cursor-pointer items-center justify-center rounded-full bg-[#6B0E01] transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110"
      >
        {recruitmentInfoViewType === RecruitmentInfoViewType.Right ? (
          <X width={60} height={60} color="#F4F4ED" />
        ) : (
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/right-seal.png`}
            alt="seal-icon"
            width={70}
            height={70}
            className="h-auto w-[70px]"
          />
        )}
      </div>
    </div>
  );
};

export default ToggleButtons;
