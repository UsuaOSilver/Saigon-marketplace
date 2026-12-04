import { ethers } from 'ethers'

/**
 * Ask the browser wallet (MetaMask, or whatever ConnectKit connected) for
 * account access and return an ethers v5 provider and signer.
 * Replaces the discontinued web3modal v1 package.
 */
export async function getSigner() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('No browser wallet found. Install MetaMask or connect a wallet first.')
  }
  const provider = new ethers.providers.Web3Provider(window.ethereum)
  await provider.send('eth_requestAccounts', [])
  return { provider, signer: provider.getSigner() }
}
