import { format } from "date-fns";

import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

export const BodyItemMerchantTable = (data: IBuyPackagesHistoryResponse) => [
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
