import { ICharacterState, ICharacterStateForData } from "@/types/character";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: ICharacterState = {
  isOpenCommingSoon: false,
};

const slice = createSlice({
  name: "character",
  initialState,
  reducers: {
    setCharacterProps(state, action: PayloadAction<ICharacterStateForData>) {
      return { ...state, ...action.payload };
    },

    clearCharacterProps() {
      return initialState;
    },
  },
});

export const { setCharacterProps, clearCharacterProps } = slice.actions;

export default slice.reducer;
