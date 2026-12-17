import { BicepsFlexed, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { UserMenu, useAuth } from '@/features/auth';

const NAV_LINKS = [
  { label: 'Explore', to: `${ROUTES.home}#explore` },
  { label: 'Our story', to: `${ROUTES.home}#about` },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 lg:px-10">
        <Link className="flex items-center gap-2 text-brand" to={ROUTES.home} onClick={closeMenu}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-mint">
            <BicepsFlexed size={18} />
          </span>
          <span className="text-xl font-bold tracking-[-.04em]">
            mouv<span className="text-accent">.</span>
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-sm font-medium text-muted md:flex"
        >
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} className="transition hover:text-brand">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <AccountAction />
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-line-strong md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="flex flex-col items-start gap-5 border-t border-line px-5 py-6 font-medium text-brand md:hidden"
        >
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <AccountAction />
        </nav>
      )}
    </header>
  );
}

function AccountAction() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  if (user) return <UserMenu />;

  return (
    <Link
      to={ROUTES.login}
      state={{ from: pathname }}
      className="inline-block rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
    >
      Sign in
    </Link>
  );
}
