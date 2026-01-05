"use client";

import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { toast } from "./useToast";

import type { ToastActionElement } from "@/components/ui/Toast";
interface ToastMessageProps {
  title?: string;
  description?: string;
  action?: ToastActionElement;
  isHideCloseToast?: boolean;
  errorCode?: string;
}

const useShowToastMessage = () => {
  const showErrorMessage = (
    { errorCode, ...toastProps }: ToastMessageProps = {},
    status: "error" | "success" | "info" | "message" | "warning" = "error",
  ) => {
    return toast({
      description:
        ERROR_MESSAGE[errorCode ? errorCode : ERROR_CODE.SOMETHING_WENT_WRONG],
      ...toastProps,
      status,
    });
  };

  const showSuccessMessage = (
    toastProps: ToastMessageProps = {},
    status: "success" | "error" | "info" | "message" | "warning" = "success",
  ) => {
    return toast({
      ...toastProps,
      status,
    });
  };

  const showLoadingMessage = (
    toastProps: ToastMessageProps = {},
    status: "info" | "success" | "error" | "message" | "warning" = "info",
  ) => {
    return toast({
      ...toastProps,
      status,
    });
  };

  const showWarningMessage = (
    toastProps: ToastMessageProps = {},
    status: "warning" | "success" | "error" | "info" | "message" = "warning",
  ) => {
    return toast({
      ...toastProps,
      status,
    });
  };

  return {
    showErrorMessage,
    showSuccessMessage,
    showLoadingMessage,
    showWarningMessage,
  };
};

export default useShowToastMessage;
