"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import MainPagination from "@/components/commons/Pagination";
import {
  DEFAULT_PAGE_SIZE_MOBILE,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import CopyButton from "@/components/commons/CopyButton";

interface TableMobileProps {
  currentItems: {
    id: number;
    level: string;
    commission: string;
    TransactionCode: string;
    amount: number;
    type: string;
    time: string;
  }[];
  itemsPerPage?: number;
}

const MobileTableRewardHistory = ({
  currentItems,
  itemsPerPage = DEFAULT_PAGE_SIZE_MOBILE,
}: TableMobileProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = useMemo(() => currentItems.length, [currentItems]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDisplayedItems = currentItems.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="mt-4 flex h-full flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {currentItems.length === 0 ? (
          <div className="text-center text-red-600">Không có dữ liệu</div>
        ) : (
          <>
            {currentDisplayedItems.map((item, index) => (
              <div key={item.id} className="font-garamond font-semibold">
                {index !== 0 && (
                  <div className="flex justify-center py-4">
                    <hr className="w-[90%] border border-[#A2AFB1]" />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[#0D49AA]">
                    {indexOfFirstItem + index + 1}.
                    <span className="flex h-[37px] w-[50px] items-center justify-center rounded-lg border-2 border-solid border-[#68B684] bg-[#E1F0E6] text-[#68B684]">
                      {item.level}
                    </span>
                    <span className="flex h-[37px] w-[50px] items-center justify-center gap-4 rounded-lg border-2 border-solid border-[#C61B27] bg-[#FBE5E6] text-[#C61B27]">
                      {item.commission}
                    </span>
                  </div>
                  <span>{item.time}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
                  <span>Mã giao dịch</span>
                  <span className="inline-flex items-center gap-1">
                    Số lượng
                    <Image
                      src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                      alt="icon"
                      width={16}
                      height={16}
                    />
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>{item.TransactionCode} &ensp;</span>
                  <CopyButton value={item.TransactionCode} />
                  <span className="inline-flex items-center gap-1">
                    {item.amount}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[#0D49AA]">
                  <span>Thời gian</span>
                  <span>Loại</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>{item.time}</span>
                  <span>{item.type}</span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      <div className="mt-4 flex items-center justify-center">
        <MainPagination
          currentPage={currentPage}
          total={totalItems}
          pageSize={itemsPerPage}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default MobileTableRewardHistory;
