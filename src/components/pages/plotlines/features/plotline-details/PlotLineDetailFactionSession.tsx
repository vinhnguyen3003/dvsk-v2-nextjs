"use client";

import { useParams } from "next/navigation";

import TitleTag from "@/components/commons/TitleTag";
import PlotLineMainBodyItem from "../plotline-mains/PlotLineMainBodyItem";
import { PLOT_LINE_LIST } from "@/constants/plotline";

const PlotLineDetailFactionSession = () => {
  const params = useParams();

  const currentIndex = PLOT_LINE_LIST.findIndex(
    (item) => item.id === params.id,
  );
  const surroundingFactions = [];

  // Get previous item (if current is first, get last item)
  const previousItem =
    currentIndex === 0
      ? PLOT_LINE_LIST[PLOT_LINE_LIST.length - 1]
      : PLOT_LINE_LIST[currentIndex - 1];
  surroundingFactions.push(previousItem);

  // Get next item (if current is last, get first item)
  const nextItem =
    currentIndex === PLOT_LINE_LIST.length - 1
      ? PLOT_LINE_LIST[0]
      : PLOT_LINE_LIST[currentIndex + 1];
  surroundingFactions.push(nextItem);

  return (
    <div className="my-28 flex w-full flex-col items-center justify-center gap-8 px-4 lg:gap-16">
      <TitleTag>
        <span className="uppercase">các thành khác</span>
      </TitleTag>
      <div className="flex w-full flex-wrap justify-center gap-6">
        {surroundingFactions.map((item, index) => (
          <PlotLineMainBodyItem
            key={index}
            logo={item.logo}
            name={item.name}
            background={item.background}
            directTo={`/plotline/${item.id}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PlotLineDetailFactionSession;
