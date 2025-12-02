import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Building2, QrCode, Check, AlertCircle } from 'lucide-react';

export default function DonationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [loading, setLoading] = useState(false);

  const program = {
    id: 1,
    title: 'Bantu Korban Banjir Jakarta Timur',
    foundation: 'Yayasan Peduli Sesama',
    image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=600',
  };

  const quickAmounts = [50000, 100000, 250000, 500000, 1000000, 2000000];

  const paymentMethods = [
    { id: 'gopay', name: 'GoPay', icon: Wallet, color: 'from-[#00AA13] to-[#008F0F]' },
    { id: 'ovo', name: 'OVO', icon: Wallet, color: 'from-[#4D2D8E] to-[#3D1F6E]' },
    { id: 'dana', name: 'DANA', icon: Wallet, color: 'from-[#118EEA] to-[#0D6FBA]' },
    { id: 'bca', name: 'BCA Virtual Account', icon: Building2, color: 'from-[#0066AE] to-[#00548E]' },
    { id: 'mandiri', name: 'Mandiri Virtual Account', icon: Building2, color: 'from-[#004489] to-[#003369]' },
    { id: 'qris', name: 'QRIS', icon: QrCode, color: 'from-[#F44336] to-[#D32F2F]' },
  ];

  const selectedAmount = customAmount || amount;
  const adminFee = selectedAmount ? parseInt(selectedAmount) * 0.01 : 0;
  const totalAmount = selectedAmount ? parseInt(selectedAmount) + adminFee : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAmount || !paymentMethod) {
      return;
    }
    
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      navigate('/sukses', {
        state: {
          amount: totalAmount,
          program: program.title,
          isAnonymous,
        }
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-gray-900 mb-2">Donasi Sekarang</h1>
          <p className="text-gray-600">Setiap kontribusi Anda sangat berarti</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Amount Selection */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl text-gray-900 mb-4">Pilih Nominal Donasi</h2>
                
                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt.toString());
                        setCustomAmount('');
                      }}
                      className={`px-4 py-3 rounded-xl border-2 transition-all ${
                        amount === amt.toString() && !customAmount
                          ? 'border-[#4CAF50] bg-green-50 text-[#4CAF50]'
                          : 'border-gray-200 hover:border-[#4CAF50] text-gray-700'
                      }`}
                    >
                      Rp {(amt / 1000).toFixed(0)}K
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Nominal Lainnya</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600">
                      Rp
                    </span>
                    <input
                      type="number"
                      placeholder="Masukkan nominal"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setAmount('');
                      }}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                      min="10000"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Minimal donasi Rp 10.000</p>
                </div>
              </div>

              {/* Privacy Settings */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl text-gray-900 mb-4">Pengaturan Privasi</h2>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="mt-1 w-5 h-5 text-[#4CAF50] border-gray-300 rounded focus:ring-[#4CAF50]"
                  />
                  <div>
                    <div className="text-gray-900 mb-1">Donasi sebagai Hamba Allah</div>
                    <div className="text-sm text-gray-600">
                      Nama Anda akan disembunyikan dari publik dan ditampilkan sebagai "Hamba Allah"
                    </div>
                  </div>
                </label>
              </div>

              {/* Message */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl text-gray-900 mb-4">Pesan & Doa (Opsional)</h2>
                <textarea
                  placeholder="Tulis pesan atau doa Anda..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent resize-none"
                />
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl text-gray-900 mb-4">Metode Pembayaran</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === method.id
                            ? 'border-[#4CAF50] bg-green-50'
                            : 'border-gray-200 hover:border-[#4CAF50]'
                        }`}
                      >
                        <div className={`w-10 h-10 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-gray-900">{method.name}</span>
                        {paymentMethod === method.id && (
                          <Check className="w-5 h-5 text-[#4CAF50] ml-auto" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!selectedAmount || !paymentMethod || loading}
                className="w-full px-6 py-4 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? 'Memproses...' : `Lanjutkan Pembayaran${totalAmount ? ` - Rp ${totalAmount.toLocaleString('id-ID')}` : ''}`}
              </button>
            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="space-y-6">
            {/* Program Info */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Detail Program</h3>
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <div className="text-gray-900 mb-2">{program.title}</div>
              <div className="text-sm text-gray-600">{program.foundation}</div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg text-gray-900 mb-4">Ringkasan</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Nominal Donasi</span>
                  <span className="text-gray-900">
                    {selectedAmount ? `Rp ${parseInt(selectedAmount).toLocaleString('id-ID')}` : 'Rp 0'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Biaya Admin (1%)</span>
                  <span className="text-gray-900">
                    Rp {adminFee.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-gray-900">Total Pembayaran</span>
                    <span className="text-xl text-[#4CAF50]">
                      Rp {totalAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-[#2196F3] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p className="mb-2">Donasi Anda akan langsung masuk ke rekening yayasan dan dapat dipantau secara real-time.</p>
                  <p>Semua transaksi tercatat dan dilindungi sistem keamanan.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
