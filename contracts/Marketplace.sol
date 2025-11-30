// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CyberpunkMarketplace
 * @author Taha Ahmed Minhas (22I-2272)
 * @notice Marketplace contract for buying/selling Cyberpunk NFTs
 * @dev Handles listings, purchases, and token payments
 */
import "./CyberpunkNFT.sol";
import "./CyberpunkToken.sol";

contract Marketplace {
    CyberpunkNFT public nftContract;
    CyberpunkToken public tokenContract;
    
    address public owner;
    uint256 public listingFee = 0.001 ether; // Fee to list an NFT
    uint256 public platformFeePercent = 2; // 2% platform fee
    
    // Listing structure
    struct Listing {
        uint256 tokenId;
        address seller;
        uint256 price;
        bool active;
        uint256 listedAt;
    }
    
    // Mappings
    mapping(uint256 => Listing) public listings;
    mapping(address => uint256[]) public sellerListings;
    
    // Events
    event NFTListed(
        uint256 indexed tokenId,
        address indexed seller,
        uint256 price
    );
    event NFTSold(
        uint256 indexed tokenId,
        address indexed seller,
        address indexed buyer,
        uint256 price
    );
    event ListingCancelled(uint256 indexed tokenId, address indexed seller);
    event ListingFeeUpdated(uint256 newFee);
    event PlatformFeeUpdated(uint256 newFeePercent);
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Not the owner");
        _;
    }
    
    modifier validListing(uint256 tokenId) {
        require(listings[tokenId].active, "Listing not active");
        require(listings[tokenId].seller != address(0), "Invalid listing");
        _;
    }
    
    /**
     * @dev Constructor sets NFT and Token contract addresses
     * @param _nftContract Address of CyberpunkNFT contract
     * @param _tokenContract Address of CyberpunkToken contract
     */
    constructor(address _nftContract, address _tokenContract) {
        require(_nftContract != address(0), "Invalid NFT contract");
        require(_tokenContract != address(0), "Invalid token contract");
        nftContract = CyberpunkNFT(_nftContract);
        tokenContract = CyberpunkToken(_tokenContract);
        owner = msg.sender;
    }
    
    /**
     * @notice List an NFT for sale
     * @param tokenId Token ID to list
     * @param price Price in CPUNK tokens
     */
    function listNFT(uint256 tokenId, uint256 price) external payable {
        require(msg.value >= listingFee, "Insufficient listing fee");
        require(price > 0, "Price must be greater than zero");
        require(nftContract.ownerOf(tokenId) == msg.sender, "Not the owner");
        require(!listings[tokenId].active, "Already listed");
        
        // Transfer NFT to marketplace (approve first)
        nftContract.transferFrom(msg.sender, address(this), tokenId);
        
        listings[tokenId] = Listing({
            tokenId: tokenId,
            seller: msg.sender,
            price: price,
            active: true,
            listedAt: block.timestamp
        });
        
        sellerListings[msg.sender].push(tokenId);
        
        emit NFTListed(tokenId, msg.sender, price);
    }
    
    /**
     * @notice Buy an NFT from marketplace
     * @param tokenId Token ID to purchase
     */
    function buyNFT(uint256 tokenId) external validListing(tokenId) {
        Listing storage listing = listings[tokenId];
        require(msg.sender != listing.seller, "Cannot buy your own NFT");
        
        uint256 price = listing.price;
        require(tokenContract.balanceOf(msg.sender) >= price, "Insufficient tokens");
        
        // Calculate fees
        uint256 platformFee = (price * platformFeePercent) / 100;
        uint256 sellerAmount = price - platformFee;
        
        // Transfer tokens
        require(tokenContract.transferFrom(msg.sender, listing.seller, sellerAmount), "Token transfer failed");
        require(tokenContract.transferFrom(msg.sender, owner, platformFee), "Fee transfer failed");
        
        // Transfer NFT to buyer
        nftContract.transferFrom(address(this), msg.sender, tokenId);
        
        // Update listing
        listing.active = false;
        
        emit NFTSold(tokenId, listing.seller, msg.sender, price);
    }
    
    /**
     * @notice Cancel a listing
     * @param tokenId Token ID to cancel
     */
    function cancelListing(uint256 tokenId) external {
        Listing storage listing = listings[tokenId];
        require(listing.seller == msg.sender, "Not the seller");
        require(listing.active, "Listing not active");
        
        // Transfer NFT back to seller
        nftContract.transferFrom(address(this), msg.sender, tokenId);
        
        listing.active = false;
        
        emit ListingCancelled(tokenId, msg.sender);
    }
    
    /**
     * @notice Get listing details
     * @param tokenId Token ID to query
     * @return Listing structure
     */
    function getListing(uint256 tokenId) external view returns (Listing memory) {
        return listings[tokenId];
    }
    
    /**
     * @notice Get all listings by a seller
     * @param seller Address to query
     * @return Array of token IDs
     */
    function getSellerListings(address seller) external view returns (uint256[] memory) {
        return sellerListings[seller];
    }
    
    /**
     * @notice Update listing fee (only owner)
     * @param newFee New listing fee in wei
     */
    function setListingFee(uint256 newFee) external onlyOwner {
        listingFee = newFee;
        emit ListingFeeUpdated(newFee);
    }
    
    /**
     * @notice Update platform fee percentage (only owner)
     * @param newFeePercent New fee percentage (0-100)
     */
    function setPlatformFee(uint256 newFeePercent) external onlyOwner {
        require(newFeePercent <= 10, "Fee cannot exceed 10%");
        platformFeePercent = newFeePercent;
        emit PlatformFeeUpdated(newFeePercent);
    }
    
    /**
     * @notice Withdraw contract balance (only owner)
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        payable(owner).transfer(balance);
    }
}

