"use client";

import { useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useAccount } from "wagmi";

import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import LevelCommissionDisplay from "./components/LevelCommissionDisplay";
import LevelUpCondition from "./components/LevelUpCondition";
import ReferralOverview from "./components/ReferralOverview";
import TopRubyBranchHonors from "./components/TopRubyBranchHonors";

const CommissionRubyPanel = () => {
  const { address } = useAccount();
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const commissionDataLoading = useAppSelector(
    (state) => state.profile.commissionDataLoading,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const styleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "border-[#A2AFB1] bg-[#F4F4ED]";
      case 2:
        return "border-[#68B684] bg-[#F0F8F3]";
      case 3:
        return "border-[#5381CA] bg-[#EEF5FF]";
      case 4:
        return "border-[#6A2486] bg-[#FBF0FF]";
      case 5:
        return "border-[#6B0E01] bg-[#FFF3F4]";

      default:
        return "border-[#A2AFB1] bg-[#F4F4ED]";
    }
  }, [currentLevel]);

  if (!isConnectedWallet || !address) return null;

  return (
    <section
      className={cn(
        "relative mt-6 flex h-full w-full flex-col items-center justify-center gap-4 rounded-lg border-2 border-solid px-4 py-4 lg:gap-6 lg:py-5",
        styleByLevel,
      )}
    >
      <SmallTitleTextBox>
        <h3 className="profile-text-color z-10 text-sm font-bold uppercase sm:text-lg md:text-xl md:leading-10 lg:text-[32px]">
          Hoa hồng Ruby
        </h3>
      </SmallTitleTextBox>
      {commissionDataLoading ? (
        <div className="flex h-[300px] w-full items-center justify-center md:h-[400px]">
          <Loader2
            className="h-8 w-8 animate-spin sm:h-14 sm:w-14"
            color="#6B0E01"
          />
        </div>
      ) : (
        <>
          <LevelCommissionDisplay />
          <ReferralOverview />
          <LevelUpCondition />
          <TopRubyBranchHonors />
        </>
      )}
    </section>
  );
};

export default CommissionRubyPanel;
