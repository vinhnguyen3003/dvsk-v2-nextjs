export enum SIGN_UP_STEP {
  SPLASH = 1,
  USERNAME_EMAIL = 2,
  PASSWORD = 3,
  CONGRATULATION = 4,
}

export enum STEP_TYPE {
  SIGN_UP = "signUpStep",
  FORGOT_PASSWORD = "forgotPasswordStep",
  CHANGE_PASSCODE = "changePasscodeStep",
}

export enum EXTERNAL_AUTH_PROVIDER {
  GOOGLE = "google",
}

export type SignUpFields = {
  email: string;
  password: string;
  confirmPassword: string;
  loading: boolean;
};

export type SignInFields = {
  email: string;
  password: string;
};

export interface IAuthenticationState {
  signUpStep: SIGN_UP_STEP;
  signUpFields: SignUpFields;
  isLoggedIn: boolean;
  externalAuthLoading: boolean;
}

export interface IWalletState {
  walletAddress: string;
  loading: boolean;
  linked: boolean;
  userId?: string | null;
  code?: string | null;
  referrerCode?: string | null;
  origin?: string | null;
}
