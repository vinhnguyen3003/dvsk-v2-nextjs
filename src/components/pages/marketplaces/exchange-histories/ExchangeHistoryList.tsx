import React, { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useReCaptcha } from "next-recaptcha-v3";
import ExchangeHistoryItem from "./ExchangeHistoryItem";
import { getGiftboxHistory } from "@/apis/giftbox.api";
import { IGiftboxHistoryItem } from "@/types/giftbox";

const ExchangeHistoryList = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const [historyList, setHistoryList] = useState<Array<IGiftboxHistoryItem>>(
    [],
  );
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState<number>(1);

  const handleGetGiftboxHistory = async () => {
    try {
      const token = await executeRecaptcha("form_submit");

      const response = await getGiftboxHistory({
        userAddress: "0xD4c854F7b1ce433748003284368Fb3Ba6C609E39" as string,
        token,
        offset: (page - 1) * 10,
      });
      if (response.success) {
        setHistoryList(response.data.items);
        setTotal(response.data.totalCount);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!loaded || !address) return;

    handleGetGiftboxHistory();
  }, [address, loaded, page]);

  return (
    <>
      <div className="mt-2 flex flex-col gap-12 md:mt-6 md:gap-5">
        {historyList.map((history) => (
          <ExchangeHistoryItem key={history.id} data={history} />
        ))}
      </div>
    </>
  );
};

export default ExchangeHistoryList;
