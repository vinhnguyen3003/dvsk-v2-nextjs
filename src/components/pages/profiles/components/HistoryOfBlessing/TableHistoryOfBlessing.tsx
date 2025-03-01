//TableHistoryOfBlessing.tsx
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";

interface TableProps {
  data: { id: number; amount: number; status: string; time: string }[];
}

const TableHistoryOfBlessing = ({ data }: TableProps) => {
  return (
    <Table className="mt-4 w-full border-collapse text-base">
      <TableHeader>
        <TableRow className="bg-blue-100">
          <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
            ID
          </TableHead>
          <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
            Số lượng 💎
          </TableHead>
          <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
            Trạng thái
          </TableHead>
          <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
            Thời gian
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id} className="border-b hover:bg-blue-50">
            <TableCell className="p-4 text-lg">{item.id}</TableCell>
            <TableCell className="p-4 text-lg">{item.amount}</TableCell>
            <TableCell
              className={`p-4 text-lg ${
                item.status === "Thất bại" ? "text-red-500" : "text-green-600"
              }`}
            >
              {item.status}
            </TableCell>
            <TableCell className="p-4 text-lg">{item.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default TableHistoryOfBlessing;
