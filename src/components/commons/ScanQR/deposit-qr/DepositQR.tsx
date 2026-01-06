"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { cn, generateCurrencyDisplayName } from "@/utils";
import DepositQRBox from "./DepositBox";
import { ACCEPTED_CURRENCY } from "@/types/profile";
import { isProduction, USDV_TO_RUBY_EXCHANGE_RATE } from "@/constants/commons";
import { URL_GET_WVPC_PRICE_RATE_UPDATE } from "@/utils/url";
import { formatCommaAndDotForBalance } from "@/utils/format";

export const DepositQR = () => {
  const router = useRouter();
  const [depositRubyExchangeRate, setDepositRubyExchangeRate] = useState(0);

  const handleGetWvpcPriceRate = async () => {
    try {
      const response = await axios.get(URL_GET_WVPC_PRICE_RATE_UPDATE);

      if (response.status) {
        const usd_price_latest = response.data.data;

        setDepositRubyExchangeRate(usd_price_latest);
      } else {
        setDepositRubyExchangeRate(0);
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const exchangeList = [
    {
      currencyIn: generateCurrencyDisplayName(ACCEPTED_CURRENCY.WVPC),
      currencyOut: generateCurrencyDisplayName(ACCEPTED_CURRENCY.RUBY),
      amountIn: 1,
      amountOut: 1 * depositRubyExchangeRate,
    },
    {
      currencyIn: generateCurrencyDisplayName(ACCEPTED_CURRENCY.USDV),
      currencyOut: generateCurrencyDisplayName(ACCEPTED_CURRENCY.RUBY),
      amountIn: 1,
      amountOut: 1 * USDV_TO_RUBY_EXCHANGE_RATE,
    },
  ];

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  return (
    <div className={cn("flex items-center justify-center")}>
      <div className="flex max-w-[540px] flex-col gap-6">
        <h2 className="text-[32px] font-semibold">Nạp tiền</h2>
        <div
          className={cn(
            "border border-solid border-primary",
            "p-4 lg:p-6",
            "flex flex-col gap-6",
            "rounded-lg bg-[#F4F4ED]",
          )}
        >
          <ul className="list-disc space-y-6 pl-5">
            {/* Tính năng nạp tiền trên DreamMakers chỉ hỗ trợ mạng Vinachain và đồng tiền WVPC. */}
            <li className="text-xs font-normal text-black lg:text-base">
              Tính năng nạp tiền trên DreamMakers chỉ hỗ trợ mạng{" "}
              <span className="text-primary">Vinachain</span> và đồng tiền{" "}
              <span className="text-primary">
                {generateCurrencyDisplayName(ACCEPTED_CURRENCY.USDV)} &{" "}
                {generateCurrencyDisplayName(ACCEPTED_CURRENCY.WVPC)}
              </span>
            </li>

            <li className="text-xs font-normal text-black lg:text-base">
              Không sử dụng địa chỉ ví nạp của Đại Việt Sử Ký để nhận lợi nhuận
              hoặc các khoản tiền từ bên ngoài.
            </li>

            <li className="text-xs font-normal text-black lg:text-base">
              Mọi khoản nạp không chính thức sẽ không được ghi nhận và có thể
              dẫn đến mất tài sản
            </li>
            <li className="text-xs font-normal text-black lg:text-base">
              Tỉ lệ quy đổi:
            </li>
            <li className="!mt-2.5 flex flex-col gap-1.5 text-xs font-normal text-black lg:text-base">
              {exchangeList.map((item, index) => (
                <span key={index}>
                  {item.amountIn} {item.currencyIn} ≈{" "}
                  {formatCommaAndDotForBalance(item.amountOut)}{" "}
                  {item.currencyOut}
                </span>
              ))}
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
              onClick={() => router.push("/profile/history-swap")}
            >
              tại đây.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
