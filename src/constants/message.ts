export const ERROR_CODE = {
  USER_NOT_FOUND: "user_not_found",
  INVALID_SIGNATURE: "invalid_signature",
  CIRCLE_REFERRAL_NOT_ALLOWED: "circle_referral_not_allowed",
  USER_LOCKED: "user_locked",
  OTHER_BOX_LOCKED: "other_box_locked",
  MAX_GIFTBOX_CAPACITY_REACHED: "max_giftbox_capacity_reached",
  GIFTBOX_NOT_AVAILABLE: "giftbox_not_available",
  TX_HASH_USED: "tx_hash_used",
  NOT_GIFTBOX_OWNER: "not_giftbox_owner",
  ALREADY_BOUGHT: "already_bought",
  TRY_AGAIN: "try_again",
  INSUFFICIENT_FUNDS: "insufficient_funds",
};

export const ERROR_MESSAGE = {
  [ERROR_CODE.USER_NOT_FOUND]: "Không tìm thấy người dùng",
  [ERROR_CODE.INVALID_SIGNATURE]: "Chữ kí không hợp lệ",
  [ERROR_CODE.CIRCLE_REFERRAL_NOT_ALLOWED]: "Mã giới thiệu không hợp lệ",
  [ERROR_CODE.USER_LOCKED]: "Bạn đã bị khóa giao dịch",
  [ERROR_CODE.OTHER_BOX_LOCKED]: "Bạn đang khóa hộp quà khác",
  [ERROR_CODE.MAX_GIFTBOX_CAPACITY_REACHED]: "Bạn đã mua tối đa hộp quà",
  [ERROR_CODE.GIFTBOX_NOT_AVAILABLE]: "Hộp quà không khả dụng",
  [ERROR_CODE.TX_HASH_USED]: "Mã giao dịch đã được sử dụng",
  [ERROR_CODE.NOT_GIFTBOX_OWNER]: "Bạn chưa chọn hộp quà này",
  [ERROR_CODE.ALREADY_BOUGHT]: "Hộp quà đã được mua",
  [ERROR_CODE.TRY_AGAIN]: "Có lỗi xảy ra, vui lòng thử lại",
  [ERROR_CODE.INSUFFICIENT_FUNDS]: "Số dư không đủ",
};

export const WEB3_ERROR_PATTERN = {
  USER_REJECTED_THE_REQUEST: "User rejected the request",
  PROVIDER_NOT_FOUND: "Provider not found",
  NOT_INSTALL: "not installed",
};
