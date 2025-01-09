import {
  IMarketPlaceForData,
  IMarketPlaceState,
  MarketPlaceCurrency,
} from "@/types/marketPlace";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IMarketPlaceState = {
  selectedCurrency: MarketPlaceCurrency.Usdt,
  currencyInputValue: "",
  wvpcPriceRate: 0,
  refCodeInp: "",
  myReferralInfo: undefined,
  myReferralReward: 0,
  myWalletBalance: 0,
};

const slice = createSlice({
  name: "market-place",
  initialState,
  reducers: {
    setMarketPlaceProps(state, action: PayloadAction<IMarketPlaceForData>) {
      return { ...state, ...action.payload };
    },

    clearMarketPlaceProps() {
      return initialState;
    },
  },
});

export const { setMarketPlaceProps, clearMarketPlaceProps } = slice.actions;

export default slice.reducer;
