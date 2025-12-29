import PlotLineDetailContentSession from "./features/plotline-details/PlotLineDetailContentSession";
import PlotLineDetailCharacterSession from "./features/plotline-details/PlotLineDetailCharacterSession";
// import PlotLineDetailArtWorkSession from "./features/plotline-details/PlotLineDetailArtWorkSession";
import PlotLineDetailFactionSession from "./features/plotline-details/PlotLineDetailFactionSession";

const PlotLineDetailMainContent = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <PlotLineDetailContentSession />
      <PlotLineDetailCharacterSession />
      {/* <PlotLineDetailArtWorkSession /> */}
      <PlotLineDetailFactionSession />
    </div>
  );
};

export default PlotLineDetailMainContent;
