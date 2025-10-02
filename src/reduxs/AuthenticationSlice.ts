import {
  IAuthenticationState,
  SignInFields,
  SignUpFields,
} from "@/types/authentication";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: IAuthenticationState = {
  signUpFields: {
    email: "",
    password: "",
    confirmPassword: "",
    loading: false,
  },
  signInFields: {
    email: "",
    password: "",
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
    setSignInFields(state, action: PayloadAction<Partial<SignInFields>>) {
      state.signInFields = {
        ...state.signInFields,
        ...action.payload,
      };
    },
    clearAuthenticationProps() {
      return initialState;
    },

    resetSignUpForm(state) {
      state.signUpFields = initialState.signUpFields;
    },
  },
});

export const {
  setAuthenticationProps,
  setSignUpFields,
  setSignInFields,
  clearAuthenticationProps,
  resetSignUpForm,
} = slice.actions;

export default slice.reducer;
