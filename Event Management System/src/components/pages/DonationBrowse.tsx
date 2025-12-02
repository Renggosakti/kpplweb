import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Flame, Zap, Clock, MapPin, TrendingUp, Users, Target, SlidersHorizontal } from 'lucide-react';

export default function DonationBrowse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedFilter, setSelectedFilter] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Semua', 'Bencana Alam', 'Pendidikan', 'Kesehatan', 'Infrastruktur', 'Sosial'];
  const filters = [
    { id: 'all', label: 'Semua', icon: Target },
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'urgent', label: 'Mendesak', icon: Zap },
    { id: 'newest', label: 'Terbaru', icon: Clock },
    { id: 'nearby', label: 'Terdekat', icon: MapPin },
    { id: 'popular', label: 'Populer', icon: TrendingUp },
  ];

  const programs = [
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
      location: 'Jakarta Timur',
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
      location: 'Bandung',
    },
    {
      id: 3,
      title: 'Operasi Jantung Bocah 8 Tahun dari Keluarga Tidak Mampu',
      foundation: 'Yayasan Sehat Bersama',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800',
      collected: 45000000,
      target: 50000000,
      donors: 823,
      daysLeft: 5,
      isUrgent: true,
      isTrending: true,
      category: 'Kesehatan',
      location: 'Surabaya',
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
      location: 'Bandung',
    },
    {
      id: 5,
      title: 'Bangun Sumur Air Bersih untuk Palestina',
      foundation: 'Yayasan Kemanusiaan Indonesia',
      image: 'https://images.unsplash.com/photo-1541844053589-346841d0b34c?w=800',
      collected: 25000000,
      target: 30000000,
      donors: 512,
      daysLeft: 20,
      isUrgent: false,
      isTrending: true,
      category: 'Infrastruktur',
      location: 'Palestina',
    },
    {
      id: 6,
      title: 'Beasiswa untuk 100 Anak Dhuafa',
      foundation: 'Yayasan Pendidikan Nusantara',
      image: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?w=800',
      collected: 12000000,
      target: 25000000,
      donors: 234,
      daysLeft: 30,
      isUrgent: false,
      isTrending: false,
      category: 'Pendidikan',
      location: 'Yogyakarta',
    },
    {
      id: 7,
      title: 'Bantuan untuk Korban Gempa Cianjur',
      foundation: 'Yayasan Tanggap Bencana',
      image: 'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=800',
      collected: 67000000,
      target: 100000000,
      donors: 1234,
      daysLeft: 15,
      isUrgent: true,
      isTrending: true,
      category: 'Bencana Alam',
      location: 'Cianjur',
    },
    {
      id: 8,
      title: 'Program Makan Gratis untuk Lansia',
      foundation: 'Yayasan Kasih Lansia',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800',
      collected: 5500000,
      target: 15000000,
      donors: 89,
      daysLeft: 40,
      isUrgent: false,
      isTrending: false,
      category: 'Sosial',
      location: 'Semarang',
    },
  ];

  const filteredPrograms = programs.filter((program) => {
    const matchesSearch = program.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         program.foundation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || program.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-2">Program Donasi</h1>
          <p className="text-gray-600">Temukan program donasi yang sesuai dengan kepedulian Anda</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari program atau yayasan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
              />
            </div>
            
            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filter
            </button>
          </div>

          {/* Category Pills */}
          <div className={`flex gap-3 mt-4 overflow-x-auto pb-2 ${showFilters ? 'block' : 'hidden md:flex'}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-[#4CAF50] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedFilter === filter.id
                    ? 'bg-gradient-to-r from-[#FF9800] to-[#F57C00] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600">
          Menampilkan {filteredPrograms.length} program
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => {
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
                  <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {program.location}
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

        {/* Empty State */}
        {filteredPrograms.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl text-gray-900 mb-2">Tidak ada program ditemukan</h3>
            <p className="text-gray-600">Coba ubah kata kunci atau filter pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  );
}
