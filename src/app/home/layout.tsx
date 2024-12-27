import React from "react";
import MainContentLayout from "@/components/layouts/MainContentLayout";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <MainContentLayout>{children}</MainContentLayout>;
};

export default Layout;
