import MainLogo from "../brands/MainLogo";
import LandingPageHeaderNavbar from "./desktops/landing-page-navbars/LandingPageHeaderNavbar";
import LandingPageSidebarMenu from "./mobiles/landing-page-sidebar-menus/LandingPageSidebarMenu";
import LandingPageConnectWalletBtn from "./tools/LandingPageConnectWalletBtn";

const LandingPageHeader = () => {
  return (
    <div className="relative z-50 mt-0 h-16 w-full bg-[#88BEFA] md:h-20">
      <div className="container relative z-[99] flex h-full justify-between gap-4 px-4 md:px-6 lg:px-0 xl:px-6">
        <div className="h-14 max-w-14 md:h-full">
          <MainLogo />
        </div>
        <LandingPageHeaderNavbar />
        <div className="flex items-center gap-4">
          <LandingPageConnectWalletBtn />
          <LandingPageSidebarMenu />
        </div>
      </div>
    </div>
  );
};

export default LandingPageHeader;
