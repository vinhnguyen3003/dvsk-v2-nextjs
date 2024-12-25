import React from "react";
import SearchTool from "./SearchTool";
import StarFilterTool from "./StarFilterTool";

const CharacterTool = () => {
  return (
    <div className="flex flex-col gap-4 py-12 lg:flex-row lg:items-center lg:py-20">
      <SearchTool />
      <StarFilterTool />
    </div>
  );
};

export default CharacterTool;
