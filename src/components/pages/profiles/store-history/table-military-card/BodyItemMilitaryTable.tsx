import { IBuyPackagesHistoryResponse } from "@/types/store";
import { format } from "date-fns";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { getStatusClass } from "@/constants/store";
import CopyButton from "@/components/commons/CopyButton";

export const BodyItemMilitaryTable = (data: IBuyPackagesHistoryResponse) => [
  {
    key: "id",
    content: (
      <span className="flex items-center justify-center">
        {data.id} &nbsp;
        <CopyButton value="Sao chép" />
      </span>
    ),
    className: "p-4 text-lg",
  },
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
    content: data.status,
    className: cn("p-8 text-lg", getStatusClass(data.status)),
  },
  {
    key: "createdAt",
    content: format(new Date(data.createdAt), DD_MM_YYYY_HH_MM),
    className: "p-4 text-lg",
  },
];
