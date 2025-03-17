"use client";

import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import TitleTag from "@/components/commons/TitleTag";
import { useAppSelector } from "@/hooks/store";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import BranchManagementBackButton from "./BranchManagementBackButton";
import DropdownBranchManagement from "./DropdownBranchManagement";
import MobileTableBranchManagement from "./MobileTableBranchManagement";
import TableBranchManagement from "./TableBranchManagement";

const BranchManagementMainContent = () => {
  const [mounted] = useCheckHydrationMismatch();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  if (!mounted) return null;

  return (
    <div className="relative z-10 h-full min-h-[1400px] px-4 py-[100px] xl:px-6">
      <BranchManagementBackButton />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>QUẢN LÝ NHÁNH</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownBranchManagement />
          <div className="hidden sm:block">
            <TableBranchManagement />
          </div>
          <div className="block sm:hidden">
            <MobileTableBranchManagement />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử nhận thưởng" />
      )}
    </div>
  );
};

export default BranchManagementMainContent;
