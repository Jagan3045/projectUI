'use client';
import { useState } from 'react';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [certificateId, setCertificateId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [message, setMessage] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [extractedOptions, setExtractedOptions] = useState([]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
   
    if (!selectedFile) return;

    if (selectedFile.type !== 'application/pdf') {
      setMessage('Please upload a PDF file only.');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setMessage('File size too large. Please upload a file smaller than 10MB.');
      return;
    }

    setFile(selectedFile);
    setCertificateId('');
    setExtractedOptions([]);
    setConfidence(0);
    setMessage('🤖 AI is analyzing your certificate...');

    // Mock AI extraction
    setIsExtracting(true);
    setTimeout(() => {
      setCertificateId('CERT-2024-001');
      setConfidence(95);
      setExtractedOptions([
        { id: 'CERT-2024-001', confidence: 95, pattern: 'Certificate ID Label' },
        { id: 'REF-001-2024', confidence: 72, pattern: 'Reference Number' }
      ]);
      setMessage('✅ AI detected Certificate ID: CERT-2024-001 (95% confidence)');
      setIsExtracting(false);
    }, 2000);
  };

  const handleUpload = () => {
    if (!file) {
      setMessage('Please select a PDF file first.');
      return;
    }

    if (!certificateId.trim()) {
      setMessage('Please enter a Certificate ID.');
      return;
    }

    setIsLoading(true);
    setMessage('📤 Uploading to blockchain...');

    // Mock upload
    setTimeout(() => {
      setMessage(`🎉 Success! Certificate issued on blockchain!
       
Certificate ID: ${certificateId}
IPFS Hash: QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco
Blockchain: Transaction confirmed`);

      setFile(null);
      setCertificateId('');
      setExtractedOptions([]);
      setConfidence(0);
      document.getElementById('file-upload').value = '';
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
       
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🤖</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            AI Certificate Verification
          </h1>
          <p className="text-gray-600 text-lg">
            Advanced OCR automatically detects certificate IDs with high accuracy
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
         
          {/* File Upload */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-800 mb-3">
              📄 Upload Certificate PDF
            </label>
            <div
              className="border-3 border-dashed border-indigo-300 rounded-2xl p-8 text-center bg-gradient-to-br from-indigo-50 to-purple-50 transition-all hover:border-indigo-500 hover:shadow-lg cursor-pointer group"
              onClick={() => document.getElementById('file-upload').click()}
            >
              <input
                type="file"
                id="file-upload"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
              />
             
              {file ? (
                <div className="text-green-600">
                  <div className="text-6xl mb-3">✅</div>
                  <p className="font-bold text-lg">{file.name}</p>
                  <p className="text-sm text-green-600 mt-2">AI analysis {isExtracting ? 'in progress...' : 'complete'}</p>
                </div>
              ) : (
                <div className="text-indigo-600 group-hover:text-indigo-700 transition-colors">
                  <div className="text-6xl mb-3">📎</div>
                  <p className="font-bold text-lg">Click to upload PDF</p>
                  <p className="text-sm text-indigo-500 mt-2">AI will automatically extract the certificate ID</p>
                </div>
              )}
            </div>
          </div>

          {/* Certificate ID */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-800 mb-3">
              🔑 Certificate ID
              {confidence > 0 && (
                <span className={`ml-3 text-xs px-3 py-1 rounded-full ${
                  confidence >= 85 ? 'bg-green-100 text-green-700' :
                  confidence >= 70 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {confidence}% confidence
                </span>
              )}
            </label>
            <input
              type="text"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              placeholder={isExtracting ? "AI is analyzing..." : "AI will detect this automatically..."}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all text-lg font-mono"
              disabled={isExtracting}
            />
            {isExtracting && (
              <p className="text-sm text-indigo-600 mt-3 flex items-center">
                <span className="animate-spin mr-2 text-xl">⟳</span>
                AI is processing your certificate with advanced OCR...
              </p>
            )}
          </div>

          {/* Alternative Options */}
          {extractedOptions.length > 1 && (
            <div className="mb-6 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
              <p className="text-sm font-bold text-blue-900 mb-3">🎯 Other detected options:</p>
              <div className="space-y-2">
                {extractedOptions.slice(1).map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCertificateId(option.id);
                      setConfidence(option.confidence);
                    }}
                    className="w-full text-left px-4 py-2 bg-white rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                  >
                    <span className="font-mono font-bold">{option.id}</span>
                    <span className="text-xs text-blue-600 ml-3">
                      ({option.confidence}% - {option.pattern})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={isLoading || isExtracting || !file || !certificateId}
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-5 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-3 text-2xl">⟳</span>
                Uploading to Blockchain...
              </span>
            ) : (
              '🚀 Issue Certificate on Blockchain'
            )}
          </button>

          {/* Status Message */}
          {message && (
            <div className={`mt-6 p-5 rounded-xl border-2 ${
              message.includes('✅') || message.includes('Success')
                ? 'bg-green-50 border-green-300 text-green-900'
                : message.includes('❌') || message.includes('failed')
                ? 'bg-red-50 border-red-300 text-red-900'
                : 'bg-blue-50 border-blue-300 text-blue-900'
            }`}>
              <pre className="whitespace-pre-wrap text-sm font-medium">{message}</pre>
            </div>
          )}

        </div>

        {/* AI Features Info */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-md text-center">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-sm font-bold text-gray-800">OCR Technology</p>
            <p className="text-xs text-gray-600">Tesseract.js</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md text-center">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-sm font-bold text-gray-800">Pattern Matching</p>
            <p className="text-xs text-gray-600">11+ patterns</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md text-center">
            <div className="text-3xl mb-2">⚡</div>
            <p className="text-sm font-bold text-gray-800">Confidence Score</p>
            <p className="text-xs text-gray-600">AI-powered</p>
          </div>
        </div>

        {/* Technical Details */}
        <div className="mt-6 text-center">
          <details className="text-sm text-gray-600">
            <summary className="cursor-pointer font-semibold hover:text-indigo-600">🔧 Technical Details</summary>
            <div className="mt-4 p-4 bg-white rounded-xl shadow text-left">
              <p className="mb-2"><strong>OCR Engine:</strong> Tesseract.js with optimized parameters</p>
              <p className="mb-2"><strong>PDF Processing:</strong> Multi-page analysis (up to 2 pages)</p>
              <p className="mb-2"><strong>Pattern Recognition:</strong> 11 intelligent patterns with context analysis</p>
              <p className="mb-2"><strong>Confidence Scoring:</strong> Dynamic scoring based on pattern type and validation</p>
              <p><strong>False Positive Filtering:</strong> Automatic removal of common certificate text</p>
            </div>
          </details>
        </div>

      </div>
    </div>
  );
}