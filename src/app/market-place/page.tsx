import HandleDataLayout from "@/components/pages/marketplaces/features/HandleDataLayout";
import MarketPlace from "@/components/pages/marketplaces/MarketPlace";
import MarketPlaceBackground from "@/components/pages/marketplaces/MarketPlaceBackground";

export default function MarketPlacePage() {
  return (
    <>
      <div className="main-content-min-height relative">
        <MarketPlaceBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
        <MarketPlace />
      </div>
      <HandleDataLayout />
    </>
  );
}
