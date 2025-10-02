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
