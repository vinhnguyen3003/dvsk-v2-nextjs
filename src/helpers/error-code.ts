import { responseError } from "@/constants/auth";

export const handleShowMessage = (errorCode: string) => {
  const findErrorCode = responseError.find(
    (item) => item.errorCode === errorCode,
  );

  if (!findErrorCode) return "Đã xảy ra lỗi, xin vui lòng thử lại!";

  return findErrorCode.message;
};
