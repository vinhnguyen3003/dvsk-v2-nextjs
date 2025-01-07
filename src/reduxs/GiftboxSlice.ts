import { IGiftboxForData, IGiftboxState } from "@/types/giftbox";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IGiftboxState = {
  giftboxData: undefined,
};

const slice = createSlice({
  name: "giftbox",
  initialState,
  reducers: {
    setGiftboxProps(state, action: PayloadAction<IGiftboxForData>) {
      return { ...state, ...action.payload };
    },

    clearGiftboxProps() {
      return initialState;
    },
  },
});

export const { setGiftboxProps, clearGiftboxProps } = slice.actions;

export default slice.reducer;
