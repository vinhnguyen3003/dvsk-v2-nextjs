import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/Tooltip";

const DailyCheckInButton = ({ walletAddress }: { walletAddress: string }) => {
  const { loaded } = useReCaptcha();
  // Redux
  const [dailyBlessingStatus] = useState<{
    isClaimed: boolean;
    allowClaim: boolean;
  }>({ isClaimed: false, allowClaim: false });

  const renderTooltipText = useMemo(() => {
    if (!dailyBlessingStatus.allowClaim) {
      return "Địa chỉ ví của bạn không thể nhận chúc phúc hàng ngày";
    }
    if (dailyBlessingStatus.allowClaim && dailyBlessingStatus.isClaimed) {
      return "Hôm nay bạn đã nhận chúc phúc rồi";
    }
    return "";
  }, [dailyBlessingStatus, walletAddress]);

  const handleClaimDailyBlessing = async () => {
    // TODO: Implement claim daily blessing
  };

  const handleCheckClaimStatus = async () => {
    // TODO: Implement check claim status
  };

  useEffect(() => {
    if (!loaded) return;

    handleCheckClaimStatus();
  }, [loaded, walletAddress]);

  return (
    <TooltipProvider delayDuration={500}>
      {!dailyBlessingStatus.allowClaim || dailyBlessingStatus.isClaimed ? (
        <Tooltip>
          <TooltipTrigger
            disabled
            className="shadow-text bg-red h-[53px] w-[140px] bg-gradient-to-t from-[#6B0E01] to-[#BF0D0D] text-base leading-none text-[#F6DFA9] disabled:opacity-80 md:text-lg lg:h-[63px] lg:w-[178px] lg:text-2xl"
          >
            Điểm danh
          </TooltipTrigger>
          <TooltipContent className="bg-neutral-300 font-garamond">
            {renderTooltipText}
          </TooltipContent>
        </Tooltip>
      ) : (
        <Button
          className="bg-red h-[53px] w-[140px] text-base text-white md:text-lg lg:h-[63px] lg:w-[178px] lg:text-2xl"
          onClick={handleClaimDailyBlessing}
        >
          Điểm danh
        </Button>
      )}
    </TooltipProvider>
  );
};

export default DailyCheckInButton;
