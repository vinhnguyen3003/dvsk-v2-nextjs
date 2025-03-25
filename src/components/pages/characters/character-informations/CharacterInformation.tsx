"use client";

import React, { useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import IntroInformation from "./introduces/IntroInformation";
import BiographyInformation from "./biographies/BiographyInformation";
import { CURRENT_CHARACTER_LIST } from "@/constants/character";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const CharacterInformation = () => {
  const params = useParams();

  const { setCharacterProps } = useBoundActions();
  const characterData = useAppSelector(
    (state) => state.character.characterInformation,
  );

  useEffect(() => {
    const characterData = CURRENT_CHARACTER_LIST.find(
      (character) => character.id === params?.id,
    );
    if (!characterData) {
      return notFound();
    }
    setCharacterProps({
      characterInformation: characterData,
    });
  }, [params]);

  return (
    characterData?.id && (
      <div className="">
        <IntroInformation />
        <BiographyInformation />
      </div>
    )
  );
};

export default CharacterInformation;
