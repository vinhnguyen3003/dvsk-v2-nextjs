"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import { checkExceptionMenuPathname } from "@/utils/url";

const MobileSidebarMenuItem = ({
  data,
}: {
  data: {
    name: string;
    label: string;
    link: string;
  };
}) => {
  const { setHeaderProps } = useBoundActions();
  const router = useRouter();
  const pathname = usePathname();

  const isActive =
    pathname?.startsWith(data.link) ||
    checkExceptionMenuPathname(pathname, data.link);

  const handleCloseDrawer = () => {
    setHeaderProps({ isOpenSidebarMenu: false });
  };

  const handleRedirect = () => {
    if (isActive) return;
    handleCloseDrawer();
    router.push(data.link);
  };

  return (
    <li
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 whitespace-nowrap py-2 text-xl font-medium text-whiteBase",
        isActive
          ? "bg-gradient-to-r from-[#F4F4ED] to-[#E5BA54] bg-clip-text text-3xl font-bold text-transparent"
          : "transition-all hover:text-[#D39400]",
      )}
      onClick={handleRedirect}
    >
      {isActive && (
        <MousePointer2 className="h-6 w-6 rotate-[130deg] fill-[#DED38B] text-[#DED38B]" />
      )}
      {data.label}
    </li>
  );
};

export default MobileSidebarMenuItem;
