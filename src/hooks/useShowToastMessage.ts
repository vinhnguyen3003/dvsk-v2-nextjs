"use client";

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
      title: "error",
      description: errorCode ? errorCode : "something_went_wrong",
      ...toastProps,
      status,
    });
  };

  const showSuccessMessage = (
    toastProps: ToastMessageProps = {},
    status: "success" | "error" | "info" | "message" | "warning" = "success",
  ) => {
    return toast({
      title: "success",
      ...toastProps,
      status,
    });
  };

  const showLoadingMessage = (
    toastProps: ToastMessageProps = {},
    status: "info" | "success" | "error" | "message" | "warning" = "info",
  ) => {
    return toast({
      title: "loading",
      ...toastProps,
      status,
    });
  };

  const showWarningMessage = (
    toastProps: ToastMessageProps = {},
    status: "warning" | "success" | "error" | "info" | "message" = "warning",
  ) => {
    return toast({
      title: "warning",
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
