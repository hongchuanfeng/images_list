'use client';

import { useState } from 'react';
import Image from 'next/image';
import Waterfall from '@/components/Waterfall';
import SearchBox from '@/components/SearchBox';
import { useImages, ImageData } from '@/hooks/useImages';
import ImageWithSave from '@/components/ImageWithSave';

interface ImageItem {
  id: string;
  url: string;
  title: string;
  height: number;
}

export default function GalleryPage() {
  const { images, loading, error, loadMore, hasMore } = useImages(4001, 8000);
  const [isSearchMode, setIsSearchMode] = useState(false);

  // 转换数据格式
  const waterfallImages: ImageItem[] = images.map((img: ImageData) => ({
    id: String(img.id),
    url: img.tencent_url,
    title: img.alt || `图片 ${img.id}`,
    height: Math.floor(Math.random() * 200) + 400, // 随机高度
  }));

  const handleSearch = (results: ImageItem[]) => {
    setIsSearchMode(true);
  };

  const handleReset = () => {
    setIsSearchMode(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white h-[70px]">
        <div className="container mx-auto px-4 h-full">
          <SearchBox 
            onSearch={handleSearch} 
            setLoading={() => {}}
            setHasMore={() => {}}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="text-center text-red-500 py-8">{error}</div>
        )}

        {isSearchMode && (
          <div className="mb-4 flex items-center justify-between">
            <p className="text-gray-600">搜索结果: {waterfallImages.length} 张图片</p>
            <button
              onClick={handleReset}
              className="text-sm text-indigo-600 hover:text-indigo-800"
            >
              返回全部图片
            </button>
          </div>
        )}

        <Waterfall 
          images={waterfallImages} 
          onLoadMore={loadMore} 
          hasMore={hasMore && !isSearchMode} 
          loading={loading} 
          renderImage={(img) => (
            <ImageWithSave src={img.url} alt={img.title} imageId={Number(img.id)} />
          )}
        />
      </div>
    </div>
  );
}
