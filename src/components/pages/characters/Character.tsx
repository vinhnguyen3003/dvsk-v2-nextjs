import React from "react";
import CharacterHeader from "./CharacterHeader";
import CharacterTool from "./character-tools/CharacterTool";
import CharacterList from "./character-lists/CharacterList";

const Character = () => {
  return (
    <div className="container relative z-10 px-4 pb-24 sm:px-0">
      <CharacterHeader />
      <CharacterTool />
      <CharacterList />
    </div>
  );
};

export default Character;
