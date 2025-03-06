"use client";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";

interface TableBodyProps {
  currentItems: {
    id: number;
    username: string;
    level: string;
    commission: number;
    inviteeId: string;
  }[];
}

const TableBranchManagementBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow key={item.id} className="border-b hover:bg-blue-50">
          <TableCell className="p-4 text-lg">{item.id}</TableCell>
          <TableCell className="p-4 text-lg">{item.username}</TableCell>
          <TableCell className="p-4 text-lg">
            <div className="inline-block h-[37px] w-[50px] border-2 border-solid border-[#68B684] bg-[#E1F0E6]">
              {item.level}
            </div>
          </TableCell>
          <TableCell className="p-4 text-lg">{item.commission}</TableCell>
          <TableCell className="p-4 text-lg">{item.inviteeId}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableBranchManagementBody;
