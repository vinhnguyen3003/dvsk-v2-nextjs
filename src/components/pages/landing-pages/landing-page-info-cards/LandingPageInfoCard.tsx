import React from "react";
import CardStack from "./CardStack";
import SelectedCardDescription from "./SelectedCardDescription";

const LandingPageInfoCard = () => {
  return (
    <div className="overflow-hidden bg-[#7AA2CD]">
      <div className="container flex max-h-[1200px] w-full flex-col items-center justify-center gap-20 py-28 lg:h-screen lg:flex-row lg:gap-40">
        <CardStack />
        <SelectedCardDescription />
      </div>
    </div>
  );
};

export default LandingPageInfoCard;
