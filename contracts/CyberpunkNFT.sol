// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CyberpunkNFT
 * @author Taha Ahmed Minhas (22I-2272)
 * @notice ERC-721 NFT contract for Cyberpunk collectibles
 * @dev Custom NFT with minting, metadata, and rarity system
 */
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CyberpunkNFT is ERC721URIStorage, Ownable {
    uint256 private _tokenIds;
    
    // NFT Rarity levels
    enum Rarity { Common, Rare, Epic, Legendary }
    
    // NFT Structure
    struct NFTData {
        uint256 tokenId;
        string name;
        Rarity rarity;
        uint256 mintedAt;
        address creator;
    }
    
    // Mappings
    mapping(uint256 => NFTData) public nftData;
    mapping(Rarity => uint256) public rarityCount;
    mapping(address => uint256[]) public userNFTs;
    
    // Pricing
    uint256 public mintPrice = 0.01 ether;
    uint256 public maxSupply = 1000;
    
    // Events
    event NFTCreated(
        uint256 indexed tokenId,
        address indexed creator,
        string name,
        Rarity rarity
    );
    event MintPriceUpdated(uint256 newPrice);
    event MaxSupplyUpdated(uint256 newSupply);
    
    // Modifiers
    modifier validTokenId(uint256 tokenId) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        _;
    }
    
    modifier withinSupply() {
        require(_tokenIds < maxSupply, "Max supply reached");
        _;
    }
    
    /**
     * @dev Constructor sets the NFT name and symbol
     */
    constructor() ERC721("Cyberpunk Collectibles", "CPUNKNFT") Ownable(msg.sender) {}
    
    /**
     * @notice Mint a new Cyberpunk NFT
     * @param to Address to receive the NFT
     * @param tokenURI Metadata URI for the NFT
     * @param name Name of the NFT
     * @param rarity Rarity level (0-3)
     */
    function mintNFT(
        address to,
        string memory tokenURI,
        string memory name,
        Rarity rarity
    ) external payable withinSupply {
        require(msg.value >= mintPrice, "Insufficient payment");
        require(bytes(name).length > 0, "Name cannot be empty");
        require(uint8(rarity) <= 3, "Invalid rarity level");
        
        _tokenIds++;
        uint256 newTokenId = _tokenIds;
        
        _safeMint(to, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        
        nftData[newTokenId] = NFTData({
            tokenId: newTokenId,
            name: name,
            rarity: rarity,
            mintedAt: block.timestamp,
            creator: msg.sender
        });
        
        rarityCount[rarity]++;
        userNFTs[to].push(newTokenId);
        
        emit NFTCreated(newTokenId, msg.sender, name, rarity);
    }
    
    /**
     * @notice Mint NFT for free (only owner)
     * @param to Address to receive the NFT
     * @param tokenURI Metadata URI for the NFT
     * @param name Name of the NFT
     * @param rarity Rarity level
     */
    function mintNFTFree(
        address to,
        string memory tokenURI,
        string memory name,
        Rarity rarity
    ) external onlyOwner withinSupply {
        require(bytes(name).length > 0, "Name cannot be empty");
        
        _tokenIds++;
        uint256 newTokenId = _tokenIds;
        
        _safeMint(to, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        
        nftData[newTokenId] = NFTData({
            tokenId: newTokenId,
            name: name,
            rarity: rarity,
            mintedAt: block.timestamp,
            creator: msg.sender
        });
        
        rarityCount[rarity]++;
        userNFTs[to].push(newTokenId);
        
        emit NFTCreated(newTokenId, msg.sender, name, rarity);
    }
    
    /**
     * @notice Get NFT details by token ID
     * @param tokenId Token ID to query
     * @return NFT data structure
     */
    function getNFTData(uint256 tokenId) 
        external 
        view 
        validTokenId(tokenId) 
        returns (NFTData memory) 
    {
        return nftData[tokenId];
    }
    
    /**
     * @notice Get all NFTs owned by an address
     * @param owner Address to query
     * @return Array of token IDs
     */
    function getOwnerNFTs(address owner) external view returns (uint256[] memory) {
        return userNFTs[owner];
    }
    
    /**
     * @notice Get total number of minted NFTs
     * @return Current token count
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIds;
    }
    
    /**
     * @notice Update mint price (only owner)
     * @param newPrice New mint price in wei
     */
    function setMintPrice(uint256 newPrice) external onlyOwner {
        require(newPrice > 0, "Price must be greater than zero");
        mintPrice = newPrice;
        emit MintPriceUpdated(newPrice);
    }
    
    /**
     * @notice Update max supply (only owner)
     * @param newMaxSupply New maximum supply
     */
    function setMaxSupply(uint256 newMaxSupply) external onlyOwner {
        require(newMaxSupply >= _tokenIds, "Cannot be less than current supply");
        maxSupply = newMaxSupply;
        emit MaxSupplyUpdated(newMaxSupply);
    }
    
    /**
     * @notice Withdraw contract balance (only owner)
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        payable(owner()).transfer(balance);
    }
    
    /**
     * @notice Get rarity count for a specific rarity
     * @param rarity Rarity level to query
     * @return Count of NFTs with that rarity
     */
    function getRarityCount(Rarity rarity) external view returns (uint256) {
        return rarityCount[rarity];
    }
}

