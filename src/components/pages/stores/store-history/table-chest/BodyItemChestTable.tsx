import { format } from "date-fns";

import { EMPTY_DISPLAY_PATTERN } from "@/constants/commons";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IChestPurchaseHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

export const BodyItemChestTable = (data: IChestPurchaseHistoryResponse) => {
  return [
    {
      key: "createdAt",
      content: format(new Date(data.createdAt), DD_MM_YYYY_HH_MM),
      className: "p-4 text-lg",
    },

    {
      key: "status",
      content: STATUS_MESSAGES[data.status],
      className: cn("p-8 text-lg", getStatusClass(data.status)),
    },
    {
      key: "openStatus",
      content: data.openStatus
        ? STATUS_MESSAGES[data.openStatus]
        : EMPTY_DISPLAY_PATTERN,
      className: "p-4 text-lg",
    },
  ];
};
