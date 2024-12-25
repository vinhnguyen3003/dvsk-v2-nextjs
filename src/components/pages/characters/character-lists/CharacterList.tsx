"use client";

import React from "react";
import CharacterItem from "./CharacterItem";

const CharacterList = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {new Array(12).fill(null).map((_, index) => (
        <CharacterItem key={index} />
      ))}
    </div>
  );
};

export default CharacterList;
