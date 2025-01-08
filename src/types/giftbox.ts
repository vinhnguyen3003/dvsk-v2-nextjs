export interface IGiftboxState {
  giftboxData?: IGiftboxData;
}

export interface IGiftboxForData {
  giftboxData?: IGiftboxData;
}

export interface IGiftboxData {
  giftboxStatuses: {
    available: Array<number>;
    completed: Array<number>;
    locked: Array<number>;
  };
  isUserLocked: boolean;
  userGiftbox: {
    completed: Array<number>;
  };
}
export interface IGiftboxHistoryItem {
  createdAt: string;
  updatedAt: string;
  id: number;
  status: GiftboxHistoryStatus;
  code: string;
  txHash?: string;
  transferHash?: string;
  userAddress: string;
  signature?: string;
  giftboxData: IGiftboxDataHistoryItem;
  lockedAt: string;
}
export interface IGiftboxDataHistoryItem {
  rarity: string;
  tokenId: number;
  metadata: IGiftboxHistoryMetadataItem;
  tokenAddress: string;
  quantity?: number;
}

interface IGiftboxHistoryMetadataItem {
  name: string;
  description: string;
  image: string;
}

enum GiftboxHistoryStatus {
  Available = "available",
  Locked = "locked",
  Complete = "completed",
}
