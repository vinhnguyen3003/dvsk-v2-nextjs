"use client";

import { cn } from "@/utils";
import DepositQRBox from "./DepositBox";

export const DepositQR = () => {
  return (
    <div className={cn("flex items-center justify-center", "pt-0 lg:pt-16")}>
      <div className="flex max-w-[500px] flex-col gap-6">
        <h2 className="text-[32px] font-semibold">Nạp tiền</h2>
        <div
          className={cn(
            "border border-solid border-primary",
            "p-4 lg:p-6",
            "flex flex-col gap-6",
            "rounded-lg",
          )}
        >
          <ul className="list-disc space-y-6 pl-5">
            {/* Tính năng nạp tiền trên DreamMakers chỉ hỗ trợ mạng Vinachain và đồng tiền WVPC. */}
            <li className="text-xs font-normal text-black lg:text-base">
              Tính năng nạp tiền trên DreamMakers chỉ hỗ trợ mạng{" "}
              <span className="text-primary">Vinachain</span> và đồng tiền{" "}
              <span className="text-primary">USDv and VPC.</span>
            </li>

            <li className="text-xs font-normal text-black lg:text-base">
              Không sử dụng địa chỉ ví nạp của Đại Việt Sử Ký để nhận lợi nhuận
              hoặc các khoản tiền từ bên ngoài.
            </li>

            <li className="text-xs font-normal text-black lg:text-base">
              Mọi khoản nạp không chính thức sẽ không được ghi nhận và có thể
              dẫn đến mất tài sản
            </li>
          </ul>

          <DepositQRBox />
        </div>

        <div
          className={cn(
            "border border-solid border-warning500 bg-warning50",
            "p-4",
            "rounded-lg",
          )}
        >
          <p className="text-xs font-normal text-warning600 lg:text-sm">
            Sau khi hoàn tất nạp tiền, bạn có thể xem lịch sử nạp{" "}
            <span
              className="cursor-pointer font-bold underline"
              // onClick={() => router.push("/game-history")}
            >
              tại đây.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
