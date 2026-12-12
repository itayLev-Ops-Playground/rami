
import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { UserWallet, NFTToken } from '@/types/wallet';
import { userWallets, nftTokens } from '@/data/walletsData';
import { Asset } from '@/types/asset';

// AssetNFT contract ABI (from compiled contract)
const NFT_CONTRACT_ABI = [
  "function mint(address to, string memory assetKey) public returns (uint256)",
  "function ownerOf(uint256 tokenId) public view returns (address)",
  "function tokenURI(uint256 tokenId) public view returns (string)",
  "function getAssetKey(uint256 tokenId) public view returns (string)",
  "function getTokenIdByAssetKey(string memory assetKey) public view returns (uint256)",
  "function isAssetTokenized(string memory assetKey) public view returns (bool)",
  "event AssetTokenized(uint256 indexed tokenId, string assetKey, address owner)"
];

export const useNFT = () => {
  const [wallets, setWallets] = useState<UserWallet[]>(userWallets);
  const [tokens, setTokens] = useState<NFTToken[]>(nftTokens);
  const [isLoading, setIsLoading] = useState(false);
  
  // Ganache default RPC URL
  const GANACHE_RPC_URL = 'http://127.0.0.1:7545';
  // Update this address after deploying your contract to Ganache
  const NFT_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with actual contract address

  const getProvider = () => {
    try {
      return new ethers.JsonRpcProvider(GANACHE_RPC_URL);
    } catch (error) {
      console.error('Failed to connect to Ganache:', error);
      return null;
    }
  };

  const tokenizeAsset = async (asset: Asset, parcelBlockKey: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    try {
      const provider = getProvider();
      if (!provider) {
        throw new Error('Cannot connect to Ganache. Make sure Ganache is running on port 7545.');
      }

      // Get admin wallet (assuming admin mints the NFTs)
      const adminWallet = wallets.find(w => w.userId === 'admin-1');
      if (!adminWallet) {
        throw new Error('Admin wallet not found');
      }

      const signer = new ethers.Wallet(adminWallet.privateKey, provider);
      const contract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_CONTRACT_ABI, signer);

      // Check if asset is already tokenized
      const isTokenized = await contract.isAssetTokenized(parcelBlockKey);
      if (isTokenized) {
        throw new Error('Asset already tokenized');
      }

      // Mint NFT
      const tx = await contract.mint(adminWallet.address, parcelBlockKey);
      const receipt = await tx.wait();

      // Get the token ID from the event
      const event = receipt.events?.find((e: any) => e.event === 'AssetTokenized');
      const tokenId = event?.args?.tokenId?.toString();

      // Create NFT token record
      const newToken: NFTToken = {
        tokenId: tokenId || Date.now().toString(),
        name: parcelBlockKey,
        assetKey: parcelBlockKey,
        owner: adminWallet.address,
        contractAddress: NFT_CONTRACT_ADDRESS,
        transactionHash: tx.hash,
        createdAt: new Date()
      };

      setTokens(prev => [...prev, newToken]);
      
      return { success: true };
    } catch (error: any) {
      console.error('Tokenization failed:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to tokenize asset' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const updateWalletBalance = async (wallet: UserWallet) => {
    try {
      const provider = getProvider();
      if (!provider) return;

      const balance = await provider.getBalance(wallet.address);
      const balanceInEth = ethers.formatEther(balance);
      
      setWallets(prev => 
        prev.map(w => 
          w.userId === wallet.userId 
            ? { ...w, balance: balanceInEth }
            : w
        )
      );
    } catch (error) {
      console.error('Failed to update wallet balance:', error);
    }
  };

  const getWalletByUserId = (userId: string) => {
    return wallets.find(w => w.userId === userId);
  };

  return {
    wallets,
    tokens,
    isLoading,
    tokenizeAsset,
    updateWalletBalance,
    getWalletByUserId,
    isGanacheConnected: !!getProvider()
  };
};
