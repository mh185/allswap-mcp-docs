---
slug: /
sidebar_position: 1
title: AllSwap Multi-Chain Address & Memo Validator Documentation
---

# AllSwap Multi-Chain Address & Memo Validator Documentation

**AllSwap** provides deterministic, offline-capable pre-flight address, checksum, and destination memo/tag validation across **46+ blockchain networks** — preventing irreversible cross-chain fund loss before transactions are broadcast.

- **Live Web Validator**: [https://allswap.io/tools/address-validator](https://allswap.io/tools/address-validator)
- **AllSwap Platform**: [https://allswap.io/](https://allswap.io/)
- **Security Guides**: [https://allswap.io/learn](https://allswap.io/learn)
- **GitHub SDK & MCP Server**: [https://github.com/mh185/multichain-memo-address-validator](https://github.com/mh185/multichain-memo-address-validator)
- **X (Twitter)**: [https://x.com/allswapio](https://x.com/allswapio)

## Why Pre-Flight Address & Memo Validation Matters

Cross-chain transfers and exchange deposits frequently fail or suffer permanent asset loss due to subtle format, checksum, or missing memo errors:

1. **Checksum Mismatches**: Unchecksummed EVM addresses bypass basic regex checks, whereas EIP-55 mixed-case Keccak-256 verification catches single-character typos immediately.
2. **Missing Destination Tags / Memos**: Custodial deposits on **XRP (Destination Tag)**, **XLM (Memo)**, **TON (Comment/Memo)**, **EOS / WAX / HIVE**, **Cosmos IBC (ATOM, OSMO, TIA, INJ, SEI)**, and **Hedera (HBAR)** are credited solely by memo/tag. Sending without a valid memo risks manual recovery fees or permanent loss.
3. **Lookalike Formats Across Ecosystems**: Solana Base58 addresses can resemble Sui/Aptos hex strings or Tron Base58Check addresses unless prefix bytes and SHA-256 double-hash / Blake2b / SS58 checksums are verified.
4. **Bech32 vs. Bech32m**: Bitcoin SegWit v0 (`bc1q...`) uses Bech32, while Taproot v1 (`bc1p...`) requires Bech32m (`0x2bc830a3` constant).

## Supported Address Standards & Networks (46+ Chains)

| Standard | Validation Method | Representative Networks |
| :--- | :--- | :--- |
| **EVM (EIP-55)** | 40-hex + Keccak-256 checksum | Ethereum, Arbitrum, Optimism, Base, Polygon, BSC, Avalanche, Mantle, Monad |
| **Bitcoin & UTXO** | Base58Check + Bech32 / Bech32m | Bitcoin, Litecoin, Dogecoin, Bitcoin Cash (CashAddr), Zcash |
| **Move & High-Speed L1** | Base58 Ed25519 / 32-byte hex | Solana, Sui, Aptos |
| **Cosmos SDK** | Bech32 HRP + length + Memo | Cosmos Hub, Osmosis, Celestia, Injective, Sei, dYdX |
| **Substrate** | SS58 Blake2b checksum | Polkadot, Kusama, Bittensor |
| **Tag / Memo Chains** | Address checksum + Memo rule | XRP, Stellar (XLM), TON, EOS, Hedera, Algorand, NEAR, Cardano, TRON |

## TypeScript, Valibot & MCP Integration

Install the multi-chain validator or integrate it directly with **Valibot** schemas and **Model Context Protocol (MCP)** AI wallet agents:

```ts
import { validateAddress, requiresMemo } from 'multichain-address-validator';

const check = validateAddress('0x71C7656EC7ab88b098defB751B7401B5f6d8976F', 'eth');
if (!check.valid) {
  throw new Error(check.error);
}
```

## Resources

- Try the interactive validator across 46+ chains at **[allswap.io/tools/address-validator](https://allswap.io/tools/address-validator)**
- Read cross-chain security deep dives at **[allswap.io/learn](https://allswap.io/learn)**
- Follow security updates on **[x.com/allswapio](https://x.com/allswapio)**
