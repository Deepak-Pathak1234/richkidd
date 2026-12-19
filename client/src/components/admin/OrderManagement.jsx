import { Eye, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatCurrency } from '../../utils/formatters';

const STATUS_OPTIONS = [
  'pending',
  'confirmed',
  'processing',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
];

export function OrderManagement({ orders = [], onUpdateOrderStatus }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((ord) => {
      if (statusFilter !== 'all' && ord.orderStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        ord.orderNumber?.toLowerCase().includes(q) ||
        ord.shippingAddress?.fullName?.toLowerCase().includes(q) ||
        ord.shippingAddress?.email?.toLowerCase().includes(q) ||
        ord.user?.name?.toLowerCase().includes(q) ||
        ord.user?.email?.toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-[#F2EBDD]/10 bg-[#1C1A17] p-4">
        <div className="flex flex-1 min-w-[220px] items-center border border-[#F2EBDD]/20 bg-[#080808] px-3">
          <Search className="h-4 w-4 text-[#C6A15B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID, customer name, or email..."
            className="w-full bg-transparent px-3 py-2.5 text-sm text-[#F2EBDD] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter orders by status"
          className="border border-[#C6A15B]/35 bg-[#080808] px-4 py-2.5 font-mono text-xs uppercase text-[#F2EBDD] cursor-pointer"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-10 text-center text-sm text-[#A89F91]">
          No matching orders found.
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#F2EBDD]/10 bg-[#1C1A17]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2EBDD]/10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Delivery Status</th>
                <th className="p-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EBDD]/10">
              {filtered.map((ord) => (
                <tr key={ord._id}>
                  <td className="p-4 font-mono text-xs text-[#C6A15B]">
                    {ord.orderNumber}
                  </td>
                  <td className="p-4">
                    <p className="text-[#F2EBDD]">
                      {ord.shippingAddress?.fullName || ord.user?.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#A89F91]">
                      {ord.shippingAddress?.city}, {ord.shippingAddress?.state}
                    </p>
                  </td>
                  <td className="p-4 text-xs text-[#A89F91]">
                    {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                  </td>
                  <td className="p-4 font-serif text-lg text-[#F2EBDD]">
                    {formatCurrency(ord.totalAmount)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase ${
                        ord.paymentStatus === 'paid'
                          ? 'border-emerald-400/40 text-emerald-300'
                          : ord.paymentStatus === 'failed' || ord.paymentStatus === 'cancelled'
                          ? 'border-red-400/40 text-red-300'
                          : 'border-[#C6A15B]/40 text-[#C6A15B]'
                      }`}
                    >
                      {ord.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={ord.orderStatus}
                      onChange={(e) => onUpdateOrderStatus(ord._id, e.target.value)}
                      className="border border-[#C6A15B]/35 bg-[#080808] px-3 py-1.5 font-mono text-xs uppercase text-[#F2EBDD] cursor-pointer"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(ord)}
                      className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/20 px-3 py-1.5 font-mono text-[10px] uppercase text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#C6A15B]/35 bg-[#1C1A17] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                  Order Details
                </span>
                <h3 className="mt-1 font-serif text-2xl text-[#F2EBDD]">
                  {selectedOrder.orderNumber}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="border border-[#F2EBDD]/15 p-2 text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-2 text-sm">
              <div className="border border-[#F2EBDD]/10 bg-[#080808] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  Customer &amp; Shipping
                </p>
                <p className="mt-2 font-medium text-[#F2EBDD]">
                  {selectedOrder.shippingAddress?.fullName}
                </p>
                <p className="text-xs text-[#A89F91]">
                  {selectedOrder.shippingAddress?.email} · {selectedOrder.shippingAddress?.phone}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#F2EBDD]/80">
                  {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city},{' '}
                  {selectedOrder.shippingAddress?.state} – {selectedOrder.shippingAddress?.pinCode}
                </p>
              </div>

              <div className="border border-[#F2EBDD]/10 bg-[#080808] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  Payment &amp; Status
                </p>
                <p className="mt-2 text-xs text-[#F2EBDD]">
                  Payment Status:{' '}
                  <strong className="uppercase text-[#C6A15B]">
                    {selectedOrder.paymentStatus}
                  </strong>
                </p>
                <p className="mt-1 text-xs text-[#F2EBDD]">
                  Order Status:{' '}
                  <strong className="uppercase">{selectedOrder.orderStatus}</strong>
                </p>
                {selectedOrder.razorpayOrderId && (
                  <p className="mt-2 font-mono text-[10px] text-[#A89F91]">
                    RZP Order: {selectedOrder.razorpayOrderId}
                  </p>
                )}
                {selectedOrder.razorpayPaymentId && (
                  <p className="font-mono text-[10px] text-[#A89F91]">
                    RZP Pay: {selectedOrder.razorpayPaymentId}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 border border-[#F2EBDD]/10 bg-[#080808] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
                Purchased Items
              </p>
              <ul className="mt-3 divide-y divide-[#F2EBDD]/10 text-sm">
                {selectedOrder.items.map((item) => (
                  <li key={item.sku} className="flex justify-between py-2.5">
                    <span className="text-[#F2EBDD]">
                      {item.name} ({item.size}) × {item.quantity}
                    </span>
                    <span className="font-serif text-lg text-[#F2EBDD]">
                      {formatCurrency(item.priceAtPurchase * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-[#F2EBDD]/10 pt-3 font-medium text-[#C6A15B]">
                <span>Total Amount</span>
                <span>{formatCurrency(selectedOrder.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
