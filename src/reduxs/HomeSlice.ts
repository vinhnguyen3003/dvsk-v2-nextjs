import { TIMELINE_LIST } from "@/constants/roadmap";
import { IHomeState, IHomeStateForData } from "@/types/home";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const currentYear = new Date().getFullYear();

const initialState: IHomeState = {
  selectedTimelime: !TIMELINE_LIST.includes(currentYear)
    ? TIMELINE_LIST[TIMELINE_LIST.length - 1]
    : currentYear,
};

const slice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setHomeProps(state, action: PayloadAction<IHomeStateForData>) {
      return { ...state, ...action.payload };
    },

    clearHomeProps() {
      return initialState;
    },
  },
});

export const { setHomeProps, clearHomeProps } = slice.actions;

export default slice.reducer;
