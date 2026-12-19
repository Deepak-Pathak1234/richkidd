import {
  AlertTriangle,
  Clock,
  IndianRupee,
  Package,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { SalesOverview } from './SalesOverview';

export function DashboardOverview({ dashboard, onNavigateTab }) {
  if (!dashboard) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-32 animate-pulse bg-[#1C1A17]" />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Revenue (Paid)',
      value: formatCurrency(dashboard.totalRevenue || 0),
      sub: `${dashboard.paidOrderCount || 0} verified paid orders`,
      icon: IndianRupee,
      highlight: true,
    },
    {
      label: 'Total Orders',
      value: dashboard.totalOrders ?? 0,
      sub: 'All checkout orders',
      icon: ShoppingBag,
      tab: 'orders',
    },
    {
      label: 'Pending Orders',
      value: dashboard.pendingOrders ?? 0,
      sub: 'Awaiting payment or review',
      icon: Clock,
      tab: 'orders',
    },
    {
      label: 'Total Products',
      value: dashboard.totalProducts ?? 0,
      sub: `${dashboard.activeProducts ?? 0} active in shop`,
      icon: Package,
      tab: 'products',
    },
    {
      label: 'Total Customers',
      value: dashboard.totalCustomers ?? 0,
      sub: 'Registered customer accounts',
      icon: Users,
      tab: 'customers',
    },
    {
      label: 'Low / Out of Stock',
      value: (dashboard.lowStockCount || 0) + (dashboard.outOfStockCount || 0),
      sub: `${dashboard.lowStockCount || 0} low (≤${dashboard.lowStockThreshold}), ${dashboard.outOfStockCount || 0} out`,
      icon: AlertTriangle,
      tab: 'inventory',
    },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              onClick={() => card.tab && onNavigateTab(card.tab)}
              className={`border p-6 transition-colors ${
                card.highlight
                  ? 'border-[#C6A15B]/50 bg-[#1C1A17]'
                  : 'border-[#F2EBDD]/10 bg-[#1C1A17] hover:border-[#C6A15B]/45'
              } ${card.tab ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A89F91]">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-[#C6A15B]" />
              </div>
              <p className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#F2EBDD]">
                {card.value}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A15B]">
                {card.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Sales Overview */}
      <SalesOverview salesOverview={dashboard.salesOverview} />

      {/* Low Stock Alerts & Recent Orders */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
            <h3 className="font-serif text-2xl font-light text-[#F2EBDD]">
              Low Stock Alerts
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('inventory')}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B] hover:underline cursor-pointer"
            >
              Manage →
            </button>
          </div>

          {dashboard.lowStockProducts?.length === 0 &&
          dashboard.outOfStockProducts?.length === 0 ? (
            <p className="py-8 text-sm text-[#A89F91]">
              All active perfumes are comfortably stocked.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#F2EBDD]/10">
              {[...(dashboard.outOfStockProducts || []), ...(dashboard.lowStockProducts || [])].map(
                (prod) => (
                  <li key={prod._id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-serif text-lg text-[#F2EBDD]">{prod.name}</p>
                      <p className="font-mono text-[10px] text-[#A89F91]">{prod.code}</p>
                    </div>
                    <span
                      className={`px-2.5 py-1 font-mono text-[10px] uppercase ${
                        prod.stock === 0
                          ? 'bg-red-950/60 text-red-300 border border-red-400/40'
                          : 'bg-[#C6A15B]/15 text-[#C6A15B] border border-[#C6A15B]/40'
                      }`}
                    >
                      {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} left`}
                    </span>
                  </li>
                )
              )}
            </ul>
          )}
        </div>

        <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
            <h3 className="font-serif text-2xl font-light text-[#F2EBDD]">
              Recent Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>

          {dashboard.recentOrders?.length === 0 ? (
            <p className="py-8 text-sm text-[#A89F91]">No orders yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#F2EBDD]/10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                    <th className="py-2.5 pr-4">Order</th>
                    <th className="py-2.5 pr-4">Customer</th>
                    <th className="py-2.5 pr-4">Amount</th>
                    <th className="py-2.5 pr-4">Payment</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EBDD]/10">
                  {dashboard.recentOrders.map((ord) => (
                    <tr key={ord._id}>
                      <td className="py-3 pr-4 font-mono text-xs text-[#C6A15B]">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3 pr-4 text-[#F2EBDD]">
                        {ord.shippingAddress?.fullName || ord.user?.name}
                      </td>
                      <td className="py-3 pr-4 font-serif text-base text-[#F2EBDD]">
                        {formatCurrency(ord.totalAmount)}
                      </td>
                      <td className="py-3 pr-4 font-mono text-[10px] uppercase text-[#A89F91]">
                        {ord.paymentStatus}
                      </td>
                      <td className="py-3 font-mono text-[10px] uppercase text-[#C6A15B]">
                        {ord.orderStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
