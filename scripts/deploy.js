const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Synthwave NFT Marketplace...\n");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString(), "\n");

  // Deploy CyberpunkToken
  console.log("📦 Deploying CyberpunkToken...");
  const CyberpunkToken = await hre.ethers.getContractFactory("CyberpunkToken");
  const token = await CyberpunkToken.deploy();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("✅ CyberpunkToken deployed to:", tokenAddress);

  // Deploy CyberpunkNFT
  console.log("\n📦 Deploying CyberpunkNFT...");
  const CyberpunkNFT = await hre.ethers.getContractFactory("CyberpunkNFT");
  const nft = await CyberpunkNFT.deploy();
  await nft.waitForDeployment();
  const nftAddress = await nft.getAddress();
  console.log("✅ CyberpunkNFT deployed to:", nftAddress);

  // Deploy Marketplace
  console.log("\n📦 Deploying Marketplace...");
  const Marketplace = await hre.ethers.getContractFactory("Marketplace");
  const marketplace = await Marketplace.deploy(nftAddress, tokenAddress);
  await marketplace.waitForDeployment();
  const marketplaceAddress = await marketplace.getAddress();
  console.log("✅ Marketplace deployed to:", marketplaceAddress);

  // Grant marketplace permission to transfer NFTs
  console.log("\n🔐 Setting up permissions...");
  const setApprovalTx = await nft.setApprovalForAll(marketplaceAddress, true);
  await setApprovalTx.wait();
  console.log("✅ Marketplace approved for NFT transfers");

  // Add marketplace as minter for tokens
  const addMinterTx = await token.addMinter(marketplaceAddress);
  await addMinterTx.wait();
  console.log("✅ Marketplace added as token minter");

  console.log("\n" + "=".repeat(60));
  console.log("📋 DEPLOYMENT SUMMARY");
  console.log("=".repeat(60));
  console.log("Network:", hre.network.name);
  console.log("Deployer:", deployer.address);
  console.log("\nContract Addresses:");
  console.log("  CyberpunkToken:", tokenAddress);
  console.log("  CyberpunkNFT:", nftAddress);
  console.log("  Marketplace:", marketplaceAddress);
  console.log("=".repeat(60));

  // Save addresses to a file
  const fs = require("fs");
  const addresses = {
    network: hre.network.name,
    deployer: deployer.address,
    token: tokenAddress,
    nft: nftAddress,
    marketplace: marketplaceAddress,
  };
  
  fs.writeFileSync(
    "./deployment-addresses.json",
    JSON.stringify(addresses, null, 2)
  );
  console.log("\n✅ Addresses saved to deployment-addresses.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

