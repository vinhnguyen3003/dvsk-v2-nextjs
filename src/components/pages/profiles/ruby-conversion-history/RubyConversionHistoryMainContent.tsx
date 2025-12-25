"use client";

import TitleTag from "@/components/commons/TitleTag";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import BackToButton from "@/components/commons/BackToButton";

const RubyConversionHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton redirecLink="/profile" />
        <TitleTag>LỊCH SỬ QUY ĐỔI RUBY</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container flex flex-col gap-4">
          <DropdownRubyConversionHistory />
          <div className="hidden md:block">
            <TableRubyConversionHistory />
          </div>
          <div className="block md:hidden">
            <TableMobileRubyConversionHistory />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử quy đổi ruby" />
      )}
    </div>
  );
};

export default RubyConversionHistoryMainContent;
