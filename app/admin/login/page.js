'use client';
import { useState } from 'react';
import WalletConnect from '@/components/WalletConnect';

export default function AdminLogin() {
  const [walletAddress, setWalletAddress] = useState('');

  const handleConnect = (address) => {
    setWalletAddress(address);
  };

  const handleDisconnect = () => {
    setWalletAddress('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Portal
          </h1>
          <p className="text-gray-600">
            Connect your admin wallet to continue
          </p>
        </div>

        <div className="mb-6">
          <WalletConnect
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
            connectedAddress={walletAddress}
          />
        </div>

        {walletAddress && (
          <a
            href="/admin/dashboard"
            className="block w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-lg font-medium text-center transition-all"
          >
            Login as Admin
          </a>
        )}
      </div>
    </div>
  );
}