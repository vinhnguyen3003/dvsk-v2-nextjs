import { bindActionCreators } from "redux";

import { useAppDispatch } from "@/hooks/store";
import { clearHeaderProps, setHeaderProps } from "@/reduxs/HeaderSlice";
import {
  clearCharacterProps,
  setCharacterProps,
} from "@/reduxs/CharacterSlice";
import {
  clearWalletConnectProps,
  setWalletConnectProps,
} from "@/reduxs/WalletConnectSlice";
import {
  clearMarketPlaceProps,
  setMarketPlaceProps,
} from "@/reduxs/MarketPlaceSlice";
import { clearGiftboxProps, setGiftboxProps } from "@/reduxs/GiftboxSlice";
import { clearNftProps, setNftProps } from "@/reduxs/NftSlice";
import {
  clearReferralHistoryProps,
  setReferralHistoryProps,
} from "@/reduxs/ReferralHistorySlice";
import {
  clearProfileProps,
  resetSwapToRuby,
  setProfileProps,
  toggleComingSoonModal,
  updateSearchKeyword,
  updateSwapToRuby,
  updateUserCommissionData,
  updateUserData,
} from "@/reduxs/ProfileSlice";
import {
  clearLandingPageProps,
  setLandingPageProps,
} from "@/reduxs/LandingPageSlice";
import { clearStoreProps, setStoreProps } from "@/reduxs/StoreSlice";
import { clearHomeProps, setHomeProps } from "@/reduxs/HomeSlice";
import {
  clearAuthenticationProps,
  resetSignUpForm,
  setAuthenticationProps,
  setSignUpFields,
  setSignInFields,
  setForgotPasswordFields,
  setProfile,
  setChangePasswordFields,
  resetChangePasswordFields,
  resetSignInForm,
} from "@/reduxs/AuthenticationSlice";
import { clearWalletProps, setWalletProps } from "@/reduxs/WalletSlice";

export const useBoundActions = () => {
  const dispatch = useAppDispatch();

  return bindActionCreators(
    {
      // Header
      setHeaderProps,
      clearHeaderProps,
      //Character
      setCharacterProps,
      clearCharacterProps,
      // Wallet Conenct
      setWalletConnectProps,
      clearWalletConnectProps,
      //Market Place
      setMarketPlaceProps,
      clearMarketPlaceProps,
      //Giftbox
      setGiftboxProps,
      clearGiftboxProps,
      // NFT
      setNftProps,
      clearNftProps,
      // Referral History
      setReferralHistoryProps,
      clearReferralHistoryProps,
      // Profile
      setProfileProps,
      clearProfileProps,
      updateSearchKeyword,
      updateSwapToRuby,
      resetSwapToRuby,
      toggleComingSoonModal,
      updateUserData,
      updateUserCommissionData,

      //Landing Page
      setLandingPageProps,
      clearLandingPageProps,
      //Store
      setStoreProps,
      clearStoreProps,
      //Home
      setHomeProps,
      clearHomeProps,
      //Authentication
      setAuthenticationProps,
      setSignUpFields,
      setSignInFields,
      resetSignInForm,
      setForgotPasswordFields,
      setChangePasswordFields,
      setProfile,
      clearAuthenticationProps,
      resetSignUpForm,
      resetChangePasswordFields,

      //Wallet
      setWalletProps,
      clearWalletProps,
    },
    dispatch,
  );
};
