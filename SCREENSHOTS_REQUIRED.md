# 📸 Required Screenshots for Submission

## 8 Screenshots Required

Save all screenshots in the `screenshots/` folder with these exact filenames:

---

### 1. **01_homepage.png**
**What to Show:**
- Initial page load of the Marvel NFT Marketplace
- Marvel-themed header with hero design
- "Connect Wallet" button visible
- All sections visible (Token Management, NFT Collection, Marketplace)
- Hero section with stats
- Professional UI design

**How to Capture:**
1. Open `frontend/index.html` in browser (or http://localhost:8000)
2. Take full-page screenshot
3. Ensure all UI elements are visible

---

### 2. **02_wallet_connected.png**
**What to Show:**
- MetaMask wallet connected
- Wallet address displayed in navbar (partially masked)
- Wallet balance in ETH shown
- "Connected" button state
- Token balance displayed in hero section
- NFT count displayed

**How to Capture:**
1. Click "Connect Wallet" button
2. Approve MetaMask connection
3. Wait for UI to update
4. Screenshot showing connected state with balances

---

### 3. **03_token_deployed.png**
**What to Show:**
- Block explorer page (Etherscan/Polygonscan) for deployed CyberpunkToken contract
- Contract address visible
- Contract name: "CyberpunkToken"
- Network indicator (Sepolia/Mumbai/Hardhat Local)
- Contract creation transaction visible
- Contract code tab (if verified)

**How to Capture:**
1. Go to block explorer:
   - Sepolia: https://sepolia.etherscan.io
   - Mumbai: https://mumbai.polygonscan.com
   - Local: Not applicable (use testnet for submission)
2. Navigate to your token contract address
3. Screenshot the contract overview page

---

### 4. **04_verify_contract.png**
**What to Show:**
- Contract verification page on block explorer
- "Contract" tab showing verified status
- Green checkmark indicating verification
- Contract source code visible (if public)
- "Read Contract" and "Write Contract" tabs visible
- Contract functions list

**How to Capture:**
1. After verifying contract on Etherscan/Polygonscan
2. Navigate to contract page
3. Click "Contract" tab
4. Screenshot showing verified status and code

---

### 5. **05_token_transfer.png**
**What to Show:**
- Block explorer showing a token transfer transaction
- Transaction hash visible
- "From" and "To" addresses
- Token amount transferred
- Transaction status: "Success" (green checkmark)
- Gas used information
- Block number and timestamp

**How to Capture:**
1. Perform a token transfer in the dApp
2. Copy transaction hash
3. View transaction on block explorer
4. Screenshot the transaction details page

---

### 6. **06_frontend_functionality.png**
**What to Show:**
- Multiple UI elements in action:
  - Token balance displayed
  - NFT grid showing owned NFTs
  - Active marketplace listings (if any)
  - Input fields filled with data
  - Buttons in various states
  - Form sections visible
- At least one successful transaction toast notification
- All sections of the dApp visible

**How to Capture:**
1. Use the dApp to perform various operations
2. Ensure multiple features are visible
3. Show token operations, NFT display, and marketplace
4. Take screenshot showing comprehensive functionality

---

### 7. **07_theme_visuals.png**
**What to Show:**
- Marvel Universe theme aesthetics clearly visible:
  - Iconic Marvel color scheme (red, blue, gold)
  - Hero-themed card designs with shadows
  - Bold typography (Bangers font for titles)
  - Professional layout
  - Smooth UI elements with Marvel branding
- Multiple sections showing theme consistency
- Overall professional appearance

**How to Capture:**
1. Ensure good visibility of design elements
2. Show multiple sections to demonstrate theme consistency
3. Capture the professional, modern aesthetic
4. May need to adjust browser zoom for best effect

---

### 8. **08_console_logs.png**
**What to Show:**
- Browser developer console open (F12)
- Successful transaction logs
- Contract interaction logs
- No error messages (or errors resolved)
- Wallet connection logs
- Transaction hashes logged
- Contract addresses logged

**How to Capture:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Perform some dApp operations (connect wallet, mint tokens, etc.)
4. Screenshot console showing successful logs and transactions

---

## 📋 Screenshot Checklist

Before submission, verify:

- [ ] All 8 screenshots are present
- [ ] Filenames match exactly (01_homepage.png, etc.)
- [ ] Screenshots are clear and readable
- [ ] All required elements are visible in each screenshot
- [ ] Screenshots are saved in `screenshots/` folder
- [ ] No sensitive information exposed (full private keys)
- [ ] Screenshots are in PNG format
- [ ] Minimum resolution: 1920x1080 recommended

---

## 📁 Folder Structure

```
screenshots/
├── 01_homepage.png
├── 02_wallet_connected.png
├── 03_token_deployed.png
├── 04_verify_contract.png
├── 05_token_transfer.png
├── 06_frontend_functionality.png
├── 07_theme_visuals.png
└── 08_console_logs.png
```

---

## 💡 Tips for Better Screenshots

1. **Resolution:** Use at least 1920x1080 resolution
2. **Format:** Save as PNG for best quality
3. **Clarity:** Ensure text is readable
4. **Completeness:** Show all required elements
5. **Privacy:** Mask sensitive info if needed (but addresses are fine)
6. **Organization:** Use exact filenames for easy identification

---

## 🎯 For Testnet Deployment

**Important:** For screenshots 3, 4, and 5, you need to deploy to a testnet (Sepolia or Mumbai) because:
- Local Hardhat network won't show on public block explorers
- You need real testnet addresses for submission

**Steps:**
1. Deploy contracts to Sepolia or Mumbai testnet
2. Verify contracts on Etherscan/Polygonscan
3. Perform test transactions
4. Capture screenshots from testnet block explorer

---

**These screenshots demonstrate your project's functionality and will be evaluated as part of your submission! 📸**

