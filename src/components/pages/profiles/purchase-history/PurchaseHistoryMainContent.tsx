"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownPurchaseHistory from "./DropdownPurchaseHistory";
import MobileTableBusinessCard from "./table-business-card/MobileTableBusinessCard";
import TableBusinessCard from "./table-business-card/TableBusinessCard";

const allData = [
  {
    TransactionCode: "TXN12345",
    status: "Đã nhận",
    item: "Thẻ quân hưởng",
    money: 10,
    time: "2023-10-26T10:00:00Z",
  },
  {
    TransactionCode: "TXN67890",
    status: "Đang xử lý",
    item: "Thẻ thương nhân",
    money: 50000,
    time: "2023-10-26T10:15:00Z",
  },
  {
    TransactionCode: "TXN13579",
    status: "Thất bại",
    item: "Thẻ quân hưởng",
    money: 1000,
    time: "2023-10-26T10:30:00Z",
  },
  {
    TransactionCode: "TXN24680",
    status: "Đã nhận",
    item: "Thẻ thương nhân",
    money: 75000,
    time: "2023-10-26T10:45:00Z",
  },
  {
    TransactionCode: "TXN11223",
    status: "Đang xử lý",
    item: "Thẻ quân hưởng",
    money: 150000,
    time: "2023-10-26T11:00:00Z",
  },
  {
    TransactionCode: "TXN44556",
    status: "Thất bại",
    item: "Thẻ thương nhân",
    money: 1000,
    time: "2023-10-26T11:15:00Z",
  },
  {
    TransactionCode: "TXN77889",
    status: "Đã nhận",
    item: "Thẻ quân hưởng",
    money: 125000,
    time: "2023-10-26T11:30:00Z",
  },
  {
    TransactionCode: "TXN99001",
    status: "Đang xử lý",
    item: "Thẻ thương nhân",
    money: 80000,
    time: "2023-10-26T11:45:00Z",
  },
  {
    TransactionCode: "TXN22334",
    status: "Thất bại",
    item: "Thẻ quân hưởng",
    money: 1000,
    time: "2023-10-26T12:00:00Z",
  },
  {
    TransactionCode: "TXN55667",
    status: "Đã nhận",
    item: "Thẻ thương nhân",
    money: 175000,
    time: "2023-10-26T12:15:00Z",
  },
  {
    TransactionCode: "TXN88990",
    status: "Đang xử lý",
    item: "Thẻ quân hưởng",
    money: 90000,
    time: "2023-10-26T12:30:00Z",
  },
  {
    TransactionCode: "TXN11224",
    status: "Thất bại",
    item: "Thẻ thương nhân",
    money: 1000,
    time: "2023-10-26T12:45:00Z",
  },
  {
    TransactionCode: "TXN33445",
    status: "Đã nhận",
    item: "Thẻ quân hưởng",
    money: 110000,
    time: "2023-10-26T13:00:00Z",
  },
  {
    TransactionCode: "TXN66778",
    status: "Đang xử lý",
    item: "Thẻ thương nhân",
    money: 60000,
    time: "2023-10-26T13:15:00Z",
  },
  {
    TransactionCode: "TXN99002",
    status: "Thất bại",
    item: "Thẻ quân hưởng",
    money: 1000,
    time: "2023-10-26T13:30:00Z",
  },
  {
    TransactionCode: "TXN22335",
    status: "Đã nhận",
    item: "Thẻ thương nhân",
    money: 130000,
    time: "2023-10-26T13:45:00Z",
  },
  {
    TransactionCode: "TXN44557",
    status: "Đang xử lý",
    item: "Thẻ quân hưởng",
    money: 70000,
    time: "2023-10-26T14:00:00Z",
  },
  {
    TransactionCode: "TXN77880",
    status: "Thất bại",
    item: "Thẻ thương nhân",
    money: 1000,
    time: "2023-10-26T14:15:00Z",
  },
  {
    TransactionCode: "TXN11225",
    status: "Đã nhận",
    item: "Thẻ quân hưởng",
    money: 160000,
    time: "2023-10-26T14:30:00Z",
  },
  {
    TransactionCode: "TXN33446",
    status: "Đang xử lý",
    item: "Thẻ thương nhân",
    money: 85000,
    time: "2023-10-26T14:45:00Z",
  },
  {
    TransactionCode: "TXN66779",
    status: "Thất bại",
    item: "Thẻ quân hưởng",
    money: 1000,
    time: "2023-10-26T15:00:00Z",
  },
];

const PurchaseHistoryMainContent = () => {
  return (
    <div className="relative z-10 px-4 py-[100px] xl:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>
      <div className="container">
        <DropdownPurchaseHistory />
        <div className="hidden sm:block">
          <TableBusinessCard data={allData} />
        </div>
        <div className="block sm:hidden">
          <MobileTableBusinessCard currentItems={allData} />
        </div>
      </div>
    </div>
  );
};
export default PurchaseHistoryMainContent;
