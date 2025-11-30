// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CyberpunkToken
 * @author Taha Ahmed Minhas (22I-2272)
 * @notice ERC-20 token for Cyberpunk NFT Marketplace
 * @dev Custom token with minting, burning, and transfer functionality
 */
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

contract CyberpunkToken is ERC20, Ownable, Pausable {
    uint256 public constant MAX_SUPPLY = 1000000 * 10**18; // 1 million tokens
    uint256 public totalMinted;
    
    // Mapping to track if address can mint
    mapping(address => bool) public minters;
    
    // Events
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    event MinterAdded(address indexed minter);
    event MinterRemoved(address indexed minter);
    
    // Modifiers
    modifier onlyMinter() {
        require(minters[msg.sender] || msg.sender == owner(), "Not authorized to mint");
        _;
    }
    
    modifier validAmount(uint256 amount) {
        require(amount > 0, "Amount must be greater than zero");
        _;
    }
    
    /**
     * @dev Constructor sets the token name, symbol, and initial supply
     */
    constructor() ERC20("Cyberpunk Token", "CPUNK") Ownable(msg.sender) {
        // Mint initial supply to deployer
        uint256 initialSupply = 100000 * 10**18; // 100k tokens
        _mint(msg.sender, initialSupply);
        totalMinted = initialSupply;
        minters[msg.sender] = true;
    }
    
    /**
     * @notice Mint new tokens (only authorized minters)
     * @param to Address to receive tokens
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount) 
        external 
        onlyMinter 
        whenNotPaused 
        validAmount(amount) 
    {
        require(totalMinted + amount <= MAX_SUPPLY, "Exceeds max supply");
        totalMinted += amount;
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }
    
    /**
     * @notice Burn tokens from caller's balance
     * @param amount Amount of tokens to burn
     */
    function burn(uint256 amount) 
        external 
        whenNotPaused 
        validAmount(amount) 
    {
        require(balanceOf(msg.sender) >= amount, "Insufficient balance");
        _burn(msg.sender, amount);
        emit TokensBurned(msg.sender, amount);
    }
    
    /**
     * @notice Add a minter address (only owner)
     * @param minter Address to grant minting permission
     */
    function addMinter(address minter) external onlyOwner {
        require(minter != address(0), "Invalid address");
        minters[minter] = true;
        emit MinterAdded(minter);
    }
    
    /**
     * @notice Remove a minter address (only owner)
     * @param minter Address to revoke minting permission
     */
    function removeMinter(address minter) external onlyOwner {
        minters[minter] = false;
        emit MinterRemoved(minter);
    }
    
    /**
     * @notice Pause all token transfers
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @notice Unpause all token transfers
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @notice Get remaining mintable supply
     * @return Remaining tokens that can be minted
     */
    function getRemainingSupply() external view returns (uint256) {
        return MAX_SUPPLY - totalMinted;
    }
    
    /**
     * @dev Override update to include pause check
     */
    function _update(
        address from,
        address to,
        uint256 amount
    ) internal override whenNotPaused {
        super._update(from, to, amount);
    }
}

