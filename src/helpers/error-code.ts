import { responseAuthError } from "@/constants/auth";

export const handleShowMessage = (errorCode: string) => {
  const findErrorCode = responseAuthError.find(
    (item) => item.errorCode === errorCode,
  );

  if (!findErrorCode) return "Đã xảy ra lỗi, xin vui lòng thử lại!";

  return findErrorCode.message;
};
