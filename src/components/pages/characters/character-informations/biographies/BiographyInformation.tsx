"use client";

import React from "react";
import TitleTag from "@/components/commons/TitleTag";
import LegionInformation from "./LegionInformation";
import FactionInformation from "./FactionInformation";
import { useAppSelector } from "@/hooks/store";

const BiographyInformation = () => {
  const characterData = useAppSelector(
    (state) => state.character.characterInformation,
  );

  return (
    <div className="relative z-20 mt-[-2px] bg-[#F4F4ED] px-4 pb-20 pt-6 lg:px-10 lg:pt-20">
      <div className="flex w-full justify-center">
        <TitleTag>
          <span className="uppercase">Tiểu sử - Phe phái</span>
        </TitleTag>
      </div>
      <div className="mt-10 text-justify text-base leading-7 lg:mt-12 lg:text-2xl lg:leading-9">
        {characterData.biography.map((paragraph, index) => (
          <div key={index}>
            <p>{paragraph}</p>
            <br />
          </div>
        ))}
      </div>
      <LegionInformation data={characterData.legion} />
      <FactionInformation data={characterData.castle} />
    </div>
  );
};

export default BiographyInformation;
