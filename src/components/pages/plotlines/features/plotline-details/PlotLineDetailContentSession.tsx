"use client";

import { useParams } from "next/navigation";

import { PLOT_LINE_LIST } from "@/constants/plotline";

const PlotLineDetailContentSession = () => {
  const params = useParams();

  const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);
  if (!plotLineItem) return null;
  const { titleContent } = plotLineItem;

  return (
    <div className="flex flex-col gap-7 px-4 lg:container md:px-64 lg:my-14 lg:px-72 xl:px-[440px] 2xl:px-[550px]">
      <h2 className="text-xl font-bold text-whiteBase lg:text-2xl">
        {titleContent}
      </h2>
      <div className="flex flex-col gap-4 text-whiteBase">
        {Array.from({ length: 5 }).map((_, index) => {
          const content =
            plotLineItem[`content_${index + 1}` as keyof typeof plotLineItem];
          return content ? <p key={index}>{content}</p> : null;
        })}
      </div>
    </div>
  );
};

export default PlotLineDetailContentSession;
