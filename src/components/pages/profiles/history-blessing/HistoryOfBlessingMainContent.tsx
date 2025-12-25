"use client";

import TitleTag from "@/components/commons/TitleTag";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";
import MobileTableHistoryOfBlessing from "./MobileTableHistoryOfBlessing";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import BackToButton from "@/components/commons/BackToButton";

const HistoryOfBlessingMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton />
        <TitleTag>LỊCH SỬ CHÚC PHÚC</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container flex flex-col gap-4">
          <DropdownHistoryOfBlessing className="w-full md:w-fit" />
          <div className="hidden md:block">
            <TableHistoryOfBlessing />
          </div>
          <div className="block md:hidden">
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
