"use client";

import React from "react";
import Image from "next/image";

import LevelInformation from "./LevelInformation";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import FactionInformation from "./FactionInformation";
import SkillInformation from "./SkillInformation";
import { useAppSelector } from "@/hooks/store";
import BackToButton from "@/components/commons/BackToButton";

const IntroInformation = () => {
  const characterData = useAppSelector(
    (state) => state.character.characterInformation,
  );

  return (
    <div className="scrollbar-hide relative mt-16 overflow-y-auto lg:mt-20">
      <div
        style={{
          backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/characters/background/${characterData.background})`,
        }}
        className="relative min-h-[60vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat px-6 lg:h-[calc(100vh-84px)] lg:max-h-[1080px]"
      >
        <BackToButton className="relative !top-0 left-2 mt-6 inline-flex translate-y-0 lg:left-4 lg:mt-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000500] to-transparent lg:bg-gradient-to-r" />
        <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#000500] lg:h-1/4" />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${characterData.model}`}
          alt="divider"
          width={1500}
          height={2000}
          className="absolute right-0 top-[20%] h-auto w-full scale-[160%] object-fill lg:right-0 lg:top-[30%] lg:h-[100vh] lg:w-auto lg:scale-[180%] min-[1920px]:-right-[5%] min-[1920px]:scale-[140%]"
        />
      </div>
      <div className="relative left-0 top-0 z-10 flex h-auto w-full flex-col items-center justify-start gap-2 bg-[#F4F4ED] pb-10 pt-10 lg:absolute lg:top-[52px] lg:mt-0 lg:h-[calc(100vh-103px)] lg:max-h-[1080px] lg:w-2/3 lg:bg-transparent lg:pt-0 xl:w-1/2 min-[1920px]:justify-center">
        <div className="absolute inset-0 top-0 h-[330px] w-full bg-[#000500] lg:hidden" />
        <span className="z-[3] font-utmSpring text-4xl leading-none text-[#F4F4ED] lg:text-[80px]">
          {characterData.name}
        </span>
        <LevelInformation level={characterData.level} />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-divider-pattern.png`}
          alt="divider"
          width={480}
          height={70}
          className="z-[3] h-auto w-[220px] lg:w-[400px]"
        />
        <FactionInformation data={characterData.castle} />
        <SkillInformation data={characterData.skills} />
      </div>
    </div>
  );
};

export default IntroInformation;
