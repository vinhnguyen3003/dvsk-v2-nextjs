"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

const RubyConversionHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24 xl:px-6">
      <BackToBtn path="/profile" />
      <div className="mb-16 flex items-center justify-center lg:mb-16">
        <TitleTag>LỊCH SỬ QUY ĐỔI RUBY</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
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
