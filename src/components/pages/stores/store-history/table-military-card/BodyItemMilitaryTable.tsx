import { format } from "date-fns";

import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { formatCommaAndDotForBalance } from "@/utils/format";

export const BodyItemMilitaryTable = ({
  amount,
  status,
  createdAt,
}: IBuyPackagesHistoryResponse) => {
  return [
    {
      key: "price",
      content: formatCommaAndDotForBalance(amount),
      className: "p-4 text-lg",
    },
    {
      key: "status",
      content: STATUS_MESSAGES[status],
      className: cn("p-8 text-lg", getStatusClass(status)),
    },
    {
      key: "createdAt",
      content: format(new Date(createdAt), DD_MM_YYYY_HH_MM),
      className: "p-4 text-lg",
    },
  ];
};
