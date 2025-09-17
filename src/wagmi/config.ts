import { http, createConfig } from "wagmi";
import { bsc, bscTestnet } from "wagmi/chains";
import { defineChain } from "viem";
import { injected, walletConnect } from "wagmi/connectors";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { E_NETWORK_ID } from "@/constants/web3";

const projectId = process.env.NEXT_PUBLIC_WAllETCONNECT_PROJECT_ID || "";

const vnc = defineChain({
  id: E_NETWORK_ID.VINACHAIN,
  name: "Vinachain",
  nativeCurrency: {
    decimals: 18,
    name: "VPC",
    symbol: "VPC",
  },
  rpcUrls: {
    default: { http: ["https://beta-rpc.vncscan.io"] },
  },
  blockExplorers: {
    default: {
      name: "VncScan",
      url: "https://beta0.vncscan.io",
    },
  },
});

export const config = createConfig({
  chains: [bsc, bscTestnet, vnc],
  connectors: [
    injected(),
    walletConnect({
      projectId,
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
    [bsc.id]: http("https://bsc-dataseed1.binance.org/"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.bnbchain.org:8545"),
    [vnc.id]: http("https://beta-rpc.vncscan.io/"),
  },
});
