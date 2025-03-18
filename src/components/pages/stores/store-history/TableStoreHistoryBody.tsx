"use client";

import { TableCell, TableRow } from "@/components/ui/Table";
import {
  IBuyPackagesHistoryResponse,
  PackageName,
  IChestPurchaseHistoryResponse,
} from "@/types/store";
import { BodyItemMilitaryTable } from "./table-military-card/BodyItemMilitaryTable";
import { BodyItemMerchantTable } from "./table-business-card/BodyItemMerchantTable";
import { BodyItemChestTable } from "./table-chest/BodyItemChestTable";

interface TableStoreHistoryBodyProps {
  packageName: PackageName;
  [key: string]: any;
}

const TableStoreHistoryBody = ({
  packageName,
  ...props
}: TableStoreHistoryBodyProps) => {
  let tableItems;

  if (packageName === PackageName.MilitaryCard) {
    tableItems = BodyItemMilitaryTable(props as IBuyPackagesHistoryResponse);
  } else if (packageName === PackageName.MerchantCard) {
    tableItems = BodyItemMerchantTable(props as IBuyPackagesHistoryResponse);
  } else if (packageName === PackageName.Chest) {
    tableItems = BodyItemChestTable(props as IChestPurchaseHistoryResponse);
  } else {
    tableItems = BodyItemMilitaryTable(props as IBuyPackagesHistoryResponse); // Default to MilitaryCard
  }

  return (
    <TableRow
      key={props.id}
      className="border-b bg-[#F4F4ED] hover:bg-slate-100"
    >
      {tableItems.map(({ key, content, className }) => (
        <TableCell key={key} className={className}>
          {content}
        </TableCell>
      ))}
    </TableRow>
  );
};

export default TableStoreHistoryBody;
