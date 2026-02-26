'use client';
import { useState } from 'react';
import WalletConnect from '@/components/WalletConnect';

export default function InstitutionLogin() {
  const [walletAddress, setWalletAddress] = useState('');
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    institutionId: '',
    name: '',
    email: '',
    address: '',
    website: ''
  });

  const handleConnect = (address) => {
    setWalletAddress(address);
    // Mock status check
    if (address === "0x1234...5678") {
      setStatus('approved');
    } else {
      setStatus('');
    }
  };

  const handleDisconnect = () => {
    setWalletAddress('');
    setStatus('');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('pending');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Institution Registration
          </h1>
          <p className="text-gray-600">
            Connect your wallet and register your institution
          </p>
        </div>

        <div className="mb-6">
          <WalletConnect
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
            connectedAddress={walletAddress}
          />
        </div>

        {/* Approved Status */}
        {status === 'approved' && (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center mb-3">
              <div className="bg-green-500 rounded-full p-2 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-800">Application Approved!</h3>
            </div>
            <p className="text-green-700 font-medium mb-2">
              Your institution has been approved by the admin.
            </p>
            <p className="text-green-600 text-sm">
              Redirecting to certificate upload page...
            </p>
          </div>
        )}

        {/* Pending Status */}
        {status === 'pending' && (
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 mb-6">
            <div className="flex items-center mb-3">
              <div className="bg-yellow-500 rounded-full p-2 mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-yellow-800">Pending Approval</h3>
            </div>
            <p className="text-yellow-700 font-medium mb-2">
              Your registration is pending admin approval.
            </p>
            <p className="text-yellow-600 text-sm">
              Please check back later or contact the administrator.
            </p>
          </div>
        )}

        {/* Registration Form */}
        {walletAddress && !status && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Institution ID *
              </label>
              <input
                type="text"
                name="institutionId"
                value={formData.institutionId}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., UNI_001"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Institution Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., University of Technology"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="contact@institution.edu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Physical Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Full institution address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Website (Optional)
              </label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://institution.edu"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
            >
              Register Institution
            </button>
          </form>
        )}
      </div>
    </div>
  );
}