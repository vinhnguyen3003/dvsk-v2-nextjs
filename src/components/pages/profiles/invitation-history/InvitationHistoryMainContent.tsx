"use client";

import Link from "next/link";
import { MousePointer2 } from "lucide-react";
import TitleTag from "@/components/commons/TitleTag";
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
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <Link
          href="/profile"
          className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 cursor-pointer items-center gap-1 hover:opacity-80 md:inline-flex"
        >
          <MousePointer2 className="h-9 w-9 rotate-[-45deg] fill-[#D39400] text-[#D39400]" />

          <span className="text-xl font-semibold text-[#D39400]">Trở về</span>
        </Link>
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
