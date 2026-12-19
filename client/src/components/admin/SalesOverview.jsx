import { formatCurrency } from '../../utils/formatters';

export function SalesOverview({ salesOverview }) {
  const byProduct = salesOverview?.byProduct || [];
  const byStatus = salesOverview?.byStatus || {};

  const maxRevenue = byProduct.reduce(
    (max, item) => Math.max(max, item.revenue || 0),
    1
  );

  const statusOrder = [
    'pending',
    'confirmed',
    'processing',
    'packed',
    'shipped',
    'delivered',
    'cancelled',
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Revenue by Perfume (Paid Orders Only) */}
      <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
              Sales Overview
            </span>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EBDD]">
              Revenue by Perfume (Verified Paid)
            </h3>
          </div>
        </div>

        {byProduct.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#A89F91]">
            No verified paid orders recorded yet.
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            {byProduct.map((row) => {
              const pct = Math.max(6, Math.round((row.revenue / maxRevenue) * 100));
              return (
                <div key={row._id}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-serif text-lg text-[#F2EBDD]">
                      {row.name}{' '}
                      <span className="font-mono text-[10px] text-[#A89F91]">
                        ({row.unitsSold} sold)
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[#C6A15B]">
                      {formatCurrency(row.revenue)}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full bg-[#080808]">
                    <div
                      className="h-full bg-[#C6A15B] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Status Breakdown */}
      <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 lg:col-span-5">
        <div className="border-b border-[#F2EBDD]/10 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
            Fulfilment Pipeline
          </span>
          <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EBDD]">
            Orders by Status
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {statusOrder.map((st) => (
            <div
              key={st}
              className="flex items-center justify-between border border-[#F2EBDD]/10 bg-[#080808] px-4 py-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                {st}
              </span>
              <span className="font-serif text-xl text-[#F2EBDD]">
                {byStatus[st] || 0}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
