import { network } from "hardhat";

const logoHash = "0x102109d75b09daff117165acb7a2c5d062f252bdab6e9fc83f460b475f957ea5";

async function main() {
  const { viem } = await network.connect();
  const [deployerWallet] = await viem.getWalletClients();
  const deployerAddress = deployerWallet.account.address;

  console.log("Deploying contracts with the account:", deployerAddress);

  // 1. Deploy ALUAssetRegistry
  const registry = await viem.deployContract("ALUAssetRegistry");
  console.log("Registry deployed to:", registry.address);

  // 2. Register the Logo
  await registry.write.registerAsset(["ALU Official Logo", "PNG", logoHash]);
  console.log("ALU Logo registered successfully!");

  // 3. Deploy ALULogoToken
  const token = await viem.deployContract("ALULogoToken", [deployerAddress]);
  console.log("Tokenization contract deployed to:", token.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
