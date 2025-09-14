import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import {
  Wallet,
  TrendingUp,
  BarChart3,
  Network,
  Shield,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Network,
    title: 'Wallet On-Ramp Source Identification',
    description: 'Analyze incoming transactions to identify potential sources of funds from exchanges, other wallets, and DeFi protocols.',
  },
  {
    icon: TrendingUp,
    title: 'Inter-Wallet Flow Analysis',
    description: 'Visualize and track the movement of funds between multiple wallets controlled by the same user entity.',
  },
  {
    icon: Zap,
    title: 'Gas Fee Optimized P&L Calculation',
    description: 'Calculate profit and loss for crypto assets, accurately factoring in gas fees for all on-chain transactions.',
  },
  {
    icon: BarChart3,
    title: 'DeFi Protocol Exposure Dashboard',
    description: 'Aggregate and visualize your holdings across various DeFi protocols, highlighting potential concentration risks.',
  },
];

function WelcomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">CryptoFlow Insights</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-accent mx-auto mb-6 flex items-center justify-center shadow-card">
              <Wallet className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Unravel your crypto's{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                money story
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Know where it comes from and where it goes. Analyze fund flows, calculate P&L with gas optimization, and visualize DeFi protocol exposure.
            </p>
            <div className="mb-12">
              <ConnectButton />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-surface rounded-lg p-6 shadow-card border border-gray-200 text-left animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center mr-3">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Security Notice */}
          <div className="bg-accent-50 rounded-lg p-6 border border-accent-100">
            <div className="flex items-center justify-center mb-2">
              <Shield className="h-5 w-5 text-accent mr-2" />
              <span className="text-sm font-medium text-accent">Secure & Private</span>
            </div>
            <p className="text-sm text-gray-600">
              We only read public blockchain data. Your private keys never leave your wallet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WelcomePage;