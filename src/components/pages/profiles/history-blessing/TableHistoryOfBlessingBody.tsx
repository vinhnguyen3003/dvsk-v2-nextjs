import { TableBody, TableCell, TableRow } from "@/components/ui/Table";

interface TableBodyProps {
  currentItems: { id: number; amount: number; status: string; time: string }[];
}

const TableHistoryOfBlessingBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow key={item.id} className="border-b hover:bg-blue-50">
          <TableCell className="p-8 text-lg">{item.amount}</TableCell>
          <TableCell className="p-8 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableHistoryOfBlessingBody;
