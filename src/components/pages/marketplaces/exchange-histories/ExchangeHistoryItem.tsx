import React from "react";
import { ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ExchangeHistoryItem = () => {
  return (
    <div className="flex flex-wrap gap-2 md:flex-nowrap md:items-center">
      <div className="flex-1 text-left text-sm text-[#000500] md:text-center md:text-xl">
        Bạn đã mua 1 hộp quà
      </div>
      <div className="flex-1 text-center text-sm text-[#0D49AA] md:text-xl">
        Đang xử lý ...
      </div>
      <div className="flex-1 text-right text-sm text-[#000500] md:text-center md:text-xl">
        10/12/2024 18:42
      </div>
      <div className="mt-1 flex w-full justify-center md:mt-0 md:flex-1">
        <Button variant="outline" size="auto" className="w-fit">
          Xem chi tiết
          <ChevronsRight width={24} height={24} />
        </Button>
      </div>
    </div>
  );
};

export default ExchangeHistoryItem;
