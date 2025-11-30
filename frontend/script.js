// Contract Addresses - Local Hardhat Network
const CONTRACT_ADDRESSES = {
    token: "0x84f6a8770A9108275E3f2f3f8bc4d0bAD27bCe38", // CyberpunkToken (Local)
    nft: "0x4628F6FA3e6Dd28164a25c0464E61867fBa2BBf7", // CyberpunkNFT (Local)
    marketplace: "0xD6C10C809BD6C0e8C9Dc9C5fAc514A0712eE4E3d" // Marketplace (Local)
};

// Contract ABIs
const TOKEN_ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function totalSupply() view returns (uint256)",
    "function mint(address, uint256)",
    "function burn(uint256)",
    "function transfer(address, uint256) returns (bool)",
    "function transferFrom(address, address, uint256) returns (bool)",
    "function approve(address, uint256) returns (bool)",
    "function allowance(address, address) view returns (uint256)",
    "function getRemainingSupply() view returns (uint256)",
    "function MAX_SUPPLY() view returns (uint256)",
    "event Transfer(address indexed from, address indexed to, uint256 value)"
];

const NFT_ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function ownerOf(uint256) view returns (address)",
    "function tokenURI(uint256) view returns (string)",
    "function mintNFT(address, string, string, uint8) payable",
    "function getNFTData(uint256) view returns (tuple(uint256, string, uint8, uint256, address))",
    "function getOwnerNFTs(address) view returns (uint256[])",
    "function totalSupply() view returns (uint256)",
    "function mintPrice() view returns (uint256)",
    "function setApprovalForAll(address, bool)",
    "event NFTCreated(uint256 indexed, address indexed, string, uint8)"
];

const MARKETPLACE_ABI = [
    "function listNFT(uint256, uint256) payable",
    "function buyNFT(uint256)",
    "function cancelListing(uint256)",
    "function getListing(uint256) view returns (tuple(uint256, address, uint256, bool, uint256))",
    "function listingFee() view returns (uint256)",
    "event NFTListed(uint256 indexed, address indexed, uint256)",
    "event NFTSold(uint256 indexed, address indexed, address indexed, uint256)"
];

// Global variables
let provider;
let signer;
let tokenContract;
let nftContract;
let marketplaceContract;
let userAddress;

// Initialize on page load
window.addEventListener('load', async () => {
    // Check if ethers is loaded
    if (typeof ethers === 'undefined') {
        console.error('ethers.js library not loaded. Please refresh the page.');
        showToast('Error: ethers.js library not loaded. Please refresh the page.', 'error');
        return;
    }
    
    if (typeof window.ethereum !== 'undefined') {
        try {
            provider = new ethers.providers.Web3Provider(window.ethereum);
            await loadContracts();
            await updateUI();
        } catch (error) {
            console.error('Error initializing:', error);
            showToast('Error initializing: ' + error.message, 'error');
        }
    } else {
        showToast('Please install MetaMask!', 'error');
    }
});

// Load contract instances
async function loadContracts() {
    if (!provider) {
        console.warn('Provider not initialized');
        return;
    }
    
    try {
        signer = provider.getSigner();
        userAddress = await signer.getAddress();
        
        if (!CONTRACT_ADDRESSES.token || CONTRACT_ADDRESSES.token === "0x0000000000000000000000000000000000000000") {
            console.error('Token contract address not set');
            return;
        }
        
        tokenContract = new ethers.Contract(CONTRACT_ADDRESSES.token, TOKEN_ABI, signer);
        nftContract = new ethers.Contract(CONTRACT_ADDRESSES.nft, NFT_ABI, signer);
        marketplaceContract = new ethers.Contract(CONTRACT_ADDRESSES.marketplace, MARKETPLACE_ABI, signer);
        
        console.log('Contracts loaded successfully:', {
            token: CONTRACT_ADDRESSES.token,
            nft: CONTRACT_ADDRESSES.nft,
            marketplace: CONTRACT_ADDRESSES.marketplace
        });
    } catch (error) {
        console.error('Error loading contracts:', error);
        showToast('Error loading contracts: ' + error.message, 'error');
    }
}

