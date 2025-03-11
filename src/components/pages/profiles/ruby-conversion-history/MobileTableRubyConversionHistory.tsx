"use client";
import { useState, useMemo } from "react";
import { Copy } from "lucide-react";
import Image from "next/image";
import {
  DEFAULT_PAGE_SIZE_MOBILE,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import MainPagination from "@/components/commons/Pagination";

interface TableMobileProps {
  currentItems: {
    transactionCode: string;
    network: number;
    numberWVPC: number;
    numberRuby: number;
    status: string;
    time: string;
  }[];
  itemsPerPage?: number;
}

const MobileTableRubyConversionHistory = ({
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Mã giao dịch đã được sao chép!");
    });
  };

  return (
    <div>
      <div className="mt-4 flex h-full flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {currentItems.length === 0 ? (
          <div className="text-center text-red-600">Không có dữ liệu</div>
        ) : (
          <>
            {currentDisplayedItems.map((item) => (
              <div
                key={item.transactionCode}
                className="rounded-lg border bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-garamond font-semibold text-[#0D49AA]">
                    Mã giao dịch
                  </span>
                  <span className="text-gray-700">{item.time}</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-gray-700">
                    {item.transactionCode} &ensp;
                    <button
                      onClick={() => copyToClipboard(item.transactionCode)}
                    >
                      <Copy></Copy>
                    </button>
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between font-garamond font-semibold">
                  <span className="text-[#0D49AA]">Số lượng WVPC</span>
                  <span className="text-[#0D49AA]">
                    Số lượng &nbsp;
                    <Image
                      src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                      alt="ruby"
                      width={10}
                      height={10}
                      className="inline"
                    />
                    <i className="fas fa-gem text-pink-500"></i>
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-gray-700">{item.numberWVPC}</span>
                  <span className="text-gray-700">{item.numberRuby}</span>
                </div>
                <div className="mt-4 flex items-center justify-end">
                  <span className="font-garamond font-semibold text-[#0D49AA]">
                    Trạng thái
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-end">
                  <span className="text-gray-700">{item.status}</span>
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

export default MobileTableRubyConversionHistory;
