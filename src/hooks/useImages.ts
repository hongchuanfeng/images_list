'use client';

import { useState, useEffect, useCallback } from 'react';

export interface ImageData {
  id: number;
  tencent_url: string;
  alt: string;
  created_at: string;
}

interface UseImagesResult {
  images: ImageData[];
  loading: boolean;
  error: string | null;
  loadMore: () => void;
  hasMore: boolean;
}

export function useImages(startId: number, endId: number, initialLimit = 20): UseImagesResult {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const fetchImages = useCallback(async (pageNum: number) => {
    try {
      setLoading(true);
      
      // 处理 endId 为 Infinity 的情况
      const endIdParam = endId === Infinity ? '' : `&endId=${endId}`;
      const res = await fetch(`/api/images?startId=${startId}${endIdParam}&page=${pageNum}&limit=20`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        return;
      }

      if (pageNum === 1) {
        setImages(data.data);
      } else {
        setImages(prev => [...prev, ...data.data]);
      }
      
      setTotal(data.total);
      setHasMore(pageNum * 20 < data.total);
    } catch (err) {
      setError('获取图片失败');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [startId, endId]);

  useEffect(() => {
    setPage(1);
    fetchImages(1);
  }, [fetchImages]);

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchImages(nextPage);
    }
  };

  return { images, loading, error, loadMore, hasMore };
}

