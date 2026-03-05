'use client';

import Sidebar from "@/components/Sidebar";
import HideDevTools from "@/components/HideDevTools";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HideDevTools />
      <Sidebar />
      <main className="min-h-screen transition-all duration-300">
        {children}
      </main>
    </>
  );
}

