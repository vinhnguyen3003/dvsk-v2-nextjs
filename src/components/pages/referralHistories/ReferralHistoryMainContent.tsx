"use client";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";

import TitleTag from "@/components/commons/TitleTag";
import ReferralHistoryBackground from "./ReferralHistoryBackground";
import SearchTool from "./features/SearchTool";
import CopyWalletAddress from "./features/CopyWalletAddress";
import ReferralHistoryTable from "./ReferralHistoryTable";
import BackToButton from "@/components/commons/BackToButton";

const ReferralHistoryMainContent = () => {
  const { push } = useRouter();
  const { address } = useAccount();

  if (!address) {
    push("/market-place");
  }

  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <ReferralHistoryBackground />
      <div className="relative mb-16 flex items-center justify-center">
        <BackToButton className="left-2" />
        <TitleTag>LỊCH SỬ HOA HỒNG</TitleTag>
      </div>

      <div className="mb-6 flex flex-col items-center gap-6 md:flex-row">
        <SearchTool />
        <CopyWalletAddress />
      </div>

      <ReferralHistoryTable />
    </div>
  );
};

export default ReferralHistoryMainContent;
