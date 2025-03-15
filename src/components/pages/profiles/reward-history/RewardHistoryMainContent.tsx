"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRewardHistory from "./DropdownRewardHistory";
import TableRewardHistory from "./TableRewardHistory";
import MobileTableRewardHistory from "./MobileTableRewardHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

const RewardHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-[100px] xl:px-6">
      <BackToBtn path="/profile" />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ NHẬN THƯỞNG</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownRewardHistory />
          <div className="hidden sm:block">
            <TableRewardHistory />
          </div>
          <div className="block sm:hidden">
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
