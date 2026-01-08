import { ErrorType } from "@/types/common";

export const ACCESS_TOKEN = "jwt";
export const TEMP_ACCESS_TOKEN = "temp_jwt";
export const USER_WALLET_KEY = "user_wallet";
export const USER_SIGNATURE_KEY = "user_signature";
export const X_USER_WALLET_HEADER_KEY = "X-User-Wallet";
export const X_USER_SIGNATURE_HEADER_KEY = "X-Trace-Signature";

export const VERIFICATION_TOKEN_KEY = "token";

export const responseError: ErrorType[] = [
  //change password
  {
    errorCode: "PASSWORD_SAME_AS_OLD".toLowerCase(),
    message: "Mật khẩu mới phải khác với mật khẩu cũ",
  },
  {
    errorCode: "OLD_PASSWORD_INCORRECT".toLowerCase(),
    message: "Mật khẩu cũ không đúng. Vui lòng kiểm tra lại!",
  },

  //Login
  {
    errorCode: "NOT_FOUND".toLowerCase(),
    message: "Người dùng không tồn tại",
  },
  {
    errorCode: "ACCOUNT_SUSPENDED".toLowerCase(),
    message: "Tài khoản đã bị cấm",
  },
  {
    errorCode: "USER_NOT_VERIFIED".toLowerCase(),
    message: "Tài khoản chưa được xác thực!",
  },
  {
    errorCode: "PASSWORD_OR_USERNAME_INCORRECT".toLowerCase(),
    message: "Email hoặc password không chính xác",
  },

  //register
  {
    errorCode: "USER_ALREADY_EXISTED".toLowerCase(),
    message: "Người dùng đã tồn tại!",
  },

  {
    errorCode: "DUPLICATED_EMAIL".toLowerCase(),
    message: "Email đã tồn tại!",
  },

  {
    errorCode: "DUPLICATED_USERNAME".toLowerCase(),
    message: "Username đã tồn tại!",
  },

  {
    errorCode: "MAX_CONCURRENCY_EXCEEDED".toLowerCase(),
    message: "Bạn đã thao tác quá nhiều. Vui lòng thử lại sau",
  },

  {
    errorCode: "TOO_MANY_REQUESTS".toLowerCase(),
    message: "Bạn đã thao tác quá nhiều. Vui lòng thử lại sau",
  },

  // account status
  {
    errorCode: "ACCOUNT_DEACTIVATED".toLowerCase(),
    message: "Tài khoản đã bị vô hiệu hóa",
  },

  {
    errorCode: "USER_ALREADY_VERIFIED".toLowerCase(),
    message: "Tài khoản đã được xác minh!",
  },

  {
    errorCode: "USER_ALREADY_LINKED_WALLET_ADDRESS".toLowerCase(),
    message: "Tài khoản đã tồn tại địa chỉ ví",
  },

  {
    errorCode: "REFERRER_NOT_FOUND".toLowerCase(),
    message: "Mã giới thiệu không tìm thấy",
  },
];
