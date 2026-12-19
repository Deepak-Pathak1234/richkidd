import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-[#C6A15B]/20 bg-[#080808] pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.28em] font-light text-[#F2EBDD]">
                RICHKIDD
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#A89F91]">
              Indian luxury perfume brand bringing bold, long-lasting 20ml Eau
              De Parfum scents made for everyday confidence.
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
              Support · hello@richkidd.in
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-3 text-sm font-light text-[#A89F91]">
                <li>
                  <Link to="/shop" className="transition-colors hover:text-[#F2EBDD]">
                    Shop Perfumes
                  </Link>
                </li>
                <li>
                  <Link to="/collection" className="transition-colors hover:text-[#F2EBDD]">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="transition-colors hover:text-[#F2EBDD]">
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="transition-colors hover:text-[#F2EBDD]">
                    Shopping Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                Company
              </h4>
              <ul className="mt-4 space-y-3 text-sm font-light text-[#A89F91]">
                <li>
                  <Link to="/maison" className="transition-colors hover:text-[#F2EBDD]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#F2EBDD]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/account" className="transition-colors hover:text-[#F2EBDD]">
                    Member Account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                Our Promise
              </h4>
              <ul className="mt-4 space-y-3 text-sm font-light text-[#A89F91]">
                <li>20ML Eau De Parfum</li>
                <li>8–10 Hours Stay</li>
                <li>Free Pan-India Shipping</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#F2EBDD]/10 pt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="font-serif text-3xl sm:text-5xl font-light tracking-[0.28em] text-[#F2EBDD]/15 select-none">
            RICHKIDD
          </span>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A89F91]">
            © {new Date().getFullYear()} RICHKIDD PERFUMES INDIA · ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
