import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collection', label: 'Collections' },
  { to: '/maison', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C6A15B]/20 bg-[#080808]/95 backdrop-blur-md'
          : 'border-b border-[#F2EBDD]/5 bg-gradient-to-b from-[#080808] via-[#080808]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-6 lg:px-10">
        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-1 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center p-1.5 sm:p-2 text-[#F2EBDD] transition-colors hover:text-[#C6A15B] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            className="inline-flex items-center justify-center p-1.5 sm:p-2 text-[#F2EBDD] transition-colors hover:text-[#C6A15B] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Left Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `font-mono text-[10px] xl:text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 ${
                  isActive
                    ? 'text-[#C6A15B]'
                    : 'text-[#F2EBDD]/80 hover:text-[#C6A15B]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Centered Brand Wordmark */}
        <Link to="/" className="group flex flex-col items-center text-center shrink-0">
          <span className="font-serif text-xl sm:text-3xl tracking-[0.2em] sm:tracking-[0.28em] font-light text-[#F2EBDD] transition-colors duration-300 group-hover:text-[#C6A15B]">
            RICHKIDD
          </span>
          <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-[0.34em] sm:tracking-[0.42em] text-[#C6A15B]">
            Perfumes
          </span>
        </Link>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search perfumes"
            className="hidden h-9 w-9 items-center justify-center border border-[#F2EBDD]/15 text-[#F2EBDD]/85 transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] lg:inline-flex cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <NavLink
            to="/account"
            aria-label="Member account"
            className={({ isActive }) =>
              `hidden h-9 w-9 items-center justify-center border transition-colors sm:inline-flex ${
                isActive
                  ? 'border-[#C6A15B] text-[#C6A15B]'
                  : 'border-[#F2EBDD]/15 text-[#F2EBDD]/85 hover:border-[#C6A15B] hover:text-[#C6A15B]'
              }`
            }
          >
            <User className="h-4 w-4" />
          </NavLink>

          <NavLink
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount})`}
            className={({ isActive }) =>
              `inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 border px-2 sm:px-3 font-mono text-[10px] tracking-[0.12em] sm:tracking-[0.16em] transition-colors ${
                isActive
                  ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#C6A15B]'
                  : 'border-[#F2EBDD]/15 text-[#F2EBDD]/90 hover:border-[#C6A15B] hover:text-[#C6A15B]'
              }`
            }
          >
            <Heart className={`h-3.5 w-3.5 ${wishlistCount > 0 ? 'fill-[#C6A15B] text-[#C6A15B]' : ''}`} />
            <span>({wishlistCount})</span>
          </NavLink>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart (${itemCount})`}
            className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 border border-[#C6A15B]/45 bg-[#1C1A17]/80 px-2 sm:px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F2EBDD] transition-all duration-300 hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>({itemCount})</span>
          </button>
        </div>
      </div>

      {/* Expandable Navbar Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#C6A15B]/20 bg-[#080808]/98 backdrop-blur-md"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4"
            >
              <Search className="h-4 w-4 shrink-0 text-[#C6A15B]" />
              <input
                type="search"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Alpha, Main Character, Soft Petals, Badass Diva, or notes..."
                aria-label="Quick search perfumes"
                className="w-full bg-transparent text-sm text-[#F2EBDD] placeholder:text-[#A89F91]/65 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#C6A15B] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#080808] transition-colors hover:bg-[#D9B878] cursor-pointer"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C6A15B]/20 bg-[#080808]/98 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-7">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-serif text-2xl font-light text-[#F2EBDD] hover:text-[#C6A15B]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-3 gap-3 border-t border-[#F2EBDD]/10 pt-5">
                <Link
                  to="/account"
                  className="border border-[#F2EBDD]/15 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2EBDD]"
                >
                  Account
                </Link>
                <Link
                  to="/wishlist"
                  className="border border-[#F2EBDD]/15 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A15B]"
                >
                  Wishlist ({wishlistCount})
                </Link>
                <Link
                  to="/cart"
                  className="border border-[#C6A15B]/45 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A15B]"
                >
                  Cart ({itemCount})
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
