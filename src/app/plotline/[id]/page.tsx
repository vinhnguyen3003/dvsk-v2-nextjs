import PlotLineDetailMainContent from "@/components/pages/plotlines/PlotLineDetailMainContent";
import PlotLineDetailMainHeader from "@/components/pages/plotlines/PlotLineDetailMainHeader";

const PlotLineDetail = () => {
  return (
    <div className="flex flex-col">
      <PlotLineDetailMainHeader />
      <PlotLineDetailMainContent />
    </div>
  );
};

export default PlotLineDetail;
