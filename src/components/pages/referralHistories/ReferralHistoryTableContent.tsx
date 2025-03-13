import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/navigation";

import { Table } from "@/components/ui/Table";
import ReferralHistoryTableBody from "./ReferralHistoryTableBody";
import ReferralHistoryTableHeader from "./ReferralHistoryTableHeader";
import { useAppSelector } from "@/hooks/store";
import { MEDIA_QUERY } from "@/constants/commons";
import MobileReferralHistoryItem from "./MobileReferralHistoryItem";
import { Button } from "@/components/ui/Button";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const ReferralHistoryTableContent = () => {
  const { push } = useRouter();
  const [mounted] = useCheckHydrationMismatch();
  const isMobile = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.MOBILE}px)`,
  });
  const referralHistory = useAppSelector(
    (state) => state.referralHistory.referralHistory,
  );

  const handleBackBtn = () => {
    push("/market-place");
  };

  if (!mounted) return null;

  if (isMobile) {
    return (
      <div>
        <div className="mb-6 rounded-lg bg-[#F4F4ED] p-4 pb-10">
          {referralHistory.length ? (
            referralHistory.map((history, index) => (
              <MobileReferralHistoryItem
                id={index + 1}
                history={history}
                key={history.id}
                lastIndexHistory={referralHistory.length - 1}
              />
            ))
          ) : (
            <div className="col-span-12 mt-10 flex h-full flex-col items-center justify-center py-10">
              Không có dữ liệu
            </div>
          )}
        </div>

        <Button
          onClick={handleBackBtn}
          className="h-10 w-full border border-solid border-[#BF0D0D] bg-[#F6E8E0] font-bold text-[#BF0D0D]"
        >
          Trở về
        </Button>
      </div>
    );
  }

  return (
    <Table>
      <ReferralHistoryTableHeader />
      <ReferralHistoryTableBody />
    </Table>
  );
};

export default ReferralHistoryTableContent;
