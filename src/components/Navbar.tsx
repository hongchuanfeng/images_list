'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navItems = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/gallery', label: '图库', icon: '🖼️' },
  { href: '/wallpaper', label: '手机屏保', icon: '📱' },
  { href: '/materials', label: '图片素材', icon: '🎨' },
  { href: '/about', label: '关于我们', icon: '📖' },
  { href: '/contact', label: '联系我们', icon: '📧' },
];

// 未登录时显示的菜单
const guestItems = [
  { href: '/login', label: '登录', icon: '🔑' },
  { href: '/register', label: '注册', icon: '📝' },
];

// 登录后显示的菜单
const userItems = [
  { href: '/account', label: '我的账号', icon: '👤' },
  { href: '/favorites', label: '我的收藏', icon: '❤️' },
];

const footerLinks = [
  { href: '/privacy', label: '隐私政策' },
  { href: '/terms', label: '服务条款' },
];

const friendLinks = [
  { href: 'https://mosaic.chdaoai.com/', label: '免费图片处理' },
  { href: 'https://www.icebreakgame.com/', label: 'iceBreakGame' },
  { href: 'https://www.removewatermarker.com/', label: '视频去水印' },
  { href: 'https://pdf.chdaoai.com/', label: 'PDF转换工具' },
  { href: 'https://qrcode.chdaoai.com/', label: '在线生成二维码' },
  { href: 'https://www.zorezoro.com/', label: 'NBA趣事' },
  { href: 'https://video2txt.zorezoro.com/', label: '视频转文字' },
  { href: 'https://www.chdaoai.com', label: '图片去水印' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userMenuItems, setUserMenuItems] = useState(guestItems);

  useEffect(() => {
    // 检查登录状态
    const checkLoginStatus = () => {
      const token = localStorage.getItem('access_token');
      setIsLoggedIn(!!token);
      setUserMenuItems(token ? userItems : guestItems);
    };

    checkLoginStatus();

    // 监听存储变化（用于跨标签页同步登录状态）
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // 监听自定义事件（用于同页面登录后更新）
    const handleLoginSuccess = () => {
      checkLoginStatus();
    };
    window.addEventListener('loginSuccess', handleLoginSuccess);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('loginSuccess', handleLoginSuccess);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsLoggedIn(false);
    setUserMenuItems(guestItems);
    window.location.href = '/';
  };

  return (
    <nav className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl z-50 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            传道图库
          </h1>
          <p className="text-xs text-slate-400 mt-1">图库、手机屏保、图片素材</p>
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">导航</span>
        </div>
        <ul className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-l-4 border-cyan-400'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* User Section */}
        <div className="px-4 mt-8 mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">用户</span>
        </div>
        <ul className="space-y-1 px-3">
          {userMenuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-l-4 border-cyan-400'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
          
          {/* 登录后显示退出登录 */}
          {isLoggedIn && (
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-300 hover:bg-slate-700/50 hover:text-white w-full text-left"
              >
                <span className="text-lg">🚪</span>
                <span className="font-medium">退出登录</span>
              </button>
            </li>
          )}
        </ul>
      </div>

      {/* Footer Links */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-slate-500 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        {/* Friend Links */}
        <div className="mb-4">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-2">友谊链接</span>
          <div className="flex flex-wrap gap-2">
            {friendLinks.slice(0, 4).map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-500 hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        
        <p className="text-xs text-slate-600 text-center">
          © 2026 传道图库. All rights reserved.
        </p>
      </div>
    </nav>
  );
}
