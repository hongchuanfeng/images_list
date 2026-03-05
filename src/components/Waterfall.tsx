'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

interface ImageItem {
  id: string;
  url: string;
  title: string;
  height: number;
}

interface WaterfallProps {
  images: ImageItem[];
  onLoadMore?: () => void;
  hasMore?: boolean;
  loading?: boolean;
  renderImage?: (image: ImageItem) => React.ReactNode;
}

export default function Waterfall({ images, onLoadMore, hasMore = true, loading = false, renderImage }: WaterfallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(4);
  const [columnImages, setColumnImages] = useState<ImageItem[][]>([]);

  const calculateColumns = useCallback(() => {
    const width = window.innerWidth;
    if (width < 640) return 2;
    if (width < 768) return 3;
    if (width < 1024) return 3;
    if (width < 1280) return 4;
    return 5;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setColumns(calculateColumns());
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [calculateColumns]);

  useEffect(() => {
    const newColumns: ImageItem[][] = Array.from({ length: columns }, () => []);
    const columnHeights = Array(columns).fill(0);

    images.forEach((image) => {
      const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
      newColumns[shortestColumn].push(image);
      columnHeights[shortestColumn] += image.height / (image.height || 1);
    });

    setColumnImages(newColumns);
  }, [images, columns]);

  useEffect(() => {
    const handleScroll = () => {
      if (!onLoadMore || !hasMore || loading) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight >= documentHeight - 500) {
        onLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onLoadMore, hasMore, loading]);

  return (
    <div ref={containerRef} className="w-full">
      <div className="flex gap-4">
        {columnImages.map((column, colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-4">
            {column.map((image) => (
              <div
                key={image.id}
                className="relative overflow-hidden rounded-2xl group cursor-pointer"
                style={{ aspectRatio: 'auto', minHeight: '200px' }}
              >
                {renderImage ? (
                  renderImage(image)
                ) : (
                  <Image
                    src={image.url}
                    alt={image.title}
                    width={400}
                    height={image.height}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute bottom-0 left-0 right-24 p-4">
                    <h3 className="text-white font-medium text-sm truncate">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      )}

      {!hasMore && images.length > 0 && (
        <div className="text-center py-8 text-slate-500">
          <p>已经到底了，看看其他内容吧</p>
        </div>
      )}
    </div>
  );
}

