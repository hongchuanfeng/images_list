'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navItems = [
  { name: '首页', href: '/' },
  { name: '图库', href: '/gallery' },
  { name: '手机屏保', href: '/wallpaper' },
  { name: '图片素材', href: '/materials' },
  { name: '关于我们', href: '/about' },
  { name: '联系我们', href: '/contact' },
];

const guestItems = [
  { name: '登录', href: '/login', icon: 'login' },
  { name: '注册', href: '/register', icon: 'register' },
];

const userItems = [
  { name: '我的账号', href: '/account', icon: 'account' },
  { name: '我的收藏', href: '/favorites', icon: 'favorites' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userMenuItems, setUserMenuItems] = useState(guestItems);

  // 检查登录状态
  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem('access_token');
      const loggedIn = !!token;
      setIsLoggedIn(loggedIn);
      setUserMenuItems(loggedIn ? userItems : guestItems);
    };

    checkLoginStatus();

    // 监听存储变化（跨标签页同步）
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    // 监听登录成功事件（同页面）
    const handleLoginSuccess = () => {
      checkLoginStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('loginSuccess', handleLoginSuccess);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('loginSuccess', handleLoginSuccess);
    };
  }, []);

  // 同步侧边栏状态到 body，用于控制主内容区 margin
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }
    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [isOpen]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsLoggedIn(false);
    setUserMenuItems(guestItems);
    window.location.href = '/';
  };

  return (
    <>
      {/* 隐藏/显示侧边栏按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-1/2 -translate-y-1/2 z-50 p-2 bg-slate-800 text-white rounded-r-lg hover:bg-slate-700 transition-all duration-300 ${isOpen ? 'sidebar-btn-open' : 'sidebar-btn-closed'}`}
      >
        <svg 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
        </svg>
      </button>

      <aside
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white z-40 transition-all duration-300 ${isOpen ? 'w-64' : 'w-0 overflow-hidden'}`}
        style={isOpen ? { boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)' } : {}}
      >
        {isOpen && (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-slate-700/50">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold shadow-lg shrink-0">
                  传
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  传道图库
                </span>
              </Link>
              <div className="mt-4 space-y-2">
                <p className="text-xs text-slate-400 leading-relaxed">
                  海量高清图片素材资源库，优质手机屏保、壁纸一网打尽
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-xs text-slate-400">📷 10万+高清图片</span>
                  <span className="text-xs text-slate-400">📱 每日更新</span>
                  <span className="text-xs text-slate-400">⬇️ 免费下载</span>
                  <span className="text-xs text-slate-400">🖼️ 各种图片素材</span>
                </div>
              </div>
            </div>

            <nav className="flex-1 py-2 overflow-hidden" style={{ paddingBottom: '80px' }}>
              <ul className="space-y-2 px-3">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                            : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                        }`}
                      >
                        <NavIcon href={item.href} />
                        {isOpen && <span className="font-medium">{item.name}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 px-3 shrink-0">
                <ul className="space-y-2">
                  {userMenuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                            isActive
                              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                              : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                          }`}
                        >
                          <UserIcon href={item.href} icon={item.icon} />
                          {isOpen && <span className="font-medium">{item.name}</span>}
                        </Link>
                      </li>
                    );
                  })}

                  {/* 登录后显示退出登录 */}
                  {isLoggedIn && (
                    <li>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-slate-700/50 hover:text-white w-full text-left"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        {isOpen && <span className="font-medium">退出登录</span>}
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            </nav>

            <div className="p-4 border-t border-slate-700/50 shrink-0">
              <div className="bg-slate-800/50 rounded-xl p-3">
                <p className="text-[10px] text-slate-400 mb-2">友谊链接</p>
                <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                  <li>
                    <a
                      href="https://mosaic.chdaoai.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      免费图片处理
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.icebreakgame.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      iceBreakGame
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.removewatermarker.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      视频去水印
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://pdf.chdaoai.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      PDF转换工具
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://qrcode.chdaoai.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      在线生成二维码
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.zorezoro.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      NBA趣事
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://video2txt.zorezoro.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      视频转文字
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.chdaoai.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      图片去水印
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            </div>
          )}
        </aside>
    </>
  );
}

function NavIcon({ href }: { href: string }) {
  const icons: Record<string, React.ReactNode> = {
    '/': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    '/gallery': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    '/wallpaper': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    '/materials': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    '/about': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    '/contact': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  };
  return icons[href] || null;
}

function UserIcon({ href, icon }: { href: string; icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    login: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
      </svg>
    ),
    register: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
    account: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    favorites: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  };
  return icons[icon] || null;
}
