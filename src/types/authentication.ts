export type SignUpFields = {
  email: string;
  password: string;
  confirmPassword: string;
  loading: boolean;
  isSubmitted: boolean;
  username: string;
  fullName: string;
  referrerCode: string;
};

export type SignInFields = {
  email: string;
  password: string;
  loading: boolean;
};

export type ForgotPasswordFields = {
  email: string;
  loading: boolean;
  isSubmitted: boolean;
};

export type UserProfile = {
  id: number;
  userId: string;
  code: string;
  email: string;
  referrerCode?: string | null;
  origin: string;
  withdrawAddresses?: {
    [key: string]: string;
  };
  depositAddresses?: {
    [key: string]: string;
  };
};

export type ChangePasswordFields = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
  loading: boolean;
};

export interface IAuthenticationState {
  signUpFields: SignUpFields;
  signInFields: SignInFields;
  forgotPasswordFields: ForgotPasswordFields;
  changePasswordFields: ChangePasswordFields;
  profile: UserProfile;
  isLoggedIn: boolean;
  externalAuthLoading: boolean;
  isFetchingAuthInfo: boolean;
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
