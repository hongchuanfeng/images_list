'use client';

import { useState } from 'react';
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

export default function MaterialsPage() {
  // 图片素材: id 12001-最后 (不指定 endId)
  const { images, loading, error, loadMore, hasMore } = useImages(12001, Infinity);
  const [isSearchMode, setIsSearchMode] = useState(false);

  const waterfallImages: ImageItem[] = images.map((img: ImageData) => ({
    id: String(img.id),
    url: img.tencent_url,
    title: img.alt || `图片 ${img.id}`,
    height: Math.floor(Math.random() * 150) + 350,
  }));

  const handleSearch = (results: ImageItem[]) => {
    setIsSearchMode(true);
  };

  const handleReset = () => {
    setIsSearchMode(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white h-[70px]">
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
