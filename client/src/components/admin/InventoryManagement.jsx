import { AlertTriangle, Check } from 'lucide-react';
import { useState } from 'react';

export function InventoryManagement({ products = [], onUpdateStock }) {
  const [drafts, setDrafts] = useState({});
  const [statusMsg, setStatusMsg] = useState('');

  const handleApply = async (product) => {
    const raw = drafts[product.id];
    const nextVal = raw !== undefined ? Number(raw) : product.stock;
    if (!Number.isInteger(nextVal) || nextVal < 0) return;

    await onUpdateStock(product.id, nextVal);
    setStatusMsg(`Updated stock for ${product.name} to ${nextVal}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#A89F91]">
          Stock is automatically reduced only after verified Razorpay payment and
          restored when an order is cancelled.
        </p>
        {statusMsg && (
          <span className="font-mono text-xs text-[#C6A15B]">{statusMsg}</span>
        )}
      </div>

      <div className="overflow-x-auto border border-[#F2EBDD]/10 bg-[#1C1A17]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#F2EBDD]/10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
              <th className="p-4">Perfume</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Status</th>
              <th className="p-4">Available</th>
              <th className="p-4">Update Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EBDD]/10">
            {products.map((product) => {
              const isOut = product.stock === 0;
              const isLow = product.stock > 0 && product.stock <= 5;
              const draftVal =
                drafts[product.id] !== undefined ? drafts[product.id] : product.stock;

              return (
                <tr key={product.id}>
                  <td className="p-4">
                    <p className="font-serif text-lg text-[#F2EBDD]">{product.name}</p>
                    <p className="font-mono text-[10px] text-[#A89F91]">
                      {product.code} · {product.categoryKey}
                    </p>
                  </td>
                  <td className="p-4 font-mono text-xs text-[#A89F91]">
                    {product.variants?.[0]?.sku || '—'}
                  </td>
                  <td className="p-4">
                    {isOut ? (
                      <span className="inline-flex items-center gap-1.5 border border-red-400/40 bg-red-950/40 px-2.5 py-1 font-mono text-[10px] uppercase text-red-300">
                        <AlertTriangle className="h-3 w-3" /> Out of Stock
                      </span>
                    ) : isLow ? (
                      <span className="inline-flex items-center gap-1.5 border border-[#C6A15B]/50 bg-[#C6A15B]/15 px-2.5 py-1 font-mono text-[10px] uppercase text-[#C6A15B]">
                        <AlertTriangle className="h-3 w-3" /> Low Stock
                      </span>
                    ) : (
                      <span className="border border-emerald-400/35 px-2.5 py-1 font-mono text-[10px] uppercase text-emerald-300">
                        Healthy
                      </span>
                    )}
                  </td>
                  <td className="p-4 font-serif text-2xl text-[#F2EBDD]">
                    {product.stock}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateStock(product.id, Math.max(0, product.stock - 1))
                        }
                        className="border border-[#F2EBDD]/20 px-2.5 py-1.5 font-mono text-xs text-[#F2EBDD] cursor-pointer"
                      >
                        -1
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={draftVal}
                        onChange={(e) =>
                          setDrafts((p) => ({
                            ...p,
                            [product.id]: Math.max(0, parseInt(e.target.value || '0', 10)),
                          }))
                        }
                        aria-label={`Stock quantity for ${product.name}`}
                        className="w-20 border border-[#F2EBDD]/20 bg-[#080808] px-3 py-1.5 font-mono text-xs text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleApply(product)}
                        className="inline-flex items-center gap-1 bg-[#C6A15B] px-3 py-1.5 font-mono text-[10px] uppercase text-[#080808] hover:bg-[#D9B878] cursor-pointer"
                      >
                        <Check className="h-3 w-3" />
                        <span>Set</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
