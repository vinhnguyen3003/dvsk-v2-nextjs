import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import {
  ILandingPageState,
  ILandingPageStateForData,
  RecruitmentInfoViewType,
} from "@/types/landingPage";

const initialState: ILandingPageState = {
  recruitmentInfoViewType: RecruitmentInfoViewType.None,
  currentInfoCard: 1,
};

const slice = createSlice({
  name: "landing-page",
  initialState,
  reducers: {
    setLandingPageProps(
      state,
      action: PayloadAction<ILandingPageStateForData>,
    ) {
      return { ...state, ...action.payload };
    },

    clearLandingPageProps() {
      return initialState;
    },
  },
});

export const { setLandingPageProps, clearLandingPageProps } = slice.actions;

export default slice.reducer;
