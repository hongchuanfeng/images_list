'use client';

import { useEffect } from 'react';

export default function HideDevTools() {
  useEffect(() => {
    const hideDevTools = () => {
      const indicators = document.querySelectorAll('#devtools-indicator, [id*="devtools"], [class*="devtools"]');
      indicators.forEach((el) => {
        (el as HTMLElement).style.display = 'none';
        (el as HTMLElement).style.visibility = 'hidden';
        (el as HTMLElement).style.opacity = '0';
      });
    };
    
    hideDevTools();
    
    // 监听 DOM 变化
    const observer = new MutationObserver(hideDevTools);
    observer.observe(document.body, { childList: true, subtree: true });
    
    return () => observer.disconnect();
  }, []);
  
  return null;
}

