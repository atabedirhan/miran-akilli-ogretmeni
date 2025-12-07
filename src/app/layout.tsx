import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import AuthProvider from '@/components/auth/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Miran\'ın Akıllı Öğretmeni',
  description: '7. Sınıf ders takip ve öğrenme asistanı',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.className} bg-gradient-to-br from-blue-50 to-gray-100 min-h-screen`}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            {/* Üst Menü */}
            <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="flex items-center space-x-3 mb-4 md:mb-0">
                    <div className="bg-white text-blue-600 p-2 rounded-full">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold">Miran'ın Akıllı Öğretmeni</h1>
                  </div>
                  <nav className="flex space-x-4">
                    <a href="/dashboard" className="hover:bg-blue-500 px-4 py-2 rounded-lg transition">Ana Sayfa</a>
                    <a href="/dersler" className="hover:bg-blue-500 px-4 py-2 rounded-lg transition">Dersler</a>
                    <a href="/profil" className="hover:bg-blue-500 px-4 py-2 rounded-lg transition">Profil</a>
                  </nav>
                </div>
              </div>
            </header>

            {/* Ana İçerik */}
            <main className="flex-1 container mx-auto px-4 py-8">
              {children}
            </main>

            {/* Alt Bilgi */}
            <footer className="bg-gray-800 text-white py-4">
              <div className="container mx-auto px-4 text-center">
                <p>© 2023 Miran'ın Akıllı Öğretmeni - Tüm hakları saklıdır.</p>
                <p className="text-sm text-gray-400 mt-1">7. Sınıf müfredatına uygun interaktif öğrenme platformu</p>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}