import React from "react";

import PlotLineMainBodyItem from "./features/plotline-mains/PlotLineMainBodyItem";
import { PLOT_LINE_LIST } from "@/constants/plotline";

const PlotLineMainBody = () => {
  return (
    <div className="flex w-full flex-col flex-wrap items-center justify-center gap-4 lg:flex-row lg:gap-6">
      {PLOT_LINE_LIST.map((item, index) => (
        <PlotLineMainBodyItem
          key={index}
          logo={item.logo}
          name={item.name}
          background={item.background}
          directTo={`/plotline/${item.id}`}
        />
      ))}
    </div>
  );
};

export default PlotLineMainBody;
