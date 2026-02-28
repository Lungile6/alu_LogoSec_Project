import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { keccak256, toBytes } from "viem";
import { network } from "hardhat";

describe("ALU Logo Protection System", async function () {
  const { viem } = await network.connect();
  const [ownerWallet, addr1Wallet, addr2Wallet] = await viem.getWalletClients();
  const logoHash = keccak256(toBytes("ALU_LOGO_SAMPLE_HASH"));
  const wrongHash = keccak256(toBytes("WRONG_HASH"));

  // --- Part B: ALUAssetRegistry Tests ---
  describe("Part B: ALUAssetRegistry", function () {
    it("1. Should register logo successfully and return token ID 0", async function () {
      const registry = await viem.deployContract("ALUAssetRegistry");
      await registry.write.registerAsset(["ALU Logo", "PNG", logoHash]);
      assert.equal(await registry.read.hashExists([logoHash]), true);
    });

    it("2. Should reject duplicate hash registration", async function () {
      const registry = await viem.deployContract("ALUAssetRegistry");
      await registry.write.registerAsset(["ALU Logo", "PNG", logoHash]);
      await viem.assertions.revertWith(
        registry.write.registerAsset(["Duplicate", "PNG", logoHash]),
        "Error: This logo hash is already registered."
      );
    });

    it("3. verifyLogoIntegrity() returns true for correct hash", async function () {
      const registry = await viem.deployContract("ALUAssetRegistry");
      await registry.write.registerAsset(["ALU Logo", "PNG", logoHash]);
      const [isAuthentic, message] = await registry.read.verifyLogoIntegrity([0n, logoHash]);
      assert.equal(isAuthentic, true);
      assert.equal(message, "Logo is authentic.");
    });

    it("4. verifyLogoIntegrity() returns false for incorrect hash", async function () {
      const registry = await viem.deployContract("ALUAssetRegistry");
      await registry.write.registerAsset(["ALU Logo", "PNG", logoHash]);
      const [isAuthentic, message] = await registry.read.verifyLogoIntegrity([0n, wrongHash]);
      assert.equal(isAuthentic, false);
      assert.equal(message, "Warning: logo does not match.");
    });

    it("5. getAsset() returns correct name and file type", async function () {
      const registry = await viem.deployContract("ALUAssetRegistry");
      await registry.write.registerAsset(["ALU Logo", "PNG", logoHash]);
      const asset = await registry.read.getAsset([0n]);
      assert.equal(asset.name, "ALU Logo");
      assert.equal(asset.fileType, "PNG");
    });
  });

  // --- Part C: ALULogoToken Tests ---
  describe("Part C: ALULogoToken", function () {
    it("6. Should mint 1,000,000 tokens to owner on deployment", async function () {
      const token = await viem.deployContract("ALULogoToken", [ownerWallet.account.address]);
      const expectedSupply = 1_000_000n * 10n ** 18n;
      assert.equal(await token.read.totalSupply(), expectedSupply);
      assert.equal(
        await token.read.balanceOf([ownerWallet.account.address]),
        expectedSupply
      );
    });

    it("7. distributeShares() transfers tokens correctly", async function () {
      const token = await viem.deployContract("ALULogoToken", [ownerWallet.account.address]);
      await token.write.distributeShares([addr1Wallet.account.address, 1000n]);
      const balance = await token.read.balanceOf([addr1Wallet.account.address]);
      assert.equal(balance, 1000n * 10n ** 18n);
    });

    it("8. ownershipPercentage() returns correct whole number", async function () {
      const token = await viem.deployContract("ALULogoToken", [ownerWallet.account.address]);
      await token.write.distributeShares([addr1Wallet.account.address, 250000n]);
      assert.equal(await token.read.ownershipPercentage([addr1Wallet.account.address]), 25n);

      await token.write.distributeShares([addr2Wallet.account.address, 500000n]);
      assert.equal(await token.read.ownershipPercentage([addr2Wallet.account.address]), 50n);
    });
  });
});
