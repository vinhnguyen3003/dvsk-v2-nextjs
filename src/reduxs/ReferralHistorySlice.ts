import {
  IReferralHistoryState,
  IReferralHistoryStateForData,
} from "@/types/referralHistory";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IReferralHistoryState = {
  referralHistory: [],
};

const slice = createSlice({
  name: "referralHistory",
  initialState,
  reducers: {
    setReferralHistoryProps(
      state,
      action: PayloadAction<IReferralHistoryStateForData>,
    ) {
      return { ...state, ...action.payload };
    },

    clearReferralHistoryProps() {
      return initialState;
    },
  },
});

export const { setReferralHistoryProps, clearReferralHistoryProps } =
  slice.actions;

export default slice.reducer;
