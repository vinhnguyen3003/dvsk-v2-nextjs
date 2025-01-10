import { TableBody } from "@/components/ui/Table";
import { useAppSelector } from "@/hooks/store";
import ReferralHistoryTableItem from "./ReferralHistoryTableItem";

const ReferralHistoryTableBody = () => {
  const referralHistory = useAppSelector(
    (state) => state.referralHistory.referralHistory,
  );

  return (
    <TableBody className="bg-[#F4F4ED]">
      {referralHistory.map((history, index) => {
        return (
          <ReferralHistoryTableItem
            key={index}
            id={index + 1}
            history={history}
          />
        );
      })}
    </TableBody>
  );
};

export default ReferralHistoryTableBody;
