import React from 'react';
import { useTheme } from 'next-themes'
import { WagmiProvider, createConfig } from 'wagmi'
import { mainnet, polygon, polygonAmoy, sepolia } from 'wagmi/chains'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConnectKitProvider, getDefaultConfig } from 'connectkit'

// WalletConnect needs a free project id from https://cloud.reown.com
// Set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID in .env.local (it is safe to expose).
const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? ''

const config = createConfig(
	getDefaultConfig({
		appName: 'SAIGON_MARKETPLACE',
		walletConnectProjectId,
		chains: [polygon, mainnet, sepolia, polygonAmoy],
	})
)

const queryClient = new QueryClient()

const Web3Provider = ({ children }) => {
	const { resolvedTheme } = useTheme()

	return (
		<WagmiProvider config={config}>
			<QueryClientProvider client={queryClient}>
				<ConnectKitProvider mode={resolvedTheme as 'light' | 'dark'}>{children}</ConnectKitProvider>
			</QueryClientProvider>
		</WagmiProvider>
	)
}

export default Web3Provider
