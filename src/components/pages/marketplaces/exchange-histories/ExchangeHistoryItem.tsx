import React from "react";
import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import dayjs from "dayjs";
import { Button } from "@/components/ui/Button";
import { IGiftboxItem } from "@/types/giftbox";
import { GET_STATIC_SCAN_URL } from "@/constants/commons";
import AddNFTButton from "./AddNFTButton";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { cn } from "@/utils";

const ExchangeHistoryItem = ({ data }: { data: IGiftboxItem }) => {
  const formatedCreatedAt =
    data?.updatedAt && dayjs(data.updatedAt).format(DD_MM_YYY_HH_MM);

  return (
    <div className="flex flex-wrap gap-2 md:flex-nowrap md:items-center">
      <div className="flex-1 text-left text-sm text-[#000500] md:text-center md:text-xl">
        Bạn đã mua 1 hộp quà
      </div>
      {data?.txHash ? (
        <div className="flex-1 text-center text-sm text-[#1dc167] md:text-xl">
          Đã hoàn tất
        </div>
      ) : (
        <div className="flex-1 text-center text-sm text-[#0D49AA] md:text-xl">
          Đang xử lý ...
        </div>
      )}
      <div className="flex-1 text-right text-sm text-[#000500] md:text-center md:text-xl">
        {formatedCreatedAt}
      </div>
      <div
        className={cn(
          data?.txHash ? "justify-center" : "justify-end",
          "mt-1 flex w-full gap-2 md:mt-0 md:flex-1",
        )}
      >
        {data?.txHash && <AddNFTButton tokenId={data?.giftboxData.tokenId} />}
        <Link href={`${GET_STATIC_SCAN_URL}/${data.txHash}`} target="_blank">
          <Button variant="outline" size="auto" className="w-fit">
            Xem chi tiết
            <ChevronsRight width={24} height={24} />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ExchangeHistoryItem;
