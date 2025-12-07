'use client'

import { useSession } from 'next-auth/react'
import { redirect, useParams } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'

const dersBilgileri: Record<string, { ad: string; renk: string; icon: string }> = {
  matematik: { ad: 'Matematik', renk: 'blue', icon: '➕' },
  fen: { ad: 'Fen Bilimleri', renk: 'green', icon: '🔬' },
  turkce: { ad: 'Türkçe', renk: 'red', icon: '📖' },
  ingilizce: { ad: 'İngilizce', renk: 'purple', icon: '🌍' },
  sosyal: { ad: 'Sosyal Bilgiler', renk: 'yellow', icon: '🗺️' },
  din: { ad: 'Din Kültürü', renk: 'indigo', icon: '🕌' },
}

const konular: Record<string, string[]> = {
  matematik: ['Tam Sayılar', 'Rasyonel Sayılar', 'Cebirsel İfadeler', 'Eşitlik ve Denklem', 'Oran ve Orantı'],
  fen: ['Güneş Sistemi', 'Hücre', 'Kuvvet ve Enerji', 'Maddenin Halleri', 'Işık ve Ses'],
  turkce: ['Fiiller', 'Cümle Türleri', 'Anlatım Bozuklukları', 'Yazım Kuralları', 'Noktalama İşaretleri'],
  ingilizce: ['Simple Present Tense', 'Vocabulary', 'Reading', 'Writing', 'Speaking'],
  sosyal: ['Osmanlı Devleti', 'Coğrafi Bölgeler', 'Ekonomi', 'Demokrasi', 'İnsan Hakları'],
  din: ['İman Esasları', 'İbadet', 'Ahlak', 'Peygamberler', 'Kutsal Kitaplar'],
}

