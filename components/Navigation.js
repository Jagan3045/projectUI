'use client';
import { useState } from 'react';

export default function Navigation() {
  const [walletAddress] = useState('');

  return (
    <nav className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                CertVerify
              </h1>
              <p className="text-xs text-gray-500 font-medium">Blockchain + AI Verification</p>
            </div>
          </div>

          {/* Conditional Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </a>
            <a href="/institution/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Institution
            </a>
            <a href="/company/verify" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Verify
            </a>
            <a href="/admin/login" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Admin
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}