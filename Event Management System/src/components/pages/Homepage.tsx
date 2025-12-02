import { Link } from 'react-router-dom';
import { TrendingUp, Users, HandHeart, Target, Clock, MapPin, Flame, Zap } from 'lucide-react';
import DonationTicker from '../DonationTicker';

export default function Homepage() {
  const stats = [
    { label: 'Total Donasi Terkumpul', value: 'Rp 15.2 M', icon: HandHeart, color: 'from-[#4CAF50] to-[#45a049]' },
    { label: 'Total Donatur', value: '45,320', icon: Users, color: 'from-[#2196F3] to-[#1976D2]' },
    { label: 'Program Aktif', value: '234', icon: Target, color: 'from-[#FF9800] to-[#F57C00]' },
    { label: 'Yayasan Terdaftar', value: '89', icon: TrendingUp, color: 'from-[#9C27B0] to-[#7B1FA2]' },
  ];

  const trendingPrograms = [
    {
      id: 1,
      title: 'Bantu Korban Banjir Jakarta Timur',
      foundation: 'Yayasan Peduli Sesama',
      image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800',
      collected: 15750000,
      target: 20000000,
      donors: 342,
      daysLeft: 12,
      isUrgent: true,
      isTrending: true,
      category: 'Bencana Alam',
    },
    {
      id: 2,
      title: 'Bantuan Pendidikan Anak Yatim Piatu',
      foundation: 'Yayasan Cahaya Harapan',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      collected: 8900000,
      target: 10000000,
      donors: 187,
      daysLeft: 25,
      isUrgent: false,
      isTrending: true,
      category: 'Pendidikan',
    },
    {
      id: 3,
      title: 'Operasi Jantung Bocah 8 Tahun',
      foundation: 'Yayasan Sehat Bersama',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800',
      collected: 45000000,
      target: 50000000,
      donors: 823,
      daysLeft: 5,
      isUrgent: true,
      isTrending: true,
      category: 'Kesehatan',
    },
    {
      id: 4,
      title: 'Renovasi Masjid Al-Ikhlas Bandung',
      foundation: 'Yayasan Masjid Sejahtera',
      image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800',
      collected: 32500000,
      target: 50000000,
      donors: 456,
      daysLeft: 45,
      isUrgent: false,
      isTrending: false,
      category: 'Infrastruktur',
    },
  ];

  const filterOptions = [
    { label: 'Semua', active: true },
    { label: 'Trending', icon: Flame },
    { label: 'Mendesak', icon: Zap },
    { label: 'Terbaru', icon: Clock },
    { label: 'Terdekat', icon: MapPin },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#4CAF50] via-[#45a049] to-[#388E3C] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Berbagi Kebaikan, Raih Prestasi
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Platform donasi online terpercaya dengan sistem gamifikasi dan transparansi penuh. 
              Setiap donasi Anda tercatat dan berkontribusi untuk prestasi kebaikan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/program"
                className="px-8 py-4 bg-white text-[#4CAF50] rounded-full hover:shadow-xl transition-all hover:scale-105"
              >
                Mulai Berdonasi
              </Link>
              <Link
                to="/transparansi"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-full hover:bg-white/20 transition-all"
              >
                Lihat Transparansi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all hover:scale-105"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Donation Ticker */}
      <DonationTicker />

      {/* Trending Programs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl text-gray-900 mb-2">Program Donasi Trending</h2>
              <p className="text-gray-600">Program yang paling banyak mendapat dukungan</p>
            </div>
            <Link
              to="/program"
              className="mt-4 md:mt-0 text-[#4CAF50] hover:underline"
            >
              Lihat Semua Program →
            </Link>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {filterOptions.map((filter, index) => {
              const Icon = filter.icon;
              return (
                <button
                  key={index}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    filter.active
                      ? 'bg-[#4CAF50] text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingPrograms.map((program) => {
              const progress = (program.collected / program.target) * 100;
              return (
                <Link
                  key={program.id}
                  to={`/program/${program.id}`}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:scale-105 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {program.isTrending && (
                        <span className="px-3 py-1 bg-[#FF9800] text-white text-xs rounded-full flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          Trending
                        </span>
                      )}
                      {program.isUrgent && (
                        <span className="px-3 py-1 bg-[#F44336] text-white text-xs rounded-full flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          Mendesak
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-[#4CAF50] mb-2">{program.category}</div>
                    <h3 className="text-gray-900 mb-3 line-clamp-2 h-12">{program.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{program.foundation}</p>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Terkumpul</span>
                        <span className="text-[#4CAF50]">{progress.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between mt-2">
                        <span className="text-sm text-gray-700">
                          Rp {(program.collected / 1000000).toFixed(1)} Jt
                        </span>
                        <span className="text-sm text-gray-500">
                          dari Rp {(program.target / 1000000).toFixed(0)} Jt
                        </span>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-100">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {program.donors} donatur
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {program.daysLeft} hari
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#9C27B0] to-[#7B1FA2] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Raih Prestasi dengan Berbagi</h2>
          <p className="text-lg mb-8 text-white/90">
            Setiap donasi Anda akan meningkatkan tier dan badge. 
            Jadilah bagian dari komunitas dermawan terbaik!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/profil"
              className="px-8 py-4 bg-white text-[#9C27B0] rounded-full hover:shadow-xl transition-all hover:scale-105"
            >
              Lihat Profil Saya
            </Link>
            <Link
              to="/leaderboard"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-full hover:bg-white/20 transition-all"
            >
              Cek Leaderboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
