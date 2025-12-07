'use client'

import { useSession, signOut } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">Yükleniyor...</div>
      </div>
    )
  }

  if (!session) {
    redirect('/auth/signin')
  }

  return (
    <div className="p-4 md:p-8">
      {/* Başlık ve Çıkış Butonu */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Hoş Geldin, <span className="text-blue-600">{session.user?.name}</span>! 🎉
          </h1>
          <p className="text-gray-600 mt-2">Akıllı öğretmenin her zaman yanında!</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition shadow-md hover:shadow-lg"
        >
          🚪 Çıkış Yap
        </button>
      </div>

      {/* Hızlı Erişim Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link 
          href="/dersler" 
          className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-bold mb-2">Derslere Başla</h3>
          <p className="text-blue-100">7. sınıf derslerini interaktif öğren</p>
        </Link>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="text-4xl mb-4">📅</div>
          <h3 className="text-xl font-bold mb-2">Bugünkü Plan</h3>
          <p className="text-purple-100">Okul sonrası rutinini gör</p>
          <div className="mt-4 bg-purple-400/30 p-3 rounded-lg">
            <p className="text-sm">🕒 17:00 - Ödevler</p>
            <p className="text-sm">🕓 18:00 - Tekrar</p>
            <p className="text-sm">🕔 19:00 - Soru Çözümü</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="text-4xl mb-4">📈</div>
          <h3 className="text-xl font-bold mb-2">İlerleme</h3>
          <p className="text-green-100">Başarını takip et</p>
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-1">
              <span>Matematik</span>
              <span>%25</span>
            </div>
            <div className="h-2 bg-green-400/30 rounded-full overflow-hidden">
              <div className="h-full bg-white w-1/4"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Günlük Görevler */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">✅</span> Bugünkü Görevler
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-blue-50 rounded-xl">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-blue-600">1</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">Matematik Ödevi</h4>
              <p className="text-sm text-gray-600">Sayfa 45-46, problemler</p>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Tamamlanmadı
            </div>
          </div>

          <div className="flex items-center p-4 bg-green-50 rounded-xl">
            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-green-600">2</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">Fen Bilgisi Tekrarı</h4>
              <p className="text-sm text-gray-600">Güneş sistemi konusu</p>
            </div>
            <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Tamamlanmadı
            </div>
          </div>

          <div className="flex items-center p-4 bg-purple-50 rounded-xl">
            <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-purple-600">3</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">İngilizce Kelimeler</h4>
              <p className="text-sm text-gray-600">20 yeni kelime</p>
            </div>
            <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Tamamlanmadı
            </div>
          </div>
        </div>

        <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition">
          Tüm Görevleri Gör →
        </button>
      </div>

      {/* Haftalık Program */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl shadow-xl p-6">
        <h2 className="text-2xl font-bold mb-6">📅 Haftalık Ders Programın</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
          {['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'].map((day, index) => (
            <div key={day} className={`p-4 rounded-xl ${index < 5 ? 'bg-blue-500/20' : 'bg-gray-700'}`}>
              <h4 className="font-bold text-center">{day}</h4>
              <div className="mt-3 space-y-2">
                {index < 5 ? (
                  <>
                    <div className="text-xs bg-white/20 p-1 rounded text-center">Matematik</div>
                    <div className="text-xs bg-white/20 p-1 rounded text-center">Fen</div>
                    <div className="text-xs bg-white/20 p-1 rounded text-center">Türkçe</div>
                  </>
                ) : (
                  <div className="text-xs text-center text-gray-300">Dinlenme</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}