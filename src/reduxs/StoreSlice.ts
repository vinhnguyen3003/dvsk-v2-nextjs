import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { DEFAULT_INIT_TABLE_RESPONSE } from "@/constants/commons";
import { IStoreState, IStoreStateForData } from "@/types/store";

const initialState: IStoreState = {
  isOpenComingSoonModal: false,
  packageList: [],
  luckyChestList: [],
  fetchPackageListLoading: false,
  buyPackageHistory: DEFAULT_INIT_TABLE_RESPONSE,
  chestPurchaseHistory: DEFAULT_INIT_TABLE_RESPONSE,
  luckyChestPurchaseHistory: DEFAULT_INIT_TABLE_RESPONSE,
  fetchPurchaseHistoryLoading: false,
  allowBuyMilitaryPackages: false,
  allowMerchantPackages: {
    code: "",
    success: false,
  },
  triggerFetchPurchaseAllowInfo: "",
  triggerFetchLuckyChestList: "",
};

const slice = createSlice({
  name: "store",
  initialState,
  reducers: {
    setStoreProps(state, action: PayloadAction<IStoreStateForData>) {
      return { ...state, ...action.payload };
    },

    clearStoreProps() {
      return initialState;
    },
  },
});

export const { setStoreProps, clearStoreProps } = slice.actions;

export default slice.reducer;
