
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract AssetNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _nextTokenId = 1;

    // Mapping from token ID to asset key (parcel/block)
    mapping(uint256 => string) private _tokenAssetKeys;
    
    // Mapping from asset key to token ID
    mapping(string => uint256) private _assetKeyToTokenId;
    
    // Event emitted when an asset is tokenized
    event AssetTokenized(uint256 indexed tokenId, string assetKey, address owner);

    constructor() ERC721("Asset NFT", "ANFT") Ownable(msg.sender) {}

    function mint(address to, string memory assetKey) public onlyOwner returns (uint256) {
        // Check if asset is already tokenized
        require(_assetKeyToTokenId[assetKey] == 0, "Asset already tokenized");
        
        uint256 tokenId = _nextTokenId++;
        
        // Store the mapping
        _tokenAssetKeys[tokenId] = assetKey;
        _assetKeyToTokenId[assetKey] = tokenId;
        
        _safeMint(to, tokenId);
        
        // Set token URI (you can customize this)
        string memory uri = string(abi.encodePacked("https://api.example.com/metadata/", assetKey));
        _setTokenURI(tokenId, uri);
        
        emit AssetTokenized(tokenId, assetKey, to);
        return tokenId;
    }

    function getAssetKey(uint256 tokenId) public view returns (string memory) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        return _tokenAssetKeys[tokenId];
    }

    function getTokenIdByAssetKey(string memory assetKey) public view returns (uint256) {
        return _assetKeyToTokenId[assetKey];
    }

    function isAssetTokenized(string memory assetKey) public view returns (bool) {
        return _assetKeyToTokenId[assetKey] != 0;
    }

    // Override required functions
    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
