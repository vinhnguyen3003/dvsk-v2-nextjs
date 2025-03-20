import {
  ICharacterState,
  ICharacterStateForData,
  StarFilterType,
} from "@/types/character";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export const initCharacterInfo = {
  id: "",
  phase: undefined,
  name: "",
  level: 0,
  biography: "",
  model: "",
  skills: [],
  legion: [],
  castle: {
    name: "",
    image: "",
    description: "",
  },
};

const initialState: ICharacterState = {
  isOpenCommingSoon: false,
  searchKeyword: "",
  starFilterValue: StarFilterType.All,
  characterInformation: initCharacterInfo,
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
