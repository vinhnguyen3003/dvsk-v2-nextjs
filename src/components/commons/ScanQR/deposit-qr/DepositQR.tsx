"use client";

import { cn } from "@/utils";
import DepositQRBox from "./DepositBox";
import { useRouter } from "next/navigation";

export const DepositQR = () => {
  const router = useRouter();

  return (
    <div className={cn("flex items-center justify-center", "pt-0 lg:pt-16")}>
      <div className="flex max-w-[500px] flex-col gap-6">
        <div
          className={cn(
            "border-blue500 border border-solid",
            "p-4 lg:p-6",
            "flex flex-col gap-6",
          )}
        >
          <ul className="list-disc space-y-6 pl-5">
            <li className="text-xs text-white lg:text-sm">
              The deposit feature on DreamMakers only supports the{" "}
              <span className="text-primary300">Vinachain network</span> and
              currencies such as{" "}
              <span className="text-primary300">USDv and VPC.</span>
            </li>

            <li className="text-xs text-white lg:text-sm">
              Do not use your DreamMakers deposit address to receive profits or
              external funds.
            </li>

            <li className="text-xs text-white lg:text-sm">
              Any unofficial deposits will not be credited and may result in
              asset loss.
            </li>
          </ul>

          <DepositQRBox />
        </div>

        <div className={cn("border-warning600 border border-solid", "p-4")}>
          <p className="text-warning600 text-xs font-normal lg:text-sm">
            Once you’ve completed a top-up, you can view your top-up history{" "}
            <span
              className="cursor-pointer font-bold"
              onClick={() => router.push("/game-history")}
            >
              here.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
