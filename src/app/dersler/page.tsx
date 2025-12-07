'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Link from 'next/link'

const dersler = [
  { id: 'matematik', ad: 'Matematik', renk: 'from-blue-500 to-blue-600', icon: '➕', aciklama: 'Sayılar, cebir, geometri' },
  { id: 'fen', ad: 'Fen Bilimleri', renk: 'from-green-500 to-green-600', icon: '🔬', aciklama: 'Fizik, kimya, biyoloji' },
  { id: 'turkce', ad: 'Türkçe', renk: 'from-red-500 to-red-600', icon: '📖', aciklama: 'Dil bilgisi, okuma, yazma' },
  { id: 'ingilizce', ad: 'İngilizce', renk: 'from-purple-500 to-purple-600', icon: '🌍', aciklama: 'Kelime, gramer, konuşma' },
  { id: 'sosyal', ad: 'Sosyal Bilgiler', renk: 'from-yellow-500 to-yellow-600', icon: '🗺️', aciklama: 'Tarih, coğrafya, vatandaşlık' },
  { id: 'din', ad: 'Din Kültürü', renk: 'from-indigo-500 to-indigo-600', icon: '🕌', aciklama: 'Ahlak, değerler, kültür' },
]

export default function DerslerPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') return <div className="p-8 text-center">Yükleniyor...</div>
  if (!session) redirect('/auth/signin')

  return (
    <div className="p-4 md:p-8">
      {/* Başlık */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          7. Sınıf Dersleri 📚
        </h1>
        <p className="text-gray-600 text-lg">
          Her dersi <span className="font-bold text-blue-600">5E Modeli</span> ile interaktif öğren
        </p>
      </div>

      {/* 5E Modeli Açıklama */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-10 border border-blue-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-3">🎯</span> 5E Öğretim Modeli
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['Engage (Dikkat Çek)', 'Explore (Keşfet)', 'Explain (Açıkla)', 'Elaborate (Genişlet)', 'Evaluate (Değerlendir)'].map((adim, index) => (
            <div key={index} className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl mb-2">{['🎬', '🔍', '📢', '🌍', '📝'][index]}</div>
              <h4 className="font-bold text-gray-800">{adim.split(' ')[0]}</h4>
              <p className="text-sm text-gray-600 mt-1">{adim.split('(')[1]?.replace(')', '')}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Ders Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {dersler.map((ders) => (
          <Link
            key={ders.id}
            href={`/dersler/${ders.id}`}
            className={`bg-gradient-to-br ${ders.renk} text-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-5xl">{ders.icon}</div>
              <div className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full">
                5E Model
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">{ders.ad}</h3>
            <p className="opacity-90 mb-6">{ders.aciklama}</p>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm opacity-80">İlerleme</div>
                <div className="h-2 w-32 bg-white/30 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-white w-1/4"></div>
                </div>
              </div>
              <div className="text-lg font-bold">%25</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Çalışma İpuçları */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">💡</span> Verimli Çalışma İpuçları
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <h4 className="font-bold text-gray-800 mb-2">Zaman Yönetimi</h4>
            <p className="text-gray-600 text-sm">45 dakika çalış, 15 dakika mola ver.</p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <h4 className="font-bold text-gray-800 mb-2">Aktif Teknik</h4>
            <p className="text-gray-600 text-sm">Sadece oku değil, not al ve uygula.</p>
          </div>
          <div className="border-l-4 border-purple-500 pl-4">
            <h4 className="font-bold text-gray-800 mb-2">Günlük Tekrar</h4>
            <p className="text-gray-600 text-sm">Her gün 20 dakika önceki konuları tekrarla.</p>
          </div>
        </div>
      </div>
    </div>
  )
}