// Connect Wallet
document.getElementById('connectWallet').addEventListener('click', async () => {
    try {
        if (typeof window.ethereum === 'undefined') {
            showToast('Please install MetaMask!', 'error');
            return;
        }
        
        const btn = document.getElementById('connectWallet');
        btn.classList.add('loading');
        btn.disabled = true;
        
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await loadContracts();
        await updateUI();
        
        // Update button
        btn.innerHTML = '<span class="btn-icon">✓</span><span>Connected</span>';
        btn.disabled = true;
        btn.classList.remove('loading');
        
        // Show wallet info
        document.getElementById('walletInfo').classList.remove('hidden');
        document.getElementById('walletAddress').textContent = 
            `${userAddress.substring(0, 6)}...${userAddress.substring(38)}`;
        
        showToast('Wallet connected successfully!', 'success');
    } catch (error) {
        const btn = document.getElementById('connectWallet');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error connecting wallet: ' + error.message, 'error');
    }
});

// Update UI with current data
async function updateUI() {
    if (!signer) return;
    
    try {
        // Update wallet balance
        const balance = await provider.getBalance(userAddress);
        const ethBalance = parseFloat(ethers.utils.formatEther(balance)).toFixed(4);
        document.getElementById('walletBalance').textContent = `${ethBalance} ETH`;
        
        // Update token balance
        if (CONTRACT_ADDRESSES.token !== "0x0000000000000000000000000000000000000000") {
            try {
                const tokenBalance = await tokenContract.balanceOf(userAddress);
                const tokenBalanceFormatted = parseFloat(ethers.utils.formatEther(tokenBalance)).toFixed(2);
                
                document.getElementById('tokenBalance').textContent = tokenBalanceFormatted;
                document.getElementById('tokenBalanceDisplay').textContent = `${tokenBalanceFormatted} HERO`;
                
                // Update token info
                const totalSupply = await tokenContract.totalSupply();
                const maxSupply = await tokenContract.MAX_SUPPLY();
                const remaining = await tokenContract.getRemainingSupply();
                
                document.getElementById('totalSupply').textContent = 
                    parseFloat(ethers.utils.formatEther(totalSupply)).toFixed(0) + ' HERO';
                document.getElementById('maxSupply').textContent = 
                    parseFloat(ethers.utils.formatEther(maxSupply)).toFixed(0) + ' HERO';
                document.getElementById('remainingSupply').textContent = 
                    parseFloat(ethers.utils.formatEther(remaining)).toFixed(0) + ' HERO';
            } catch (error) {
                console.error('Error updating token info:', error);
            }
        }
        
        // Update NFT info
        if (CONTRACT_ADDRESSES.nft !== "0x0000000000000000000000000000000000000000") {
            try {
                const mintPrice = await nftContract.mintPrice();
                document.getElementById('mintPrice').textContent = 
                    parseFloat(ethers.utils.formatEther(mintPrice)).toFixed(4) + ' ETH';
                
                await loadMyNFTs();
            } catch (error) {
                console.error('Error updating NFT info:', error);
            }
        }
        
        // Update marketplace info
        if (CONTRACT_ADDRESSES.marketplace !== "0x0000000000000000000000000000000000000000") {
            try {
                const listingFee = await marketplaceContract.listingFee();
                document.getElementById('listingFee').textContent = 
                    parseFloat(ethers.utils.formatEther(listingFee)).toFixed(4) + ' ETH';
            } catch (error) {
                console.error('Error updating marketplace info:', error);
            }
        }
    } catch (error) {
        console.error('Error updating UI:', error);
    }
}

