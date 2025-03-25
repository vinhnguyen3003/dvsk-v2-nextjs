"use client";

import Link from "next/link";
import { MousePointer2 } from "lucide-react";
import TitleTag from "@/components/commons/TitleTag";
import DropdownInvitationHistory from "./DropdownInvitationHistory";
import TableInvitationHistory from "./TableInvitationHistory";
import MobileTableInvitationHistory from "./MobileTableInvitationHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import BackToButton from "@/components/commons/BackToButton";

const InvitationHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton />
        <TitleTag>LỊCH SỬ MỜI</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container flex flex-col gap-4">
          <DropdownInvitationHistory />

          <div className="hidden md:block">
            <TableInvitationHistory />
          </div>
          <div className="block md:hidden">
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
