import {
  IAuthenticationState,
  SIGN_UP_STEP,
  SignUpFields,
} from "@/types/authentication";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: IAuthenticationState = {
  signUpStep: SIGN_UP_STEP.SPLASH,
  signUpFields: {
    email: "",
    password: "",
    confirmPassword: "",
    loading: false,
  },
  isLoggedIn: false,
  externalAuthLoading: false,
};

const slice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    setAuthenticationProps(
      state,
      action: PayloadAction<Partial<IAuthenticationState>>,
    ) {
      return { ...state, ...action.payload };
    },
    setSignUpFields(state, action: PayloadAction<Partial<SignUpFields>>) {
      state.signUpFields = {
        ...state.signUpFields,
        ...action.payload,
      };
    },
    clearAuthenticationProps() {
      return initialState;
    },

    resetSignUpForm(state) {
      state.signUpFields = initialState.signUpFields;
      state.signUpStep = SIGN_UP_STEP.SPLASH;
    },
  },
});

export const {
  setAuthenticationProps,
  setSignUpFields,
  clearAuthenticationProps,
  resetSignUpForm,
} = slice.actions;

export default slice.reducer;
