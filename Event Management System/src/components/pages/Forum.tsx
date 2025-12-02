import { useState } from 'react';
import { Send, Heart, MessageCircle, Shield, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function Forum() {
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Arya Kusuma',
      type: 'donor' as const,
      content: 'Semoga bantuan ini bisa bermanfaat untuk saudara-saudara kita yang terdampak banjir. Semoga Allah SWT memudahkan segala urusan mereka. Aamiin 🤲',
      timestamp: '2 jam lalu',
      likes: 45,
      replies: [
        {
          id: 101,
          author: 'Yayasan Peduli Sesama',
          type: 'foundation' as const,
          content: 'Aamiin. Terima kasih atas dukungan dan doanya. Semoga Allah membalas kebaikan Anda. Bantuan Anda telah kami salurkan kepada 50 keluarga korban banjir. 🙏',
          timestamp: '1 jam lalu',
        },
      ],
    },
    {
      id: 2,
      author: 'Siti Nurhaliza',
      type: 'donor' as const,
      content: 'Alhamdulillah senang bisa berkontribusi untuk pendidikan anak-anak. Semoga mereka bisa meraih cita-cita setinggi langit. Pendidikan adalah investasi terbaik! 📚',
      timestamp: '5 jam lalu',
      likes: 32,
      replies: [],
    },
    {
      id: 3,
      author: 'Budi Santoso',
      type: 'donor' as const,
      content: 'Semoga cepat sembuh ya dek untuk operasinya. Allah pasti memberikan kesembuhan. Tetap semangat! 💪',
      timestamp: '1 hari lalu',
      likes: 28,
      replies: [
        {
          id: 102,
          author: 'Yayasan Sehat Bersama',
          type: 'foundation' as const,
          content: 'Terima kasih atas doa dan dukungannya. Operasi telah berjalan lancar dan anak sedang dalam masa pemulihan. Jazakumullah khairan katsiran. 🙏',
          timestamp: '23 jam lalu',
        },
      ],
    },
  ]);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      author: 'Arya Kusuma',
      type: 'donor' as const,
      content: newPost,
      timestamp: 'Baru saja',
      likes: 0,
      replies: [],
    };

    setPosts([post, ...posts]);
    setNewPost('');
    toast.success('Doa dan pesan Anda berhasil dikirim!');
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-full mb-4">
            <Heart className="w-12 h-12 text-white" fill="white" />
          </div>
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-2">Forum Kebaikan</h1>
          <p className="text-gray-600">Bagikan doa dan harapan baik untuk sesama</p>
        </div>

        {/* Guidelines */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-[#2196F3] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-gray-900 mb-2">Pedoman Forum</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Gunakan bahasa yang santun dan penuh kasih sayang</li>
                <li>• Kirim doa dan semangat untuk para penerima bantuan</li>
                <li>• Hindari konten yang tidak pantas atau menyinggung</li>
                <li>• Semua pesan akan dimoderasi untuk menjaga kenyamanan bersama</li>
              </ul>
            </div>
          </div>
        </div>

        {/* New Post Form */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <form onSubmit={handleSubmitPost}>
            <textarea
              placeholder="Tulis doa atau pesan kebaikan Anda..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent resize-none mb-4"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                {newPost.length}/500 karakter
              </span>
              <button
                type="submit"
                disabled={!newPost.trim()}
                className="px-6 py-3 bg-gradient-to-r from-[#4CAF50] to-[#45a049] text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Kirim Doa
              </button>
            </div>
          </form>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-6">
                {/* Post Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-full flex items-center justify-center text-white text-xl">
                    {post.type === 'donor' ? '👤' : '❤️'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-900">{post.author}</span>
                      {post.type === 'foundation' && (
                        <span className="px-2 py-1 bg-[#4CAF50] text-white text-xs rounded-full">
                          Yayasan
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">{post.timestamp}</span>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-gray-600 hover:text-[#F44336] transition-colors"
                  >
                    <Heart className="w-5 h-5" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-[#4CAF50] transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">{post.replies.length}</span>
                  </button>
                </div>
              </div>

              {/* Replies */}
              {post.replies.length > 0 && (
                <div className="bg-gray-50 px-6 py-4 space-y-4">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-lg ${
                        reply.type === 'foundation'
                          ? 'bg-gradient-to-br from-[#4CAF50] to-[#45a049]'
                          : 'bg-gradient-to-br from-gray-400 to-gray-500'
                      }`}>
                        {reply.type === 'foundation' ? '❤️' : '👤'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-gray-900 text-sm">{reply.author}</span>
                          {reply.type === 'foundation' && (
                            <span className="px-2 py-1 bg-[#4CAF50] text-white text-xs rounded-full">
                              Yayasan
                            </span>
                          )}
                          <span className="text-xs text-gray-600">{reply.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700">{reply.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-8 py-3 bg-white text-gray-700 rounded-xl hover:bg-gray-100 transition-colors shadow-md">
            Muat Lebih Banyak
          </button>
        </div>
      </div>
    </div>
  );
}
