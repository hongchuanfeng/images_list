import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "关于我们 - 传道图库",
  description: "了解传道图库，我们致力于提供海量高清图片素材",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            关于我们
          </h1>
          <p className="text-slate-600 text-lg">传道图库 - 您的专业图片素材库</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">关于我们</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            传道图库是一个专业的免费高清图片素材分享平台。我们致力于为设计师、摄影师、创作者和普通用户提供海量优质的图片资源。
            无论您需要风景图、人物图、动漫图还是其他类型的图片素材，传道图库都能满足您的需求。
          </p>
          <p className="text-slate-600 leading-relaxed">
            我们的目标是将最精美、最有价值的图片素材带给每一位用户，让创意设计变得更加简单和美好。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-3xl">📷</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">10万+图片</h3>
            <p className="text-slate-500">海量高清图片素材，持续更新</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-3xl">📱</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">每日更新</h3>
            <p className="text-slate-500">每天更新精选图片素材</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-3xl">⬇️</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">免费使用</h3>
            <p className="text-slate-500">无需注册即可免费下载</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">联系我们</h2>
          <p className="text-slate-600 mb-4">
            如果您有任何问题或建议，欢迎通过以下方式联系我们：
          </p>
          <ul className="space-y-3 text-slate-600">
            <li>📧 邮箱：contact@chdaoai.com</li>
            <li>🌐 网站：https://image.chdaoai.com</li>
          </ul>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all"
            >
              联系我们
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

