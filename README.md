# ALU LogoSec Project

## Overview

LogoSec is a blockchain-based logo authenticity and tokenization system for the African Leadership University (ALU) logo. It protects the official logo from unauthorized use and enables ownership representation through two complementary smart contracts.

**ALUAssetRegistry** mints NFTs representing registered logo assets. Each NFT stores metadata (name, file type, content hash) and prevents duplicate registrations. Anyone can verify logo integrity by comparing a provided hash against the on-chain hash.

**ALULogoToken** is an ERC-20 token that represents fractional ownership of the logo. The contract mints 1,000,000 tokens to the logo owner, who can then distribute shares to stakeholders. The two contracts work together: the Registry proves authenticity via content hashes, while the Token enables transparent ownership distribution.

---

## ALU Logo SHA-256 Hash

For independent verification of the registered logo file (`alu-logo.png`):

```
0x102109d75b09daff117165acb7a2c5d062f252bdab6e9fc83f460b475f957ea5
```

Run `node generateHash.js` to reproduce this hash from the logo file.

---

## Setup & Usage

### 1. Install Dependencies

```bash
npm install
```

### 2. Compile Contracts

```bash
npm run compile
```

Or:

```bash
npx hardhat compile
```

### 3. Run Tests

```bash
npm run test
```

Or:

```bash
npx hardhat test
```

### 4. Deploy

For local (Hardhat network):

```bash
npx hardhat run scripts/deploy.js
```

For a specific network (e.g. Sepolia), configure the network in `hardhat.config.ts` and run:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

---

## Versions

| Tool      | Version |
|-----------|---------|
| Solidity  | 0.8.28  |
| Hardhat   | 3.1.10  |

---

## Development Notes & Issues Resolved

### Hardhat initialization

- **Issue:** `npx hardhat init` failed with "No Hardhat config file found."
- **Fix:** Use `npx hardhat --init` (with `--init`) to create a new project. Choose the TypeScript project with Node Test Runner and Viem.

### Solidity compilation (HHE909)

- **Issue:** "No solc version enabled in this profile is compatible with this file."
- **Fix:** Hardhat 3 uses `profiles` instead of a top-level `version`. OpenZeppelin ERC721 needs at least Solidity 0.8.24, so the config was updated to use `profiles.default` with version `0.8.28`.

### EVM target (mcopy instruction)

- **Issue:** "The 'mcopy' instruction is only available for Cancun-compatible VMs."
- **Fix:** OpenZeppelin 5.x uses the `mcopy` opcode. The EVM target in `hardhat.config.ts` was set to `"cancun"` instead of `"shanghai"`.

### ESM vs CommonJS

- **Issue:** `ReferenceError: require is not defined in ES module scope` in JS files.
- **Fix:** The project uses `"type": "module"`. All scripts and tests were updated to use ESM (`import`) instead of `require`.

### Viem vs Ethers toolbox

- **Issue:** `Property 'viem' does not exist on type 'NetworkConnection<"generic">'`
- **Fix:** Switched from `@nomicfoundation/hardhat-toolbox` (Ethers) to `@nomicfoundation/hardhat-toolbox-viem` so tests use the Viem API (`network.connect().viem`).

### getAsset() return format

- **Issue:** `asset[0]` was `undefined` in tests.
- **Fix:** Viem returns structs as objects with named fields. Use `asset.name` and `asset.fileType` instead of `asset[0]` and `asset[1]`.
