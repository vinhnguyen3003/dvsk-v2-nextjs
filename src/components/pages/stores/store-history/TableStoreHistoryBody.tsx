"use client";

import { TableCell, TableRow } from "@/components/ui/Table";
import { IBuyPackagesHistoryResponse, PackageName } from "@/types/store";
import { BodyItemMilitaryTable } from "./table-military-card/BodyItemMilitaryTable";
import { BodyItemMerchantTable } from "./table-business-card/BodyItemMerchantTable";

interface TableStoreHistoryBodyProps extends IBuyPackagesHistoryResponse {
  packageName: PackageName; // Nhận packageName từ parent component
}

const TableStoreHistoryBody = ({
  packageName,
  ...props
}: TableStoreHistoryBodyProps) => {
  const tableItems =
    packageName === PackageName.MilitaryCard
      ? BodyItemMilitaryTable(props)
      : packageName === PackageName.MerchantCard
        ? BodyItemMerchantTable(props)
        : BodyItemMilitaryTable(props);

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
