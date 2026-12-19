import {
  ArrowLeft,
  Boxes,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MENU_ITEMS = [
  { key: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'inventory', label: 'Inventory', icon: Boxes },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
  { key: 'customers', label: 'Customers', icon: Users },
];

export function AdminSidebar({
  activeTab,
  onSelectTab,
  lowStockCount = 0,
  pendingOrders = 0,
  mobileOpen = false,
  onCloseMobile,
}) {
  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#080808] p-6">
      <div>
        <div className="flex items-center justify-between border-b border-[#C6A15B]/20 pb-6">
          <Link to="/" className="block">
            <span className="font-serif text-2xl tracking-[0.28em] font-light text-[#F2EBDD]">
              RICHKIDD
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.34em] text-[#C6A15B]">
              Admin Suite
            </span>
          </Link>
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="p-1.5 text-[#A89F91] hover:text-[#F2EBDD] lg:hidden cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="mt-8 space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            const badge =
              item.key === 'inventory' && lowStockCount > 0
                ? lowStockCount
                : item.key === 'orders' && pendingOrders > 0
                ? pendingOrders
                : null;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  onSelectTab(item.key);
                  onCloseMobile?.();
                }}
                className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#C6A15B]'
                    : 'border-transparent text-[#A89F91] hover:border-[#F2EBDD]/10 hover:bg-[#1C1A17] hover:text-[#F2EBDD]'
                }`}
              >
                <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {badge !== null && (
                  <span className="bg-[#C6A15B] px-2 py-0.5 font-mono text-[10px] text-[#080808]">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#F2EBDD]/10 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A89F91] transition-colors hover:text-[#C6A15B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Storefront</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#C6A15B]/20 lg:block">
        {navContent}
      </aside>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <aside className="relative z-10 w-64 border-r border-[#C6A15B]/25 bg-[#080808]">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
