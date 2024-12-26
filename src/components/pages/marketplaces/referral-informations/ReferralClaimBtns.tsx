import React from "react";
import { ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ReferralClaimBtns = () => {
  return (
    <div className="flex w-full flex-col gap-2 md:flex-row md:gap-4">
      <Button variant="primary" size="auto" className="w-full md:flex-1">
        Nhận thưởng
      </Button>
      <Button variant="outline" size="auto" className="w-full md:flex-1">
        Xem lịch sử
        <ChevronsRight width={24} height={24} />
      </Button>
    </div>
  );
};

export default ReferralClaimBtns;
