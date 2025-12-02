import { useState } from 'react';
import { Trophy, Medal, Crown, TrendingUp } from 'lucide-react';
import TierBadge from '../TierBadge';

export default function Leaderboard() {
  const [activeFilter, setActiveFilter] = useState<'daily' | 'monthly' | 'yearly' | 'alltime'>('monthly');

  const currentUser = {
    rank: 47,
    name: 'Arya Kusuma',
    totalDonated: 12500000,
    tier: 'Gold' as const,
  };

  const leaderboardData = [
    { rank: 1, name: 'Ahmad Dhani', avatar: '👨', totalDonated: 250000000, tier: 'Infinity' as const, programs: 156 },
    { rank: 2, name: 'Siti Nurhaliza', avatar: '👩', totalDonated: 180000000, tier: 'Platinum' as const, programs: 98 },
    { rank: 3, name: 'Raffi Ahmad', avatar: '👨', totalDonated: 150000000, tier: 'Platinum' as const, programs: 87 },
    { rank: 4, name: 'Nagita Slavina', avatar: '👩', totalDonated: 120000000, tier: 'Platinum' as const, programs: 76 },
    { rank: 5, name: 'Deddy Corbuzier', avatar: '👨', totalDonated: 95000000, tier: 'Gold' as const, programs: 65 },
    { rank: 6, name: 'Maia Estianty', avatar: '👩', totalDonated: 85000000, tier: 'Gold' as const, programs: 54 },
    { rank: 7, name: 'Anang Hermansyah', avatar: '👨', totalDonated: 75000000, tier: 'Gold' as const, programs: 48 },
    { rank: 8, name: 'Ashanty', avatar: '👩', totalDonated: 68000000, tier: 'Gold' as const, programs: 42 },
    { rank: 9, name: 'Atta Halilintar', avatar: '👨', totalDonated: 62000000, tier: 'Gold' as const, programs: 39 },
    { rank: 10, name: 'Aurel Hermansyah', avatar: '👩', totalDonated: 55000000, tier: 'Gold' as const, programs: 35 },
  ];

  const filters = [
    { id: 'daily', label: 'Harian' },
    { id: 'monthly', label: 'Bulanan' },
    { id: 'yearly', label: 'Tahunan' },
    { id: 'alltime', label: 'Sepanjang Masa' },
  ];

  const getMedalColor = (rank: number) => {
    if (rank === 1) return 'from-[#FFD700] to-[#FFA500]';
    if (rank === 2) return 'from-[#C0C0C0] to-[#A8A8A8]';
    if (rank === 3) return 'from-[#CD7F32] to-[#8B5A2B]';
    return 'from-gray-100 to-gray-200';
  };

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-white" />;
    if (rank <= 3) return <Medal className="w-6 h-6 text-white" />;
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-full mb-4">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-2">Leaderboard Dermawan</h1>
          <p className="text-gray-600">Penghargaan untuk para dermawan terbaik</p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-8 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
          {/* Rank 2 */}
          <div className="flex flex-col items-center pt-12">
            <div className="relative mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#C0C0C0] to-[#A8A8A8] rounded-full flex items-center justify-center text-4xl border-4 border-white shadow-xl">
                {leaderboardData[1].avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#C0C0C0] to-[#A8A8A8] rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-sm">2</span>
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="text-gray-900 mb-1">{leaderboardData[1].name}</div>
              <TierBadge tier={leaderboardData[1].tier} size="sm" showLabel={false} />
            </div>
            <div className="text-[#4CAF50] mb-2">
              Rp {(leaderboardData[1].totalDonated / 1000000).toFixed(0)} Jt
            </div>
            <div className="w-full bg-gradient-to-br from-[#C0C0C0] to-[#A8A8A8] rounded-t-2xl p-6 text-center text-white">
              <Medal className="w-8 h-8 mx-auto mb-2" />
              <div className="text-sm">Silver</div>
            </div>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center text-5xl border-4 border-white shadow-xl animate-pulse">
                {leaderboardData[0].avatar}
              </div>
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <Crown className="w-12 h-12 text-[#FFD700] drop-shadow-lg" fill="#FFD700" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center border-2 border-white text-lg">
                <span className="text-white">1</span>
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="text-gray-900 mb-1">{leaderboardData[0].name}</div>
              <TierBadge tier={leaderboardData[0].tier} size="sm" showLabel={false} />
            </div>
            <div className="text-xl text-[#4CAF50] mb-2">
              Rp {(leaderboardData[0].totalDonated / 1000000).toFixed(0)} Jt
            </div>
            <div className="w-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-t-2xl p-8 text-center text-white">
              <Trophy className="w-10 h-10 mx-auto mb-2" />
              <div className="text-sm">Champion</div>
            </div>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center pt-16">
            <div className="relative mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#CD7F32] to-[#8B5A2B] rounded-full flex items-center justify-center text-4xl border-4 border-white shadow-xl">
                {leaderboardData[2].avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#CD7F32] to-[#8B5A2B] rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-sm">3</span>
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="text-gray-900 mb-1">{leaderboardData[2].name}</div>
              <TierBadge tier={leaderboardData[2].tier} size="sm" showLabel={false} />
            </div>
            <div className="text-[#4CAF50] mb-2">
              Rp {(leaderboardData[2].totalDonated / 1000000).toFixed(0)} Jt
            </div>
            <div className="w-full bg-gradient-to-br from-[#CD7F32] to-[#8B5A2B] rounded-t-2xl p-4 text-center text-white">
              <Medal className="w-8 h-8 mx-auto mb-2" />
              <div className="text-sm">Bronze</div>
            </div>
          </div>
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Rank</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Donatur</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Tier</th>
                  <th className="px-6 py-4 text-right text-sm text-gray-600">Total Donasi</th>
                  <th className="px-6 py-4 text-right text-sm text-gray-600">Program</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leaderboardData.map((user) => (
                  <tr
                    key={user.rank}
                    className={`hover:bg-gray-50 transition-colors ${
                      user.rank <= 3 ? 'bg-gradient-to-r from-yellow-50/30 to-orange-50/30' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {user.rank <= 3 ? (
                          <div className={`w-10 h-10 bg-gradient-to-br ${getMedalColor(user.rank)} rounded-full flex items-center justify-center`}>
                            {getMedalIcon(user.rank)}
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
                            {user.rank}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-full flex items-center justify-center text-2xl">
                          {user.avatar}
                        </div>
                        <div className="text-gray-900">{user.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <TierBadge tier={user.tier} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-[#4CAF50]">
                        Rp {(user.totalDonated / 1000000).toFixed(1)} Jt
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-gray-600">{user.programs} program</div>
                    </td>
                  </tr>
                ))}

                {/* Current User */}
                <tr className="bg-gradient-to-r from-purple-50 to-pink-50 border-t-2 border-purple-200">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-full flex items-center justify-center text-white">
                        {currentUser.rank}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-full flex items-center justify-center text-2xl">
                        👤
                      </div>
                      <div>
                        <div className="text-gray-900">{currentUser.name}</div>
                        <div className="text-xs text-purple-600">Anda</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <TierBadge tier={currentUser.tier} size="sm" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-[#4CAF50]">
                      Rp {(currentUser.totalDonated / 1000000).toFixed(1)} Jt
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                      <span className="text-purple-600">Terus donasi!</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-2">Cara Naik Peringkat</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Donasi lebih sering untuk meningkatkan total kontribusi Anda</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Setiap donasi akan langsung mempengaruhi posisi Anda di leaderboard</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#4CAF50] mt-0.5">✓</span>
              <span>Ajak teman untuk berdonasi menggunakan kode referral Anda</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
