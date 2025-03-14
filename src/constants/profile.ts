import { ACCEPTED_CURRENCY } from "@/types/profile";
import { STATUS_CODE } from "./message";

export const WVPC_EXCHANGE_RATE = 1;

export const LEVEL_UP_REQUIREMENTS_WITH_BENEFITS = [
  {
    id: "1",
    level: 1,
    label: "Tân binh",
    benefitDescription: "",
    totalMemberF1: 5,
    totalRubyInMainBranch: 0,
    totalRubyInOtherBranch: 0,
  },
  {
    id: "2",
    level: 2,
    label: "Tri phủ",
    benefitDescription: "Nhận 3% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 15000,
    totalRubyInOtherBranch: 5000,
  },
  {
    id: "3",
    level: 3,
    label: "Phủ doãn",
    benefitDescription: "Nhận 5% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 50000,
    totalRubyInOtherBranch: 10000,
  },
  {
    id: "4",
    level: 4,
    label: "Tri huyện",
    benefitDescription: "Nhận 7% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 150000,
    totalRubyInOtherBranch: 30000,
  },
  {
    id: "5",
    level: 5,
    label: "Tổng đốc",
    benefitDescription: "Nhận 10% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 1000000,
    totalRubyInOtherBranch: 100000,
  },
];

export const getStatusClass = (status: string) => {
  switch (status) {
    case STATUS_CODE.SUCCESS:
    case STATUS_CODE.EXECUTED:
    case STATUS_CODE.PURCHASED:
      return "text-green-600";
    case STATUS_CODE.FAILED:
    case STATUS_CODE.OPEN_FAILED:
    case STATUS_CODE.PURCHASE_FAILED:
      return "text-red-600";
    case STATUS_CODE.PENDING:
    case STATUS_CODE.SCHEDULED:
      return "text-[#082C66]";
    default:
      return "";
  }
};

export const commissionPercentageOptions = [
  { value: "8", label: "8%" },
  { value: "5", label: "5%" },
  { value: "3", label: "3%" },
  { value: "1", label: "1%" },
];

export const rewardTypeOptions = [
  { value: "rookie", label: "Thưởng tân binh" },
  { value: "leader", label: "Thưởng lãnh dạo" },
];

// Dữ liệu giả lập (mock data)
export const fakeData = {
  data: {
    rows: [
      {
        createdAt: "2024-05-06T06:54:59.843552",
        updatedAt: "2025-01-15T06:54:59.843580",
        deletedAt: null,
        id: 1,
        buyerId: "0x3a2b5c7f8e897sa8d78as93123dwq31",
        rewardUserId: "3312",
        amount: 572.5575825261009,
        commissionLevel: 2,
        commissionPercentage: 5,
        refCode: "REF3512",
        type: "rookie",
        currency: ACCEPTED_CURRENCY.RUBY,
        status: STATUS_CODE.PENDING,
        metadata: {
          source: "promo",
        },
      },
      {
        createdAt: "2024-10-23T06:54:59.843605",
        updatedAt: "2024-04-04T06:54:59.843612",
        deletedAt: null,
        id: 2,
        buyerId: "0x3a2b5c7f8e897sa8d78as93123dwq31",
        rewardUserId: "9467",
        amount: 526.0985275561331,
        commissionLevel: 3,
        commissionPercentage: 8,
        refCode: "REF4549",
        type: "rookie",
        currency: ACCEPTED_CURRENCY.RUBY,
        status: STATUS_CODE.PENDING,
        metadata: {
          source: "affiliate",
        },
      },
      {
        createdAt: "2025-02-18T06:54:59.843626",
        updatedAt: "2025-01-16T06:54:59.843629",
        deletedAt: null,
        id: 3,
        buyerId: "0x3a2b5c7f8e897sa8d78as93123dwq31",
        rewardUserId: "8765",
        amount: 427.9735803873412,
        commissionLevel: 2,
        commissionPercentage: 5,
        refCode: "REF1393",
        type: "leader",
        currency: ACCEPTED_CURRENCY.RUBY,
        status: STATUS_CODE.PENDING,
        metadata: {
          source: "affiliate",
        },
      },
      {
        createdAt: "2024-03-29T06:54:59.843653",
        updatedAt: "2024-07-06T06:54:59.843657",
        deletedAt: "2024-09-13T06:54:59.843660",
        id: 4,
        buyerId: "0x3a2b5c7f8e897sa8d78as93123dwq31",
        rewardUserId: "1038",
        amount: 817.7025806866193,
        commissionLevel: 2,
        commissionPercentage: 3,
        refCode: "REF2883",
        type: "rookie",
        currency: ACCEPTED_CURRENCY.RUBY,
        status: STATUS_CODE.PENDING,
        metadata: {
          source: "organic",
        },
      },
      {
        createdAt: "2025-02-20T06:54:59.843671",
        updatedAt: "2024-12-12T06:54:59.843674",
        deletedAt: null,
        id: 5,
        buyerId: "0x3a2b5c7f8e897sa8d78as93123dwq31",
        rewardUserId: "9421",
        amount: 147.2456685673595,
        commissionLevel: 2,
        commissionPercentage: 3,
        refCode: "REF4057",
        type: "leader",
        currency: ACCEPTED_CURRENCY.RUBY,
        status: STATUS_CODE.PENDING,
        metadata: {
          source: "affiliate",
        },
      },
    ],
    total: 5,
    limit: 10,
    offset: 0,
  },
  success: true,
};
