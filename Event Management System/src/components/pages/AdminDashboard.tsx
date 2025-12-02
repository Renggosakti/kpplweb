import { useState } from 'react';
import { Plus, Upload, Download, DollarSign, Users, Target, TrendingUp, Calendar, FileText, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'programs' | 'reports' | 'withdrawal'>('overview');
  const [showNewProgramModal, setShowNewProgramModal] = useState(false);

  const stats = {
    totalReceived: 150000000,
    totalDonors: 5420,
    activePrograms: 12,
    pendingWithdrawal: 8000000,
  };

  const programs = [
    {
      id: 1,
      title: 'Bantu Korban Banjir Jakarta Timur',
      status: 'Aktif',
      collected: 15750000,
      target: 20000000,
      donors: 342,
      startDate: '1 Nov 2024',
    },
    {
      id: 2,
      title: 'Renovasi Sekolah Dasar',
      status: 'Selesai',
      collected: 25000000,
      target: 25000000,
      donors: 456,
      startDate: '1 Okt 2024',
    },
  ];

  const recentDonations = [
    { id: 1, donor: 'Arya Kusuma', amount: 500000, program: 'Bantu Korban Banjir', date: '2 jam lalu' },
    { id: 2, donor: 'Hamba Allah', amount: 1000000, program: 'Bantuan Pendidikan', date: '5 jam lalu' },
    { id: 3, donor: 'Siti Nurhaliza', amount: 250000, program: 'Renovasi Masjid', date: '1 hari lalu' },
  ];

  const withdrawalRequests = [
    {
      id: 1,
      program: 'Bantu Korban Banjir Jakarta Timur',
      amount: 5000000,
      status: 'Disetujui',
      requestDate: '20 Nov 2024',
      processedDate: '21 Nov 2024',
    },
  ];

  const handleUploadReport = () => {
    toast.success('Laporan berhasil diunggah!');
  };

  const handleWithdrawal = () => {
    toast.success('Permintaan penarikan dana berhasil diajukan!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl text-gray-900 mb-2">Dashboard Admin Yayasan</h1>
            <p className="text-gray-600">Kelola program dan laporan yayasan Anda</p>
          </div>
          <button
            onClick={() => setShowNewProgramModal(true)}
            className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Buat Program Baru
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <div className="text-2xl text-gray-900 mb-1">
              Rp {(stats.totalReceived / 1000000).toFixed(0)} Jt
            </div>
            <div className="text-sm text-gray-600">Total Donasi Diterima</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-2xl text-gray-900 mb-1">
              {stats.totalDonors.toLocaleString('id-ID')}
            </div>
            <div className="text-sm text-gray-600">Total Donatur</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-2xl text-gray-900 mb-1">{stats.activePrograms}</div>
            <div className="text-sm text-gray-600">Program Aktif</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-2xl text-gray-900 mb-1">
              Rp {(stats.pendingWithdrawal / 1000000).toFixed(0)} Jt
            </div>
            <div className="text-sm text-gray-600">Saldo Tersedia</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-md">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {[
                { id: 'overview', label: 'Ringkasan', icon: TrendingUp },
                { id: 'programs', label: 'Kelola Program', icon: Target },
                { id: 'reports', label: 'Laporan', icon: FileText },
                { id: 'withdrawal', label: 'Penarikan Dana', icon: DollarSign },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-[#4CAF50] text-[#4CAF50]'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl text-gray-900 mb-4">Donasi Terbaru</h3>
                  <div className="space-y-3">
                    {recentDonations.map((donation) => (
                      <div
                        key={donation.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                      >
                        <div className="flex-1">
                          <div className="text-gray-900 mb-1">{donation.donor}</div>
                          <div className="text-sm text-gray-600">{donation.program}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[#4CAF50]">
                            Rp {donation.amount.toLocaleString('id-ID')}
                          </div>
                          <div className="text-sm text-gray-600">{donation.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl text-gray-900 mb-4">Grafik Donasi Bulanan</h3>
                  <div className="h-64 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                      <p>Grafik donasi akan ditampilkan di sini</p>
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
                    <div key={program.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="text-lg text-gray-900 mb-2">{program.title}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Mulai: {program.startDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {program.donors} donatur
                            </span>
                          </div>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm ${
                          program.status === 'Aktif'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {program.status}
                        </span>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-[#4CAF50]">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] h-full rounded-full"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between mt-2 text-sm">
                          <span className="text-gray-700">
                            Rp {(program.collected / 1000000).toFixed(1)} Jt
                          </span>
                          <span className="text-gray-500">
                            dari Rp {(program.target / 1000000).toFixed(0)} Jt
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button className="flex-1 px-4 py-2 bg-[#2196F3] text-white rounded-lg hover:bg-[#1976D2] transition-colors">
                          Edit Program
                        </button>
                        <button
                          onClick={handleUploadReport}
                          className="flex-1 px-4 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#45a049] transition-colors flex items-center justify-center gap-2"
                        >
                          <Upload className="w-4 h-4" />
                          Upload Laporan
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg text-gray-900 mb-4">Upload Laporan Baru</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Jenis Laporan</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]">
                        <option>Laporan Penggunaan Dana</option>
                        <option>Laporan Keuangan</option>
                        <option>Laporan Kegiatan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Pilih Program</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]">
                        <option>Bantu Korban Banjir Jakarta Timur</option>
                        <option>Renovasi Sekolah Dasar</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Upload File (PDF)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#4CAF50] transition-colors cursor-pointer">
                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Klik untuk upload file PDF</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Upload Foto Dokumentasi</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#4CAF50] transition-colors cursor-pointer">
                        <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Klik untuk upload foto</p>
                      </div>
                    </div>
                    <button
                      onClick={handleUploadReport}
                      className="w-full px-6 py-3 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Upload className="w-5 h-5" />
                      Upload Laporan
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Withdrawal Tab */}
            {activeTab === 'withdrawal' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-6">
                  <h3 className="text-lg text-gray-900 mb-4">Ajukan Penarikan Dana</h3>
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4">
                      <div className="text-sm text-gray-600 mb-1">Saldo Tersedia</div>
                      <div className="text-3xl text-[#4CAF50]">
                        Rp {(stats.pendingWithdrawal / 1000000).toFixed(1)} Jt
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Pilih Program</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]">
                        <option>Bantu Korban Banjir Jakarta Timur</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Jumlah Penarikan</label>
                      <input
                        type="number"
                        placeholder="Masukkan jumlah"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Tujuan Penggunaan</label>
                      <textarea
                        rows={4}
                        placeholder="Jelaskan penggunaan dana..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] resize-none"
                      />
                    </div>
                    <button
                      onClick={handleWithdrawal}
                      className="w-full px-6 py-3 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all"
                    >
                      Ajukan Penarikan
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg text-gray-900 mb-4">Riwayat Penarikan</h3>
                  <div className="space-y-3">
                    {withdrawalRequests.map((request) => (
                      <div key={request.id} className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="text-gray-900 mb-1">{request.program}</div>
                            <div className="text-sm text-gray-600">
                              Diajukan: {request.requestDate}
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                            {request.status}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Jumlah</span>
                          <span className="text-[#4CAF50]">
                            Rp {request.amount.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
