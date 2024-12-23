import HomeDesktopFlag from "@/components/pages/homes/HomeDesktopFlag";
import MainContentLayout from "@/components/layouts/MainContentLayout";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <MainContentLayout>{children}</MainContentLayout>;
};

export default Layout;
