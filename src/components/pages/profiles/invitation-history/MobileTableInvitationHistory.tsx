"use client";
import { useState } from "react";

interface TableMobileProps {
  currentItems: {
    id: number;
    username: string;
    inviteeId: string;
    time: string;
  }[];
}

const MobileTableInvitationHistory = ({ currentItems }: TableMobileProps) => {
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
              <div key={item.id} className="font-garamond font-semibold">
                {index !== 0 && (
                  <div className="flex justify-center py-4">
                    <hr className="w-[90%] border border-[#A2AFB1]" />
                  </div>
                )}
                <div className="flex items-center justify-between text-[#0D49AA]">
                  <span>{indexOfFirstItem + index + 1}. Username</span>
                  <span>Thời gian</span>
                  <span>ID cấp dưới</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span>{item.username}</span>
                  <span>{item.time}</span>
                  <span>{item.inviteeId}</span>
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

export default MobileTableInvitationHistory;
