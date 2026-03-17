import { ethers } from 'ethers'

// Contract ABI (minimal - only functions we need)
const CONTRACT_ABI = [
  "function issueTranscript(string memory prn, string memory ipfsCid, string memory docName) public",
  "function getTranscripts(string memory prn) public view returns (tuple(string ipfsCid, string docName, string studentPRN, address issuer, uint256 timestamp)[])",
  "function getTranscriptCount(string memory prn) public view returns (uint256)",
  "event TranscriptIssued(string indexed prn, string ipfsCid, address indexed issuer, uint256 timestamp, bytes32 docHash)"
]

// Get contract address from backend or use default
const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || ''

// Track pending transactions to prevent duplicates
let pendingTransaction: Promise<{ txHash: string; blockNumber: number }> | null = null

export async function issueTranscriptOnChain(
  contractAddress: string,
  prn: string,
  ipfsCid: string,
  docName: string
): Promise<{ txHash: string; blockNumber: number }> {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed. Please install MetaMask extension.')
  }

  // If there's already a pending transaction, wait for it
  if (pendingTransaction) {
    throw new Error('A transaction is already pending. Please wait for it to complete.')
  }

  // Check if MetaMask is connected
  const accounts = await window.ethereum.request({ method: 'eth_accounts' })
  if (accounts.length === 0) {
    throw new Error('MetaMask is not connected. Please connect your wallet first.')
  }

  const chainId = await window.ethereum.request({ method: 'eth_chainId' })
  const sepoliaChainId = '0xaa36a7' // 11155111 in hex for Sepolia
  
  if (chainId !== sepoliaChainId) {
    try {
      console.log('Switching to Sepolia network...')
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: sepoliaChainId }],
      })
      console.log('✅ Switched to Sepolia')
    } catch (switchError: any) {
      console.error('Network switch failed:', switchError)
      throw new Error(`Please switch MetaMask to Ethereum Sepolia testnet. Current Chain ID: ${parseInt(chainId, 16)}. Manual switch required.`)
    }
  }

  // Create transaction promise
  pendingTransaction = (async () => {
    try {
      console.log('🔗 Creating contract connection...')
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      console.log('👤 Signer:', await signer.getAddress())
      
      const contract = new ethers.Contract(contractAddress, CONTRACT_ABI, signer)
      console.log('📝 Contract loaded at:', contractAddress)

      console.log('📤 Submitting transaction to Sepolia...')
      const tx = await contract.issueTranscript(prn, ipfsCid, docName)
      console.log('✅ Transaction submitted:', tx.hash)
      
      console.log('⏳ Waiting for transaction to be mined...')
      const receipt = await tx.wait(1)
      
      if (!receipt) {
        throw new Error('Transaction was not mined')
      }

      console.log('✅ Transaction confirmed on block:', receipt.blockNumber)
      pendingTransaction = null
      return {
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber
      }
    } catch (error: any) {
      pendingTransaction = null
      console.error('❌ Transaction error:', error)
      
      if (error.message?.includes('already pending') || error.code === -32002) {
        throw new Error('A MetaMask request is already pending. Please approve or reject it first.')
      }
      throw error
    }
  })()

  return pendingTransaction
}

export async function getContractAddress(): Promise<string> {
  // Try to get from backend API
  try {
    const response = await fetch('http://localhost:5001/api/contract-address')
    if (response.ok) {
      const data = await response.json()
      return data.address
    }
  } catch (error) {
    console.warn('Could not fetch contract address from backend')
  }
  
  // Fallback to environment variable
  return CONTRACT_ADDRESS
}

