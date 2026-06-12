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

| Area Status |

|------|--------|

| `contracts/VaultPay.sol` | I added some functions to `contracts/VaultPay.sol` like `createPayment` `claimPayment` `cancelPayment` and `getPayment`. I also made sure that these functions follow the CEI ordering. I used `SafeERC20`. Made sure that deadlines are enforced. I also added some custom errors to handle any problems that might come up.

Test/VaultPay.test.ts` | I wrote some tests for `test/VaultPay.test.ts`. All 9 tests are passing. These tests cover the paths and some security edge cases. For example I tested what happens when someone tries to claim a payment after it has expired. I also tested what happens when someone who did not make a payment tries to cancel it.. I tested what happens when someone tries to claim or cancel a payment with an unknown id.

| `Frontend/` | I worked on the `frontend/` area. Now users can connect their wallets. See their balance. They can also use the faucet to get some tokens. They can approve payments. Create, claim or cancel payments. The transaction status is also. It is updated after the transaction is confirmed on the blockchain.

Scripts/deploy.ts` | I updated `scripts/deploy.ts` to automatically write the `TOKEN_ADDRESS` and `VAULTPAY_ADDRESS` to `frontend/src/config.ts` after deployment.

The `config.ts` file that I committed has zero addresses in it. So if you want to review the code you should run `npm run deploy:local` after starting the node. The output of the deployment is, in the `deployments/` folder, which is ignored by git.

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
