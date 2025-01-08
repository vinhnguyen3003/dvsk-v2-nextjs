import { MarketPlaceCurrency } from "./marketPlace";

export interface IGiftboxState {
  giftboxData?: IGiftboxData;
  selectedCurrency: MarketPlaceCurrency;
  myWalletBalance: number;
  selectedGiftbox?: number;
  giftboxList: Array<number>;
  lockedGiftbox?: IGiftboxItem;
  wvpcPriceRate: number;
  giftboxNoInput: string;
  giftboxHashInput: string;
}

export interface IGiftboxForData {
  giftboxData?: IGiftboxData;
  selectedCurrency?: MarketPlaceCurrency;
  myWalletBalance?: number;
  selectedGiftbox?: number;
  giftboxList?: Array<number>;
  lockedGiftbox?: IGiftboxItem;
  wvpcPriceRate?: number;
  giftboxNoInput?: string;
  giftboxHashInput?: string;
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
    locked: IGiftboxItem;
  };
}
export interface IGiftboxItem {
  createdAt: string;
  updatedAt: string;
  id: number;
  status: GiftboxHistoryStatus;
  code: string;
  txHash?: string;
  transferHash?: string;
  userAddress: string;
  signature?: string;
  giftboxData: IGiftboxDataItem;
  lockedAt: string;
}
export interface IGiftboxDataItem {
  rarity: string;
  tokenId: number;
  metadata: IGiftboxMetadataItem;
  tokenAddress: string;
  quantity?: number;
}

interface IGiftboxMetadataItem {
  name: string;
  description: string;
  image: string;
}

enum GiftboxHistoryStatus {
  Available = "available",
  Locked = "locked",
  Complete = "completed",
}

export enum GiftboxTransactionType {
  Purchase = "purchase",
  Confirmation = "confirmation",
}
