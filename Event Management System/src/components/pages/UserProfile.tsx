import { useState } from 'react';
import { Trophy, Gift, Users, TrendingUp, Calendar, Award, Lock, Share2, Copy, Check } from 'lucide-react';
import TierBadge from '../TierBadge';
import { toast } from 'sonner@2.0.3';

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'history' | 'referral'>('overview');
  const [referralCopied, setReferralCopied] = useState(false);

  const userData = {
    name: 'Arya Kusuma',
    email: 'arya.kusuma@email.com',
    joinDate: '15 Januari 2024',
    currentTier: 'Gold' as const,
    totalDonated: 12500000,
    nextTierAmount: 100000000,
    stats: {
      totalDonations: 47,
      programsJoined: 23,
      badgesEarned: 12,
      referrals: 8,
    },
    referralCode: 'ARYA2024',
  };

  const badges = [
    { id: 1, name: 'Donasi Pertama', description: 'Menyelesaikan donasi pertama', icon: '🎉', earned: true, earnedDate: '15 Jan 2024' },
    { id: 2, name: '10 Donasi', description: 'Menyelesaikan 10 donasi', icon: '🎯', earned: true, earnedDate: '3 Feb 2024' },
    { id: 3, name: '100 Donasi', description: 'Menyelesaikan 100 donasi', icon: '💯', earned: false, earnedDate: null },
    { id: 4, name: 'Donatur 500K', description: 'Total donasi 500.000', icon: '💰', earned: true, earnedDate: '20 Jan 2024' },
    { id: 5, name: 'Donatur 1 Juta', description: 'Total donasi 1.000.000', icon: '💎', earned: true, earnedDate: '5 Feb 2024' },
    { id: 6, name: 'Donatur 10 Juta', description: 'Total donasi 10.000.000', icon: '👑', earned: true, earnedDate: '15 Mar 2024' },
    { id: 7, name: 'Kupu-kupu Sosial', description: 'Referral 3 donatur', icon: '🦋', earned: true, earnedDate: '10 Feb 2024' },
    { id: 8, name: 'Master Referral', description: 'Referral 10 donatur', icon: '🌟', earned: false, earnedDate: null },
    { id: 9, name: 'Donatur Mingguan', description: 'Donasi setiap minggu selama 1 bulan', icon: '📅', earned: true, earnedDate: '28 Feb 2024' },
    { id: 10, name: 'Donatur Bulanan', description: 'Donasi setiap bulan selama 6 bulan', icon: '🎖️', earned: false, earnedDate: null },
    { id: 11, name: 'Dermawan 50 Program', description: 'Donasi di 50 program berbeda', icon: '🎁', earned: false, earnedDate: null },
    { id: 12, name: 'Konsisten', description: 'Donasi 30 hari berturut-turut', icon: '🔥', earned: true, earnedDate: '15 Mar 2024' },
  ];

  const donationHistory = [
    { id: 1, program: 'Bantu Korban Banjir Jakarta', foundation: 'Yayasan Peduli Sesama', amount: 500000, date: '20 Nov 2024', status: 'Selesai' },
    { id: 2, program: 'Bantuan Pendidikan Anak Yatim', foundation: 'Yayasan Cahaya Harapan', amount: 1000000, date: '15 Nov 2024', status: 'Selesai' },
    { id: 3, program: 'Operasi Jantung Bocah Malang', foundation: 'Yayasan Sehat Bersama', amount: 750000, date: '10 Nov 2024', status: 'Selesai' },
    { id: 4, program: 'Renovasi Masjid Al-Ikhlas', foundation: 'Yayasan Masjid Sejahtera', amount: 250000, date: '5 Nov 2024', status: 'Selesai' },
  ];

  const referralStats = {
    totalInvited: 15,
    successfulDonations: 8,
    totalFromReferrals: 3500000,
    recentReferrals: [
      { name: 'Dewi Lestari', joinDate: '25 Nov 2024', donated: true, amount: 500000 },
      { name: 'Budi Santoso', joinDate: '20 Nov 2024', donated: true, amount: 250000 },
      { name: 'Ahmad Fauzi', joinDate: '18 Nov 2024', donated: false, amount: 0 },
    ],
  };

  const tierProgress = (userData.totalDonated / userData.nextTierAmount) * 100;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://donasikita.id/?ref=${userData.referralCode}`);
    setReferralCopied(true);
    toast.success('Kode referral berhasil disalin!');
    setTimeout(() => setReferralCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-3xl p-8 mb-8 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl">
              👤
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl mb-2">{userData.name}</h1>
              <p className="text-white/80 mb-4">{userData.email}</p>
              <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                <TierBadge tier={userData.currentTier} size="lg" />
                <span className="text-sm text-white/80">Bergabung sejak {userData.joinDate}</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">Rp {(userData.totalDonated / 1000000).toFixed(1)} Jt</div>
              <div className="text-sm text-white/80">Total Donasi</div>
            </div>
          </div>

          {/* Tier Progress */}
          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm">Progress ke Platinum</span>
              <span className="text-sm">{tierProgress.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden mb-2">
              <div
                className="bg-gradient-to-r from-white to-white/80 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(tierProgress, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-white/80">
              <span>Rp {(userData.totalDonated / 1000000).toFixed(1)} Jt</span>
              <span>Rp {(userData.nextTierAmount / 1000000).toFixed(0)} Jt</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-xl flex items-center justify-center mb-4">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{userData.stats.totalDonations}</div>
            <div className="text-sm text-gray-600">Total Donasi</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{userData.stats.programsJoined}</div>
            <div className="text-sm text-gray-600">Program Diikuti</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-xl flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{userData.stats.badgesEarned}</div>
            <div className="text-sm text-gray-600">Badge Diraih</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-gray-900 mb-1">{userData.stats.referrals}</div>
            <div className="text-sm text-gray-600">Referral Sukses</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-2xl shadow-md">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {[
                { id: 'overview', label: 'Ringkasan', icon: Trophy },
                { id: 'badges', label: 'Koleksi Badge', icon: Award },
                { id: 'history', label: 'Riwayat Donasi', icon: Calendar },
                { id: 'referral', label: 'Referral', icon: Share2 },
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
                  <h3 className="text-xl text-gray-900 mb-4">Badge Terbaru</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {badges.filter(b => b.earned).slice(0, 4).map((badge) => (
                      <div key={badge.id} className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                        <div className="text-4xl mb-2">{badge.icon}</div>
                        <div className="text-sm text-gray-900 mb-1">{badge.name}</div>
                        <div className="text-xs text-gray-500">{badge.earnedDate}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl text-gray-900 mb-4">Donasi Terbaru</h3>
                  <div className="space-y-3">
                    {donationHistory.slice(0, 3).map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex-1">
                          <div className="text-gray-900 mb-1">{donation.program}</div>
                          <div className="text-sm text-gray-600">{donation.foundation}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-gray-900">Rp {donation.amount.toLocaleString('id-ID')}</div>
                          <div className="text-sm text-gray-600">{donation.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Badges Tab */}
            {activeTab === 'badges' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-xl text-gray-900 mb-2">Koleksi Badge Anda</h3>
                  <p className="text-gray-600">{badges.filter(b => b.earned).length} dari {badges.length} badge terkumpul</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {badges.map((badge) => (
                    <div
                      key={badge.id}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        badge.earned
                          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300 hover:shadow-lg'
                          : 'bg-gray-50 border-gray-200 opacity-50'
                      }`}
                    >
                      <div className="relative">
                        <div className="text-4xl mb-2">{badge.icon}</div>
                        {!badge.earned && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Lock className="w-8 h-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-900 mb-1">{badge.name}</div>
                      <div className="text-xs text-gray-600 mb-2">{badge.description}</div>
                      {badge.earned && badge.earnedDate && (
                        <div className="text-xs text-green-600">Diraih: {badge.earnedDate}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-gray-900">Riwayat Donasi</h3>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>Semua Waktu</option>
                    <option>Bulan Ini</option>
                    <option>3 Bulan Terakhir</option>
                    <option>Tahun Ini</option>
                  </select>
                </div>
                <div className="space-y-3">
                  {donationHistory.map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <div className="text-gray-900 mb-1">{donation.program}</div>
                        <div className="text-sm text-gray-600">{donation.foundation}</div>
                        <div className="text-xs text-gray-500 mt-1">{donation.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-900 mb-1">Rp {donation.amount.toLocaleString('id-ID')}</div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                          {donation.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Referral Tab */}
            {activeTab === 'referral' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
                  <h3 className="text-xl text-gray-900 mb-4">Kode Referral Anda</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1 px-6 py-4 bg-white rounded-xl border-2 border-dashed border-purple-300 text-center">
                      <div className="text-3xl text-[#9C27B0] tracking-wide">{userData.referralCode}</div>
                    </div>
                    <button
                      onClick={handleCopyReferral}
                      className="px-6 py-4 bg-[#9C27B0] text-white rounded-xl hover:bg-[#7B1FA2] transition-colors flex items-center gap-2"
                    >
                      {referralCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                      {referralCopied ? 'Tersalin!' : 'Salin'}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    Bagikan kode ini dan dapatkan badge spesial saat referral Anda berdonasi!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="text-3xl text-[#4CAF50] mb-2">{referralStats.totalInvited}</div>
                    <div className="text-sm text-gray-600">Total Undangan</div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="text-3xl text-[#4CAF50] mb-2">{referralStats.successfulDonations}</div>
                    <div className="text-sm text-gray-600">Donasi Sukses</div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="text-3xl text-[#4CAF50] mb-2">
                      Rp {(referralStats.totalFromReferrals / 1000000).toFixed(1)} Jt
                    </div>
                    <div className="text-sm text-gray-600">Total dari Referral</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl text-gray-900 mb-4">Referral Terbaru</h3>
                  <div className="space-y-3">
                    {referralStats.recentReferrals.map((referral, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex-1">
                          <div className="text-gray-900 mb-1">{referral.name}</div>
                          <div className="text-sm text-gray-600">Bergabung {referral.joinDate}</div>
                        </div>
                        <div className="text-right">
                          {referral.donated ? (
                            <>
                              <div className="text-green-600 mb-1">Rp {referral.amount.toLocaleString('id-ID')}</div>
                              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                Berdonasi
                              </span>
                            </>
                          ) : (
                            <span className="px-3 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                              Belum Donasi
                            </span>
                          )}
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
