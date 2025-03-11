"use client";
import { useMemo, useState } from "react";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE_MOBILE } from "@/constants/commons";

interface TableMobileProps {
  currentItems: {
    TransactionCode: string;
    status: string;
    item: string;
    money: number;
    time: string;
  }[];
  itemsPerPage?: number;
}

const MobileTableBusinessCard = ({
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
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {currentItems.length === 0 ? (
          <div className="text-center text-red-600">Không có dữ liệu</div>
        ) : (
          <>
            {currentDisplayedItems.map((items, index) => (
              <div
                key={items.TransactionCode}
                className="font-garamond font-semibold"
              >
                {index !== 0 && (
                  <div className="flex justify-center py-4">
                    <hr className="w-[90%] border border-[#A2AFB1]" />
                  </div>
                )}

                <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
                  <span>Mã giao dịch</span>
                  <span className="inline-flex items-center gap-1">
                    Thời gian
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>{items.TransactionCode}</span>
                  <span className="inline-flex items-center gap-1">
                    {items.time}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[#0D49AA]">
                  <span>Vật phẩm</span>
                  <div className="mt-1 flex items-center justify-end text-[#0D49AA]">
                    Trạng thái
                  </div>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>{items.item}</span>
                  <span> {items.status}</span>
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

export default MobileTableBusinessCard;
