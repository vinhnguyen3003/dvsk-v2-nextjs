import TitleTag from "@/components/commons/TitleTag";
import PlotLineMainBackground from "@/components/pages/plotlines/features/plotline-mains/PlotLineMainBackground";
import PlotLineMainBody from "@/components/pages/plotlines/PlotLineMainBody";

const PlotLinePage = () => {
  return (
    <div className="main-content-min-height relative h-full w-full">
      <PlotLineMainBackground />
      <div className="flex h-full w-full flex-col items-center justify-around gap-12 px-4 py-10 pt-16 md:py-24 lg:gap-32">
        <TitleTag>CỐT TRUYỆN</TitleTag>
        <PlotLineMainBody />
      </div>
    </div>
  );
};

export default PlotLinePage;
