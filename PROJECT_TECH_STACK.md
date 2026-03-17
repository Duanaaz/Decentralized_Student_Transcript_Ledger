# Complete Project Tech Stack & Architecture

## 📊 Project Overview

**Decentralized Student Transcript Ledger** - A blockchain-based system that stores student transcripts immutably on Ethereum Sepolia testnet, with files on IPFS/Pinata and metadata in MongoDB or JSON files.

---

## 🏗️ Full Technology Stack

### **Frontend** (User Interface)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | ^13.x | React framework with SSR, routing, built-in optimization |
| **React** | ^18.x | UI component library |
| **TypeScript** | ^5.x | Static typing for JavaScript |
| **ethers.js** | ^6.9.0 | Blockchain interaction (contract calls, wallet connection) |
| **Axios** | ^1.6.2 | HTTP client for API calls |
| **MetaMask** | Browser Extension | User wallet for signing transactions |

### **Backend** (API Server)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | ^18.x | JavaScript runtime |
| **Express.js** | ^4.18.2 | Web framework for REST API |
| **Multer** | ^1.4.5 | File upload middleware |
| **Mongoose** | ^8.0.3 | MongoDB object mapper (optional) |
| **CORS** | ^2.8.5 | Cross-origin requests handling |
| **dotenv** | ^16.3.1 | Environment variables management |
| **ethers.js** | ^6.9.0 | Blockchain provider & signer (for backend TX) |

### **Blockchain** (Smart Contracts)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Solidity** | ^0.8.20 | Smart contract language |
| **Hardhat** | ^2.x | Ethereum development framework |
| **Alchemy / Infura** | - | RPC endpoints for Sepolia testnet |
| **Sepolia Testnet** | - | Ethereum test network (not mainnet) |
| **OpenZeppelin** | ^4.9 | Solidity security libraries (optional) |

### **Storage** (Data Persistence)
| Technology | Version | Purpose |
|------------|---------|---------|
| **IPFS (Pinata)** | - | Distributed file storage for transcripts |
| **MongoDB** | - | Centralized database (optional) |
| **JSON Files** | - | File-based storage (local fallback) |

### **DevOps & Tools**
| Technology | Purpose |
|------------|---------|
| **npm / npx** | Package manager & script runner |
| **Hardhat Local Node** | Local blockchain for testing |
| **MetaMask** | Wallet interface for Sepolia |
| **Sepolia Etherscan** | Block explorer for verification |
| **Pinata Dashboard** | IPFS file management |

---

## 🎯 Project Architecture

### **System Design Diagram**

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js + React)                  │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Login Pages  │  │ Dashboard    │  │ Upload Form  │          │
│  │              │  │              │  │              │          │
│  │ - Institution│  │ - Students   │  │ - File input │          │
│  │ - Student    │  │ - Transcripts│  │ - Metadata   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                           ▼                                     │
│                   ┌──────────────┐                              │
│                   │ ethers.js    │                              │
│                   │ MetaMask API │                              │
│                   └──────────────┘                              │
└─────────────────────────────────────────────────────────────────┘
         │                                       │
         │ HTTP/REST                            │ Ethereum JSON-RPC
         │                                       │
         ▼                                       ▼
┌─────────────────────────┐         ┌─────────────────────────┐
│   Backend (Express.js)  │         │  Ethereum Sepolia       │
│                         │         │  (Smart Contracts)      │
│ ┌─────────────────────┐ │         │                         │
│ │ Routes              │ │         │ TranscriptLedger.sol    │
│ │ - /api/students     │ │         │                         │
│ │ - /api/transcripts  │ │         │ - issueTranscript()     │
│ │ - /api/contract-*   │ │         │ - getTranscripts()      │
│ └─────────────────────┘ │         │ - Events                │
│                         │         └─────────────────────────┘
│ ┌─────────────────────┐ │
│ │ IPFS Upload Logic   │ │
│ │ - Pinata API calls  │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Database Layer      │ │
│ │ - MongoDB/JSON      │ │
│ └─────────────────────┘ │
└─────────────────────────┘
         │                │
         ▼                ▼
   ┌──────────┐   ┌──────────────┐
   │ Pinata   │   │ MongoDB /    │
   │ IPFS     │   │ JSON Files   │
   │ Storage  │   │ Database     │
   └──────────┘   └──────────────┘
