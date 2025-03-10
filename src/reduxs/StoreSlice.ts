import { IStoreState, IStoreStateForData } from "@/types/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IStoreState = {
  packageList: [],
  fetchPackageListLoading: false,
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
