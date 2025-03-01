"use client";

interface TableProps {
  data: { id: number; username: string; inviteeId: string; time: string }[];
}

const TableInvitationHistory = ({ data }: TableProps) => {
  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead className="bg-blue-100">
        <tr>
          <th className="border p-2 text-left">ID</th>
          <th className="border p-2 text-left">Username</th>
          <th className="border p-2 text-left">ID Cấp dưới</th>
          <th className="border p-2 text-left">Thời gian</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td className="border p-2">{item.id}</td>
            <td className="border p-2">{item.username}</td>
            <td className="border p-2">{item.inviteeId}</td>
            <td className="border p-2">{item.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableInvitationHistory;
