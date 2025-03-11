import React from "react";

import { TableCell, TableRow } from "../ui/Table";
import { Skeleton } from "../ui/Skeleton";
import { cn } from "@/utils";

const TableRowSkeleton = ({ className }: { className?: string }) => {
  return (
    <TableRow>
      <TableCell colSpan={12}>
        <Skeleton className={cn("h-[400px] w-full bg-slate-100", className)} />
      </TableCell>
    </TableRow>
  );
};

export default TableRowSkeleton;
