import storage from "@/utils/storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  persistStore,
} from "redux-persist";
import HeaderSlice from "./HeaderSlice";
import CharacterSlice from "./CharacterSlice";
import WalletConnectSlice from "./WalletConnectSlice";
import MarketPlaceSlice from "./MarketPlaceSlice";
import GiftboxSlice from "./GiftboxSlice";
import NftSlice from "./NftSlice";
import ReferralHistorySlice from "./ReferralHistorySlice";
import ProfileSlice from "./ProfileSlice";
import LandingPageSlice from "./LandingPageSlice";
import StoreSlice from "./StoreSlice";
import HomeSlice from "./HomeSlice";
import AuthenticationSlice from "./AuthenticationSlice";
import WalletSlice from "./WalletSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: [""],
};
const rootReducer = combineReducers({
  header: HeaderSlice,
  character: CharacterSlice,
  walletConnect: WalletConnectSlice,
  marketPlace: MarketPlaceSlice,
  giftbox: GiftboxSlice,
  nft: NftSlice,
  referralHistory: ReferralHistorySlice,
  profile: ProfileSlice,
  landingPage: LandingPageSlice,
  store: StoreSlice,
  home: HomeSlice,
  authentication: AuthenticationSlice,
  wallet: WalletSlice,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
