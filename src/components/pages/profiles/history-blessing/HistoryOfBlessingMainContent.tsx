"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";
import MobileTableHistoryOfBlessing from "./MobileTableHistoryOfBlessing";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import { cn } from "@/utils";

const HistoryOfBlessingMainContent = () => {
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
