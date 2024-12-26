import React from "react";
import ExchangeHistoryItem from "./ExchangeHistoryItem";

const ExchangeHistoryList = () => {
  return (
    <div className="mt-2 flex flex-col gap-12 md:mt-6 md:gap-5">
      {new Array(5).fill(null).map((_, index) => (
        <ExchangeHistoryItem key={index} />
      ))}
    </div>
  );
};

export default ExchangeHistoryList;
