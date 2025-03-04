import React from "react";
import LandingPageHeader from "../headers/LandingPageHeader";
import MainFooter from "../footers/MainFooter";

const LandingPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <LandingPageHeader />
      {children}
      <MainFooter />
    </>
  );
};

export default LandingPageLayout;
