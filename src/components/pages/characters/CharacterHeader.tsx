import TitleTag from "@/components/commons/TitleTag";
import React from "react";

const CharacterHeader = () => {
  return (
    <div className="flex flex-col items-center gap-4 pt-12 lg:pt-24">
      <TitleTag>
        <span className="uppercase">Xem nhân vật</span>
      </TitleTag>
      <div className="max-w-64 text-center font-garamond text-sm italic text-[#6B0E01] sm:max-w-none sm:text-base md:text-xl">
        Hệ thống trò chơi với hơn{" "}
        <span className="text-[#C35242]">20+ nhân vật</span>, hãy chọn ra nhân
        vật phù hợp nhất với bạn
      </div>
    </div>
  );
};

export default CharacterHeader;
