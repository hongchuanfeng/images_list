import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "联系我们 - 传道图库",
  description: "联系传道图库团队，获取支持",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            联系我们
          </h1>
          <p className="text-slate-600 text-lg">我们随时为您提供帮助</p>
        </div>

        <ContactForm />

        <div className="mt-12 pt-8 border-t border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">其他联系方式</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
              <span className="text-2xl">📧</span>
              <div>
                <p className="text-sm text-slate-500">邮箱</p>
                <p className="text-slate-800 font-medium">contact@chdaoai.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
              <span className="text-2xl">🌐</span>
              <div>
                <p className="text-sm text-slate-500">网站</p>
                <p className="text-slate-800 font-medium">image.chdaoai.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

