export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">CertVerify</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Decentralized certificate verification powered by blockchain technology and artificial intelligence.
            </p>
          </div>
         
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/institution/login" className="hover:text-white transition-colors">Institution Portal</a></li>
              <li><a href="/company/verify" className="hover:text-white transition-colors">Verify Certificate</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Technology</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs font-semibold">Blockchain</span>
              <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs font-semibold">AI/OCR</span>
              <span className="px-3 py-1 bg-green-600/20 text-green-300 rounded-full text-xs font-semibold">IPFS</span>
              <span className="px-3 py-1 bg-indigo-600/20 text-indigo-300 rounded-full text-xs font-semibold">Web3</span>
            </div>
          </div>
        </div>
       
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 CertVerify. All rights reserved. Built with Blockchain & AI.</p>
        </div>
      </div>
    </footer>
  );
}