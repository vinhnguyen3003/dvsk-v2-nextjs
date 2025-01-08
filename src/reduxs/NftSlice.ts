import { StarFilterType } from "@/types/character";
import { INftState, INftStateForData } from "@/types/nft";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: INftState = {
  listNftOwn: [],
  currentIndexChar: 0,
  starFilterValue: StarFilterType.All,
  searchKeyword: "",
};

const slice = createSlice({
  name: "nft",
  initialState,
  reducers: {
    setNftProps(state, action: PayloadAction<INftStateForData>) {
      return { ...state, ...action.payload };
    },

    clearNftProps() {
      return initialState;
    },
  },
});

export const { setNftProps, clearNftProps } = slice.actions;

export default slice.reducer;
