require('dotenv').config();
require('@nomiclabs/hardhat-ethers');
require('@nomicfoundation/hardhat-chai-matchers');
require('@nomicfoundation/hardhat-verify');
require('hardhat-gas-reporter');
require('solidity-coverage');
require('@nomiclabs/hardhat-solhint');
require('hardhat-contract-sizer');

// Goerli and Mumbai testnets were shut down; Sepolia and Amoy replace them.
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL
const AMOY_RPC_URL = process.env.AMOY_RPC_URL
const POLYGON_MAINNET_RPC_URL = process.env.POLYGON_MAINNET_RPC_URL 
const PRIVATE_KEY = process.env.PRIVATE_KEY
// Without a key in .env, live networks get no accounts (local compile/test still work).
const accounts = PRIVATE_KEY ? [PRIVATE_KEY] : []

const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY 
const POLYGONSCAN_API_KEY = process.env.POLYGONSCAN_API_KEY 
const REPORT_GAS = process.env.REPORT_GAS || false


module.exports = {
  defaultNetwork: "hardhat",
  networks: {
    hardhat: {
      chainId: 1337,
    },
    localhost: {
      chainId: 1337,
    },
    sepolia: {
        url: SEPOLIA_RPC_URL || "",
        accounts,
        saveDeployments: true,
        chainId: 11155111,
    },
    polygon: {
        url: POLYGON_MAINNET_RPC_URL || "",
        accounts,
        saveDeployments: true,
        chainId: 137,
    },
    amoy: {
        url: AMOY_RPC_URL || "",
        accounts,
        saveDeployments: true,
        chainId: 80002,
    },
  },
  etherscan: {
    // npx hardhat verify --network <NETWORK> <CONTRACT_ADDRESS> <CONSTRUCTOR_PARAMETERS>
    apiKey: {
        sepolia: ETHERSCAN_API_KEY,
        polygon: POLYGONSCAN_API_KEY,
        polygonAmoy: POLYGONSCAN_API_KEY,
    },
  },
  gasReporter: {
    enabled: REPORT_GAS,
    currency: "USD",
    outputFile: "gas-report.txt",
    noColors: true,
    // coinmarketcap: process.env.COINMARKETCAP_API_KEY,
  },
  contractSizer: {
    runOnCompile: false,
    only: ["SaigonMarket"],
  },
  solidity: {
    compilers: [
      {
          version: "0.8.12",
      },
      {
          version: "0.4.24",
      },
  ],
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
    },
  },
  mocha: {
    timeout: 200000, // 200 seconds max for running tests
  },
}


