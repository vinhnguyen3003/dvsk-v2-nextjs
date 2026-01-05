"use client";

import TitleTag from "@/components/commons/TitleTag";
import DropdownRewardHistory from "./DropdownRewardHistory";
import TableRewardHistory from "./TableRewardHistory";
import MobileTableRewardHistory from "./MobileTableRewardHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import BackToButton from "@/components/commons/BackToButton";

const RewardHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton redirecLink="/profile" />
        <TitleTag>LỊCH SỬ NHẬN THƯỞNG</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container flex flex-col gap-4">
          <DropdownRewardHistory />
          <div className="hidden md:block">
            <TableRewardHistory />
          </div>
          <div className="block md:hidden">
            <MobileTableRewardHistory />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử nhận thưởng" />
      )}
    </div>
  );
};
export default RewardHistoryMainContent;
