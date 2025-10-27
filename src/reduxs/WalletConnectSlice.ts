import { E_CONNECTOR_DISPLAY_NAMES, E_NETWORK_ID } from "@/constants/web3";
import type {
  IWalletConnectState,
  IWalletConnectStateForData,
} from "@/types/walletConnect";
import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IWalletConnectState = {
  isOpenModalConnectWallet: false,
  walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
  isOpenModalWalletTools: false,
  userWallet: "",
  userSignature: "",
  isShowSignAndConnect: false,
  isConnecting: false,
  selectedChainId: E_NETWORK_ID.VINACHAIN,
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
