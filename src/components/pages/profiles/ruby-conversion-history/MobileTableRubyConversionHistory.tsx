"use client";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { Copy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface TableMobileProps {
  currentItems: {
    transactionCode: string;
    network: number;
    numberWVPC: number;
    numberRuby: number;
    status: string;
    time: string;
  }[];
}

const TableMobileRubyConversionHistory = ({
  currentItems,
}: TableMobileProps) => {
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

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "đã nhận":
        return "text-green-600";
      case "thất bại":
        return "text-red-600";
      case "đang chờ":
        return "text-black";
      default:
        return "";
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Mã giao dịch đã được sao chép!");
    });
  };

  return (
    <div className="mt-4 flex flex-col gap-4">
      {currentItems.length === 0 ? (
        <div className="text-center text-red-600">Không có dữ liệu</div>
      ) : (
        <>
          {currentDisplayedItems.map((item) => (
            <div
              key={item.transactionCode}
              className="rounded-lg border bg-white p-4 shadow-xl shadow-[#FDD23933]"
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
                  <button onClick={() => copyToClipboard(item.transactionCode)}>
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
                <span
                  className={` ${getStatusClass(item.status.trim().toLowerCase())}`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}

          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              className={`text-xl text-red-700 ${currentPage === 1 ? "cursor-not-allowed opacity-50" : ""}`}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              «
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={`h-10 w-10 rounded-lg text-lg ${
                  currentPage === index + 1
                    ? "bg-red-700 text-white"
                    : "bg-yellow-300 text-black"
                }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              className={`text-xl text-red-700 ${
                currentPage === totalPages
                  ? "cursor-not-allowed opacity-50"
                  : ""
              }`}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              »
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TableMobileRubyConversionHistory;
