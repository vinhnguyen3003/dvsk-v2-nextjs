import StoreInitData from "@/components/pages/profiles/store-history/InitData";
import StoreHistoryMainContent from "@/components/pages/profiles/store-history/StoreHistoryMainContent";
import { Suspense } from "react";

const StoreHistory = () => {
  return (
    <Suspense>
      <StoreInitData />
      <StoreHistoryMainContent />
    </Suspense>
  );
};

export default StoreHistory;
