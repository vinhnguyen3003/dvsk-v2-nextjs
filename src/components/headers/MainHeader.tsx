"use client";

import { useEffect, useState } from "react";

import { GET_STATIC_IMAGE_URL, isProduction } from "@/constants/commons";
import MainLogo from "../brands/MainLogo";
import DesktopHeaderNavbar from "./desktops/navbars/DesktopHeaderNavbar";
import MobileSidebarMenu from "./mobiles/sidebar-menus/MobileSidebarMenu";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import ProfileBtn from "./tools/ProfileBtn";
import { getMyReferralInfo } from "@/apis/marketPlace.api";
import { useAccount } from "wagmi";
import { useBoundActions } from "@/hooks/useBoundActions";
import { Address } from "viem";
import { useReCaptcha } from "next-recaptcha-v3";
import { IMyReferralInfoItem } from "@/types/marketPlace";
import { useLinkWalletForLoggedInUser } from "@/hooks/useLinkWalletForLoggedInUser";
import LoginBtn from "./tools/LoginBtn";

const MainHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const { setMarketPlaceProps, setAuthenticationProps, setProfile } =
    useBoundActions();

  const { executeRecaptcha, loaded } = useReCaptcha();

  const { address } = useAccount();

  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);
  const isFetchingAuthInfo = useAppSelector(
    (state) => state.authentication.isFetchingAuthInfo,
  );

  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const profile = useAppSelector((state) => state.authentication.profile);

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

  useEffect(() => {
    if (!address || !isConnectedWallet || !loaded) return;

    handleGetMyReferralInfo();
  }, [address, loaded, isConnectedWallet]);

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  const renderHeaderButtons = () => {
    if (isFetchingAuthInfo) return null;

    if (isLoggedIn) return <ProfileBtn />;

    return <LoginBtn />;
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/header-bg.png)`,
      }}
      className={cn(
        "fixed top-0 z-50 h-16 w-full bg-cover bg-center transition-all duration-300 2xl:max-w-[1920px]",
        isScrolled ? "shadow-md md:h-14" : "md:h-20",
      )}
    >
      <div className="relative z-[99] flex h-full justify-between gap-4 px-4 lg:container md:px-6 lg:px-0 xl:px-6">
        <div className="flex h-14 md:h-full">
          <MainLogo />
        </div>
        <DesktopHeaderNavbar />
        <div className="flex items-center justify-end gap-4 lg:min-w-[200px]">
          {renderHeaderButtons()}
          <MobileSidebarMenu />
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
