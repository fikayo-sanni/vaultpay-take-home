# VaultPay

Build a small EVM payment dApp with virtual ERC20 `tUSD`. Use local Hardhat only — do not use mainnet or real assets.

## Requirements

Implement `contracts/VaultPay.sol`, tests in `test/VaultPay.test.ts`, and the React UI in `frontend/`.

**Contract**

- `createPayment` — escrow `tUSD`, store payment, emit `PaymentCreated`
- `claimPayment` — recipient only, emit `PaymentClaimed`
- `cancelPayment` — payer only after deadline, refund payer, emit `PaymentCancelled`
- `getPayment` — return payment details

**UI**

Wallet connect, balance, faucet, approve, create/claim/cancel payment, transaction status.

## Setup

From the repo root:

```bash
npm install
npm run compile
npm run test
```

Run the local stack in **three terminals** (keep each process running):

| Terminal | Command | Purpose |
|----------|---------|---------|
| 1 | `npm run node` | Hardhat JSON-RPC (port **8545**) |
| 2 | `npm run deploy:local` | Deploy `MockTUSD` + `VaultPay` (run after terminal 1 is up) |
| 3 | `cd frontend && npm install && npm run dev` | Vite dev server (port **5173**) |

After deploy, `frontend/src/config.local.ts` is written automatically with `TOKEN_ADDRESS` and `VAULTPAY_ADDRESS` (gitignored; tracked `config.ts` re-exports from it).

**App (browser):** after `npm run dev`, open **[http://127.0.0.1:5173/](http://127.0.0.1:5173/)** (recommended on Windows). [http://localhost:5173/](http://localhost:5173/) should work as well once the server is listening on IPv4.

**Blockchain (MetaMask):** add a custom network with RPC `http://127.0.0.1:8545`, chain ID `31337`. Import a Hardhat test account private key from the `npm run node` output. Do not use port 5173 for MetaMask; that port is only the web UI.

**If you see `ERR_CONNECTION_REFUSED`:** the dev server is not running, or it was only bound to IPv6. Stop the frontend (`Ctrl+C`), run `npm run dev` again from `frontend/`, then use **http://127.0.0.1:5173/** (not port 8545). In a separate terminal, `netstat -ano | findstr 5173` should show `0.0.0.0:5173` or `127.0.0.1:5173`, not only `[::1]:5173`.

## Security notes

`VaultPay` uses OpenZeppelin `SafeERC20`, `ReentrancyGuard`, and custom errors. State updates follow checks-effects-interactions: escrow records are written before `transferFrom`, and status is set before outbound transfers on claim/cancel. Recipients cannot claim after the deadline (`PaymentExpired`); only the payer can cancel after expiry (`NotPayer`); unknown or settled payments revert with `PaymentNotFound` / `PaymentNotActive`.

## Screenshots

UI captures from a local run (`screenshots/`):

| | |
|---|---|
| Wallet connected on Hardhat | Faucet transaction confirmed |
| ![Wallet connected](screenshots/connected.png) | ![Faucet confirmed](screenshots/transaction.png) |

- **`screenshots/connected.png`** — MetaMask connected to the app; wallet address and balance visible.
- **`screenshots/transaction.png`** — Successful faucet flow with on-chain confirmation in the app and MetaMask activity.

## Submission

### Implementation summary

I made some changes to an areas of the code. Here are the details:

| Area                     | Status                                                                                                                                                                                                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contracts/VaultPay.sol` | Added `createPayment`, `claimPayment`, `cancelPayment`, and `getPayment`. Ensured all functions follow the Checks-Effects-Interactions (CEI) pattern, use `SafeERC20`, and enforce payment deadlines. Added custom errors for invalid operations and edge cases. |
| `test/VaultPay.test.ts`  | Added test coverage for the contract. All 9 tests are passing. Tests cover core functionality and security-related edge cases, including claiming expired payments, unauthorized cancellation attempts, and claim/cancel operations using unknown payment IDs.   |
| `frontend/`              | Implemented wallet connection, balance display, token faucet integration, payment approval flow, and the ability to create, claim, and cancel payments. Added transaction status updates that reflect confirmation status on-chain.                              |
| `scripts/deploy.ts`      | Updated deployment script to automatically write `TOKEN_ADDRESS` and `VAULTPAY_ADDRESS` to `frontend/src/config.ts` after deployment.                                                                                                                            |

### Notes

The committed `frontend/src/config.ts` contains zero addresses by default.

To review the application locally:

1. Start the local blockchain node.
2. Run:

```bash
npm run deploy:local
```

This will deploy the contracts and populate the frontend configuration with the deployed addresses.

Deployment artifacts are written to the `deployments/` directory, which is intentionally excluded from version control.


### Pre-submission checklist

1. **Tests** — from repo root: `npm run test` (expect 9 passing).
2. **Screenshots** — UI captures in `screenshots/` (wallet connected + at least one confirmed transaction).
3. **Git** — push `main` to GitHub. Local deploy addresses live only in gitignored `frontend/src/config.local.ts`.
4. **Smoke test** — run the three-terminal stack (node → deploy → frontend), connect MetaMask to chain `31337`, and walk through faucet → approve → create → claim (or cancel after expiry).

### Submit

Push the repository to GitHub and send the **public repository URL**.

Include:

- Completed contract, tests, and frontend
- UI screenshots in `screenshots/`
- This README (setup, security notes, screenshots, and submission section)
