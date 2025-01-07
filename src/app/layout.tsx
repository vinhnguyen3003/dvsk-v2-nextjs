import type { Metadata } from "next";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ebGaramond } from "@/constants/fonts";
import ReduxProvider from "@/providers/ReduxProvider";
import "../styles/index.scss";
import { Toaster } from "@/components/ui/Toaster";

export const metadata: Metadata = {
  title: "Đại việt sử ký",
  description:
    "Chiến đấu với các anh hùng và danh tướng - Đội quân của bạn sẽ đứng bên cạnh các anh hùng và danh tướng nổi tiếng trong lịch sử chiến tranh.",
  openGraph: {
    title: "Đại Việt sử ký",
    description:
      "Chiến đấu với các anh hùng và danh tướng - Đội quân của bạn sẽ đứng bên cạnh các anh hùng và danh tướng nổi tiếng trong lịch sử chiến tranh.",
    url: `${GET_STATIC_IMAGE_URL}`,
    // siteName: "Next.js",
    images: [
      {
        url: `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`, // Must be an absolute URL
        width: 800,
        height: 600,
        alt: "Logo Đại việt sử ký",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ebGaramond.className} bg-black`}>
        <ReduxProvider>
          <Toaster />
          <div className="mx-auto min-[1920px]:max-w-[1920px]">{children}</div>
        </ReduxProvider>
      </body>
    </html>
  );
}
