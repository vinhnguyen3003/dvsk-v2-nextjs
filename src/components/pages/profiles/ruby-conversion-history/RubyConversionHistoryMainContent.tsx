"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import { cn } from "@/utils";

const RubyConversionHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div
      className={cn(
        "relative z-10 px-4 py-[80px] xl:px-6",
        isConnectedWallet && "min-h-[1400px]",
      )}
    >
      <BackToBtn path="/profile" />
      <div className="mb-16 flex items-center justify-center">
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
