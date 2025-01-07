export const formatTrxId = (trxId: string, length: number = 7) => {
  return `${trxId?.slice(0, length)}...${trxId?.slice(
    trxId.length - length,
    trxId.length,
  )}`;
};
