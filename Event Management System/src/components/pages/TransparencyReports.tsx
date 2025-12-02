import { useState } from 'react';
import { Download, FileText, Image as ImageIcon, Calendar, Filter, TrendingUp, DollarSign, Users, Target } from 'lucide-react';

export default function TransparencyReports() {
  const [selectedFoundation, setSelectedFoundation] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const totalStats = {
    totalFunds: 450000000,
    totalDonors: 15420,
    totalPrograms: 89,
    fundsDistributed: 425000000,
  };

  const foundations = [
    {
      id: 1,
      name: 'Yayasan Peduli Sesama',
      totalReceived: 150000000,
      distributed: 142000000,
      balance: 8000000,
      donors: 5420,
      programs: 23,
      transparency: 95,
    },
    {
      id: 2,
      name: 'Yayasan Cahaya Harapan',
      totalReceived: 120000000,
      distributed: 115000000,
      balance: 5000000,
      donors: 4230,
      programs: 18,
      transparency: 92,
    },
    {
      id: 3,
      name: 'Yayasan Sehat Bersama',
      totalReceived: 180000000,
      distributed: 168000000,
      balance: 12000000,
      donors: 5770,
      programs: 31,
      transparency: 98,
    },
  ];

  const reports = [
    {
      id: 1,
      foundation: 'Yayasan Peduli Sesama',
      title: 'Laporan Distribusi Bantuan Banjir Jakarta - November 2024',
      date: '25 Nov 2024',
      type: 'Laporan Kegiatan',
      program: 'Bantu Korban Banjir Jakarta',
      amount: 5000000,
      beneficiaries: 50,
      images: [
        'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400',
        'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=400',
      ],
      description: 'Distribusi 500 paket sembako dan 200 selimut kepada korban banjir di wilayah Cipinang, Jakarta Timur.',
    },
    {
      id: 2,
      foundation: 'Yayasan Cahaya Harapan',
      title: 'Laporan Keuangan Triwulan 3 - 2024',
      date: '1 Okt 2024',
      type: 'Laporan Keuangan',
      program: 'Bantuan Pendidikan Anak Yatim',
      amount: 8000000,
      beneficiaries: 100,
      description: 'Laporan keuangan lengkap untuk periode Juli-September 2024 mencakup pemasukan dan pengeluaran program pendidikan.',
    },
    {
      id: 3,
      foundation: 'Yayasan Sehat Bersama',
      title: 'Laporan Operasi Jantung Bocah Malang',
      date: '15 Nov 2024',
      type: 'Laporan Kegiatan',
      program: 'Operasi Jantung Bocah',
      amount: 50000000,
      beneficiaries: 1,
      images: [
        'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400',
      ],
      description: 'Operasi jantung telah berhasil dilakukan. Pasien dalam kondisi stabil dan masa pemulihan.',
    },
  ];

  const filteredReports = reports.filter(report => {
    const foundationMatch = selectedFoundation === 'all' || report.foundation === selectedFoundation;
    return foundationMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-full mb-4">
            <FileText className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-2">Laporan Transparansi</h1>
          <p className="text-gray-600">Pantau penggunaan dana secara real-time dengan transparansi penuh</p>
        </div>

        {/* Total Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-2xl p-6 text-white shadow-lg">
            <DollarSign className="w-8 h-8 mb-3 opacity-80" />
            <div className="text-2xl mb-1">Rp {(totalStats.totalFunds / 1000000).toFixed(0)} Jt</div>
            <div className="text-sm opacity-90">Total Dana Terkumpul</div>
          </div>
          <div className="bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-2xl p-6 text-white shadow-lg">
            <Users className="w-8 h-8 mb-3 opacity-80" />
            <div className="text-2xl mb-1">{totalStats.totalDonors.toLocaleString('id-ID')}</div>
            <div className="text-sm opacity-90">Total Donatur</div>
          </div>
          <div className="bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-2xl p-6 text-white shadow-lg">
            <Target className="w-8 h-8 mb-3 opacity-80" />
            <div className="text-2xl mb-1">{totalStats.totalPrograms}</div>
            <div className="text-sm opacity-90">Total Program</div>
          </div>
          <div className="bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-2xl p-6 text-white shadow-lg">
            <TrendingUp className="w-8 h-8 mb-3 opacity-80" />
            <div className="text-2xl mb-1">Rp {(totalStats.fundsDistributed / 1000000).toFixed(0)} Jt</div>
            <div className="text-sm opacity-90">Dana Tersalurkan</div>
          </div>
        </div>

        {/* Foundation Statistics */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <h2 className="text-xl text-gray-900 mb-6">Statistik per Yayasan</h2>
          <div className="space-y-6">
            {foundations.map((foundation) => {
              const distributionRate = (foundation.distributed / foundation.totalReceived) * 100;
              return (
                <div key={foundation.id} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg text-gray-900 mb-2">{foundation.name}</h3>
                      <div className="flex items-center gap-2">
                        <div className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                          Transparansi {foundation.transparency}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Dana Diterima</div>
                      <div className="text-lg text-gray-900">
                        Rp {(foundation.totalReceived / 1000000).toFixed(0)} Jt
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Dana Tersalurkan</div>
                      <div className="text-lg text-[#4CAF50]">
                        Rp {(foundation.distributed / 1000000).toFixed(0)} Jt
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Saldo</div>
                      <div className="text-lg text-[#FF9800]">
                        Rp {(foundation.balance / 1000000).toFixed(0)} Jt
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Donatur</div>
                      <div className="text-lg text-gray-900">
                        {foundation.donors.toLocaleString('id-ID')}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Program</div>
                      <div className="text-lg text-gray-900">{foundation.programs}</div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Tingkat Penyaluran</span>
                      <span className="text-[#4CAF50]">{distributionRate.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] h-full rounded-full"
                        style={{ width: `${distributionRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg text-gray-900">Filter Laporan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Yayasan</label>
              <select
                value={selectedFoundation}
                onChange={(e) => setSelectedFoundation(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]"
              >
                <option value="all">Semua Yayasan</option>
                {foundations.map((f) => (
                  <option key={f.id} value={f.name}>{f.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Periode</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]"
              >
                <option value="all">Semua Waktu</option>
                <option value="month">Bulan Ini</option>
                <option value="quarter">Triwulan Ini</option>
                <option value="year">Tahun Ini</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Jenis Laporan</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50]">
                <option>Semua Jenis</option>
                <option>Laporan Kegiatan</option>
                <option>Laporan Keuangan</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl text-gray-900">Laporan Terbaru</h2>
            <button className="px-6 py-3 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export Semua (CSV)
            </button>
          </div>

          {filteredReports.map((report) => (
            <div key={report.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        {report.type}
                      </span>
                      <span className="text-sm text-gray-600">{report.foundation}</span>
                    </div>
                    <h3 className="text-lg text-gray-900 mb-2">{report.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {report.date}
                      </span>
                      <span>Program: {report.program}</span>
                    </div>
                    <p className="text-gray-700 mb-4">{report.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Dana Digunakan</div>
                    <div className="text-xl text-[#4CAF50]">
                      Rp {(report.amount / 1000000).toFixed(1)} Jt
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Penerima Manfaat</div>
                    <div className="text-xl text-gray-900">
                      {report.beneficiaries} {report.beneficiaries === 1 ? 'orang' : 'keluarga'}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Dokumentasi</div>
                    <div className="text-xl text-gray-900">
                      {report.images?.length || 0} foto
                    </div>
                  </div>
                </div>

                {report.images && report.images.length > 0 && (
                  <div className="mb-4">
                    <div className="text-sm text-gray-700 mb-2">Foto Dokumentasi:</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {report.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`Dokumentasi ${idx + 1}`}
                          className="w-full h-32 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-3 bg-[#2196F3] text-white rounded-xl hover:bg-[#1976D2] transition-colors flex items-center justify-center gap-2">
                    <FileText className="w-5 h-5" />
                    Lihat Detail Lengkap
                  </button>
                  <button className="px-4 py-3 border-2 border-[#4CAF50] text-[#4CAF50] rounded-xl hover:bg-[#4CAF50] hover:text-white transition-colors flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Unduh PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-2">Tentang Transparansi Kami</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Semua laporan diverifikasi dan dipublikasikan secara real-time</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Dokumentasi lengkap tersedia untuk setiap penggunaan dana</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Anda dapat mengunduh laporan keuangan dalam format CSV atau PDF</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Sistem audit independen memastikan akuntabilitas penuh</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
