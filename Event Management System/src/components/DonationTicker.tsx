import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface Donation {
  id: number;
  donor: string;
  amount: number;
  program: string;
  time: string;
  isAnonymous: boolean;
}

export default function DonationTicker() {
  const [donations, setDonations] = useState<Donation[]>([
    { id: 1, donor: 'Arya Kusuma', amount: 500000, program: 'Bantu Korban Banjir Jakarta', time: '2 menit lalu', isAnonymous: false },
    { id: 2, donor: 'Hamba Allah', amount: 1000000, program: 'Bantuan Pendidikan Anak Yatim', time: '5 menit lalu', isAnonymous: true },
    { id: 3, donor: 'Siti Nurhaliza', amount: 250000, program: 'Renovasi Masjid Al-Ikhlas', time: '8 menit lalu', isAnonymous: false },
    { id: 4, donor: 'Budi Santoso', amount: 750000, program: 'Operasi Jantung Bocah Malang', time: '12 menit lalu', isAnonymous: false },
    { id: 5, donor: 'Hamba Allah', amount: 2000000, program: 'Bangun Sumur Palestina', time: '15 menit lalu', isAnonymous: true },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newDonation: Donation = {
        id: Date.now(),
        donor: Math.random() > 0.5 ? 'Hamba Allah' : ['Ahmad', 'Dewi', 'Rina', 'Fajar'][Math.floor(Math.random() * 4)],
        amount: [100000, 250000, 500000, 1000000][Math.floor(Math.random() * 4)],
        program: ['Bantu Korban Banjir', 'Pendidikan Anak', 'Renovasi Masjid', 'Bantuan Kesehatan'][Math.floor(Math.random() * 4)],
        time: 'Baru saja',
        isAnonymous: Math.random() > 0.5,
      };
      setDonations((prev) => [newDonation, ...prev].slice(0, 20));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white py-3 overflow-hidden">
      <div className="flex items-center gap-2 mb-2 px-4 sm:px-6 lg:px-8">
        <Heart className="w-5 h-5" fill="white" />
        <span className="text-sm">Donasi Real-Time</span>
      </div>
      <div className="relative">
        <div className="ticker-wrapper overflow-hidden">
          <div className="ticker-content flex gap-8 animate-scroll">
            {[...donations, ...donations].map((donation, index) => (
              <div
                key={`${donation.id}-${index}`}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full whitespace-nowrap"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4" fill="white" />
                  </div>
                  <span className="text-sm">
                    {donation.isAnonymous ? <em>{donation.donor}</em> : donation.donor}
                  </span>
                </div>
                <span className="text-sm">donasi</span>
                <span className="text-sm">Rp {donation.amount.toLocaleString('id-ID')}</span>
                <span className="text-sm opacity-75">untuk</span>
                <span className="text-sm">{donation.program}</span>
                <span className="text-xs opacity-60">{donation.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
        .ticker-wrapper:hover .animate-scroll {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
