import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import {
  IWalletConnectState,
  IWalletConnectStateForData,
} from "@/types/walletConnect";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IWalletConnectState = {
  isOpenModalConnectWallet: false,
  walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
  isOpenModalWalletTools: false,
  userWallet: "",
  userSignature: "",
  isShowSignAndConnect: false,
};

const slice = createSlice({
  name: "walletConnect",
  initialState,
  reducers: {
    setWalletConnectProps(
      state,
      action: PayloadAction<IWalletConnectStateForData>,
    ) {
      return { ...state, ...action.payload };
    },

    clearWalletConnectProps() {
      return initialState;
    },
  },
});

export const { setWalletConnectProps, clearWalletConnectProps } = slice.actions;

export default slice.reducer;
