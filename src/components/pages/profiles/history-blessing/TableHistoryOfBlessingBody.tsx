import { TableBody, TableCell, TableRow } from "@/components/ui/Table";
import { cn } from "@/utils";

interface TableBodyProps {
  currentItems: { id: number; amount: number; status: string; time: string }[];
}

const TableHistoryOfBlessingBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow key={item.id} className="border-b hover:bg-blue-50">
          <TableCell className="p-8 text-lg">{item.id}</TableCell>
          <TableCell className="p-8 text-lg">{item.amount}</TableCell>
          <TableCell
            className={cn(
              "p-8 text-lg",
              item.status === "Thất bại" ? "text-red-500" : "text-green-600",
            )}
          >
            {item.status}
          </TableCell>
          <TableCell className="p-8 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableHistoryOfBlessingBody;
