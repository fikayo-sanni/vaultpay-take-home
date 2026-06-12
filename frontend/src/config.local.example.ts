import type { Address } from "viem";

// Template for local deploy addresses. Copied to config.local.ts on first `npm run dev`
// if missing; `npm run deploy:local` overwrites config.local.ts (gitignored).
export const TOKEN_ADDRESS = "0x0000000000000000000000000000000000000000" as Address;
export const VAULTPAY_ADDRESS = "0x0000000000000000000000000000000000000000" as Address;
