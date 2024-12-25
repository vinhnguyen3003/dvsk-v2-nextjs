import React from "react";
import Image from "next/image";
import LevelInformation from "./LevelInformation";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import FactionInformation from "./FactionInformation";
import SkillInformation from "./SkillInformation";
import BackToBtn from "./BackToBtn";

const IntroInformation = () => {
  return (
    <div className="relative">
      <BackToBtn />
      <div
        style={{
          backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-desktop-bg.png)`,
        }}
        className="relative min-h-[60vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat px-6 lg:min-h-[calc(100vh-84px)]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFCE5] to-[#F4F4EDE5]" />
        <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/big-character-sample.png`}
          alt="divider"
          width={1000}
          height={1400}
          className="absolute bottom-[8%] right-0 h-auto w-full scale-150 object-fill sm:scale-100 lg:bottom-0 lg:h-[80vh] lg:w-auto"
        />
      </div>
      <div className="relative left-0 top-0 z-10 mt-[-2px] flex h-auto w-full flex-col items-center justify-start gap-2 bg-[#F4F4ED] pb-10 pt-10 lg:absolute lg:top-[52px] lg:mt-0 lg:h-[calc(100vh-103px)] lg:w-2/3 lg:overflow-y-auto lg:bg-transparent lg:pt-0 xl:w-1/2 min-[1920px]:justify-center">
        <span className="font-utmSpring text-4xl leading-none text-[#6B0E01] lg:text-[80px]">
          Trần Hưng Đạo
        </span>
        <LevelInformation />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-divider-pattern.png`}
          alt="divider"
          width={480}
          height={70}
          className="h-auto w-[220px] lg:w-[400px]"
        />
        <FactionInformation />
        <SkillInformation />
        <span className="mt-2 hidden text-2xl font-bold text-[#2B3334] lg:inline-block">
          Kỹ năng chủ động dùng sức mạnh nước tấn công kẻ địch
        </span>
      </div>
    </div>
  );
};

export default IntroInformation;
