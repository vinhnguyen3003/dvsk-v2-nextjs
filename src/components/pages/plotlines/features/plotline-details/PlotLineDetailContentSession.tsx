"use client";

import TitleTag from "@/components/commons/TitleTag";
import PlotlineDetailTab from "./PlotlineDetailTab";

const PlotLineDetailContentSession = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-7">
      <TitleTag>
        <span className="uppercase">Tổng quan</span>
      </TitleTag>

      <PlotlineDetailTab />
    </div>
  );
};

export default PlotLineDetailContentSession;
