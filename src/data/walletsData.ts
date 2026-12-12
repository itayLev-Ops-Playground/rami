
import { UserWallet, NFTToken } from '@/types/wallet';
import { ethers } from 'ethers';

// Generate wallets for existing users
const generateWalletForUser = (userId: string): UserWallet => {
  const wallet = ethers.Wallet.createRandom();
  return {
    userId,
    address: wallet.address,
    privateKey: wallet.privateKey,
    balance: '0.0'
  };
};

export const userWallets: UserWallet[] = [
  generateWalletForUser('admin-1'),
  generateWalletForUser('rami-1'),
  generateWalletForUser('contractor-1'),
  generateWalletForUser('lawyer-1'),
  generateWalletForUser('bank-1'),
];

export const nftTokens: NFTToken[] = [];
