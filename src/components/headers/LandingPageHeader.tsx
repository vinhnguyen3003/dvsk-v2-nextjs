"use client";
import { useEffect } from "react";
import MainLogo from "../brands/MainLogo";
import LandingPageHeaderNavbar from "./desktops/landing-page-navbars/LandingPageHeaderNavbar";
import LandingPageSidebarMenu from "./mobiles/landing-page-sidebar-menus/LandingPageSidebarMenu";
import LoginBtn from "./tools/LoginBtn";
import { isProduction } from "@/constants/commons";
import { getMyReferralInfo } from "@/apis/marketPlace.api";
import { IMyReferralInfoItem } from "@/types/marketPlace";
import { useLinkWalletForLoggedInUser } from "@/hooks/useLinkWalletForLoggedInUser";
import { useAppSelector } from "@/hooks/store";
import { useAccount } from "wagmi";
import { useReCaptcha } from "next-recaptcha-v3";
import { useBoundActions } from "@/hooks/useBoundActions";
import { Address } from "viem";
import LandingPageProfileBtn from "./tools/LandingPageProfileBtn";

const LandingPageHeader = () => {
  const { setMarketPlaceProps, setAuthenticationProps, setProfile } =
    useBoundActions();

  const { executeRecaptcha, loaded } = useReCaptcha();

  const { address } = useAccount();

  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);

  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const profile = useAppSelector((state) => state.authentication.profile);

  const isFetchingAuthInfo = useAppSelector(
    (state) => state.authentication.isFetchingAuthInfo,
  );

  const { handleLinkWalletForLoggedInUser } = useLinkWalletForLoggedInUser();

  const handleUpdateProfileData = (data: IMyReferralInfoItem) => {
    if (!data.email) return;

    setAuthenticationProps({ isLoggedIn: true });

    setProfile({
      ...data,
    });
  };

  const handleGetMyReferralInfo = async () => {
    try {
      if (!profile.userId && profile.email) {
        await handleLinkWalletForLoggedInUser(address as string);
      }
      const token = await executeRecaptcha("get_my_ref_info");
      const data = await getMyReferralInfo(address as Address, token);
      if (data.success) {
        setMarketPlaceProps({
          myReferralInfo: data.data,
        });

        handleUpdateProfileData(data.data);
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const renderHeaderButtons = () => {
    if (isFetchingAuthInfo) return null;

    if (isLoggedIn) return <LandingPageProfileBtn />;

    return <LoginBtn className="bg-[#082C66] text-[#F4F4ED] !shadow-none" />;
  };

  useEffect(() => {
    if (!address || !isConnectedWallet || !loaded) return;

    handleGetMyReferralInfo();
  }, [address, loaded, isConnectedWallet]);

  return (
    <div className="relative z-50 mt-0 h-16 w-full bg-[#88BEFA] md:h-20">
      <div className="container relative z-[99] flex h-full justify-between gap-4 px-4 md:px-6 lg:px-0 xl:px-6">
        <div className="h-14 max-w-14 md:h-full">
          <MainLogo />
        </div>
        <LandingPageHeaderNavbar />
        <div className="flex items-center gap-4">
          {renderHeaderButtons()}
          <LandingPageSidebarMenu />
        </div>
      </div>
    </div>
  );
};

export default LandingPageHeader;
