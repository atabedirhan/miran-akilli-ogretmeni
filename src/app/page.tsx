import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-3xl mx-auto">
        {/* Başlık */}
        <div className="mb-8">
          <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
            <span className="text-5xl">🎓</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Hoş Geldin, <span className="text-blue-600">Miran!</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            7. Sınıf derslerinde başarına ortak olacak akıllı öğretmenin hazır.
          </p>
        </div>

        {/* Özellikler */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Günlük Takip</h3>
            <p className="text-gray-600">Okul sonrası rutinini takip et, ödevlerini yap.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
            <div className="text-3xl mb-4">🧠</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">5E Modeli</h3>
            <p className="text-gray-600">Dersleri en etkili şekilde öğren.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">İlerleme Takibi</h3>
            <p className="text-gray-600">Eksiklerini gör, başarını izle.</p>
          </div>
        </div>

        {/* Giriş Butonu */}
        <div className="space-y-4">
          <Link 
            href="/auth/signin" 
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            🔐 Giriş Yap ve Başla!
          </Link>
          <p className="text-gray-500 text-sm">
            Sadece Miran giriş yapabilir. Güvenli ve kişisel öğrenme alanın.
          </p>
        </div>
      </div>
    </div>
  )
}