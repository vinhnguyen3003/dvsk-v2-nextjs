"use client";

import React, { useEffect, useState } from "react";
import CharacterItem from "./CharacterItem";
import { CURRENT_CHARACTER_LIST } from "@/constants/character";
import { useAppSelector } from "@/hooks/store";
import { StarFilterType } from "@/types/character";
import { convertVIEtaENG } from "@/utils";

const CharacterList = () => {
  const [characterList, setCharacterList] = useState(CURRENT_CHARACTER_LIST);
  const searchKeyword = useAppSelector(
    (state) => state.character.searchKeyword,
  );
  const starFilterValue = useAppSelector(
    (state) => state.character.starFilterValue,
  );

  useEffect(() => {
    const parseSearchKeyword = convertVIEtaENG(
      searchKeyword.toLocaleLowerCase(),
    );
    const newCharacterList = CURRENT_CHARACTER_LIST.filter((character) => {
      const convertedCharacterName = convertVIEtaENG(
        character.name.toLowerCase(),
      );
      const characterNameCondition =
        convertedCharacterName.includes(parseSearchKeyword);
      const starFilterValueCondition =
        starFilterValue === StarFilterType.All
          ? true
          : character.level === Number(starFilterValue);

      return characterNameCondition && starFilterValueCondition;
    });
    setCharacterList(newCharacterList);
  }, [searchKeyword, starFilterValue]);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {characterList.map((character, index) => (
        <CharacterItem key={index} data={character} />
      ))}
    </div>
  );
};

export default CharacterList;
