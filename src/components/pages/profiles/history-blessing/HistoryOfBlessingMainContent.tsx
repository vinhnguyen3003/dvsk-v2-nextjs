"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";
import MobileTableHistoryOfBlessing from "./MobileTableHistoryOfBlessing";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

const HistoryOfBlessingMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24 xl:px-6">
      <BackToBtn path="/profile" />
      <div className="mb-10 flex items-center justify-center lg:mb-16">
        <TitleTag>LỊCH SỬ CHÚC PHÚC</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownHistoryOfBlessing className="w-full md:w-fit" />
          <div className="hidden sm:block">
            <TableHistoryOfBlessing />
          </div>
          <div className="block sm:hidden">
            <MobileTableHistoryOfBlessing />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử chúc phúc" />
      )}
    </div>
  );
};

export default HistoryOfBlessingMainContent;
