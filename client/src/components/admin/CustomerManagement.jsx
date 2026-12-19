import { Eye, X } from 'lucide-react';
import { useState } from 'react';
import { adminFetchCustomerDetailApi } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

export function CustomerManagement({ customers = [] }) {
  const [detail, setDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const handleViewCustomer = async (customerId) => {
    setLoadingDetail(true);
    try {
      const data = await adminFetchCustomerDetailApi(customerId);
      setDetail(data);
    } finally {
      setLoadingDetail(false);
    }
  };

  return (
    <div className="space-y-6">
      {customers.length === 0 ? (
        <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-10 text-center text-sm text-[#A89F91]">
          No customer accounts registered yet.
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#F2EBDD]/10 bg-[#1C1A17]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2EBDD]/10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Total Orders</th>
                <th className="p-4">Total Spending (Paid)</th>
                <th className="p-4">Registered</th>
                <th className="p-4">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EBDD]/10">
              {customers.map((c) => (
                <tr key={c._id}>
                  <td className="p-4 text-[#F2EBDD]">{c.name}</td>
                  <td className="p-4 font-mono text-xs text-[#A89F91]">{c.email}</td>
                  <td className="p-4 font-mono text-xs text-[#F2EBDD]">
                    {c.totalOrders ?? 0}
                  </td>
                  <td className="p-4 font-serif text-lg text-[#C6A15B]">
                    {formatCurrency(c.totalSpending || 0)}
                  </td>
                  <td className="p-4 font-mono text-xs text-[#A89F91]">
                    {new Date(c.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      disabled={loadingDetail}
                      onClick={() => handleViewCustomer(c._id)}
                      className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/20 px-3 py-1.5 font-mono text-[10px] uppercase text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Orders</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto border border-[#C6A15B]/35 bg-[#1C1A17] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                  Customer Profile
                </span>
                <h3 className="mt-1 font-serif text-2xl text-[#F2EBDD]">
                  {detail.customer.name}
                </h3>
                <p className="font-mono text-xs text-[#A89F91]">
                  {detail.customer.email}
                  {detail.customer.phone ? ` · ${detail.customer.phone}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetail(null)}
                aria-label="Close customer profile"
                className="border border-[#F2EBDD]/15 p-2 text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-b border-[#F2EBDD]/10 pb-5">
              <div className="bg-[#080808] p-4">
                <span className="font-mono text-[10px] uppercase text-[#A89F91]">
                  Total Orders
                </span>
                <p className="mt-1 font-serif text-2xl text-[#F2EBDD]">
                  {detail.customer.totalOrders}
                </p>
              </div>
              <div className="bg-[#080808] p-4">
                <span className="font-mono text-[10px] uppercase text-[#A89F91]">
                  Verified Paid Spend
                </span>
                <p className="mt-1 font-serif text-2xl text-[#C6A15B]">
                  {formatCurrency(detail.customer.totalSpending)}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                Order History
              </h4>
              {detail.orders.length === 0 ? (
                <p className="text-sm text-[#A89F91]">No orders placed yet.</p>
              ) : (
                detail.orders.map((ord) => (
                  <div
                    key={ord._id}
                    className="flex items-center justify-between border border-[#F2EBDD]/10 bg-[#080808] p-4 text-sm"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#C6A15B]">{ord.orderNumber}</p>
                      <p className="text-xs text-[#A89F91]">
                        {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-lg text-[#F2EBDD]">
                        {formatCurrency(ord.totalAmount)}
                      </p>
                      <p className="font-mono text-[10px] uppercase text-[#A89F91]">
                        {ord.paymentStatus} · {ord.orderStatus}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
