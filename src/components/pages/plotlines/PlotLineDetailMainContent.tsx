import React from "react";
import PlotLineDetailContentSession from "./features/plotline-details/PlotLineDetailContentSession";
import PlotLineDetailCharacterSession from "./features/plotline-details/PlotLineDetailCharacterSession";

const PlotLineDetailMainContent = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <PlotLineDetailContentSession />
      <PlotLineDetailCharacterSession />
    </div>
  );
};

export default PlotLineDetailMainContent;
