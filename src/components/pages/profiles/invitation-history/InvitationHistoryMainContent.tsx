"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownInvitationHistory from "./DropdownInvitationHistory";
import TableInvitationHistory from "./TableInvitationHistory";
import MobileTableInvitationHistory from "./MobileTableInvitationHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

const InvitationHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24">
      <BackToBtn />
      <div className="mb-10 flex items-center justify-center lg:mb-16">
        <TitleTag>LỊCH SỬ MỜI</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownInvitationHistory />

          <div className="hidden sm:block">
            <TableInvitationHistory />
          </div>
          <div className="block sm:hidden">
            <MobileTableInvitationHistory />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử mời" />
      )}
    </div>
  );
};

export default InvitationHistoryMainContent;