```

---

## 📁 Project Directory Structure

```
decentralized_student_transcript_ledger/
│
├── frontend/                           # Next.js React Application
│   ├── pages/
│   │   ├── index.tsx                  # Home page
│   │   ├── login/
│   │   │   ├── student.tsx            # Student login
│   │   │   └── institution.tsx        # Institution login
│   │   └── institution/
│   │       ├── index.tsx              # Dashboard
│   │       ├── create-transcript.tsx  # Upload transcripts
│   │       └── students.tsx           # View students
│   │
│   ├── utils/
│   │   ├── metamask.ts               # MetaMask integration
│   │   └── contract.ts               # Blockchain calls
│   │
│   ├── styles/                        # CSS files
│   ├── .env                           # Environment variables
│   ├── next.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── backend/                           # Node.js Express API
│   ├── routes/
│   │   ├── students.js               # Student APIs
│   │   ├── transcripts.js            # Transcript APIs
│   │   └── contract.js               # Contract address API
│   │
│   ├── models/
│   │   ├── Student.js                # MongoDB schema
│   │   ├── Transcript.js             # MongoDB schema
│   │   ├── StudentFile.js            # File storage model
│   │   └── TranscriptFile.js         # File storage model
│   │
│   ├── utils/
│   │   ├── ipfs.js                  # Pinata IPFS upload
│   │   ├── contract.js              # Blockchain utilities
│   │   └── database.js              # Database helpers
│   │
│   ├── data/                         # Local storage
│   │   ├── students.json
│   │   └── transcripts.json
│   │
│   ├── .env                          # Environment variables
│   ├── server.js                     # Express app setup
│   ├── package.json
│   └── package-lock.json
│
├── contract/                         # Solidity Smart Contract
│   ├── contracts/
│   │   └── TranscriptLedger.sol     # Main contract
│   │
│   ├── scripts/
│   │   ├── deploy.js               # Deploy to Sepolia
│   │   └── deploy-local.js         # Deploy locally
│   │
│   ├── test/                        # Contract tests
│   ├── artifacts/                   # Compiled contracts
│   ├── .env                         # Environment variables
│   ├── hardhat.config.js            # Hardhat configuration
│   └── package.json
│
├── docs/                            # Documentation
│   ├── SEPOLIA_SETUP.md
│   ├── QUICK_START_SEPOLIA.md
│   ├── CHANGES_SUMMARY.md
│   ├── BLOCKCHAIN_DEBUG.md
│   ├── PROJECT_TECH_STACK.md
│   └── README.md
│
└── .gitignore                       # Git ignore rules
```

---

## 🔄 Data Flow

### **Complete Transcript Upload Flow**

```
1. USER ACTION
   └─ Institution user opens dashboard
      └─ Searches for student PRN
         └─ Fills transcript form
            └─ Selects PDF file
               └─ Clicks "Create Transcript"

2. FRONTEND PROCESSING
   └─ Validates form data
      └─ Creates FormData object with file
         └─ Sends POST to backend
            └─ Waits for response
               └─ Shows "✅ Uploading..."

3. BACKEND PROCESSING (IPFS)
   └─ Receives file from FormData
      └─ Validates student exists
         └─ Uploads file to Pinata IPFS
            └─ Gets IPFS CID
               └─ Saves transcript to database
                  └─ Returns IPFS CID to frontend

4. FRONTEND SUCCESS
   └─ Shows "✅ Transcript uploaded to IPFS!"
      └─ Gets contract address
         └─ Prompts MetaMask (if connected)
            └─ User confirms in wallet
               └─ ethers.js submits TX to Sepolia

5. BLOCKCHAIN PROCESSING
   └─ Transaction submitted to Sepolia RPC (Alchemy/Infura)
      └─ MetaMask signs transaction
         └─ Transaction enters mempool
            └─ Sepolia validators confirm
               └─ Transaction mined on block

6. BLOCKCHAIN SUCCESS
   └─ Frontend receives transaction hash
      └─ Updates database with txHash
         └─ Shows "✅ Blockchain verified!"
            └─ Displays Etherscan link
               └─ User can verify on blockchain

7. FALLBACK (If blockchain fails)
   └─ Transcript still saved (IPFS works)
      └─ Shows "📝 Blockchain pending"
         └─ User can retry anytime
            └─ Transcript data never lost
```

---

## 🔑 Key Components Explained

### **1. Smart Contract (TranscriptLedger.sol)**

```solidity
Functions:
├─ issueTranscript(prn, ipfsCid, docName)
│  └─ Emits event on blockchain
│  └─ Stores transcript hash
│
├─ getTranscripts(prn)
│  └─ Returns all transcripts for student
│
└─ Events:
   └─ TranscriptIssued
      └─ Logged when transcript added
