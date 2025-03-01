import React from "react";
import Image from "next/image";
import DevidedBackground from "./DevidedBackground";
import RecruitmentCenterText from "./RecruitmentCenterText";
import ToggleButtons from "./ToggleButtons";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const DesktopRecruitment = () => {
  return (
    <div className="relative flex h-screen max-h-[1200px] w-full items-center justify-center">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/left-character-recruitment.png`}
        alt="character"
        width={800}
        height={1080}
        className="absolute bottom-0 left-0 z-[3] h-[90%] w-auto transition-transform ease-in-out"
      />
      <DevidedBackground />
      <RecruitmentCenterText />
      <ToggleButtons />
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/right-character-recruitment.png`}
        alt="character"
        width={800}
        height={1080}
        className="absolute bottom-0 right-0 z-[3] h-[90%] w-auto transition-transform ease-in-out"
      />
    </div>
  );
};

export default DesktopRecruitment;
