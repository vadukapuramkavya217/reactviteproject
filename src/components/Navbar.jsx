import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Contact Us', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled ? 'border-line bg-white/95 shadow-sm backdrop-blur' : 'border-transparent bg-white'
      }`}
    >
      <nav className="container-wide flex h-16 items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Chetan Roadlines home">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-roadRed text-base font-extrabold text-white sm:h-11 sm:w-11 sm:text-lg">
            CR
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-base font-extrabold text-ink sm:text-lg">Chetan Roadlines</span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[11px] sm:tracking-[0.18em]">
              Transport & Logistics
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, to]) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `relative text-sm font-semibold transition hover:text-roadRed ${
                  isActive ? 'text-roadRed after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-roadRed' : 'text-ink'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/quote" className="btn-primary">
            Get A Quote
          </Link>
        </div>

        <button
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line text-ink sm:h-11 sm:w-11 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-white px-4 py-4 shadow-card lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {links.map(([label, to]) => (
              <NavLink
                key={label}
                to={to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-bold hover:bg-red-50 hover:text-roadRed ${
                    isActive ? 'bg-red-50 text-roadRed' : 'text-ink'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to="/quote" className="btn-primary mt-2">
              Get A Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
