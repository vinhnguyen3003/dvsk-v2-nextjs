export interface IMarketPlaceState {
  selectedCurrency: MarketPlaceCurrency;
  currencyInputValue: string;
  wvpcPriceRate: number;
  refCode: string;
  myReferralInfo?: IMyReferralInfoItem;
  myReferralReward: number;
  myWalletBalance: number;
}

export interface IMarketPlaceForData {
  selectedCurrency?: MarketPlaceCurrency;
  currencyInputValue?: string;
  wvpcPriceRate?: number;
  refCode?: string;
  myReferralInfo?: IMyReferralInfoItem;
  myReferralReward?: number;
  myWalletBalance?: number;
}

export interface IMyReferralInfoItem {
  code: string;
  referrerCode: string;
  userId: string;
  email?: string;
}

export enum MarketPlaceCurrency {
  Usdt = "usdt",
  Wvpc = "wvpc",
}
