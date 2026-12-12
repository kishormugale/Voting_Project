// REMOVE THIS LINE:
// import { connectMetaMask, signMessage } from '../js/web3-auth.js';

// KEEP ONLY THESE FUNCTION DECLARATIONS:
export async function connectMetaMask() {
  if (!window.ethereum) throw new Error('Please install MetaMask');
  
  try {
    const accounts = await window.ethereum.request({ 
      method: 'eth_requestAccounts' 
    });
    return accounts;
  } catch (error) {
    throw new Error(`MetaMask connection failed: ${error.message}`);
  }
}

export async function signMessage(message) {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  
  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    return await signer.signMessage(message);
  } catch (error) {
    throw new Error(`Signing failed: ${error.message}`);
  }
}