import type { HardhatUserConfig } from "hardhat/config";

import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { configVariable } from "hardhat/config";

const config: HardhatUserConfig = {
  plugins: [hardhatToolboxViemPlugin],
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: "https://sepolia.infura.io/v3/a2c5ad253ab644ee9f1c318d675bedc8",
      accounts: ["a1998c7b0468e0578002c03424532e62057f3b94b89a0cca0aa05f2d940f82df"],
    },
    rinkeby: {
      type: "http",
      url: "https://sepolia.infura.io/v3/a2c5ad253ab644ee9f1c318d675bedc8", //Infura url with projectId
      accounts: ["a1998c7b0468e0578002c03424532e62057f3b94b89a0cca0aa05f2d940f82df"] // add the account that will deploy the contract (private key)
    },
  },
};

export default config;