// Mint Tokens
document.getElementById('mintTokens').addEventListener('click', async () => {
    try {
        // Check if wallet is connected
        if (!tokenContract || !userAddress) {
            showToast('Please connect your wallet first', 'error');
            return;
        }
        
        const amount = document.getElementById('mintAmount').value;
        if (!amount || amount <= 0) {
            showToast('Please enter a valid amount', 'error');
            return;
        }
        
        const btn = document.getElementById('mintTokens');
        btn.classList.add('loading');
        btn.disabled = true;
        
        showToast('Minting tokens...', 'info');
        const tx = await tokenContract.mint(
            userAddress,
            ethers.utils.parseEther(amount)
        );
        await tx.wait();
        showToast('Tokens minted successfully!', 'success');
        await updateUI();
        document.getElementById('mintAmount').value = '';
        
        btn.classList.remove('loading');
        btn.disabled = false;
    } catch (error) {
        const btn = document.getElementById('mintTokens');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error minting tokens: ' + error.message, 'error');
    }
});

// Burn Tokens
document.getElementById('burnTokens').addEventListener('click', async () => {
    try {
        // Check if wallet is connected
        if (!tokenContract || !userAddress) {
            showToast('Please connect your wallet first', 'error');
            return;
        }
        
        const amount = document.getElementById('burnAmount').value;
        if (!amount || amount <= 0) {
            showToast('Please enter a valid amount', 'error');
            return;
        }
        
        const btn = document.getElementById('burnTokens');
        btn.classList.add('loading');
        btn.disabled = true;
        
        showToast('Burning tokens...', 'info');
        const tx = await tokenContract.burn(ethers.utils.parseEther(amount));
        await tx.wait();
        showToast('Tokens burned successfully!', 'success');
        await updateUI();
        document.getElementById('burnAmount').value = '';
        
        btn.classList.remove('loading');
        btn.disabled = false;
    } catch (error) {
        const btn = document.getElementById('burnTokens');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error burning tokens: ' + error.message, 'error');
    }
});

// Transfer Tokens
document.getElementById('transferTokens').addEventListener('click', async () => {
    try {
        // Check if wallet is connected
        if (!tokenContract || !userAddress) {
            showToast('Please connect your wallet first', 'error');
            return;
        }
        
        const to = document.getElementById('transferTo').value;
        const amount = document.getElementById('transferAmount').value;
        
        if (!ethers.utils.isAddress(to)) {
            showToast('Invalid recipient address', 'error');
            return;
        }
        if (!amount || amount <= 0) {
            showToast('Please enter a valid amount', 'error');
            return;
        }
        
        const btn = document.getElementById('transferTokens');
        btn.classList.add('loading');
        btn.disabled = true;
        
        showToast('Transferring tokens...', 'info');
        const tx = await tokenContract.transfer(to, ethers.utils.parseEther(amount));
        await tx.wait();
        showToast('Tokens transferred successfully!', 'success');
        await updateUI();
        document.getElementById('transferTo').value = '';
        document.getElementById('transferAmount').value = '';
        
        btn.classList.remove('loading');
        btn.disabled = false;
    } catch (error) {
        const btn = document.getElementById('transferTokens');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error transferring tokens: ' + error.message, 'error');
    }
});

// Mint NFT
document.getElementById('mintNFT').addEventListener('click', async () => {
    try {
        // Check if wallet is connected
        if (!nftContract || !userAddress) {
            showToast('Please connect your wallet first', 'error');
            return;
        }
        
        const name = document.getElementById('nftName').value;
        const rarity = parseInt(document.getElementById('nftRarity').value);
        const uri = document.getElementById('nftURI').value;
        
        if (!name || !uri) {
            showToast('Please fill all fields', 'error');
            return;
        }
        
        const btn = document.getElementById('mintNFT');
        btn.classList.add('loading');
        btn.disabled = true;
        
        const mintPrice = await nftContract.mintPrice();
        showToast('Minting NFT...', 'info');
        
        const tx = await nftContract.mintNFT(
            userAddress,
            uri,
            name,
            rarity,
            { value: mintPrice }
        );
        await tx.wait();
        showToast('NFT minted successfully!', 'success');
        await updateUI();
        
        document.getElementById('nftName').value = '';
        document.getElementById('nftURI').value = '';
        
        btn.classList.remove('loading');
        btn.disabled = false;
    } catch (error) {
        const btn = document.getElementById('mintNFT');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error minting NFT: ' + error.message, 'error');
    }
});

