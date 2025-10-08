"use client";

import {
  AlertTriangle,
  CircleCheck,
  CircleX,
  Info,
  MessageSquare,
} from "lucide-react";

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/Toast";
import { cn } from "@/utils";
import { GET_STATIC_IMAGE_URL, TOAST_STATUS } from "@/constants/commons";
import { useToast } from "@/hooks/useToast";

const TOAST_DURATION = 3000;

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider swipeDirection="left" duration={TOAST_DURATION}>
      {toasts.map(
        ({
          id,
          title,
          description,
          action,
          status,
          isHideCloseToast,
          ...props
        }) => {
          const iconMap = {
            success: (
              <CircleCheck width={28} height={28} className="text-greenBase" />
            ),
            error: <CircleX width={28} height={28} className="text-redBase" />,
            info: <Info width={28} height={28} className="text-blueBase" />,
            message: (
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#232527]">
                <MessageSquare
                  width={20}
                  height={20}
                  className="text-whiteBase"
                />
              </div>
            ),
            warning: (
              <AlertTriangle
                width={28}
                height={28}
                className="text-yellowBase"
              />
            ),
          };
          const icon = iconMap[status ?? "info"];

          return (
            <Toast
              style={{
                backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/header-bg.png)`,
              }}
              key={id}
              {...props}
            >
              <div className="grid gap-1">
                {title && <ToastTitle>{title}</ToastTitle>}
                {description && (
                  <ToastDescription>
                    <div
                      className={cn(
                        status === TOAST_STATUS.MESSAGE ? "gap-6" : "gap-2",
                        "flex w-full items-center",
                      )}
                    >
                      <div className="w-7">{icon}</div>
                      <p className="mr-1 w-full text-base font-semibold">
                        {description}
                      </p>
                    </div>
                  </ToastDescription>
                )}
              </div>
              {action}
              {!isHideCloseToast && (
                <ToastClose className="text-whiteBase/50 opacity-100 hover:text-whiteBase dark:text-blackBase/50 dark:hover:text-blackBase" />
              )}
            </Toast>
          );
        },
      )}
      <ToastViewport />
    </ToastProvider>
  );
}
