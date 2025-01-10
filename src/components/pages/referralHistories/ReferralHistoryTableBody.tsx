import { TableBody, TableCell, TableRow } from "@/components/ui/Table";
import { useAppSelector } from "@/hooks/store";
import ReferralHistoryTableItem from "./ReferralHistoryTableItem";

const ReferralHistoryTableBody = () => {
  const referralHistory = useAppSelector(
    (state) => state.referralHistory.referralHistory,
  );

  return (
    <TableBody className="bg-[#F4F4ED]">
      {referralHistory.length !== 0 ? (
        referralHistory.map((history, index) => {
          return (
            <ReferralHistoryTableItem
              key={index}
              id={index + 1}
              history={history}
            />
          );
        })
      ) : (
        <TableRow>
          <TableCell colSpan={20}>
            <div className="w-full py-10 text-center text-xl">
              Không có dữ liệu
            </div>
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  );
};

export default ReferralHistoryTableBody;
