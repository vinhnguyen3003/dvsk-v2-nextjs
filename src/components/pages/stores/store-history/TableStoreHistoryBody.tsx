"use client";

import { useMemo } from "react";

import TableRowEmpty from "@/components/commons/TableRowEmpty";
import { TableCell, TableRow } from "@/components/ui/Table";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import { BodyItemMerchantTable } from "./table-business-card/BodyItemMerchantTable";
import { BodyItemChestTable } from "./table-chest/BodyItemChestTable";
import { BodyItemMilitaryTable } from "./table-military-card/BodyItemMilitaryTable";

interface TableStoreHistoryBodyProps {
  packageName: PackageName;
  data: IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse;
}

const TableStoreHistoryBody = ({
  packageName,
  data,
}: TableStoreHistoryBodyProps) => {
  const tableItems = useMemo(() => {
    switch (packageName) {
      case PackageName.MilitaryCard:
        return BodyItemMilitaryTable(data as IBuyPackagesHistoryResponse);
      case PackageName.MerchantCard:
        return BodyItemMerchantTable(data as IBuyPackagesHistoryResponse);
      case PackageName.Chest:
        return BodyItemChestTable(data as IChestPurchaseHistoryResponse);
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
