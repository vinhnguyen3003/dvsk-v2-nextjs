"use client";

import CopyButton from "@/components/commons/CopyButton";
import { Input } from "@/components/ui/Input";
import { useAppSelector } from "@/hooks/store";

const UserReferralPanel = () => {
  const myRefCode = useAppSelector(
    (state) => state.authentication.profile?.code,
  );

  return (
    <div className="flex w-full flex-[2_1_0] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-6 lg:flex-row">
      <div className="w-full space-y-2">
        <h3 className="font-garamond text-base font-medium">
          Mã giới thiệu của bạn
        </h3>
        <div className="relative h-full w-full">
          <Input
            value={myRefCode}
            readOnly
            className="h-10 w-full rounded-[4px] border border-solid border-[#BF0D0D] text-base focus-visible:ring-0 lg:text-lg"
          />
          <CopyButton
            className="absolute right-2 top-3 lg:!top-1/2 lg:!-translate-y-1/2"
            value={myRefCode}
          />
        </div>
      </div>
    </div>
  );
};

export default UserReferralPanel;
