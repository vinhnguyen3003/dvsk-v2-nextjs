import {
  ChangePasswordFields,
  ForgotPasswordFields,
  IAuthenticationState,
  SignInFields,
  SignUpFields,
  UserProfile,
} from "@/types/authentication";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: IAuthenticationState = {
  signUpFields: {
    email: "",
    password: "",
    confirmPassword: "",
    loading: false,
    isSubmitted: false,
    username: "",
    fullName: "",
    referrerCode: "",
  },
  signInFields: {
    email: "",
    password: "",
    loading: false,
  },
  forgotPasswordFields: {
    email: "",
    loading: false,
    isSubmitted: false,
  },
  changePasswordFields: {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    loading: false,
  },
  profile: {
    id: 0,
    userId: "",
    code: "",
    email: "",
    referrerCode: null,
    origin: "",
    depositAddresses: {},
    withdrawAddresses: {},
  },
  isLoggedIn: false,
  externalAuthLoading: false,
  isFetchingAuthInfo: true,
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

    setForgotPasswordFields(
      state,
      action: PayloadAction<Partial<ForgotPasswordFields>>,
    ) {
      state.forgotPasswordFields = {
        ...state.forgotPasswordFields,
        ...action.payload,
      };
    },

    setChangePasswordFields(
      state,
      action: PayloadAction<Partial<ChangePasswordFields>>,
    ) {
      state.changePasswordFields = {
        ...state.changePasswordFields,
        ...action.payload,
      };
    },

    setProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      state.profile = { ...state.profile, ...action.payload };
    },

    clearAuthenticationProps() {
      return initialState;
    },

    resetSignInForm(state) {
      state.signInFields = initialState.signInFields;
    },

    resetSignUpForm(state) {
      state.signUpFields = initialState.signUpFields;
    },

    resetChangePasswordFields(state) {
      state.changePasswordFields = initialState.changePasswordFields;
    },
  },
});

export const {
  setAuthenticationProps,
  setSignUpFields,
  setSignInFields,
  setForgotPasswordFields,
  setChangePasswordFields,
  setProfile,
  clearAuthenticationProps,
  resetSignUpForm,
  resetChangePasswordFields,
  resetSignInForm,
} = slice.actions;

export default slice.reducer;
