import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useState } from "react";
import { useAccount } from "wagmi";

import { getGiftboxHistory } from "@/apis/giftbox.api";
import LoadingTable from "@/components/commons/LoadingTable";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE, isProduction } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { IGiftboxItem } from "@/types/giftbox";
import ExchangeHistoryItem from "./ExchangeHistoryItem";

const ExchangeHistoryList = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const [historyList, setHistoryList] = useState<Array<IGiftboxItem>>([]);
  const [total, setTotal] = useState(0);
  const [currPage, setCurrPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleGetGiftboxHistory = async () => {
    setIsLoading(true);
    try {
      const token = await executeRecaptcha("form_submit");

      const response = await getGiftboxHistory({
        userAddress: address as string,
        token,
        offset: (currPage - 1) * DEFAULT_PAGE_SIZE,
      });
      if (response.success) {
        setHistoryList(response.data.rows);
        setTotal(response.data.total);
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
    setIsLoading(false);
  };

  const handleChangePage = (value: number) => {
    setCurrPage(value);
  };

  useEffect(() => {
    if (!loaded || !isConnectedWallet || !address) return;

    handleGetGiftboxHistory();
  }, [address, loaded, currPage, isConnectedWallet]);

  return (
    <>
      <div className="relative mt-2 flex min-h-64 flex-col gap-12 md:mt-6 md:gap-5">
        {historyList?.length ? (
          historyList.map((history) => (
            <ExchangeHistoryItem key={history.id} data={history} />
          ))
        ) : (
          <div className="m-auto text-lg text-[#6B7F82] md:text-2xl">
            Không có dữ liệu
          </div>
        )}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-whiteBase/70">
            <LoadingTable />
          </div>
        )}
      </div>
      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={(value) => handleChangePage(value)}
      />
      z
    </>
  );
};

export default ExchangeHistoryList;
