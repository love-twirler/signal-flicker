// app.signal-flicker.ts
import CoinbaseWalletSDK from "@coinbase/wallet-sdk";
import { createPublicClient, http, formatEther } from "viem";
import { baseSepolia } from "viem/chains";

const RPC = "https://sepolia.base.org";
const CHAIN_ID = 84532;

const sdk = new CoinbaseWalletSDK({
  appName: "Signal Flicker (Built for Base)",
});

const client = createPublicClient({
  chain: baseSepolia,
  transport: http(RPC),
});

async function run() {
  const provider = sdk.makeWeb3Provider(RPC, CHAIN_ID);
  const accounts = (await provider.request({
    method: "eth_requestAccounts",
  })) as string[];

  const address = accounts[0];
  const balance = await client.getBalance({
    address: address as `0x${string}`,
  });

  console.log("Network: Base Sepolia");
  console.log("chainId:", CHAIN_ID);
  console.log("Wallet:", address);
  console.log("Balance:", formatEther(balance), "ETH");
  console.log("Explorer:", `https://sepolia.basescan.org/address/${address}`);
}

run();
