
export interface UserWallet {
  userId: string;
  address: string;
  privateKey: string;
  balance: string;
}

export interface NFTToken {
  tokenId: string;
  name: string;
  assetKey: string;
  owner: string;
  contractAddress?: string;
  transactionHash?: string;
  createdAt: Date;
}
