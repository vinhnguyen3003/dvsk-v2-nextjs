import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { getUserReferralHistory } from "@/apis/referralHistory.api";
import { isProduction } from "@/constants/commons";
import ReferralHistoryTableContent from "./ReferralHistoryTableContent";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const ReferralHistoryTable = () => {
  const { setReferralHistoryProps } = useBoundActions();
  const { address } = useAccount();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const fetchUserRefHistory = async () => {
    try {
      const token = await executeRecaptcha("form_submit");
      const data = await getUserReferralHistory(address, token);

      if (data.success) {
        setReferralHistoryProps({ referralHistory: data.data });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  useEffect(() => {
    if (!address || !isConnectedWallet || !loaded) return;

    fetchUserRefHistory();
  }, [address, loaded, isConnectedWallet]);

  return (
    <div className="overflow-x-auto">
      <ReferralHistoryTableContent />
    </div>
  );
};

export default ReferralHistoryTable;
