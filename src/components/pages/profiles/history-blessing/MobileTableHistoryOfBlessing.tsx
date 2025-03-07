"use client";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import { useState } from "react";

interface TableMobileProps {
  currentItems: {
    id: number;
    amount: number;
    status: string;
    time: string;
  }[];
}

const MobileTableHistoryOfBlessing = ({ currentItems }: TableMobileProps) => {
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(currentItems.length / itemsPerPage);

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
            {currentDisplayedItems.map((item, index) => (
              <div key={item.id} className="px-4 font-garamond font-semibold">
                {index !== 0 && (
                  <div className="flex justify-center py-4">
                    <hr className="w-[90%] border border-[#A2AFB1]" />
                  </div>
                )}
                <div className="flex items-center justify-between text-[#0D49AA]">
                  <span>
                    <span className="inline-flex items-center gap-1">
                      {indexOfFirstItem + index + 1}. Số lượng &ensp;
                      <Image
                        src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                        alt="icon"
                        width={16}
                        height={16}
                      />
                    </span>
                  </span>
                  <span>Thời gian</span>
                </div>
                <div className="ml-4 mt-1 flex items-center justify-between">
                  <span className="text-black">{item.amount} &ensp;</span>
                  <span className="text-black">{item.time} &ensp;</span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          className={`text-2xl text-[#6B0E01] ${currentPage === 1 ? "cursor-not-allowed opacity-50" : ""}`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          «
        </button>
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`h-8 w-7 rounded-lg text-lg ${
              currentPage === index + 1
                ? "bg-selected-gradient text-white"
                : "bg-[#F6DFA9] text-black"
            }`}
            onClick={() => handlePageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}
        <button
          className={`text-2xl text-[#6B0E01] ${
            currentPage === totalPages ? "cursor-not-allowed opacity-50" : ""
          }`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      </div>
    </div>
  );
};

export default MobileTableHistoryOfBlessing;
