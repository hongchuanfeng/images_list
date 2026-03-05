'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ImageWithSave from '@/components/ImageWithSave';

interface FavoriteImage {
  id: number;
  url: string;
  alt: string;
  created_at: string;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchFavorites = async () => {
      try {
        const res = await fetch('/api/favorites', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        if (res.ok) {
          // 过滤掉 null 的图片并格式化数据
          const validFavorites = data.favorites
            .filter((fav: any) => fav.image !== null)
            .map((fav: any) => ({
              id: fav.image.id,
              url: fav.image.url,
              alt: fav.image.alt || '图片',
              created_at: fav.created_at,
            }));
          setFavorites(validFavorites);
        } else {
          setError(data.error || '获取收藏失败');
        }
      } catch (err) {
        setError('网络错误');
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [router]);

  const handleRemoveFavorite = (imageId: number) => {
    setFavorites((prev) => prev.filter((img) => img.id !== imageId));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
          <p className="mt-4 text-slate-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">我的收藏</h1>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">{error}</div>
        )}

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((item) => (
              <div key={item.id} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-w-4 aspect-h-3 relative">
                  <ImageWithSave
                    src={item.url}
                    alt={item.alt}
                    imageId={item.id}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-slate-800 truncate">{item.alt}</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {new Date(item.created_at).toLocaleDateString('zh-CN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg mb-4">暂无收藏</p>
            <button
              onClick={() => router.push('/')}
              className="text-indigo-600 hover:text-indigo-800 underline"
            >
              去发现更多图片
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
