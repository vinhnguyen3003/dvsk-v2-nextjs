export interface IReferralHistoryState {
  referralHistory: Array<IReferralHistoryItem>;
}
export interface IReferralHistoryStateForData {
  referralHistory: Array<IReferralHistoryItem>;
}

export interface IReferralHistoryItem {
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  id: number;
  identifier: string;
  giftboxId: string;
  buyerId: string;
  rewardUserId: string;
  rewardPercentage: number;
  rewardLevel: number;
  status: string;
  refCode: string;
  payTxHash: string;
  amount: number;
  currency: string;
}
