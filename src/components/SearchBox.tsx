'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

interface SearchBoxProps {
  onSearch: (results: any[]) => void;
  setLoading: (loading: boolean) => void;
  setHasMore: (hasMore: boolean) => void;
}

export default function SearchBox({ onSearch, setLoading, setHasMore }: SearchBoxProps) {
  const [keyword, setKeyword] = useState('');

  const handleSearch = async () => {
    if (!keyword.trim()) return;
    
    setLoading(true);
    setHasMore(false);
    
    try {
      const { data, error } = await supabase
        .from('images')
        .select('*')
        .ilike('alt', `%${keyword}%`)
        .limit(20);
      
      if (error) throw error;
      
      const formattedData = data?.map((item: any) => ({
        id: item.id,
        url: item.url,
        title: item.title || item.alt || '未命名',
        height: item.height || 400,
      })) || [];
      
      onSearch(formattedData);
    } catch (error) {
      console.error('搜索失败:', error);
      onSearch([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto h-[70px] flex items-center">
      <div className="flex gap-2 w-full">
        <div className="flex-1 relative">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="搜索图片..."
            className="w-full h-10 px-4 pl-10 text-gray-700 bg-white/90 backdrop-blur-sm rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent shadow-sm"
          />
          <svg 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button
          onClick={handleSearch}
          className="h-10 px-6 bg-white text-indigo-600 font-medium rounded-lg hover:bg-white/90 transition-all shadow-sm"
        >
          搜索
        </button>
      </div>
    </div>
  );
}

