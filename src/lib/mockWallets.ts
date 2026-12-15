import { Wallet } from 'ethers'

export interface MockWalletIdentity {
  address: string
  privateKey: string
  publicKey: string
}

// Shared mock AlchemyPay wallet across all browser sessions/routes.
// Read from VITE_ALCHEMY_TESTNET_PRIVATE_KEY (testnet-only key, never a mainnet wallet).
function resolveAlchemyPrivateKey(): string {
  const envKey = (import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_ALCHEMY_TESTNET_PRIVATE_KEY
  const candidate = (envKey ?? '').trim()
  if (!/^0x[0-9a-fA-F]{64}$/.test(candidate)) {
    throw new Error('VITE_ALCHEMY_TESTNET_PRIVATE_KEY is not set or invalid')
  }
  return candidate
}

export function createEphemeralMonadWallet(): MockWalletIdentity {
  const wallet = Wallet.createRandom()
  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    publicKey: wallet.signingKey.publicKey,
  }
}

export function getOrCreatePersistentAlchemyPayWallet(): MockWalletIdentity {
  const wallet = new Wallet(resolveAlchemyPrivateKey())
  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    publicKey: wallet.signingKey.publicKey,
  }
}
