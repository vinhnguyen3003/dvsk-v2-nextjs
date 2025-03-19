import dayjs from "dayjs";
import { ChevronsRight } from "lucide-react";
import Link from "next/link";

import { GET_STATIC_SCAN_URL } from "@/constants/commons";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { IGiftboxItem } from "@/types/giftbox";
import AddNFTButton from "./AddNFTButton";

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
      <div className="mt-1 flex w-full justify-end gap-2 md:mt-0 md:flex-1">
        {data?.txHash && <AddNFTButton tokenId={data?.giftboxData.tokenId} />}
        <Link
          href={`${GET_STATIC_SCAN_URL}/${data.txHash}`}
          target="_blank"
          className="inline-flex h-9 w-fit items-center justify-center gap-2 whitespace-nowrap rounded-md border border-solid border-[#BF0D0D] bg-[#FFB8AE33] px-4 text-base font-bold text-[#BF0D0D] hover:opacity-80 md:h-10 md:px-6 md:text-lg lg:h-12 lg:px-8"
        >
          Xem chi tiết
          <ChevronsRight width={24} height={24} />
        </Link>
      </div>
    </div>
  );
};

export default ExchangeHistoryItem;
