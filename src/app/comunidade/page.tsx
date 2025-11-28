'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Share2, Plus } from 'lucide-react';
import Link from 'next/link';

interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  liked: boolean;
}

export default function ComunidadePage() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: 'João Silva',
      avatar: '🏃',
      time: '2h atrás',
      content: 'Acabei de completar minha primeira meia maratona! 21km em 1h45min. Usei gel de carboidrato no km 15 e fez toda diferença. Não passei mal e terminei forte! 💪',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop',
      likes: 24,
      comments: 8,
      liked: false,
    },
    {
      id: 2,
      author: 'Maria Santos',
      avatar: '🚴',
      time: '5h atrás',
      content: 'Dica importante: sempre leve cápsulas de sal em provas longas! Hoje fiz 100km de bike e tomei 2 cápsulas. Zero câimbras! 🙌',
      likes: 18,
      comments: 5,
      liked: false,
    },
    {
      id: 3,
      author: 'Pedro Costa',
      avatar: '🏊',
      time: '1 dia atrás',
      content: 'Meu primeiro Ironman 70.3 foi incrível! Segui o plano nutricional do PaceNutri e funcionou perfeitamente. Isotônico a cada 20min na bike e gel a cada 45min na corrida. Resultado: nenhum problema gastrointestinal! 🎉',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&h=400&fit=crop',
      likes: 42,
      comments: 12,
      liked: true,
    },
    {
      id: 4,
      author: 'Ana Paula',
      avatar: '🏃‍♀️',
      time: '2 dias atrás',
      content: 'Para quem está começando: não subestimem a hidratação! Comecei a usar isotônico nos treinos longos e a diferença é absurda. Menos fadiga e recuperação mais rápida! 💧',
      likes: 31,
      comments: 9,
      liked: false,
    },
  ]);

  const toggleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked }
        : post
    ));
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
                Comunidade PaceNutri
              </h1>
              <p className="text-gray-400 text-sm">Compartilhe suas conquistas e aprenda com outros atletas</p>
            </div>
            <Link 
              href="/"
              className="text-gray-400 hover:text-orange-500 transition-colors"
            >
              ← Voltar
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-6">
            <button className="py-4 px-2 border-b-2 border-orange-500 text-orange-500 font-semibold">
              Feed
            </button>
            <Link 
              href="/comunidade/dicas"
              className="py-4 px-2 border-b-2 border-transparent text-gray-400 hover:text-gray-300 transition-colors"
            >
              Dicas de Produtos
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Create Post Button */}
        <button className="w-full bg-zinc-900 border-2 border-zinc-800 hover:border-orange-500 rounded-2xl p-6 mb-6 transition-all duration-300 group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-xl">
              <Plus className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-gray-300 font-semibold group-hover:text-orange-500 transition-colors">
                Compartilhe sua experiência
              </p>
              <p className="text-gray-500 text-sm">
                Conte como foi seu treino ou prova
              </p>
            </div>
          </div>
        </button>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div 
              key={post.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all"
            >
              {/* Post Header */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-full flex items-center justify-center text-2xl">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-200 font-semibold">{post.author}</h3>
                  <p className="text-gray-500 text-sm">{post.time}</p>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-4 pb-4">
                <p className="text-gray-300 leading-relaxed">{post.content}</p>
              </div>

              {/* Post Image */}
              {post.image && (
                <div className="w-full">
                  <img 
                    src={post.image} 
                    alt="Post" 
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              {/* Post Actions */}
              <div className="p-4 border-t border-zinc-800 flex items-center gap-6">
                <button 
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 transition-colors ${
                    post.liked 
                      ? 'text-orange-500' 
                      : 'text-gray-400 hover:text-orange-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                  <span className="font-semibold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-semibold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors ml-auto">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <button className="w-full mt-6 bg-zinc-900 border-2 border-zinc-800 hover:border-orange-500 text-gray-300 hover:text-orange-500 font-semibold py-4 rounded-2xl transition-all duration-300">
          Carregar mais posts
        </button>
      </div>
    </div>
  );
}
