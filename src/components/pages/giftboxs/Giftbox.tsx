import React from "react";
import TitleTag from "@/components/commons/TitleTag";
import GiftboxCountdown from "./GiftboxCountdown";
import GiftboxList from "./giftbox-lists/GiftboxList";
import GiftboxStatistic from "./giftbox-statistics/GiftboxStatistic";
import GiftboxDescription from "./GiftboxDescription";
import GiftboxTransactionTabs from "./giftbox-transactions/GiftboxTransactionTabs";
import CurrencyToggle from "./giftbox-transactions/CurrencyToggle";
import BackToButton from "@/components/commons/BackToButton";

const Giftbox = () => {
  return (
    <div className="relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton />
        <TitleTag>
          <span className="uppercase">Mở hộp quà</span>
        </TitleTag>
      </div>
      <div className="mt-8 flex flex-col gap-10 md:mt-16 lg:flex-row">
        <div className="flex flex-1 flex-col justify-start gap-8">
          <GiftboxCountdown />
          <GiftboxStatistic />
          <GiftboxList isUsingForMobile />
          <div className="flex flex-col justify-between gap-4 rounded-lg bg-[#F4F4ED] p-4 shadow">
            <CurrencyToggle />
            <GiftboxTransactionTabs />
          </div>
          <GiftboxDescription />
        </div>
        <GiftboxList />
      </div>
    </div>
  );
};

export default Giftbox;
