export interface IMarketPlaceState {
  selectedCurrency: MarketPlaceCurrency;
  currencyInputValue: string;
  wvpcPriceRate: number;
  refCodeInp: string;
}

export interface IMarketPlaceForData {
  selectedCurrency?: MarketPlaceCurrency;
  currencyInputValue?: string;
  wvpcPriceRate?: number;
  refCodeInp?: string;
}

export enum MarketPlaceCurrency {
  Usdt = "usdt",
  Wvpc = "wvpc",
}
