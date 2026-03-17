# Decentralized Student Transcript Ledger

Blockchain-based system for managing and verifying student transcripts using Ethereum smart contracts and IPFS storage.

## 🚀 Quick Start

### Option 1: Local Development (Hardhat)

```bash
# Terminal 1 - Start local blockchain
cd contract && npx hardhat node

# Terminal 2 - Deploy contract
cd contract && npx hardhat run scripts/deploy-local.js --network localhost

# Terminal 3 - Backend
cd backend && npm run dev

# Terminal 4 - Frontend
cd frontend && npm run dev
```

### Option 2: Sepolia Testnet (Recommended)

**For detailed setup instructions, see [SEPOLIA_SETUP.md](./SEPOLIA_SETUP.md)**

Quick steps:
1. Get Alchemy or Infura API key
2. Get test ETH from faucet
3. Configure `.env` files with API keys and private key
4. Deploy: `cd contract && npx hardhat run scripts/deploy.js --network sepolia`
5. Start backend and frontend

**Every uploaded transcript will create a real transaction on Ethereum Sepolia!**

## ✅ How It Works

### Transcript Upload Flow:
1. **IPFS Upload** - File uploaded to Pinata IPFS (always succeeds)
2. **Blockchain Transaction** - MetaMask prompts user to sign transaction
3. **Success Message** - User sees confirmation with transaction hash
4. **Fallback** - If blockchain fails, transcript is saved (user can retry)

### No More RPC Errors:
- Backend only handles IPFS uploads (no blockchain dependency)
- Frontend handles all blockchain transactions via MetaMask
- Automatic retry logic with exponential backoff
- Clear error messages to users

## 🔐 Security

- **Never commit `.env` files** - They contain API keys and private keys
- Use `.env.example` files as templates
- Keep your Pinata API keys and wallet private key secret
- For production: Use secure vault systems (AWS Secrets Manager, etc.)

## 📁 Project Structure

```
├── backend/     # Express.js API
├── frontend/    # Next.js frontend
└── contract/    # Solidity smart contracts
```

## 📝 API Endpoints

- `POST /api/students` - Register student
- `GET /api/students` - List all students
- `POST /api/transcripts` - Upload transcript
- `GET /api/transcripts/:prn` - Get transcripts by PRN

## 🛠️ Technologies

- Frontend: Next.js, React, TypeScript, ethers.js
- Backend: Node.js, Express
- Blockchain: Solidity, Hardhat
- Storage: Pinata IPFS, Local JSON files

## 📄 License

MIT License
