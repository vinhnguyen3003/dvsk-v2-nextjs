"use client";

import { useRouter } from "next/navigation";

import { cn } from "@/utils";
import { Button } from "@/components/ui/Button";

export const HeaderAuth = () => {
  const router = useRouter();

  return (
    <div className={cn("mb-10 w-full", "sm:mb-6")}>
      <div className="relative flex items-center">
        <div className="flex flex-1 items-center">
          <div
            className={cn(
              "hidden items-center gap-2",
              "cursor-pointer lg:flex",
            )}
          >
            {/* <ImageWithFallback
              src="images/logo/logo_light-mode_brick-immo-name.png"
              fallbackSrc=""
              alt="Logo"
              width={160}
              height={40}
            /> */}
          </div>

          <div className="flex lg:hidden">
            <Button
              onClick={() => router.back()}
              className={cn(
                "flex gap-2 text-base text-black shadow-none",
                "hover:bg-primary-100 bg-inherit transition-all duration-200",
              )}
              // prefixIcon={<ArrowLeft className="h-3.5 w-5" />}
            >
              Go back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
