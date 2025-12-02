import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Users, Clock, MapPin, Share2, Heart, TrendingUp, CheckCircle, Image as ImageIcon, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function DonationDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'description' | 'updates' | 'donors'>('description');

  const program = {
    id: 1,
    title: 'Bantu Korban Banjir Jakarta Timur',
    foundation: {
      name: 'Yayasan Peduli Sesama',
      id: 1,
      verified: true,
      rating: 4.8,
      totalPrograms: 23,
    },
    image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=1200',
    collected: 15750000,
    target: 20000000,
    donors: 342,
    daysLeft: 12,
    category: 'Bencana Alam',
    location: 'Jakarta Timur',
    startDate: '1 November 2024',
    endDate: '15 Desember 2024',
    description: `Banjir besar melanda wilayah Jakarta Timur pada minggu lalu, merendam ratusan rumah dan menggusur ribuan keluarga. Banyak warga yang kehilangan tempat tinggal dan harta benda mereka.

Kami membutuhkan bantuan Anda untuk:
• Menyediakan makanan dan air bersih untuk korban
• Memberikan pakaian dan selimut
• Menyediakan tempat tinggal sementara
• Memberikan bantuan medis dan obat-obatan
• Membantu proses pemulihan dan pembersihan

Setiap donasi Anda akan sangat berarti untuk membantu saudara-saudara kita yang terdampak banjir.`,
    updates: [
      {
        id: 1,
        date: '25 Nov 2024',
        title: 'Distribusi Bantuan Tahap 2',
        content: 'Alhamdulillah, hari ini kami telah mendistribusikan 500 paket sembako kepada korban banjir di wilayah Cipinang.',
        images: ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600'],
      },
      {
        id: 2,
        date: '20 Nov 2024',
        title: 'Distribusi Bantuan Tahap 1',
        content: 'Distribusi perdana telah dilaksanakan. Sebanyak 300 paket sembako dan 200 selimut berhasil disalurkan.',
        images: ['https://images.unsplash.com/photo-1593113616828-c7e52e8b9ded?w=600'],
      },
    ],
    topDonors: [
      { name: 'Arya Kusuma', amount: 2000000, tier: 'Gold' as const, time: '2 jam lalu' },
      { name: 'Hamba Allah', amount: 1500000, tier: 'Silver' as const, time: '5 jam lalu', anonymous: true },
      { name: 'Siti Nurhaliza', amount: 1000000, tier: 'Silver' as const, time: '1 hari lalu' },
      { name: 'Budi Santoso', amount: 750000, tier: 'Bronze' as const, time: '1 hari lalu' },
      { name: 'Dewi Lestari', amount: 500000, tier: 'Bronze' as const, time: '2 hari lalu' },
    ],
  };

  const progress = (program.collected / program.target) * 100;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link berhasil disalin!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="relative h-96">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-[#4CAF50] text-white text-sm rounded-full">
                    {program.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h1 className="text-3xl text-gray-900 mb-4">{program.title}</h1>
                
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
                  <Link
                    to={`/yayasan/${program.foundation.id}`}
                    className="flex items-center gap-2 hover:text-[#4CAF50] transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-full flex items-center justify-center text-white">
                      <Heart className="w-4 h-4" fill="white" />
                    </div>
                    <span>{program.foundation.name}</span>
                    {program.foundation.verified && (
                      <CheckCircle className="w-4 h-4 text-[#2196F3]" fill="currentColor" />
                    )}
                  </Link>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {program.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {program.daysLeft} hari lagi
                  </span>
                </div>

                {/* Progress Section */}
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 mb-6">
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Terkumpul</div>
                      <div className="text-3xl text-[#4CAF50]">
                        Rp {(program.collected / 1000000).toFixed(1)} Jt
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-1">Target</div>
                      <div className="text-xl text-gray-700">
                        Rp {(program.target / 1000000).toFixed(0)} Jt
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-3">
                    <div
                      className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {program.donors} donatur
                    </span>
                    <span>{progress.toFixed(1)}% tercapai</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link
                    to={`/donasi/${program.id}`}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 text-center"
                  >
                    Donasi Sekarang
                  </Link>
                  <button
                    onClick={handleShare}
                    className="px-6 py-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs Content */}
            <div className="bg-white rounded-2xl shadow-md">
              <div className="border-b border-gray-200">
                <div className="flex">
                  {[
                    { id: 'description', label: 'Deskripsi' },
                    { id: 'updates', label: 'Update Terkini' },
                    { id: 'donors', label: 'Daftar Donatur' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 px-6 py-4 border-b-2 transition-colors ${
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
                {activeTab === 'description' && (
                  <div className="prose max-w-none">
                    <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                      {program.description}
                    </div>
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                      <h4 className="text-gray-900 mb-2">Periode Program</h4>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>Mulai: {program.startDate}</span>
                        <span>•</span>
                        <span>Berakhir: {program.endDate}</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'updates' && (
                  <div className="space-y-6">
                    {program.updates.map((update) => (
                      <div key={update.id} className="border-l-4 border-[#4CAF50] pl-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-600">{update.date}</span>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                            Update
                          </span>
                        </div>
                        <h3 className="text-lg text-gray-900 mb-2">{update.title}</h3>
                        <p className="text-gray-700 mb-4">{update.content}</p>
                        {update.images && update.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-3">
                            {update.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`Update ${idx + 1}`}
                                className="w-full h-48 object-cover rounded-lg"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'donors' && (
                  <div className="space-y-3">
                    <h3 className="text-lg text-gray-900 mb-4">Donatur Teratas</h3>
                    {program.topDonors.map((donor, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-full flex items-center justify-center text-white text-lg">
                            {index + 1}
                          </div>
                          <div>
                            <div className="text-gray-900">
                              {donor.anonymous ? <em>{donor.name}</em> : donor.name}
                            </div>
                            <div className="text-sm text-gray-600">{donor.time}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-gray-900">
                            Rp {donor.amount.toLocaleString('id-ID')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Foundation Info */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Tentang Yayasan</h3>
              <Link to={`/yayasan/${program.foundation.id}`} className="block mb-4 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-full flex items-center justify-center text-white">
                    <Heart className="w-6 h-6" fill="white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-900 group-hover:text-[#4CAF50] transition-colors">
                      {program.foundation.name}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-[#2196F3]" fill="currentColor" />
                      Terverifikasi
                    </div>
                  </div>
                </div>
              </Link>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="text-gray-900">⭐ {program.foundation.rating}/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Program</span>
                  <span className="text-gray-900">{program.foundation.totalPrograms}</span>
                </div>
              </div>
              <Link
                to={`/yayasan/${program.foundation.id}`}
                className="mt-4 block w-full px-4 py-2 border border-[#4CAF50] text-[#4CAF50] rounded-lg text-center hover:bg-[#4CAF50] hover:text-white transition-colors"
              >
                Lihat Profil Lengkap
              </Link>
            </div>

            {/* Documentation */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Dokumentasi</h3>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ImageIcon className="w-5 h-5 text-[#4CAF50]" />
                  <span className="text-sm text-gray-700">Foto Lokasi Banjir</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <FileText className="w-5 h-5 text-[#4CAF50]" />
                  <span className="text-sm text-gray-700">Proposal Program</span>
                </a>
              </div>
            </div>

            {/* Similar Programs */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Program Serupa</h3>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Link
                    key={i}
                    to={`/program/${i + 10}`}
                    className="block group"
                  >
                    <div className="flex gap-3">
                      <img
                        src={`https://images.unsplash.com/photo-${1547347298 + i}-4074fc3086f0?w=200`}
                        alt="Program"
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="text-sm text-gray-900 line-clamp-2 group-hover:text-[#4CAF50] transition-colors mb-1">
                          Bantuan untuk Korban Bencana Alam
                        </div>
                        <div className="text-xs text-gray-600">Yayasan Peduli</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
