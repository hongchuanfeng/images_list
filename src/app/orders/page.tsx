import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "我的订单 - 传道图库",
  description: "查看您的订单历史记录",
};

export default function OrdersPage() {
  const orders = [
    { id: "ORD001", date: "2024-01-15", items: 5, total: "¥0", status: "已完成" },
    { id: "ORD002", date: "2024-01-10", items: 3, total: "¥0", status: "已完成" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">我的订单</h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">订单号</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">日期</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">商品数</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">金额</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-indigo-600 font-medium">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.date}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.items}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.total}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <p className="text-slate-500 text-lg">暂无订单记录</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

