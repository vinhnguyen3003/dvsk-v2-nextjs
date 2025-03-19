import { format } from "date-fns";
import { cn } from "@/utils";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IChestPurchaseHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

export enum ITEMBOX_OPEN_STATUS {
  NOT_OPENED = "not_opened",
  OPENED = "opened",
}

export const BodyItemChestTable = (data: IChestPurchaseHistoryResponse) => {
  let openStatusContent: string;

  if (
    data.openStatus === ITEMBOX_OPEN_STATUS.NOT_OPENED ||
    data.openStatus === ITEMBOX_OPEN_STATUS.OPENED
  ) {
    openStatusContent = STATUS_MESSAGES[data.openStatus];
  } else {
    openStatusContent = "--";
  }

  return [
    {
      key: "code",
      content: data.id,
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
    {
      key: "openStatus",
      content: openStatusContent,
      className: "p-4 text-lg",
    },
  ];
};