// Load My NFTs
async function loadMyNFTs() {
    try {
        const nftIds = await nftContract.getOwnerNFTs(userAddress);
        const nftGrid = document.getElementById('myNFTs');
        const nftCount = nftIds.length;
        
        // Update NFT count
        document.getElementById('nftCount').textContent = nftCount;
        document.getElementById('nftCountBadge').textContent = nftCount;
        
        if (nftIds.length === 0) {
            nftGrid.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">🎴</span>
                    <p class="empty-text">No NFTs owned</p>
                    <p class="empty-subtext">Mint your first NFT to get started</p>
                </div>
            `;
            return;
        }
        
        nftGrid.innerHTML = '';
        const rarityNames = ['Common Hero', 'Rare Hero', 'Epic Hero', 'Legendary Hero'];
        const rarityClasses = ['rarity-common', 'rarity-rare', 'rarity-epic', 'rarity-legendary'];
        
        for (const tokenId of nftIds) {
            try {
                const nftData = await nftContract.getNFTData(tokenId);
                const rarityIndex = nftData[2];
                
                const nftItem = document.createElement('div');
                nftItem.className = 'nft-item';
                nftItem.innerHTML = `
                    <h4>${nftData[1]}</h4>
                    <p style="font-size: 0.75rem; color: var(--text-muted); margin: 0.5rem 0;">Token ID: #${tokenId.toString()}</p>
                    <span class="nft-rarity ${rarityClasses[rarityIndex]}">${rarityNames[rarityIndex]}</span>
                `;
                nftGrid.appendChild(nftItem);
            } catch (error) {
                console.error('Error loading NFT:', error);
            }
        }
    } catch (error) {
        console.error('Error loading NFTs:', error);
    }
}

// List NFT
document.getElementById('listNFT').addEventListener('click', async () => {
    try {
        // Check if wallet is connected
        if (!marketplaceContract || !nftContract || !userAddress) {
            showToast('Please connect your wallet first', 'error');
            return;
        }
        
        const tokenId = document.getElementById('listTokenId').value;
        const price = document.getElementById('listPrice').value;
        
        if (!tokenId || !price || price <= 0) {
            showToast('Please enter valid token ID and price', 'error');
            return;
        }
        
        const btn = document.getElementById('listNFT');
        btn.classList.add('loading');
        btn.disabled = true;
        
        // Approve marketplace first
        showToast('Approving marketplace...', 'info');
        const approveTx = await nftContract.setApprovalForAll(CONTRACT_ADDRESSES.marketplace, true);
        await approveTx.wait();
        
        const listingFee = await marketplaceContract.listingFee();
        showToast('Listing NFT...', 'info');
        
        const tx = await marketplaceContract.listNFT(
            tokenId,
            ethers.utils.parseEther(price),
            { value: listingFee }
        );
        await tx.wait();
        showToast('NFT listed successfully!', 'success');
        await updateUI();
        
        document.getElementById('listTokenId').value = '';
        document.getElementById('listPrice').value = '';
        
        btn.classList.remove('loading');
        btn.disabled = false;
    } catch (error) {
        const btn = document.getElementById('listNFT');
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Error listing NFT: ' + error.message, 'error');
    }
});

// Toast Notification System
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');
    
    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    toastIcon.textContent = icons[type] || icons.info;
    toastMessage.textContent = message;
    
    // Remove existing classes
    toast.classList.remove('hidden', 'success', 'error', 'info', 'warning');
    
    // Add type class
    if (type !== 'info') {
        toast.classList.add(type);
    }
    
    // Show toast
    toast.classList.remove('hidden');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 5000);
}

// Listen for account changes
if (window.ethereum) {
    window.ethereum.on('accountsChanged', async (accounts) => {
        if (accounts.length === 0) {
            window.location.reload();
        } else {
            await loadContracts();
            await updateUI();
        }
    });
    
    window.ethereum.on('chainChanged', () => {
        window.location.reload();
    });
}
