require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 1337
    },
    hardhat: {
      chainId: 1337,
      allowUnlimitedContractSize: true
    },
    sepolia: {
      url: 
        process.env.ALCHEMY_SEPOLIA_URL ||
        (process.env.ALCHEMY_API_KEY && process.env.ALCHEMY_API_KEY.trim() 
          ? `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}` 
          : null) ||
        process.env.INFURA_SEPOLIA_URL ||
        (process.env.INFURA_PROJECT_ID && process.env.INFURA_PROJECT_ID.trim()
          ? `https://sepolia.infura.io/v3/${process.env.INFURA_PROJECT_ID}`
          : null) ||
        "https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY",
      accounts: process.env.PRIVATE_KEY && process.env.PRIVATE_KEY.length > 20 ? [process.env.PRIVATE_KEY] : []
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
