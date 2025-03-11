import { createConfig, http } from "wagmi";
import { bsc, bscTestnet } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

const projectId = process.env.NEXT_PUBLIC_WAllETCONNECT_PROJECT_ID || "";

export const config = createConfig({
  chains: [bsc, bscTestnet],
  connectors: [injected(), walletConnect({ projectId })],
  ssr: true,
  transports: {
    [bsc.id]: http("https://bsc-dataseed1.binance.org/"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.bnbchain.org:8545"),
  },
});
