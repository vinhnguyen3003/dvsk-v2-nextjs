import { cn } from "@/utils";
import { format } from "date-fns";
import { getStatusClass } from "@/constants/store";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

export const BodyItemMerchantTable = (data: IBuyPackagesHistoryResponse) => [
  {
    key: "name",
    content: "Thẻ thương nhân",
    className: "p-4 text-lg",
  },
  {
    key: "status",
    content: data.status,
    className: cn("p-8 text-lg", getStatusClass(data.status)),
  },
  {
    key: "createdAt",
    content: format(new Date(data.createdAt), DD_MM_YYYY_HH_MM),
    className: "p-4 text-lg",
  },
];
