"use client";

import { useParams } from "next/navigation";

import TitleTag from "@/components/commons/TitleTag";
import { PLOT_LINE_LIST } from "@/constants/plotline";
import PlotLineDetailCharacterCard from "./PlotLineDetailCharacterCard";

const PlotLineDetailCharacterSession = () => {
  const params = useParams();
  const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);

  if (!plotLineItem) return null;
  const { name } = plotLineItem;

  const listCharacter = [
    { level: 4, name: "Lý An Tư" },
    { level: 4, name: "Lê Hoa" },
    { level: 5, name: "Lưu Quang" },
    { level: 3, name: "Ngô Thành" },
    { level: 3, name: "Lý Thanh" },
    { level: 5, name: "Ngô Hiển Minh" },
    { level: 3, name: "Lê Hoàng Sĩ" },
  ];

  return (
    <div className="my-28 flex w-full flex-col items-center justify-center lg:gap-16">
      <TitleTag>
        <span className="uppercase">{name} Tướng</span>
      </TitleTag>
      <div className="flex h-full w-full flex-wrap items-center justify-center gap-5">
        {listCharacter.map(({ level, name }, index) => (
          <PlotLineDetailCharacterCard key={index} level={level} name={name} />
        ))}
      </div>
    </div>
  );
};

export default PlotLineDetailCharacterSession;
