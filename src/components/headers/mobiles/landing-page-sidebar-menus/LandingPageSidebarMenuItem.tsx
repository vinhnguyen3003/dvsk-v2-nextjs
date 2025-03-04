import React from "react";
import { useRouter } from "next/navigation";
import { useBoundActions } from "@/hooks/useBoundActions";

const LandingPageSidebarMenuItem = ({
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

  const handleCloseDrawer = () => {
    setHeaderProps({ isOpenSidebarMenu: false });
  };

  const handleRedirect = () => {
    handleCloseDrawer();
    router.push(data.link);
  };

  return (
    <li
      className="cursor-pointer gap-2 whitespace-nowrap py-2 text-4xl font-bold text-black transition-all hover:text-[#D39400]"
      onClick={handleRedirect}
    >
      {data.label}
    </li>
  );
};

export default LandingPageSidebarMenuItem;
