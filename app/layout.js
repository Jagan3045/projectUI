import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Blockchain Certificate Verification',
  description: 'Decentralized certificate verification system using Blockchain + AI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Navigation */}
        <Navigation />
       
        {/* Main Content */}
        {children}

        {/* Footer */}
        <Footer />
      </body>
    </html>
  )
}