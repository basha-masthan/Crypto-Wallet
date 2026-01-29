const bip39 = require('bip39');
const { BIP32Factory } = require('bip32');
const ecc = require('tiny-secp256k1');
const bitcoin = require('bitcoinjs-lib');
const { ethers } = require('ethers');
const TronWebLib = require('tronweb');
const TronWeb = TronWebLib.TronWeb || TronWebLib; // Handle different export structures

const bip32 = BIP32Factory(ecc);

const generateMultiChainWallet = async () => {
    // 1. Generate Mnemonic
    const mnemonic = bip39.generateMnemonic();
    const seed = await bip39.mnemonicToSeed(mnemonic);

    // 2. Derive Keys for different chains
    const root = bip32.fromSeed(seed);

    // --- Bitcoin Testnet (m/44'/1'/0'/0/0) ---
    const btcPath = "m/44'/1'/0'/0/0";
    const btcNode = root.derivePath(btcPath);
    // Use p2pkh for legacy addresses or p2wpkh for SegWit. Prompt says p2pkh or p2wpkh.
    // Let's use p2pkh (legacy) as it's often simpler for viewing, but p2wpkh is more modern.
    // Prompt mentions p2pkh.
    const { address: btcAddress } = bitcoin.payments.p2pkh({
        pubkey: btcNode.publicKey,
        network: bitcoin.networks.testnet,
    });

    // --- Ethereum Sepolia (m/44'/60'/0'/0/0) ---
    // Note: Standard ETH path is 60'. Sepolia uses same derivation.
    const ethPath = "m/44'/60'/0'/0/0";
    // Ethers v6 usage
    const ethWallet = ethers.HDNodeWallet.fromPhrase(mnemonic, null, ethPath);
    const ethAddress = ethWallet.address;

    // --- TRON Nile (m/44'/195'/0'/0/0) ---
    const tronPath = "m/44'/195'/0'/0/0";
    const tronNode = root.derivePath(tronPath);
    const tronPrivateKey = Buffer.from(tronNode.privateKey).toString('hex');

    // Instantiate TronWeb with Nile Testnet config (or dummy)
    const tronWeb = new TronWeb({
        fullHost: 'https://nile.trongrid.io', // Nile Testnet
        // We don't need private key in constructor for this
    });

    // Convert to TRON address
    console.log('Tron Private Key (hex):', tronPrivateKey);
    const tronAddress = tronWeb.address.fromPrivateKey(tronPrivateKey);
    console.log('Tron Address Result:', tronAddress);

    if (!tronAddress) {
        // Fallback: manually derive address from public key if TronWeb fails
        // But let's see the log first.
        console.error("Failed to generate Tron address");
    }

    return {
        mnemonic,
        addresses: {
            btc_testnet: btcAddress,
            eth_sepolia: ethAddress,
            tron_nile: tronAddress
        }
    };
};

module.exports = { generateMultiChainWallet };
