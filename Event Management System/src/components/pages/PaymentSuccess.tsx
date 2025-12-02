import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Trophy, Share2, Download, Sparkles } from 'lucide-react';
import TierBadge from '../TierBadge';
import { toast } from 'sonner@2.0.3';

export default function PaymentSuccess() {
  const location = useLocation();
  const [showConfetti, setShowConfetti] = useState(true);
  const { amount, program, isAnonymous } = location.state || {};

  useEffect(() => {
    setTimeout(() => setShowConfetti(false), 5000);
  }, []);

  const newBadges = [
    { name: '10 Donasi', icon: '🎯', description: 'Menyelesaikan 10 donasi' },
  ];

  const tierProgress = {
    current: 'Silver',
    percentage: 45,
    nextTier: 'Gold',
    needed: 5500000,
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`Saya baru saja berdonasi di DonasiKita! Yuk ikutan berbagi kebaikan 💚 https://donasikita.id/?ref=ARYA2024`);
    toast.success('Teks berhasil disalin!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-purple-50 py-8 relative overflow-hidden">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              {['🎉', '✨', '💚', '🌟', '💫'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
      `}</style>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle className="w-12 h-12 text-[#4CAF50]" fill="currentColor" />
              </div>
              <h1 className="text-3xl mb-2">Donasi Berhasil!</h1>
              <p className="text-white/90">Terima kasih atas kebaikan Anda</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            {/* Donation Details */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200">
              <h2 className="text-lg text-gray-900 mb-4">Detail Donasi</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Jumlah Donasi</span>
                  <span className="text-2xl text-[#4CAF50]">
                    Rp {amount?.toLocaleString('id-ID') || '0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Program</span>
                  <span className="text-gray-900 text-right max-w-xs">{program || 'Program Donasi'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    Berhasil
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Waktu</span>
                  <span className="text-gray-900">{new Date().toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Privasi</span>
                  <span className="text-gray-900">
                    {isAnonymous ? 'Anonim (Hamba Allah)' : 'Publik'}
                  </span>
                </div>
              </div>
            </div>

            {/* New Badges */}
            {newBadges.length > 0 && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-[#9C27B0]" />
                  <h2 className="text-lg text-gray-900">Badge Baru Didapat!</h2>
                </div>
                <div className="flex gap-4">
                  {newBadges.map((badge, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-white p-4 rounded-xl border-2 border-purple-300 text-center animate-pulse"
                    >
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <div className="text-sm text-gray-900 mb-1">{badge.name}</div>
                      <div className="text-xs text-gray-600">{badge.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tier Progress */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl border-2 border-yellow-200">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-[#FF9800]" />
                <h2 className="text-lg text-gray-900">Progress Tier</h2>
              </div>
              <div className="flex items-center justify-between mb-3">
                <TierBadge tier={tierProgress.current as any} size="md" />
                <span className="text-sm text-gray-600">→</span>
                <TierBadge tier={tierProgress.nextTier as any} size="md" />
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-2">
                <div
                  className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] h-full rounded-full transition-all duration-500"
                  style={{ width: `${tierProgress.percentage}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 text-center">
                Donasi Rp {tierProgress.needed.toLocaleString('id-ID')} lagi untuk mencapai tier {tierProgress.nextTier}!
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleShare}
                className="w-full px-6 py-4 bg-gradient-to-r from-[#2196F3] to-[#1976D2] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                Bagikan Kebaikan Ini
              </button>
              <button className="w-full px-6 py-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Unduh Bukti Donasi
              </button>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/profil"
                  className="px-6 py-3 bg-gradient-to-r from-[#9C27B0] to-[#7B1FA2] text-white rounded-xl hover:shadow-lg transition-all text-center"
                >
                  Lihat Profil
                </Link>
                <Link
                  to="/program"
                  className="px-6 py-3 border-2 border-[#4CAF50] text-[#4CAF50] rounded-xl hover:bg-[#4CAF50] hover:text-white transition-all text-center"
                >
                  Donasi Lagi
                </Link>
              </div>
            </div>

            {/* Thank You Message */}
            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-gray-600 mb-2">
                Setiap donasi Anda membuat perbedaan nyata. Terima kasih telah menjadi bagian dari perubahan! 💚
              </p>
              <p className="text-sm text-gray-500">
                Bukti donasi telah dikirim ke email Anda
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
