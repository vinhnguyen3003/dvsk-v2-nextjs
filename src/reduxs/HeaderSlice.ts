import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { IHeaderState, IHeaderStateForData } from "@/types/header";

const initialState: IHeaderState = {
  isOpenSidebarMenu: false,
};

const slice = createSlice({
  name: "header",
  initialState,
  reducers: {
    setHeaderProps(state, action: PayloadAction<IHeaderStateForData>) {
      return { ...state, ...action.payload };
    },

    clearHeaderProps() {
      return initialState;
    },
  },
});

export const { setHeaderProps, clearHeaderProps } = slice.actions;

export default slice.reducer;
