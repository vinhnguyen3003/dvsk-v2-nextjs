import { BLOCKCHAIN_CALL_STATUS } from "@/types/profile";
import { PACKAGE_PURCHASE_STATUS } from "@/types/store";

export const SWAP_HISTORY_TABLE_STATUS = {
  SUCCESS: "success",
  PENDING: "pending",
  FAILED: "failed",
};

export const getStatusClass = (status: string) => {
  switch (status) {
    case SWAP_HISTORY_TABLE_STATUS.SUCCESS:
    case BLOCKCHAIN_CALL_STATUS.EXECUTED:
    case PACKAGE_PURCHASE_STATUS.SUCCESS:
      return "text-green-600";
    case SWAP_HISTORY_TABLE_STATUS.FAILED:
    case BLOCKCHAIN_CALL_STATUS.FAILED:
    case PACKAGE_PURCHASE_STATUS.PURCHASE_FAILED:
      return "text-red-600";
    case SWAP_HISTORY_TABLE_STATUS.PENDING:
    case BLOCKCHAIN_CALL_STATUS.SCHEDULED:
    case PACKAGE_PURCHASE_STATUS.PENDING:
      return "text-blue-600";
    default:
      return "";
  }
};
