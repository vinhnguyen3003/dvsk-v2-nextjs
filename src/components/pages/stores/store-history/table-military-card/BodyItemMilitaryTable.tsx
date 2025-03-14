import { format } from "date-fns";
import { cn } from "@/utils";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { getStatusClass } from "@/constants/profile";
import { STATUS_MESSAGES } from "@/constants/message";

export const BodyItemMilitaryTable = (data: IBuyPackagesHistoryResponse) => {
  return [
    {
      key: "name",
      content: "Thẻ quân hưởng",
      className: "p-4 text-lg",
    },
    {
      key: "price",
      content: formatCommaAndDotForBalance(data.metadata.price),
      className: "p-4 text-lg",
    },
    {
      key: "status",
      content: STATUS_MESSAGES[data.status],
      className: cn("p-8 text-lg", getStatusClass(data.status)),
    },
    {
      key: "createdAt",
      content: format(new Date(data.createdAt), DD_MM_YYYY_HH_MM),
      className: "p-4 text-lg",
    },
  ];
};
