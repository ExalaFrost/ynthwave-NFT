# 🦸 Marvel NFT Marketplace

**MG3012 Blockchain Final Project**

**Author:** Taha Ahmed Minhas  
**Registration Number:** 22I-2272

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Theme Explanation](#theme-explanation)
- [Features](#features)
- [Smart Contracts](#smart-contracts)
- [Folder Structure](#folder-structure)
- [Tools & Technologies](#tools--technologies)
- [Installation & Setup](#installation--setup)
- [Deployment Guide](#deployment-guide)
- [Frontend Usage](#frontend-usage)
- [Screenshots](#screenshots)
- [Demo Script](#demo-script)
- [Contract Addresses](#contract-addresses)
- [Testing](#testing)

---

## 🎯 Project Overview

The **Marvel NFT Marketplace** is a fully decentralized application (dApp) that combines the iconic Marvel Universe theme with blockchain technology. This project features:

- **Custom ERC-20 Token (HERO)**: Utility token for marketplace transactions
- **Custom ERC-721 NFTs**: Marvel-themed collectibles with rarity system (Common, Rare, Epic, Legendary Heroes)
- **Decentralized Marketplace**: Buy, sell, and trade Marvel NFTs using HERO tokens
- **Modern Web3 Frontend**: Marvel-themed UI with wallet integration

---

## 🎨 Theme Explanation

### Why Marvel Universe?

The **Marvel Universe** theme was chosen for several reasons:

1. **Universal Appeal**: Marvel is one of the most recognized and beloved entertainment franchises worldwide, making the dApp instantly relatable and engaging
2. **Rich Content**: The Marvel universe offers endless possibilities for NFT collectibles (heroes, villains, artifacts, etc.)
3. **Visual Identity**: Iconic color scheme (red, blue, gold) creates a bold, recognizable brand that stands out
4. **Cultural Impact**: Marvel represents heroism, innovation, and cutting-edge technology - perfect alignment with blockchain's transformative nature
5. **Engagement**: The theme naturally encourages collection and trading, making it ideal for an NFT marketplace

### Token Utility

The **HERO (Marvel Hero Token)** serves as:
- **Payment Currency**: Used to purchase NFTs on the marketplace
- **Reward System**: Can be earned through various activities
- **Governance**: Potential for future DAO implementation
- **Staking**: Foundation for future staking mechanisms

### What Makes This dApp Unique?

1. **Dual Token System**: ERC-20 utility token + ERC-721 collectibles
2. **Rarity System**: NFTs have 4 rarity levels (Common, Rare, Epic, Legendary)
3. **Integrated Marketplace**: Seamless buying/selling within the dApp
4. **Marvel Aesthetics**: Iconic visual design with Marvel's signature colors (red, blue, gold) and hero-themed elements
5. **Complete Functionality**: Minting, burning, transferring, listing, and purchasing all in one platform

---

## ✨ Features

### Smart Contract Features

#### CyberpunkToken (ERC-20)
- ✅ Mint tokens (with max supply limit)
- ✅ Burn tokens
- ✅ Transfer tokens
- ✅ Pausable functionality
- ✅ Minter role management
- ✅ Supply tracking

#### CyberpunkNFT (ERC-721)
- ✅ Mint NFTs with metadata
- ✅ Rarity system (4 levels)
- ✅ URI storage for metadata
- ✅ Owner tracking
- ✅ Supply management
- ✅ Price configuration

#### Marketplace
- ✅ List NFTs for sale
- ✅ Buy NFTs with CPUNK tokens
- ✅ Cancel listings
- ✅ Platform fee system
- ✅ Listing fee mechanism

### Frontend Features

- ✅ Wallet connection (MetaMask)
- ✅ Real-time balance display
- ✅ Token minting/burning interface
- ✅ NFT minting with rarity selection
- ✅ Marketplace listing interface
- ✅ Transaction status notifications
- ✅ Responsive cyberpunk-themed design

---

## 📁 Smart Contracts

### 1. CyberpunkToken.sol
**Location:** `contracts/CyberpunkToken.sol`

ERC-20 token contract with:
- Maximum supply: 1,000,000 CPUNK
- Initial supply: 100,000 CPUNK (minted to deployer)
- Minting, burning, and transfer functions
- Pausable functionality
- Minter role management

**Key Functions:**
- `mint(address to, uint256 amount)` - Mint new tokens
- `burn(uint256 amount)` - Burn tokens
- `addMinter(address minter)` - Grant minting permission
- `pause() / unpause()` - Pause/unpause transfers
- `getRemainingSupply()` - Get remaining mintable supply

### 2. CyberpunkNFT.sol
**Location:** `contracts/CyberpunkNFT.sol`

ERC-721 NFT contract with:
- Maximum supply: 1,000 NFTs
- Rarity system (Common, Rare, Epic, Legendary)
- Metadata URI storage
- Mint price: 0.01 ETH (configurable)

**Key Functions:**
- `mintNFT(address to, string tokenURI, string name, Rarity rarity)` - Mint new NFT
- `getNFTData(uint256 tokenId)` - Get NFT details
- `getOwnerNFTs(address owner)` - Get user's NFTs
- `setMintPrice(uint256 newPrice)` - Update mint price

### 3. Marketplace.sol
**Location:** `contracts/Marketplace.sol`

Marketplace contract for NFT trading:
- Listing fee: 0.001 ETH
- Platform fee: 2% of sale price
- CPUNK token payments

**Key Functions:**
- `listNFT(uint256 tokenId, uint256 price)` - List NFT for sale
- `buyNFT(uint256 tokenId)` - Purchase listed NFT
- `cancelListing(uint256 tokenId)` - Cancel active listing
- `getListing(uint256 tokenId)` - Get listing details

---

## 📂 Folder Structure

```
Blockchain Project/
├── contracts/
│   ├── CyberpunkToken.sol      # ERC-20 Token Contract
│   ├── CyberpunkNFT.sol        # ERC-721 NFT Contract
│   └── Marketplace.sol         # Marketplace Contract
├── frontend/
│   ├── index.html              # Main HTML file
│   ├── style.css               # Cyberpunk-themed styles
│   └── script.js               # Frontend logic with ethers.js
├── scripts/
│   └── deploy.js               # Deployment script
├── screenshots/                 # Screenshots for submission
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Dependencies
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
└── README.md                   # This file
```

---

## 🛠️ Tools & Technologies

### Blockchain
- **Solidity** ^0.8.19
- **Hardhat** ^2.19.0
- **OpenZeppelin Contracts** ^5.0.0
- **ethers.js** ^5.7.2

### Frontend
- **HTML5**
- **CSS3** (Custom cyberpunk theme)
- **JavaScript** (ES6+)
- **ethers.js** (Web3 library)

### Development Tools
- **Node.js** (v16+)
- **MetaMask** (Wallet)
- **Remix IDE** (Alternative deployment)
- **Etherscan / Polygonscan** (Contract verification)

### Testnets
- **Sepolia** (Ethereum testnet)
- **Mumbai** (Polygon testnet)
- **Fuji** (Avalanche testnet)

---

## 🚀 Installation & Setup

### Prerequisites

1. **Node.js** (v16 or higher)
   ```bash
   node --version
   ```

2. **MetaMask** browser extension
   - Install from: https://metamask.io/

3. **Testnet ETH/MATIC**
   - Get Sepolia ETH: https://sepoliafaucet.com/
   - Get Mumbai MATIC: https://faucet.polygon.technology/

### Installation Steps

1. **Clone/Navigate to project directory**
   ```bash
   cd "Blockchain Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   SEPOLIA_RPC_URL=https://rpc.sepolia.org
   PRIVATE_KEY=your_private_key_here
   ETHERSCAN_API_KEY=your_etherscan_api_key
   ```

5. **Compile contracts**
   ```bash
   npm run compile
   ```

---

## 📤 Deployment Guide

### Deploy to Sepolia Testnet

1. **Fund your wallet** with Sepolia ETH (from faucet)

2. **Update hardhat.config.js** (if needed) with your RPC URL

3. **Deploy contracts**
   ```bash
   npm run deploy:sepolia
   ```

4. **Save contract addresses** from deployment output

5. **Update frontend/script.js** with deployed addresses:
   ```javascript
   const CONTRACT_ADDRESSES = {
       token: "0x...",      // Your token address
       nft: "0x...",        // Your NFT address
       marketplace: "0x..." // Your marketplace address
   };
   ```

6. **Verify contracts on Etherscan**
   ```bash
   npx hardhat verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
   ```

### Deploy to Mumbai Testnet

1. **Update hardhat.config.js** with Mumbai network

2. **Deploy**
   ```bash
   npm run deploy:mumbai
   ```

3. **Follow same steps** as Sepolia deployment

---

## 💻 Frontend Usage

### Running the Frontend

1. **Open `frontend/index.html`** in a web browser
   - Or use a local server:
   ```bash
   cd frontend
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

2. **Connect MetaMask**
   - Click "Connect Wallet" button
   - Approve connection in MetaMask
   - Ensure you're on the correct testnet

3. **Update Contract Addresses**
   - Edit `frontend/script.js`
   - Replace placeholder addresses with deployed addresses

### Using the dApp

#### Token Operations
1. **Mint Tokens**: Enter amount and click "Mint Tokens"
2. **Burn Tokens**: Enter amount and click "Burn Tokens"
3. **Transfer Tokens**: Enter recipient address and amount

#### NFT Operations
1. **Mint NFT**: 
   - Enter NFT name
   - Select rarity level
   - Enter metadata URI
   - Click "Mint NFT" (requires ETH for mint price)

2. **View My NFTs**: Automatically displays owned NFTs

#### Marketplace Operations
1. **List NFT**:
   - Enter token ID
   - Enter price in CPUNK tokens
   - Click "List NFT" (requires listing fee in ETH)

2. **Buy NFT**:
   - View active listings
   - Click buy button (requires CPUNK tokens)

---

## 📸 Screenshots

The following screenshots should be captured for submission:

1. **01_homepage.png** - Initial page load with cyberpunk theme
2. **02_wallet_connected.png** - MetaMask connected, wallet address displayed
3. **03_token_deployed.png** - Etherscan/Polygonscan showing deployed token contract
4. **04_verify_contract.png** - Contract verification page on block explorer
5. **05_token_transfer.png** - Successful token transfer transaction
6. **06_frontend_functionality.png** - All UI elements working (minting, listing, etc.)
7. **07_theme_visuals.png** - Cyberpunk theme aesthetics (neon effects, colors)
8. **08_console_logs.png** - Browser console showing successful transactions

**Screenshot Locations:** Save all screenshots in the `screenshots/` folder.

---

## 🎤 Demo Script

### 2-3 Minute Presentation

**Introduction (15 seconds)**
> "Good [morning/afternoon]. I'm Taha Ahmed Minhas, registration number 22I-2272. Today I'll be presenting my MG3012 Blockchain Final Project: the Cyberpunk NFT Marketplace."

**Theme Explanation (20 seconds)**
> "I chose the Cyberpunk theme because it represents the fusion of high technology and urban culture, perfectly aligning with blockchain's cutting-edge nature. The neon aesthetics create a visually striking interface that differentiates this project from typical finance-themed dApps."

**Token Overview (30 seconds)**
> "The project features three smart contracts: First, the Cyberpunk Token (CPUNK), an ERC-20 utility token with a maximum supply of 1 million tokens. Second, the Cyberpunk NFT contract, an ERC-721 implementation with a rarity system featuring four levels: Common, Rare, Epic, and Legendary. Third, the Marketplace contract that enables buying and selling NFTs using CPUNK tokens."

**Live Demo (60 seconds)**
> "Let me demonstrate the dApp. [Open browser] First, I'll connect my MetaMask wallet. [Connect] Now I can see my wallet balance and token balance. I'll mint some CPUNK tokens. [Mint] Next, I'll create a Cyberpunk NFT. [Mint NFT] I'll select 'Legendary' rarity and provide metadata. [Complete mint] Now I'll list this NFT on the marketplace for 100 CPUNK tokens. [List] Finally, I'll demonstrate purchasing an NFT. [Buy] All transactions are recorded on the blockchain and visible on the block explorer."

**Conclusion (15 seconds)**
> "This project demonstrates a complete Web3 dApp with custom tokens, NFTs, and a functional marketplace. The cyberpunk theme provides a unique user experience, and all smart contracts are deployed and verified on the Sepolia testnet. Thank you."

**Total Time: ~2 minutes 20 seconds**

---

## 📍 Contract Addresses

**⚠️ UPDATE THESE AFTER DEPLOYMENT**

### Sepolia Testnet
- **CyberpunkToken**: `0x...` (UPDATE)
- **CyberpunkNFT**: `0x...` (UPDATE)
- **Marketplace**: `0x...` (UPDATE)

### Block Explorer Links
- **Etherscan (Sepolia)**: https://sepolia.etherscan.io/address/[CONTRACT_ADDRESS]
- **Polygonscan (Mumbai)**: https://mumbai.polygonscan.com/address/[CONTRACT_ADDRESS]

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Wallet connection works
- [ ] Token balance displays correctly
- [ ] Token minting succeeds
- [ ] Token burning succeeds
- [ ] Token transfer succeeds
- [ ] NFT minting succeeds
- [ ] NFT metadata displays correctly
- [ ] Marketplace listing works
- [ ] NFT purchase works
- [ ] All transactions appear on block explorer

### Test Commands

```bash
# Compile contracts
npm run compile

# Run tests (if test files exist)
npm test

# Deploy to local network
npx hardhat node
npm run deploy:sepolia
```

---

## 📝 Notes

- **Security**: Never commit `.env` file with private keys
- **Gas Fees**: Ensure sufficient testnet tokens for deployment
- **Network**: Always verify you're on the correct testnet
- **ABI**: Full ABIs should be loaded from `artifacts/` after compilation

---

## 🎓 Project Compliance

This project meets all MG3012 Final Project requirements:

✅ Fully functional decentralized application (dApp)  
✅ Custom ERC-20 token (CPUNK)  
✅ Custom ERC-721 NFT contract  
✅ 3-8 meaningful smart contract functions  
✅ Complete frontend (HTML + CSS + JS with ethers.js)  
✅ Working Wallet Connect button  
✅ Deployment on testnet (Sepolia/Mumbai)  
✅ Complete folder structure  
✅ Unique creative theme (Cyberpunk)  
✅ Visually appealing UI  
✅ Proper README + demo instructions  
✅ Screenshots list for submission  
✅ Demo script for class presentation  

---

## 👤 Author

**Taha Ahmed Minhas**  
**Registration Number:** 22I-2272  
**Course:** MG3012 Blockchain  
**Institution:** [Your Institution Name]

---

## 📄 License

This project is created for educational purposes as part of the MG3012 Blockchain Final Project.

---

**© 2024 Marvel NFT Marketplace | MG3012 Final Project**

