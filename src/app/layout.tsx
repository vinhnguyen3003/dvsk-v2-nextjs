import type { Metadata } from "next";
import { ReCaptchaProvider } from "next-recaptcha-v3";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ebGaramond } from "@/constants/fonts";
import ReduxProvider from "@/providers/ReduxProvider";
import "../styles/index.scss";
import ChooseWalletModal from "@/components/commons/ConnectWallets/ChooseWalletModal";
import WagmiProviders from "@/providers/WagmiProviders";
import WalletToolsModal from "@/components/commons/ConnectWallets/WalletToolsModal";
import { Toaster } from "@/components/ui/Toaster";
import HandleAuthLayout from "@/components/layouts/HandleAuthLayout";
import Couplet from "@/components/commons/Couplet";
import ReconnectHandler from "@/components/commons/ConnectWallets/ReConnectHandler";

export const metadata: Metadata = {
  title: "Đại việt sử ký",
  description:
    "Chiến đấu với các anh hùng và danh tướng - Đội quân của bạn sẽ đứng bên cạnh các anh hùng và danh tướng nổi tiếng trong lịch sử chiến tranh.",
  openGraph: {
    title: "Đại Việt sử ký",
    description:
      "Chiến đấu với các anh hùng và danh tướng - Đội quân của bạn sẽ đứng bên cạnh các anh hùng và danh tướng nổi tiếng trong lịch sử chiến tranh.",
    url: `${GET_STATIC_IMAGE_URL}`,
    images: [
      {
        url: `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`,
        width: 800,
        height: 600,
        alt: "Logo Đại việt sử ký",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ebGaramond.className} bg-black`}>
        <ReCaptchaProvider
          reCaptchaKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY}
          useEnterprise={process.env.NEXT_PUBLIC_CAPTCHA_ENTERPRISE === "true"}
        >
          <WagmiProviders>
            <ReduxProvider>
              <Couplet />
              <div className="mx-auto min-[1920px]:max-w-[1920px]">
                {children}
              </div>
              <ReconnectHandler />
              <ChooseWalletModal />
              <Toaster />
              <WalletToolsModal />
              <HandleAuthLayout />
            </ReduxProvider>
          </WagmiProviders>
        </ReCaptchaProvider>
      </body>
    </html>
  );
}
