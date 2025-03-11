"use client";
import Image from "next/image";
import { useState, useMemo } from "react";
import MainPagination from "@/components/commons/Pagination";
import {
  DEFAULT_PAGE_SIZE_MOBILE,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";

interface TableMobileProps {
  currentItems: {
    id: number;
    level: string;
    commission: number;
    inviteeId: string;
  }[];
  itemsPerPage?: number;
}

const MobileTableBranchManagement = ({
  currentItems,
  itemsPerPage = DEFAULT_PAGE_SIZE_MOBILE,
}: TableMobileProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = useMemo(() => currentItems.length, [currentItems]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDisplayedItems = useMemo(
    () => currentItems.slice(indexOfFirstItem, indexOfLastItem),
    [currentItems, indexOfFirstItem, indexOfLastItem],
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
            {currentDisplayedItems.map((item) => (
              <div key={item.id} className="my-6 font-garamond font-semibold">
                <div className="flex items-center justify-between">
                  <div className="flex w-full items-center gap-3 text-[#0D49AA]">
                    <span className="flex h-[37px] w-[50px] items-center justify-center rounded-lg border-2 border-solid border-[#68B684] bg-[#E1F0E6] text-[#68B684]">
                      {item.level}
                    </span>
                    <span>ID cấp dưới</span>
                    <span className="ml-auto inline-flex items-center gap-1">
                      Hoa Hồng
                      <Image
                        src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                        alt="icon"
                        width={16}
                        height={16}
                      />
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>{item.inviteeId}</span>
                  <span>{item.commission}</span>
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

export default MobileTableBranchManagement;
