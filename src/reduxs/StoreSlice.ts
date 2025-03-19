import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { IStoreState, IStoreStateForData } from "@/types/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IStoreState = {
  isOpenComingSoonModal: false,
  packageList: [],
  fetchPackageListLoading: false,
  buyPackageHistory: {
    rows: [],
    total: 0,
    offset: 0,
    limit: DEFAULT_PAGE_SIZE,
  },
  chestPurchaseHistory: {
    rows: [],
    total: 0,
    offset: 0,
    limit: DEFAULT_PAGE_SIZE,
  },
  filterBy: {
    name: "",
    status: "",
    openStatus: "",
  },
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
      action: PayloadAction<{
        name?: string;
        status?: string;
        openStatus?: string;
      }>,
    ) {
      state.filterBy = { ...state.filterBy, ...action.payload };
    },
  },
});

export const { setStoreProps, clearStoreProps, storeSetFilterBy } =
  slice.actions;

export default slice.reducer;
