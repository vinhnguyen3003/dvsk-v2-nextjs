import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { createConfig, http } from "wagmi";
import { bsc, bscTestnet, mainnet } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

const projectId = process.env.NEXT_PUBLIC_WAllETCONNECT_PROJECT_ID || "";

export const config = createConfig({
  chains: [bsc, bscTestnet, mainnet],
  connectors: [
    injected(),
    walletConnect({
      projectId,
      disableProviderPing: false,
      metadata: {
        name: "Đại Việt Sử Ký",
        description:
          "Chiến đấu với các anh hùng và danh tướng - Đội quân của bạn sẽ đứng bên cạnh các anh hùng và danh tướng nổi tiếng trong lịch sử chiến tranh.",
        url: "https://daivietsuky.com",
        icons: [`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`],
      },
    }),
  ],
  ssr: true,
  transports: {
    [mainnet.id]: http(""),
    [bsc.id]: http("https://bsc-dataseed1.binance.org/"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.bnbchain.org:8545"),
  },
});