```

**Why Blockchain?**
- Immutable record (can't be changed)
- Timestamp (when issued)
- Issuer address (who created it)
- Public verification (anyone can check Etherscan)

---

### **2. IPFS Storage (Pinata)**

```
Why IPFS instead of server storage?
├─ Decentralized (files exist on many nodes)
├─ Immutable (content-addressed by hash)
├─ Cheap (no server storage costs)
├─ Permanent (IPFS nodes keep files alive)
└─ Privacy (can pin privately)

Data Flow:
PDF File (2MB)
    ▼
Pinata API
    ▼
IPFS Network
    ▼
CID (Content ID) - like "QmXXXXX..."
    ▼
Stored on blockchain & database
```

---

### **3. Database Layer**

```
Two Options:

Option 1: File-Based (Default)
├─ Students → backend/data/students.json
├─ Transcripts → backend/data/transcripts.json
└─ Good for: Development, testing

Option 2: MongoDB
├─ Students → MongoDB Atlas cloud
├─ Transcripts → MongoDB Atlas cloud
└─ Good for: Production, scaling
```

---

### **4. Authentication**

```
Current Implementation:
├─ Session-based (sessionStorage)
├─ No password hashing
├─ For demo purposes only

Production Should Have:
├─ JWT tokens
├─ Password hashing (bcrypt)
├─ Role-based access control
└─ API key authentication
```

---

## 🔐 Security Architecture

### **Current Security Measures**

```
Frontend Security:
├─ CORS enabled (only localhost)
├─ MetaMask wallet (user controls private key)
├─ Session validation (logged-in check)
└─ Input validation (form checks)

Backend Security:
├─ CORS validation
├─ Request validation
├─ File size limits (10MB)
├─ Environment variables (.env)
└─ No database injection (Mongoose/JSON safe)

Blockchain Security:
├─ Solidity audit (basic checks)
├─ Testnet only (not mainnet)
├─ User approval required (MetaMask)
└─ Transaction visibility (public on Etherscan)

Storage Security:
├─ IPFS file pinning (persistent)
├─ Database backups (MongoDB)
├─ Encryption at rest (TLS over HTTPS)
└─ Access control (API validation)
```

### **What's NOT Implemented (Yet)**

```
❌ User authentication (no passwords)
❌ Database encryption
❌ API rate limiting
❌ Admin access controls
❌ Audit logging
❌ Data retention policies
❌ GDPR compliance
```

---

## 🌐 Network Architecture

### **Sepolia Testnet vs Mainnet**

```
SEPOLIA (Current)
├─ Test network
├─ Free test ETH
├─ Low gas costs
├─ For development & learning
└─ Can reset anytime

MAINNET (Future)
├─ Production network
├─ Real ETH costs
├─ High gas costs
├─ Real value
└─ Irreversible
```

### **RPC Providers**

```
Alchemy
├─ Free tier: 300 requests/second
├─ Paid: Higher limits
├─ Dashboard for monitoring
└─ https://www.alchemy.com/

Infura
├─ Free tier: Limited
├─ Paid: Higher limits
├─ Similar features
└─ https://www.infura.io/
```

---

## 📊 Data Models

### **Student Model**

```javascript
{
  _id: ObjectId,
  studentName: "John Doe",
  studentPRN: "2021001234",  // Permanent Registration Number
  email: "john@example.com",
  department: "Computer Science",
  year: "2023",
  registrationDate: Date,
  institution: "College Name"
}
```

### **Transcript Model**

```javascript
{
  _id: ObjectId,
  studentPRN: "2021001234",
  studentName: "John Doe",
  docName: "Final Semester Transcript",
  ipfsCid: "QmXXXXXXXX...",
  ipfsUrl: "https://gateway.pinata.cloud/ipfs/QmXXXX...",
  uploaderInstitution: "College Name",
  uploadDate: Date,
  metadata: {
    gpa: "8.5",
    degree: "Bachelor of Technology",
    semester: "8"
  },
  txHash: "0xabcd1234...",  // Blockchain transaction
  blockNumber: 5234567
}
```

---

## 🔗 API Endpoints

### **Student Endpoints**

```
POST /api/students
  └─ Register new student
  └─ Body: { studentName, studentPRN, email, department, year }

GET /api/students
  └─ List all students
  └─ Returns: [ { student objects } ]

