import React from "react";
import TitleTag from "@/components/commons/TitleTag";
import BalanceInformation from "./balance-informations/BalanceInformation";
import WalletInformation from "./wallet-informations/WalletInformation";
import GiftExchange from "./gift-exchanges/GiftExchange";
import ReferralInformation from "./referral-informations/ReferralInformation";
import ExchangeTool from "./exchange-tools/ExchangeTool";
import ExchangeHistory from "./exchange-histories/ExchangeHistory";
import NoConnectWalletDisplay from "./features/NoConnectWalletDisplay";

const MarketPlace = () => {
  return (
    <div className="relative px-4 py-10 md:px-6 md:py-24">
      <div className="flex justify-center">
        <TitleTag>
          <span className="uppercase">Thương trường</span>
        </TitleTag>
      </div>
      <div className="relative">
        <div className="mt-6 flex flex-col gap-6 md:mt-16 md:flex-row">
          <BalanceInformation />
          <WalletInformation />
        </div>
        <div className="mt-6 flex flex-col gap-6 md:flex-row">
          <GiftExchange />
          <ReferralInformation />
        </div>
        <NoConnectWalletDisplay />
      </div>
      <ExchangeTool />
      <ExchangeHistory />
    </div>
  );
};

export default MarketPlace;
