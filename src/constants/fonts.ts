import localFont from "next/font/local";
import { EB_Garamond } from "next/font/google";

export const ebGaramond = EB_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const utmSpring = localFont({
  src: [
    {
      path: "../../public/assets/fonts/utm/UTM_Spring.ttf",
      weight: "400",
      style: "normal",
    },
  ],
});

export const utmThuPhapThienAn = localFont({
  src: [
    {
      path: "../../public/assets/fonts/utm/UTM_Thu_Phap_Thien_An.ttf",
      weight: "400",
      style: "normal",
    },
  ],
});
