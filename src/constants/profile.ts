import { COMMISSION_REWARD_TYPE } from "@/types/profile";
import { STATUS_CODE } from "./message";

export const WVPC_EXCHANGE_RATE = 1;

export const LEVEL_UP_REQUIREMENTS_WITH_BENEFITS = [
  {
    id: "1",
    level: 1,
    label: "Tân Binh",
    benefitDescription: "",
    totalMemberF1: 5,
    totalRubyInMainBranch: 0,
    totalRubyInOtherBranch: 0,
  },
  {
    id: "2",
    level: 2,
    label: "Tri Phủ",
    benefitDescription: "Nhận 3% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 15000,
    totalRubyInOtherBranch: 5000,
  },
  {
    id: "3",
    level: 3,
    label: "Phủ Doãn",
    benefitDescription: "Nhận 5% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 50000,
    totalRubyInOtherBranch: 10000,
  },
  {
    id: "4",
    level: 4,
    label: "Tri Huyện",
    benefitDescription: "Nhận 7% tiền mua từ các thành viên Fn",
    totalMemberF1: 5,
    totalRubyInMainBranch: 150000,
    totalRubyInOtherBranch: 30000,
  },
  {
    id: "5",
    level: 5,
    label: "Tổng Đốc",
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
    case STATUS_CODE.NOT_OPENED:
      return "text-[#6B7F82]";
    default:
      return "";
  }
};

export const rewardTypeOptions = [
  { value: COMMISSION_REWARD_TYPE.ROOKIE, label: "Thưởng tân binh" },
  { value: COMMISSION_REWARD_TYPE.LEADER, label: "Thưởng chiêu binh" },
];

export const RUBY_CONVERSION_SECTION_ID = "ruby-conversion";
