import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { DEFAULT_INIT_TABLE_RESPONSE } from "@/constants/commons";
import { IStoreState, IStoreStateForData } from "@/types/store";

const initialState: IStoreState = {
  isOpenComingSoonModal: false,
  packageList: [],
  fetchPackageListLoading: false,
  buyPackageHistory: DEFAULT_INIT_TABLE_RESPONSE,
  filterBy: {
    name: "",
    status: "",
  },
  allowBuyMilitaryPackages: false,
  allowMerchantPackages: false,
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
    storeSetFilterBy(
      state,
      action: PayloadAction<{ name?: string; status?: string }>,
    ) {
      state.filterBy = { ...state.filterBy, ...action.payload };
    },
  },
});

export const { setStoreProps, clearStoreProps, storeSetFilterBy } =
  slice.actions;

export default slice.reducer;
