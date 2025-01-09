export interface IMarketPlaceState {
  selectedCurrency: MarketPlaceCurrency;
  currencyInputValue: string;
  wvpcPriceRate: number;
  refCodeInp: string;
  myReferralInfo?: IMyReferralInfoItem;
  myReferralReward: number;
  myWalletBalance: number;
}

export interface IMarketPlaceForData {
  selectedCurrency?: MarketPlaceCurrency;
  currencyInputValue?: string;
  wvpcPriceRate?: number;
  refCodeInp?: string;
  myReferralInfo?: IMyReferralInfoItem;
  myReferralReward?: number;
  myWalletBalance?: number;
}

export interface IMyReferralInfoItem {
  code: string;
  referrerCode: string;
  userId: string;
}

export enum MarketPlaceCurrency {
  Usdt = "usdt",
  Wvpc = "wvpc",
}
