import { LogOut, Menu, RefreshCw } from 'lucide-react';

const TAB_TITLES = {
  overview: 'Dashboard Overview',
  products: 'Product Management',
  inventory: 'Inventory Control',
  orders: 'Order Management',
  customers: 'Customer Directory',
};

export function AdminNavbar({
  activeTab,
  adminEmail,
  onOpenMobileMenu,
  onRefresh,
  refreshing = false,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#F2EBDD]/10 bg-[#080808]/95 px-5 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open admin menu"
          className="border border-[#F2EBDD]/15 p-2 text-[#F2EBDD] hover:border-[#C6A15B] lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C6A15B]">
            RICHKIDD Control Panel
          </span>
          <h1 className="font-serif text-xl sm:text-2xl font-light text-[#F2EBDD]">
            {TAB_TITLES[activeTab] || 'Admin Dashboard'}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden font-mono text-[11px] text-[#A89F91] md:inline">
          {adminEmail}
        </span>

        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Refresh dashboard data"
          className="inline-flex items-center gap-2 border border-[#F2EBDD]/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2EBDD] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 border border-[#C6A15B]/40 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B] transition-colors hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}
