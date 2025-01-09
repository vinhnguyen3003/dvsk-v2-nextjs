import { IGiftboxForData, IGiftboxState } from "@/types/giftbox";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IGiftboxState = {
  giftboxData: undefined,
  myWalletBalance: 0,
  selectedCurrency: MarketPlaceCurrency.Usdt,
  selectedGiftbox: undefined,
  giftboxList: [],
  wvpcPriceRate: 0,
  giftboxHashInput: "",
  giftboxNoInput: "",
  triggerReloadGiftboxData: "",
  isShowNftDialog: false,
  nftDialogData: undefined,
};

const slice = createSlice({
  name: "giftbox",
  initialState,
  reducers: {
    setGiftboxProps(state, action: PayloadAction<IGiftboxForData>) {
      return { ...state, ...action.payload };
    },

    clearGiftboxProps() {
      return initialState;
    },
  },
});

export const { setGiftboxProps, clearGiftboxProps } = slice.actions;

export default slice.reducer;
