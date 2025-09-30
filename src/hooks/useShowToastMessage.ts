"use client";

import { toast, type ToasterToast } from "./useToast";

interface ToastMessageProps extends Partial<ToasterToast> {
  errorCode?: string;
}

const useShowToastMessage = () => {
  const showErrorMessage = ({
    errorCode,
    status = "error",
    ...toastProps
  }: ToastMessageProps = {}) => {
    return toast({
      title: "error",
      description: errorCode ? errorCode : "something_went_wrong",
      status,
      ...toastProps,
    });
  };

  const showSuccessMessage = ({
    status = "success",
    ...toastProps
  }: ToastMessageProps = {}) => {
    return toast({
      title: "success",
      status,
      ...toastProps,
    });
  };

  const showLoadingMessage = ({
    status = "info",
    ...toastProps
  }: ToastMessageProps = {}) => {
    return toast({
      title: "loading",
      status,
      ...toastProps,
    });
  };

  const showWarningMessage = ({
    status = "warning",
    ...toastProps
  }: ToastMessageProps = {}) => {
    return toast({
      title: "warning",
      status,
      ...toastProps,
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
