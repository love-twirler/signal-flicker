# Signal Flicker (Built for Base)

Signal Flicker is a tiny, read-only script designed for fast validation inside the Base ecosystem. It focuses on confirming wallet connectivity, verifying the active network, and reading basic balance data from Base Sepolia.

---

## What this repository is meant for

This project is intentionally minimal and is useful when you need to:
- Check that Coinbase Wallet connects correctly to Base Sepolia  
- Confirm the expected chainId (84532)  
- Read an ETH balance without sending transactions  
- Open verified links on Basescan for confirmation  

All interactions are read-only.

---

## Repository Structure

- **app.signal-flicker.ts**  
  Minimal script that connects to Coinbase Wallet and reads data from Base Sepolia.

- **contracts/**  
  Solidity contracts deployed to Base Sepolia for testnet validation:
  - `errors.sol`
    
- **package.json**  
  Dependency manifest referencing Coinbase and Base repositories.

- **README.md**  
  Documentation describing purpose and validation context.

---

## Network Context

Base Sepolia  
chainId (decimal): 84532  
Explorer: https://sepolia.basescan.org  

---

## How it behaves

Signal Flicker connects to Coinbase Wallet using the Coinbase Wallet SDK and queries a public Base Sepolia RPC endpoint using viem. It retrieves wallet balance data and prints an explorer link for easy verification.

No transactions are signed or broadcast.

---

## License

MIT License  
Copyright (c) 2025 YOUR_NAME

---

## Author

GitHub: https://github.com/signal-flicker 

Email: love.twirler0c@icloud.com

---

## Testnet Deployment (Base Sepolia)

The following contracts were deployed on Base Sepolia to validate tooling and connectivity.

Network: Base Sepolia  
chainId (decimal): 84532  
Explorer: https://sepolia.basescan.org  

Contract errors.sol address:  
0xA001956256c1Bd7171696a1061EA8Ae083FB0362

Deployment and verification:
- https://sepolia.basescan.org/address/0xA001956256c1Bd7171696a1061EA8Ae083FB0362
- https://sepolia.basescan.org/0xA001956256c1Bd7171696a1061EA8Ae083FB0362/0#code  

These testnet deployments provide a lightweight environment for validating Base connectivity and read-only tooling.
