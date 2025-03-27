import { Suspense } from "react";
import RewardHistoryInitData from "@/components/pages/profiles/reward-history/InitData";
import RewardHistoryMainContent from "@/components/pages/profiles/reward-history/RewardHistoryMainContent";

const RewardHistory = () => {
  return (
    <Suspense>
      <RewardHistoryInitData />
      <RewardHistoryMainContent />;
    </Suspense>
  );
};

export default RewardHistory;
