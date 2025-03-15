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
  const allData = [
    {
      id: 1,
      username: "KhoaHocc",
      inviteeId: "0x3a2b5c78e...",
      time: "27/02/2025 20:50",
    },
    {
      id: 2,
      username: "KhoaHocc1",
      inviteeId: "0x3a2b5c78e...",
      time: "27/02/2025 20:50",
    },
    {
      id: 3,
      username: "KhoaHocc12",
      inviteeId: "0x111111111...",
      time: "26/02/2025 14:30",
    },
    {
      id: 4,
      username: "KhoaHocc134",
      inviteeId: "0x222222222...",
      time: "30/01/2025 09:15",
    },
  ];

  return (
    <div className="main-content-min-height relative z-10 px-4 py-[100px] md:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ MỜI</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownInvitationHistory />

          <div className="hidden sm:block">
            <TableInvitationHistory data={allData} />
          </div>
          <div className="block sm:hidden">
            <MobileTableInvitationHistory currentItems={allData} />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử mời" />
      )}
    </div>
  );
};

export default InvitationHistoryMainContent;
