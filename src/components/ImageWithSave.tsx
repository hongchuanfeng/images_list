'use client';

import { useState, useEffect } from 'react';

interface ImageWithSaveProps {
  src: string;
  alt: string;
  imageId?: number;
}

export default function ImageWithSave({ src, alt, imageId }: ImageWithSaveProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoadingFavorite, setIsLoadingFavorite] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // 检查登录状态
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);

    // 如果已登录且有图片ID，检查收藏状态
    if (token && imageId) {
      checkFavoriteStatus(token, imageId);
    }
  }, [imageId]);

  const checkFavoriteStatus = async (token: string, imgId: number) => {
    setIsLoadingFavorite(true);
    try {
      const res = await fetch(`/api/favorites/check?image_id=${imgId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setIsFavorited(data.is_favorited);
      }
    } catch (error) {
      console.error('检查收藏状态失败:', error);
    } finally {
      setIsLoadingFavorite(false);
    }
  };

  const handleSave = async () => {
    setIsDownloading(true);
    try {
      // 使用后端API下载图片，解决跨域问题
      const urlParams = new URLSearchParams({
        url: src,
        filename: alt || `image-${Date.now()}.jpg`
      });
      
      const response = await fetch(`/api/download?${urlParams}`);
      
      if (!response.ok) {
        alert('下载失败，请重试');
        return;
      }
      
      const blob = await response.blob();
      
      // 创建下载链接
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = alt || `image-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('保存图片失败:', error);
      alert('保存失败，请重试');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleFavorite = async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      alert('请先登录');
      window.location.href = '/login';
      return;
    }

    if (!imageId) {
      alert('图片ID无效');
      return;
    }

    console.log('发送收藏请求, imageId:', imageId, 'token长度:', token.length);
    
    setIsLoadingFavorite(true);
    
    const method = isFavorited ? 'DELETE' : 'POST';
    
    try {
      const res = await fetch('/api/favorites/manage', {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ image_id: imageId }),
      });
      
      const data = await res.json();
      console.log('收藏响应状态:', res.status, '数据:', data);
      
      if (res.ok) {
        setIsFavorited(!isFavorited);
      } else {
        alert(data.error || '操作失败');
      }
    } catch (error) {
      console.error('收藏请求失败:', error);
      alert('网络错误，请稍后重试');
    } finally {
      setIsLoadingFavorite(false);
    }
  };

  return (
    <div className="relative group">
      <img
        src={src}
        alt={alt}
        className="w-full h-auto object-cover"
        loading="lazy"
      />
      
      {/* 收藏按钮 - 右上角 */}
      {isLoggedIn && imageId && (
        <button
          onClick={handleFavorite}
          disabled={isLoadingFavorite}
          className={`absolute top-2 left-2 z-30 px-3 py-1.5 rounded-lg text-sm font-medium shadow-md transition-all duration-200 flex items-center gap-1 cursor-pointer ${
            isFavorited
              ? 'bg-red-500 hover:bg-red-600 text-white opacity-100'
              : 'bg-white/90 hover:bg-white text-gray-700 opacity-0 group-hover:opacity-100'
          }`}
        >
          {isLoadingFavorite ? (
            <span className="inline-block animate-spin w-3 h-3 border-2 border-gray-500 border-t-transparent rounded-full"></span>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`}
              fill={isFavorited ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          )}
          {isFavorited ? '已收藏' : '收藏'}
        </button>
      )}

      {/* 未登录时的收藏提示 - 右上角 */}
      {!isLoggedIn && imageId && (
        <div className="absolute top-2 left-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => {
              alert('请先登录');
              window.location.href = '/login';
            }}
            className="bg-white/90 hover:bg-white text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium shadow-md flex items-center gap-1 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            收藏
          </button>
        </div>
      )}

      {/* 保存按钮 - 右上角 */}
      <button
        onClick={handleSave}
        disabled={isDownloading}
        className="absolute top-2 right-2 z-30 bg-[#e60023] hover:bg-[#c4001e] text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 cursor-pointer"
      >
        {isDownloading ? (
          <span className="inline-block animate-spin w-3 h-3 border-2 border-gray-500 border-t-transparent rounded-full"></span>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        )}
        保存
      </button>
    </div>
  );
}
