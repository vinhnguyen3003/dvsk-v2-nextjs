import PlotLineDetailBackBtn from "./features/plotline-details/PlotLineDetailBackBtn";
import PlotLineDetailBanner from "./features/plotline-details/PlotLineDetailBanner";

const PlotLineDetailMainHeader = () => {
  return (
    <div className="relative flex h-2/3 w-full flex-col justify-center">
      <PlotLineDetailBackBtn />
      <PlotLineDetailBanner />
    </div>
  );
};

export default PlotLineDetailMainHeader;
