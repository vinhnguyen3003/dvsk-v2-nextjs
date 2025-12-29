"use client";

// import { useParams } from "next/navigation";

// import { PLOT_LINE_LIST } from "@/constants/plotline";
import TitleTag from "@/components/commons/TitleTag";
import PlotlineDetailTab from "./PlotlineDetailTab";

const PlotLineDetailContentSession = () => {
  // const params = useParams();

  // const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);
  // if (!plotLineItem) return null;
  // const { titleContent } = plotLineItem;

  return (
    <div className="flex flex-col items-center justify-center gap-7">
      <TitleTag>
        <span className="uppercase">Tổng quan</span>
      </TitleTag>
      {/* <h2 className="text-xl font-bold text-whiteBase lg:text-2xl">
        {titleContent}
      </h2>
      <div className="flex flex-col gap-4 text-whiteBase">
        {Array.from({ length: 5 }).map((_, index) => {
          const content =
            plotLineItem[`content_${index + 1}` as keyof typeof plotLineItem];
          return content ? <p key={index}>{content}</p> : null;
        })}
      </div> */}
      <PlotlineDetailTab />
    </div>
  );
};

export default PlotLineDetailContentSession;
