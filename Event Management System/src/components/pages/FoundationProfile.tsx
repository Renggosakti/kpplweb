import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, CheckCircle, Star, Users, TrendingUp, Calendar, ExternalLink } from 'lucide-react';

export default function FoundationProfile() {
  const [activeTab, setActiveTab] = useState<'about' | 'programs' | 'reports' | 'reviews'>('about');

  const foundation = {
    name: 'Yayasan Peduli Sesama',
    verified: true,
    rating: 4.8,
    totalReviews: 234,
    description: 'Yayasan Peduli Sesama adalah organisasi nirlaba yang berfokus pada bantuan kemanusiaan, pendidikan, dan kesehatan untuk masyarakat kurang mampu di seluruh Indonesia. Sejak didirikan tahun 2015, kami telah membantu lebih dari 50.000 keluarga.',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10220',
    phone: '+62 21 1234 5678',
    email: 'info@pedulisesama.org',
    website: 'www.pedulisesama.org',
    founded: '15 Maret 2015',
    license: 'SK Kemenkumham No. 123/2015',
    stats: {
      totalDonations: 150000000,
      totalDonors: 5420,
      fundsDistributed: 142000000,
      currentBalance: 8000000,
      activePrograms: 12,
      completedPrograms: 45,
    },
  };

  const programs = [
    {
      id: 1,
      title: 'Bantu Korban Banjir Jakarta Timur',
      image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=600',
      collected: 15750000,
      target: 20000000,
      status: 'Aktif',
      startDate: '1 Nov 2024',
    },
    {
      id: 2,
      title: 'Renovasi Sekolah Dasar Desa Terpencil',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600',
      collected: 25000000,
      target: 25000000,
      status: 'Selesai',
      startDate: '1 Okt 2024',
    },
  ];

  const reports = [
    {
      id: 1,
      title: 'Laporan Distribusi Bantuan Banjir - November 2024',
      date: '25 Nov 2024',
      type: 'Laporan Kegiatan',
      file: 'laporan-banjir-nov-2024.pdf',
      images: ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600'],
    },
    {
      id: 2,
      title: 'Laporan Keuangan Triwulan 3 - 2024',
      date: '1 Okt 2024',
      type: 'Laporan Keuangan',
      file: 'keuangan-q3-2024.pdf',
    },
  ];

  const reviews = [
    {
      id: 1,
      name: 'Arya Kusuma',
      rating: 5,
      date: '20 Nov 2024',
      comment: 'Yayasan yang sangat transparan dan terpercaya. Setiap donasi saya selalu ada laporannya.',
    },
    {
      id: 2,
      name: 'Siti Nurhaliza',
      rating: 5,
      date: '18 Nov 2024',
      comment: 'Sangat profesional dalam mengelola program. Recommended!',
    },
    {
      id: 3,
      name: 'Budi Santoso',
      rating: 4,
      date: '15 Nov 2024',
      comment: 'Program-programnya sangat bermanfaat untuk masyarakat. Semoga terus berkembang.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-3xl p-8 mb-8 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-5xl">
              ❤️
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <h1 className="text-3xl">{foundation.name}</h1>
                {foundation.verified && (
                  <CheckCircle className="w-8 h-8 text-white" fill="currentColor" />
                )}
              </div>
              <p className="text-white/90 mb-4">{foundation.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5" fill="white" />
                  <span>{foundation.rating}/5.0 ({foundation.totalReviews} ulasan)</span>
                </div>
                <span>•</span>
                <span>Bergabung sejak {foundation.founded}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-3xl text-[#4CAF50] mb-2">
              Rp {(foundation.stats.totalDonations / 1000000).toFixed(0)} Jt
            </div>
            <div className="text-sm text-gray-600">Total Donasi Diterima</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-3xl text-[#4CAF50] mb-2">
              {foundation.stats.totalDonors.toLocaleString('id-ID')}
            </div>
            <div className="text-sm text-gray-600">Total Donatur</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-3xl text-[#2196F3] mb-2">
              Rp {(foundation.stats.fundsDistributed / 1000000).toFixed(0)} Jt
            </div>
            <div className="text-sm text-gray-600">Dana Tersalurkan</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-3xl text-[#FF9800] mb-2">
              Rp {(foundation.stats.currentBalance / 1000000).toFixed(0)} Jt
            </div>
            <div className="text-sm text-gray-600">Saldo Saat Ini</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-md">
              <div className="border-b border-gray-200">
                <div className="flex overflow-x-auto">
                  {[
                    { id: 'about', label: 'Tentang' },
                    { id: 'programs', label: 'Program' },
                    { id: 'reports', label: 'Laporan' },
                    { id: 'reviews', label: 'Ulasan' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'border-[#4CAF50] text-[#4CAF50]'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {/* About Tab */}
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg text-gray-900 mb-4">Informasi Yayasan</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{foundation.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-[#4CAF50]" />
                          <span className="text-gray-700">{foundation.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-[#4CAF50]" />
                          <span className="text-gray-700">{foundation.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Globe className="w-5 h-5 text-[#4CAF50]" />
                          <a href={`https://${foundation.website}`} className="text-[#4CAF50] hover:underline">
                            {foundation.website}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <h3 className="text-lg text-gray-900 mb-4">Legalitas</h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tanggal Pendirian</span>
                          <span>{foundation.founded}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nomor SK</span>
                          <span>{foundation.license}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status</span>
                          <span className="flex items-center gap-1 text-green-600">
                            <CheckCircle className="w-4 h-4" fill="currentColor" />
                            Terverifikasi
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Programs Tab */}
                {activeTab === 'programs' && (
                  <div className="space-y-4">
                    {programs.map((program) => {
                      const progress = (program.collected / program.target) * 100;
                      return (
                        <Link
                          key={program.id}
                          to={`/program/${program.id}`}
                          className="block bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex gap-4">
                            <img
                              src={program.image}
                              alt={program.title}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="text-gray-900">{program.title}</h4>
                                <span className={`px-3 py-1 text-xs rounded-full ${
                                  program.status === 'Aktif'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                  {program.status}
                                </span>
                              </div>
                              <div className="mb-2">
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                  <div
                                    className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] h-full rounded-full"
                                    style={{ width: `${Math.min(progress, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                              <div className="flex justify-between text-sm text-gray-600">
                                <span>Rp {(program.collected / 1000000).toFixed(1)} Jt</span>
                                <span>dari Rp {(program.target / 1000000).toFixed(0)} Jt</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {/* Reports Tab */}
                {activeTab === 'reports' && (
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div key={report.id} className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="text-gray-900 mb-1">{report.title}</h4>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {report.date}
                              </span>
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                                {report.type}
                              </span>
                            </div>
                          </div>
                          <button className="flex items-center gap-2 px-4 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#45a049] transition-colors">
                            <ExternalLink className="w-4 h-4" />
                            <span className="text-sm">Unduh</span>
                          </button>
                        </div>
                        {report.images && (
                          <div className="grid grid-cols-3 gap-2">
                            {report.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`Dokumentasi ${idx + 1}`}
                                className="w-full h-24 object-cover rounded-lg"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-gray-900 mb-1">{review.name}</div>
                            <div className="flex items-center gap-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? 'text-[#FF9800]' : 'text-gray-300'
                                  }`}
                                  fill="currentColor"
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-gray-600">{review.date}</span>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Statistik Program</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Program Aktif</span>
                  <span className="text-2xl text-[#4CAF50]">{foundation.stats.activePrograms}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Program Selesai</span>
                  <span className="text-2xl text-gray-700">{foundation.stats.completedPrograms}</span>
                </div>
              </div>
            </div>

            {/* Transparency Score */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-6">
              <h3 className="text-lg text-gray-900 mb-4">Skor Transparansi</h3>
              <div className="text-center mb-4">
                <div className="text-5xl text-[#4CAF50] mb-2">95%</div>
                <div className="text-sm text-gray-600">Sangat Transparan</div>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#4CAF50]" />
                  <span>Laporan keuangan rutin</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#4CAF50]" />
                  <span>Dokumentasi lengkap</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#4CAF50]" />
                  <span>Verifikasi legal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
