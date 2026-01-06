import { IWalletState } from "@/types/wallet";
import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IWalletState = {
  availableCryptoWallets: {},
  isCheckingCryptoWalletAvailability: true,
};

const slice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWalletProps(state, action: PayloadAction<Partial<IWalletState>>) {
      return { ...state, ...action.payload };
    },

    clearWalletProps() {
      return initialState;
    },
  },
});

export const { setWalletProps, clearWalletProps } = slice.actions;

export default slice.reducer;