GET /api/students/:prn
  └─ Get specific student
  └─ Returns: { student object }
```

### **Transcript Endpoints**

```
POST /api/transcripts
  └─ Upload transcript
  └─ Body: FormData with file + metadata
  └─ Returns: { transcript object with IPFS CID }

PUT /api/transcripts/:id
  └─ Update transcript with blockchain hash
  └─ Body: { txHash, blockNumber }
  └─ Returns: { updated transcript }

GET /api/transcripts
  └─ List all transcripts
  └─ Returns: [ { transcript objects } ]

GET /api/transcripts/:prn
  └─ Get transcripts for student
  └─ Returns: [ { transcripts for student } ]
```

### **Contract Endpoints**

```
GET /api/contract-address
  └─ Get deployed contract address
  └─ Returns: { address: "0x...", network: "sepolia" }
```

---

## 🚀 Deployment Architecture

### **Local Development**

```
Your Computer
├─ Frontend (localhost:3000)
├─ Backend (localhost:5001)
├─ Hardhat Node (localhost:8545) - Optional
├─ MetaMask - Connected to Sepolia
└─ Code Editor (VS Code)

Data Storage
├─ JSON files (backend/data/)
├─ IPFS via Pinata (cloud)
└─ Sepolia blockchain (testnet)
```

### **Production Deployment (Future)**

```
Cloud (AWS/GCP/Azure)
├─ Frontend (Vercel/Netlify)
├─ Backend (EC2/Cloud Run)
├─ Database (MongoDB Atlas/RDS)
└─ DNS & SSL

Blockchain
├─ Ethereum Mainnet
├─ RPC via Alchemy/Infura
└─ Gas fees in real ETH

Storage
├─ IPFS via Pinata
└─ CDN for faster access
```

---

## 🔄 Technology Interactions

### **Frontend ↔ Backend**

```
Next.js/React
    ▼
axios.post('/api/transcripts')
    ▼
Express.js
    ▼
Multer (file processing)
    ▼
Response: { ipfsCid, transcript }
```

### **Frontend ↔ Blockchain**

```
ethers.js
    ▼
MetaMask (user approval)
    ▼
Alchemy/Infura RPC
    ▼
Ethereum Sepolia
    ▼
Smart Contract execution
    ▼
Transaction receipt
```

### **Backend ↔ IPFS**

```
Express.js
    ▼
Axios to Pinata API
    ▼
Form-Data with file
    ▼
Pinata
    ▼
IPFS Network
    ▼
CID + URL
```

---

## 📈 Scalability Considerations

### **Current Limitations**

```
Frontend:
├─ Single-page app (no load balancing needed)
├─ Browser state management
└─ Works for 100-1000 concurrent users

Backend:
├─ Single Node.js instance
├─ File storage limits (JSON files)
├─ IPFS upload speed (network dependent)
└─ Works for 100s of transcripts

Blockchain:
├─ Gas costs increase with volume
├─ Sepolia testnet doesn't reflect mainnet speeds
└─ Contract is simple, should scale fine
```

### **To Scale to Production**

```
Frontend:
├─ Deploy to Vercel/Netlify CDN
├─ Add PWA capabilities
└─ Implement caching strategies

Backend:
├─ Use MongoDB Atlas (scalable database)
├─ Deploy multiple instances behind load balancer
├─ Implement Redis caching
├─ Use message queues (RabbitMQ, Kafka)

Blockchain:
├─ Monitor gas costs
├─ Consider Layer 2 solutions (Polygon, Arbitrum)
├─ Implement transaction batching
└─ Optimize smart contract

Storage:
├─ Use Pinata professional plan
├─ Implement CDN for file delivery
└─ Archive old transcripts
```

---

## 🎓 Learning Outcomes

This project teaches:

```
Web Development:
├─ Next.js SSR & routing
├─ React hooks & state management
├─ TypeScript for type safety
├─ REST API design
├─ Express.js middleware

Blockchain:
├─ Smart contract development (Solidity)
├─ Blockchain transactions & gas
├─ Wallet integration (MetaMask)
├─ Web3 concepts (decentralization)
└─ Sepolia testnet usage

DevOps:
├─ Environment variables management
├─ Local development setup
├─ Testnet deployment
├─ Debugging blockchain transactions
└─ IPFS/Pinata integration

Security:
├─ Authentication basics
├─ User data protection
├─ Smart contract security
├─ Private key management
└─ CORS & API security
```

