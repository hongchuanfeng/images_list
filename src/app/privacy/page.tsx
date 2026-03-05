export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">隐私政策</h1>
        <div className="text-slate-600 text-sm space-y-4">
          <p>我们非常重视您的隐私保护，本页面将说明我们如何收集、使用和保护您的个人信息。</p>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">一、收集的信息</h2>
          <p>我们可能会收集以下类型的信息：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>账户信息（如用户名、邮箱）</li>
            <li>浏览记录和收藏数据</li>
            <li>设备信息和 IP 地址</li>
          </ul>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">二、信息的使用</h2>
          <p>我们使用收集的信息用于：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>提供和改进我们的服务</li>
            <li>处理用户请求和反馈</li>
            <li>发送重要通知（如密码重置）</li>
          </ul>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">三、信息的保护</h2>
          <p>我们采用行业标准的安全措施来保护您的个人信息，包括加密存储、访问控制等。</p>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">四、信息的共享</h2>
          <p>我们不会出售您的个人信息。在以下情况下，我们可能会共享信息：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>经您同意后</li>
            <li>法律法规要求</li>
            <li>服务提供商（如云存储）</li>
          </ul>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">五、用户权利</h2>
          <p>您有权访问、更正或删除您的个人信息。如需操作，请联系我们。</p>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">六、未成年人隐私</h2>
          <p>我们不会故意收集未成年人的个人信息。如果您是未成年人，请在使用服务前获得监护人同意。</p>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">七、政策更新</h2>
          <p>我们可能会不时更新本隐私政策，更新内容将在本页公布。</p>
          
          <h2 className="text-lg font-semibold text-slate-700 pt-2">八、联系我们</h2>
          <p>如对本隐私政策有任何疑问，请联系我们。</p>
        </div>
      </div>
    </div>
  );
}

