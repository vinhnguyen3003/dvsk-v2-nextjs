"use client";

import { MousePointer2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

import { cn } from "@/utils";

interface Props {
  urlBackground: string;
  layoutTitle: string;
  renderLayoutForm?: ReactNode;
}

export const LayoutAuth = (props: Props) => {
  const router = useRouter();
  const { urlBackground, layoutTitle, renderLayoutForm } = props;

  return (
    <div
      className={cn(
        "hidden min-h-screen flex-col items-center justify-center",
        "lg:flex lg:flex-row",
      )}
      style={{
        backgroundImage: urlBackground,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className={cn("absolute inset-0", "bg-black/60")} />

      <div className={cn("relative z-10 flex w-full max-w-7xl gap-12 px-8")}>
        <div className={cn("flex flex-1 flex-col justify-between")}>
          <div
            className={cn(
              "flex items-center gap-2 text-sm font-medium text-white",
              "cursor-pointer",
            )}
            onClick={() => router.push("/home")}
          >
            <MousePointer2 className="h-7 w-7 rotate-[-45deg] fill-[#D5C17E] text-[#D5C17E] lg:h-9" />
            <span className="text-md font-semibold">Trở lại</span>
          </div>

          <h1
            className={cn(
              "line max-w-2xl text-3xl font-bold text-neutral-100",
              "lg:text-8xl",
            )}
          >
            {layoutTitle}
          </h1>
        </div>

        {renderLayoutForm}
      </div>
    </div>
  );
};
