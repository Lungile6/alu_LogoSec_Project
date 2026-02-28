// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ALUAssetRegistry is ERC721, Ownable {
    uint256 private _nextTokenId;

    struct AssetMetadata {
        string name;
        string fileType;
        bytes32 contentHash;
        address registeredBy;
        uint256 timestamp;
    }

    // Mappings for lookup and duplicate prevention
    mapping(uint256 => AssetMetadata) public idToAsset;
    mapping(bytes32 => bool) public hashExists;

    event AssetRegistered(uint256 indexed tokenId, string name, bytes32 contentHash);

    constructor() ERC721("ALU Logo NFT", "ALUL") Ownable(msg.sender) {}

    function registerAsset(string memory name, string memory fileType, bytes32 contentHash) 
        public returns (uint256) 
    {
        // Security Check: Prevent duplicates
        require(!hashExists[contentHash], "Error: This logo hash is already registered.");

        uint256 tokenId = _nextTokenId++;
        
        // Mint the NFT
        _safeMint(msg.sender, tokenId);

        // Store Metadata
        idToAsset[tokenId] = AssetMetadata({
            name: name,
            fileType: fileType,
            contentHash: contentHash,
            registeredBy: msg.sender,
            timestamp: block.timestamp
        });

        // Mark hash as used
        hashExists[contentHash] = true;

        emit AssetRegistered(tokenId, name, contentHash);
        return tokenId;
    }

    function verifyLogoIntegrity(uint256 tokenId, bytes32 providedHash) 
        public view returns (bool, string memory) 
    {
        if (idToAsset[tokenId].contentHash == providedHash) {
            return (true, "Logo is authentic.");
        } else {
            return (false, "Warning: logo does not match.");
        }
    }

    function getAsset(uint256 tokenId) public view returns (AssetMetadata memory) {
        return idToAsset[tokenId];
    }
}