import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { StarFilterType } from "@/types/character";
import { IProfileState, IProfileStateForData } from "@/types/profile";

const initialState: IProfileState = {
  listNftOwn: [],
  currentIndexChar: 0,
  starFilterValue: StarFilterType.All,
  searchKeyword: "",
  swapToRuby: {
    vpc: 0,
    ruby: 0,
  },
  currentLevel: 1,
  referralData: {
    totalMember: 0,
    mainBranchRevenueTotal: 0,
    externalBranchRevenueTotal: 0,
  },
};

const slice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileProps(state, action: PayloadAction<IProfileStateForData>) {
      return { ...state, ...action.payload };
    },

    clearProfileProps() {
      return initialState;
    },

    updateSearchKeyword(state, action: PayloadAction<string>) {
      state.searchKeyword = action.payload;
    },

    updateSwapToRuby(
      state,
      action: PayloadAction<{ vpc?: number; ruby?: number }>,
    ) {
      state.swapToRuby = {
        ...state.swapToRuby,
        ...action.payload,
      };
    },
    resetSwapToRuby(state) {
      state.swapToRuby = {
        vpc: 0,
        ruby: 0,
      };
    },
  },
});

export const {
  setProfileProps,
  updateSearchKeyword,
  updateSwapToRuby,
  clearProfileProps,
  resetSwapToRuby,
} = slice.actions;

export default slice.reducer;
