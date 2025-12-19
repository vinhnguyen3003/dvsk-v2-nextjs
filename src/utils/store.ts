import { format } from "date-fns";

import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { EMPTY_DISPLAY_PATTERN } from "@/constants/commons";

interface TableBodyItem {
  key: string;
  content?: React.ReactNode;
  className?: string;
}

interface TableHeaderItem {
  label: string;
  className?: string;
  isImage?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export const genTableBodyData = <
  T extends IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse,
>(
  tableType: PackageName,
  data: T,
): TableBodyItem[] => {
  switch (tableType) {
    case PackageName.MilitaryCard:
      return [
        {
          key: "price",
          content: formatCommaAndDotForBalance(
            (data as IBuyPackagesHistoryResponse).amount,
          ),
          className: "p-4 text-lg",
        },
        {
          key: "status",
          content: STATUS_MESSAGES[data.status || STATUS_CODE.PENDING],
          className: cn(
            "p-8 text-lg",
            getStatusClass(data.status || STATUS_CODE.PENDING),
          ),
        },
        {
          key: "createdAt",
          content: format(
            new Date(data.createdAt || new Date()),
            DD_MM_YYYY_HH_MM,
          ),
          className: "p-4 text-lg",
        },
      ];

    case PackageName.MerchantCard:
      return [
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

    case PackageName.Chest:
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
          content: (data as IChestPurchaseHistoryResponse).openStatus
            ? STATUS_MESSAGES[
                (data as IChestPurchaseHistoryResponse).openStatus
              ]
            : EMPTY_DISPLAY_PATTERN,
          className: "p-4 text-lg",
        },
      ];

    case PackageName.LuckyChest:
      return [
        {
          key: "createdAt",
          content: format(new Date(data.createdAt), DD_MM_YYYY_HH_MM),
          className: "p-4 text-lg",
        },

        {
          key: "amount",
          content: 200,
        },
        {
          key: "status",
          content: STATUS_MESSAGES[data.status],
          className: cn("p-8 text-lg", getStatusClass(data.status)),
        },
        {
          key: "openStatus",
          content: (data as IChestPurchaseHistoryResponse).openStatus
            ? STATUS_MESSAGES[
                (data as IChestPurchaseHistoryResponse).openStatus
              ]
            : EMPTY_DISPLAY_PATTERN,
          className: "p-4 text-lg",
        },
      ];

    default:
      return [];
  }
};

export const genTableHeaderData = (
  packageName: PackageName,
): TableHeaderItem[] => {
  switch (packageName) {
    case PackageName.MilitaryCard:
      return [
        {
          label: "Số lượng",
          isImage: true,
          imageUrl: "/assets/images/ruby.png",
          imageAlt: "icon",
          imageWidth: 10,
          imageHeight: 10,
        },
        { label: "Trạng thái", isImage: false },
        { label: "Thời gian", isImage: false },
      ];
    case PackageName.MerchantCard:
      return [
        { label: "Trạng thái", isImage: false },
        { label: "Thời gian", isImage: false },
      ];
    case PackageName.Chest:
      return [
        { label: "Thời gian", isImage: false },
        {
          label: "Trạng thái",
          isImage: false,
        },
        { label: "Tình trạng rương", isImage: false },
      ];
    case PackageName.LuckyChest:
      return [
        { label: "Thời gian mua", className: "text-left" },
        { label: "Mua bằng", className: "text-center" },
        {
          label: "Trạng thái",

          className: "text-center",
        },
        { label: "Tình trạng rương", className: "text-right" },
      ];
    default:
      return [];
  }
};
