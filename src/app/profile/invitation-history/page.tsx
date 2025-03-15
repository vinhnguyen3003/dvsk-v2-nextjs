import InvitationHistoryInitData from "@/components/pages/profiles/invitation-history/InitData";
import InvitationHistoryMainContent from "@/components/pages/profiles/invitation-history/InvitationHistoryMainContent";
import { Suspense } from "react";

const InvitationHistory = () => {
  return (
    <Suspense>
      <InvitationHistoryInitData />
      <InvitationHistoryMainContent />
    </Suspense>
  );
};

export default InvitationHistory;
