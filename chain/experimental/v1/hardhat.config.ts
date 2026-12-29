import { defineConfig } from "hardhat/config";
import project from "../../hardhat.config.ts";

// Separate build of the experimental prototype. Compiler settings and plugins are those of the deployed 0.7 project;
// only a local simulated network exists here. Paths are relative to chain/ (the closest package.json).
export default defineConfig({
  plugins: project.plugins,
  solidity: project.solidity,
  paths: {
    sources: "experimental/v1/contracts",
    tests: { mocha: "experimental/v1/test" },
    artifacts: "experimental/v1/artifacts",
    cache: "experimental/v1/cache",
  },
  typechain: { outDir: "experimental/v1/artifacts/types" },
  networks: {
    default: {
      type: "edr-simulated",
      hardfork: "prague",
      allowUnlimitedContractSize: false,
      allowBlocksWithSameTimestamp: true,
    },
  },
});
