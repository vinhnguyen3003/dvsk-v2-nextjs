import { IWalletState } from "@/types/authentication";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: IWalletState = {
  walletAddress: "",
  loading: false,
  linked: false,
};

const slice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWalletProps(state, action: PayloadAction<Partial<IWalletState>>) {
      return { ...state, ...action.payload };
    },
    resetWallet() {
      return initialState;
    },
  },
});

export const { setWalletProps, resetWallet } = slice.actions;
export default slice.reducer;
