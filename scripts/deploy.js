
const { ethers } = require("hardhat");

async function main() {
    console.log("Deploying AssetNFT contract...");

    // Get the ContractFactory and Signers
    const AssetNFT = await ethers.getContractFactory("AssetNFT");
    const [deployer] = await ethers.getSigners();

    console.log("Deploying contracts with the account:", deployer.address);
    console.log("Account balance:", (await deployer.getBalance()).toString());

    // Deploy the contract
    const assetNFT = await AssetNFT.deploy();
    await assetNFT.deployed();

    console.log("AssetNFT deployed to:", assetNFT.address);
    console.log("Contract owner:", await assetNFT.owner());

    // Save the contract address for frontend use
    const fs = require('fs');
    const contractAddress = {
        AssetNFT: assetNFT.address
    };
    
    fs.writeFileSync('contract-address.json', JSON.stringify(contractAddress, null, 2));
    console.log("Contract address saved to contract-address.json");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
