"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Copy } from "lucide-react";

const UserReferralPanel = () => {
  return (
    <div className="flex w-full flex-[2_1_0] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-6 lg:flex-row">
      <div className="w-full space-y-2">
        <h3 className="font-garamond text-base font-medium">
          Mã giới thiệu của bạn
        </h3>
        <div className="relative h-full w-full">
          <Input
            placeholder="Nhập mã giới thiệu"
            className="w-full rounded-[4px] border border-solid border-[#BF0D0D] focus-visible:ring-0"
          />
          <Copy className="absolute right-2 top-2 h-5 w-5 cursor-pointer lg:h-6 lg:w-6" />
        </div>
      </div>
      <div className="w-full space-y-2">
        <h3 className="font-garamond text-base font-medium">
          Nhập mã giới thiệu
        </h3>
        <div className="relative flex h-fit w-full items-center justify-center rounded-[4px] border border-r-0 border-solid border-[#BF0D0D]">
          <Input
            placeholder="Nhập mã giới thiệu"
            className="w-full rounded-[4px] border-none focus-visible:ring-0"
          />
          <Button variant="primary">Xác nhận</Button>
        </div>
      </div>
    </div>
  );
};

export default UserReferralPanel;
