import { TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const ReferralHistoryTableHeader = () => {
  const listHeader = [
    { content: "ID", id: "id" },
    {
      content: "Mã giao dịch",
      id: "txHash",
    },
    {
      content: "Hoa Hồng (%)",
      id: "referralPercentage",
    },
    {
      content: "Hoa Hồng",
      id: "referralUsdt",
    },
    {
      content: "ID Người nhập",
      id: "idReceived",
    },
    {
      content: "Hộp quà số",
      id: "giftBoxNumber",
    },

    {
      content: "Trạng thái",
      id: "status",
    },
    {
      content: "Thời gian",
      id: "date",
    },
  ];

  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow className="px-3 hover:bg-transparent">
        {listHeader.map((item) => (
          <TableHead
            key={item.id}
            className="text-grayBlue400 h-16 text-nowrap text-center dark:text-whiteBase"
          >
            {item.content}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

export default ReferralHistoryTableHeader;
