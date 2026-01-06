"use client";

import TitleTag from "@/components/commons/TitleTag";
import DropdownInvitationHistory from "./DropdownInvitationHistory";
import TableInvitationHistory from "./TableInvitationHistory";
import MobileTableInvitationHistory from "./MobileTableInvitationHistory";
import BackToButton from "@/components/commons/BackToButton";

const InvitationHistoryMainContent = () => {
  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton redirecLink="/profile" />
        <TitleTag>LỊCH SỬ MỜI</TitleTag>
      </div>
      <div className="container flex flex-col gap-4">
        <DropdownInvitationHistory />

        <div className="hidden md:block">
          <TableInvitationHistory />
        </div>
        <div className="block md:hidden">
          <MobileTableInvitationHistory />
        </div>
      </div>
    </div>
  );
};

export default InvitationHistoryMainContent;
