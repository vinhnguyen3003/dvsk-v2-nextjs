import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { CharacterPhaseType, StarFilterType } from "@/types/character";
import {
  ICommissionData,
  IProfileState,
  IProfileStateForData,
} from "@/types/profile";
import { DEFAULT_INIT_TABLE_RESPONSE } from "@/constants/commons";
import { DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE } from "@/constants/marketPlace";

const initialState: IProfileState = {
  listNftOwn: [],
  currentIndexChar: 0,
  starFilterValue: StarFilterType.All,
  phaseFilterValue: CharacterPhaseType.Phase1,
  searchKeyword: "",
  swapToRuby: {
    vpc: 0,
    ruby: 0,
  },
  currentLevel: 1,
  commissionData: {
    totalCommissionAmount: 0,
    f1Count: 0,
    f1LeaderBoard: [],
    leaderBranchSales: 0,
    otherBranchSales: 0,
  },
  commissionDataLoading: true,
  isOpenComingSoonModal: false,
  userData: {
    username: "",
    idGame: "",
    level: "",
    rubyAmount: 0,
    maxClaimableAmount: 0,
    claimedAmount: 0,
    spentAmount: 0,
  },
  triggerFetchUserBalance: "",
  triggerFetchClaimSummary: "",
  triggerFetchPurchaseSummary: "",
  blessingHistory: DEFAULT_INIT_TABLE_RESPONSE,
  blessingHistoryLoading: false,
  verifyTxHash: "",
  swapRubyLoading: false,
  depositRubyHistory: DEFAULT_INIT_TABLE_RESPONSE,
  depositRubyHistoryLoading: false,
  systemConfig: [],
  rewardHistory: DEFAULT_INIT_TABLE_RESPONSE,
  rewardHistoryLoading: false,
  invitationHistory: DEFAULT_INIT_TABLE_RESPONSE,
  invitationHistoryLoading: false,
  branchManagement: {
    f1BranchData: [],
    totalBranchesCount: 0,
    totalSpent: 0,
    vipLevel: 0,
    totalBranchSpent: 0,
    userId: "",
  },
  branchManagementLoading: false,
  branchManagementSearchKeyword: "",
  scrolledElement: "",
  wvpcToRubyRate: DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
  disableSwapRuby: false,
};

const slice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileProps(state, action: PayloadAction<IProfileStateForData>) {
      return { ...state, ...action.payload };
    },

    clearProfileProps() {
      return initialState;
    },

    updateSearchKeyword(state, action: PayloadAction<string>) {
      state.searchKeyword = action.payload;
    },

    updateSwapToRuby(
      state,
      action: PayloadAction<{ vpc?: number; ruby?: number }>,
    ) {
      state.swapToRuby = {
        ...state.swapToRuby,
        ...action.payload,
      };
    },
    resetSwapToRuby(state) {
      state.swapToRuby = {
        vpc: 0,
        ruby: 0,
      };
    },
    toggleComingSoonModal(
      state,
      action: PayloadAction<React.MouseEvent | undefined>,
    ) {
      if (action.payload) {
        action.payload.preventDefault();
      }
      state.isOpenComingSoonModal = !state.isOpenComingSoonModal;
    },
    updateUserData(
      state,
      action: PayloadAction<Partial<IProfileStateForData["userData"]>>,
    ) {
      state.userData = {
        ...state.userData,
        ...action.payload,
      };
    },
    updateUserCommissionData(
      state,
      action: PayloadAction<Partial<ICommissionData>>,
    ) {
      state.commissionData = {
        ...state.commissionData,
        ...action.payload,
      };
    },
  },
});

export const {
  setProfileProps,
  updateSearchKeyword,
  updateSwapToRuby,
  clearProfileProps,
  resetSwapToRuby,
  toggleComingSoonModal,
  updateUserData,
  updateUserCommissionData,
} = slice.actions;

export default slice.reducer;