const etapBilgileri = [
  { id: 1, ad: 'Engage', aciklama: 'Dikkat Çek', icon: '🎬', renk: 'bg-blue-100 text-blue-700 border-blue-300' },
  { id: 2, ad: 'Explore', aciklama: 'Keşfet', icon: '🔍', renk: 'bg-green-100 text-green-700 border-green-300' },
  { id: 3, ad: 'Explain', aciklama: 'Açıkla', icon: '📢', renk: 'bg-purple-100 text-purple-700 border-purple-300' },
  { id: 4, ad: 'Elaborate', aciklama: 'Genişlet', icon: '🌍', renk: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  { id: 5, ad: 'Evaluate', aciklama: 'Değerlendir', icon: '📝', renk: 'bg-red-100 text-red-700 border-red-300' },
]

export default function DersDetayPage() {
  const { data: session, status } = useSession()
  const params = useParams()
  const dersId = params.ders as string
  const [aktifEtap, setAktifEtap] = useState(1)
  const [aktifKonu, setAktifKonu] = useState(0)

  const ders = dersBilgileri[dersId] || dersBilgileri.matematik
  const dersKonulari = konular[dersId] || konular.matematik
  const aktifKonuAdi = dersKonulari[aktifKonu]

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

  const renkSiniflari: Record<string, string> = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500',
    indigo: 'bg-indigo-500',
  }

  const renderEtapIcerik = () => {
    switch (aktifEtap) {
      case 1: // Engage
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">🎬 Günlük Hayatla Bağlantı</h3>
            <p className="text-gray-600 text-lg">
              <span className="font-bold">{aktifKonuAdi}</span> konusunu günlük hayatta nerede kullanırız?
            </p>
            
            <div className={`p-6 rounded-2xl ${renkSiniflari[ders.renk]} bg-opacity-10 border-2 ${renkSiniflari[ders.renk]} border-opacity-30`}>
              <h4 className="font-bold text-gray-800 mb-3">📋 Örnek Senaryo:</h4>
              <p className="text-gray-700">
                {dersId === 'matematik' 
                  ? "Ali marketten 3 ekmek aldı, her ekmek 5 TL. Toplam kaç TL öder? Bu problemi çözmek için çarpma işlemini kullanırız."
                  : dersId === 'fen'
                  ? "Güneş sistemindeki gezegenlerin sıralamasını öğrenmek, uzay araştırmalarını anlamamıza yardımcı olur."
                  : "Bu konuyu günlük hayatta sıkça kullanıyoruz. Örneğin..."}
              </p>
            </div>

            <div className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-4">🤔 Düşünme Sorusu:</h4>
              <p className="text-gray-600 mb-4">
                {dersId === 'matematik'
                  ? "Sence matematik olmasaydı alışveriş yapabilir miydik?"
                  : "Bu bilgi olmasaydı hayatımız nasıl etkilenirdi?"}
              </p>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-lg"
                rows={3}
                placeholder="Düşüncelerini buraya yaz..."
              />
            </div>
          </div>
        )

      case 2: // Explore
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">🔍 Kendin Keşfet</h3>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8">
              <p className="text-gray-700 mb-6 text-center text-lg">Aşağıdaki örneği incele ve benzerini yapmaya çalış:</p>
              
              <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <div className="text-green-600 font-bold mb-2">Örnek:</div>
                <p className="text-gray-800 text-xl font-mono">
                  {dersId === 'matematik' 
                    ? "3 × (4 + 2) = 3 × 6 = 18"
                    : "Güneş → Merkür → Venüs → Dünya → Mars → ..."}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-800">Sıra Sende!</h4>
                <div className="grid grid-cols-2 gap-4">
                  {dersId === 'matematik' 
                    ? ['2 × (5 + 3)', '4 × (6 - 2)', '(7 + 1) × 3', '(9 - 4) × 2'].map((soru, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl border border-gray-200">
                          <p className="font-mono text-gray-800 mb-2">{soru} = ?</p>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-gray-300 rounded"
                            placeholder="Cevabını yaz"
                          />
                        </div>
                      ))
                    : ['En büyük gezegen?', 'En sıcak gezegen?', 'Uydusu olan gezegen?', 'Halkalı gezegen?'].map((soru, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl border border-gray-200">
                          <p className="text-gray-800 mb-2">{soru}</p>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-gray-300 rounded"
                            placeholder="Cevabını yaz"
                          />
                        </div>
                      ))
                  }
                </div>
              </div>
            </div>
          </div>
        )

      case 3: // Explain
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">📢 Kavramları Öğren</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-200">
                <h4 className="font-bold text-purple-800 mb-4">📚 Temel Tanımlar</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-gray-700">Tanım 1: Bu konunun ilk kavramı</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-gray-700">Tanım 2: İkinci önemli kavram</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-gray-700">Tanım 3: Üçüncü temel bilgi</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-gray-300 shadow-sm">
                <h4 className="font-bold text-gray-800 mb-4">💡 Önemli Kurallar</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500">
                    <p className="text-gray-700">Kural 1: Her zaman bu kurala dikkat et</p>
                  </div>
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-500">
                    <p className="text-gray-700">Kural 2: Bu istisnayı unutma</p>
                  </div>
                  <div className="p-3 bg-green-50 border-l-4 border-green-500">
                    <p className="text-gray-700">Kural 3: Pratik ipucu</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 rounded-2xl">
              <h4 className="font-bold text-xl mb-4">🎥 Video Anlatım</h4>
              <div className="aspect-video bg-gray-700 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">▶️</div>
                  <p>Video yükleniyor...</p>
                </div>
              </div>
            </div>
          </div>
        )

      case 4: // Elaborate
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">🌍 Gerçek Hayat Uygulaması</h3>
            
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-4">🏢 Mesleklerle İlişki</h4>
              <p className="text-gray-700 mb-6">
                Bu konuyu hangi mesleklerde kullanıyoruz? İşte bazı örnekler:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Mühendis', 'Doktor', 'Öğretmen', 'Mimar', 'Bilim İnsanı', 'Programcı'].map((meslek, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-yellow-200 shadow-sm">
                    <div className="font-bold text-gray-800 mb-2">{meslek}</div>
                    <div className="text-sm text-gray-600">
                      {dersId === 'matematik' 
                        ? 'Hesaplamalar yapar'
                        : 'Bilimsel analiz yapar'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-4">✍️ Mini Proje</h4>
              <p className="text-gray-600 mb-6">
                Aşağıdaki projeyi yaparak konuyu pekiştir:
              </p>
              
              <div className="p-4 bg-blue-50 rounded-xl mb-6">
                <p className="text-blue-800 font-bold mb-2">Proje: {dersId === 'matematik' ? 'Bütçe Planı' : 'Araştırma Raporu'}</p>
                <p className="text-blue-700">
                  {dersId === 'matematik'
                    ? 'Bir aylık harçlığını nasıl planlarsın? Gelir ve giderlerini yaz.'
                    : 'Bu konuyla ilgili 5 maddelik bir araştırma raporu hazırla.'}
                </p>
              </div>
              
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-lg"
                rows={4}
                placeholder="Projeni buraya yaz..."
              />
              
              <button className="mt-4 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition">
                Projemi Kaydet
              </button>
            </div>
          </div>
        )

      case 5: // Evaluate
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">📝 Değerlendirme Zamanı</h3>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-6">❓ Mini Test (5 Soru)</h4>
              
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((soruNo) => (
                  <div key={soruNo} className="bg-white p-5 rounded-xl border border-gray-300">
                    <div className="font-bold text-gray-800 mb-3">
                      {soruNo}. {dersId === 'matematik' 
                        ? `3 × ${soruNo} + 2 = ?`
                        : `${soruNo}. gezegen hangisidir?`}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {dersId === 'matematik'
                        ? [`${soruNo * 3 + 2}`, `${soruNo * 3}`, `${soruNo + 5}`, `${soruNo * 2}`].map((secenek, i) => (
                            <label key={i} className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                              <input type="radio" name={`soru-${soruNo}`} className="mr-3" />
                              <span>{secenek}</span>
                            </label>
                          ))
                        : ['Merkür', 'Venüs', 'Dünya', 'Mars'].map((secenek, i) => (
                            <label key={i} className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                              <input type="radio" name={`soru-${soruNo}`} className="mr-3" />
                              <span>{secenek}</span>
                            </label>
                          ))
                      }
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-6 bg-red-500 text-white font-bold py-4 rounded-xl hover:bg-red-600 transition">
                Testi Bitir ve Sonuçları Gör
              </button>
            </div>

            <div className="bg-white border-2 border-gray-300 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-4">📊 Kendini Değerlendir</h4>
              <p className="text-gray-600 mb-6">Bu konuyu ne kadar öğrendiğini derecelendir:</p>
              
              <div className="space-y-4">
                {['Anlama düzeyim', 'Uygulama becerim', 'Hatırlama gücüm', 'Özgüvenim'].map((baslik, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">{baslik}</span>
                      <span className="font-bold text-blue-600">%{Math.min(100, (i + 1) * 30)}</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{ width: `${Math.min(100, (i + 1) * 30)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 rounded-xl hover:shadow-lg transition">
                Konuyu Tamamla ve Sertifika Al
              </button>
            </div>
          </div>
        )

      default:
        return <div>İçerik hazırlanıyor...</div>
    }
  }

  return (
    <div className="p-4 md:p-8">
      {/* Geri Butonu */}
      <div className="mb-6">
        <Link 
          href="/dersler"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Derslere Geri Dön
        </Link>
      </div>

      {/* Ders Başlığı */}
      <div className={`mb-8 p-6 rounded-2xl ${renkSiniflari[ders.renk]} text-white shadow-lg`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="text-5xl md:text-6xl mr-6">{ders.icon}</div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{ders.ad}</h1>
              <p className="opacity-90 mt-2">5E Modeli ile interaktif öğrenme</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <div className="text-sm opacity-80">Toplam İlerleme</div>
            <div className="text-4xl font-bold">%{Math.min(100, (aktifKonu + 1) * 20)}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sol Panel - Konular */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📖 Konular</h3>
            <div className="space-y-3">
              {dersKonulari.map((konu, index) => (
                <button
                  key={index}
                  onClick={() => setAktifKonu(index)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${aktifKonu === index 
                    ? `${renkSiniflari[ders.renk]} text-white shadow-md` 
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-800'}`}
                >
                  <div className="font-medium">{konu}</div>
                  <div className={`text-sm mt-1 ${aktifKonu === index ? 'text-white opacity-80' : 'text-gray-500'}`}>
                    %{Math.min(100, (index + 1) * 20)} tamamlandı
                  </div>
                </button>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-bold text-gray-800 mb-3">🎯 Hedefler</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-600">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>5E modelini tamamla</span>
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Mini testi çöz</span>
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <span className="text-blue-500 mr-2">⭕</span>
                  <span>Projeyi tamamla</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Orta Panel - 5E Aşamaları */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {/* 5E Butonları */}
            <div className="flex overflow-x-auto pb-4 mb-8 gap-3">
              {etapBilgileri.map((etap) => (
                <button
                  key={etap.id}
                  onClick={() => setAktifEtap(etap.id)}
                  className={`flex-shrink-0 w-full min-w-[140px] p-4 rounded-xl border-2 transition-all duration-300 ${aktifEtap === etap.id 
                    ? `${etap.renk} border-opacity-100 shadow-md` 
                    : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200 border-opacity-50'}`}
                >
                  <div className="text-2xl mb-2">{etap.icon}</div>
                  <div className="font-bold text-lg">{etap.ad}</div>
                  <div className="text-xs mt-1 opacity-75">{etap.aciklama}</div>
                </button>
              ))}
            </div>

            {/* Etap Başlığı */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {etapBilgileri[aktifEtap - 1]?.icon} {etapBilgileri[aktifEtap - 1]?.ad} Aşaması
                  </h2>
                  <p className="text-gray-600 mt-1">{aktifKonuAdi} konusu</p>
                </div>
                <div className="text-sm text-gray-500">
                  Aşama {aktifEtap}/5
                </div>
              </div>
            </div>

            {/* Etap İçeriği */}
            <div className="min-h-[500px] p-6 border-2 border-dashed border-gray-300 rounded-2xl bg-gradient-to-br from-gray-50 to-white">
              {renderEtapIcerik()}
            </div>

            {/* İlerleme Butonları */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setAktifEtap(prev => Math.max(1, prev - 1))}
                disabled={aktifEtap === 1}
                className="px-6 py-3 rounded-lg bg-gray-500 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition flex items-center"
              >
                ← Önceki Aşama
              </button>
              
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 font-medium">
                  Tamamlanma: %{aktifEtap * 20}
                </span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${aktifEtap * 20}%` }}
                  />
                </div>
              </div>
              
              <button
                onClick={() => {
                  if (aktifEtap < 5) {
                    setAktifEtap(prev => prev + 1)
                  } else {
                    // Tüm aşamalar tamamlandı
                    alert('Tebrikler! Bu konunun tüm aşamalarını tamamladın! 🎉')
                  }
                }}
                className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition flex items-center"
              >
                {aktifEtap < 5 ? 'Sonraki Aşama →' : 'Konuyu Tamamla 🎉'}
              </button>
            </div>
          </div>
        </div>

        {/* Sağ Panel - Araçlar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Hızlı Araçlar */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">🛠️ Hızlı Araçlar</h3>
              <div className="space-y-3">
                <button className="w-full p-4 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">📊</span>
                    <span>Grafik Çiz</span>
                  </div>
                  <span className="text-blue-500">→</span>
                </button>
                <button className="w-full p-4 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🧮</span>
                    <span>Hesap Makinesi</span>
                  </div>
                  <span className="text-green-500">→</span>
                </button>
                <button className="w-full p-4 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">📝</span>
                    <span>Not Defteri</span>
                  </div>
                  <span className="text-purple-500">→</span>
                </button>
                <button className="w-full p-4 bg-red-50 text-red-700 rounded-xl hover:bg-red-100 transition flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🤖</span>
                    <span>Yardım Botu</span>
                  </div>
                  <span className="text-red-500">→</span>
                </button>
              </div>
            </div>

            {/* Mini Test */}
            <div className={`rounded-2xl shadow-lg p-6 text-white ${renkSiniflari[ders.renk]}`}>
              <h3 className="text-xl font-bold mb-4">🏆 Mini Test</h3>
              <p className="opacity-90 mb-6">Bu konuyu ne kadar öğrendin? Test et!</p>
              <button className="w-full bg-white text-gray-800 font-bold py-3 rounded-xl hover:bg-gray-100 transition shadow-md">
                5 Soru Çöz →
              </button>
            </div>

            {/* İlerleme */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">📈 İlerleme</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Bu Konu</span>
                    <span className="font-bold">%{Math.min(100, (aktifEtap) * 20)}</span>
                  </div>
                  <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-blue-400 rounded-full"
                      style={{ width: `${Math.min(100, (aktifEtap) * 20)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Tüm Ders</span>
                    <span className="font-bold">%{Math.min(100, (aktifKonu + 1) * 20)}</span>
                  </div>
                  <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                      style={{ width: `${Math.min(100, (aktifKonu + 1) * 20)}%` }}
                    />
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:shadow-lg transition">
                Detaylı Rapor Gör
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}