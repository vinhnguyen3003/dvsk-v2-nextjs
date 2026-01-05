"use client";

import { useMemo } from "react";

import TableRowEmpty from "@/components/commons/TableRowEmpty";
import { TableCell, TableRow } from "@/components/ui/Table";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  ILuckyChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import { genTableBodyData } from "@/utils/store";

interface TableStoreHistoryBodyProps {
  packageName: PackageName;
  data:
    | IBuyPackagesHistoryResponse
    | IChestPurchaseHistoryResponse
    | ILuckyChestPurchaseHistoryResponse;
}

const TableStoreHistoryBody = ({
  packageName,
  data,
}: TableStoreHistoryBodyProps) => {
  const tableItems = useMemo(() => {
    switch (packageName) {
      case PackageName.MilitaryCard:
        return genTableBodyData(PackageName.MilitaryCard, data);
      case PackageName.MerchantCard:
        return genTableBodyData(PackageName.MerchantCard, data);
      case PackageName.Chest:
        return genTableBodyData(PackageName.Chest, data);
      case PackageName.LuckyChest:
        return genTableBodyData(PackageName.LuckyChest, data);
      default:
        return null;
    }
  }, [packageName, data]);

  if (!tableItems) {
    return (
      <TableRowEmpty>
        <NoResultsDisplay />
      </TableRowEmpty>
    );
  }

  return (
    <TableRow
      key={data.id}
      className="border-b bg-[#F4F4ED] hover:bg-slate-100"
    >
      {tableItems?.map(({ key, content, className }) => (
        <TableCell key={key} className={className}>
          {content}
        </TableCell>
      ))}
    </TableRow>
  );
};

export default TableStoreHistoryBody;
