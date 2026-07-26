import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Logo from '../ui/Logo';
import { Menu, X } from 'lucide-react';

const EDITION_LINE = 'Live Auctions — Real-Time Bidding Platform';

const navLinkClass = ({ isActive }) =>
  `px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest transition-colors duration-200 hover:text-editorial ${isActive ? 'text-editorial underline decoration-2 underline-offset-4' : 'text-ink'
  }`;

const Header = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-double border-ink bg-paper">
      {/* Dateline strip */}
      <div className="hidden border-b border-ink md:block">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-1.5">
          <p className="label-meta text-neutral-500">{EDITION_LINE}</p>
          <p className="label-meta text-neutral-500">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4">
        <Link
          to="/"
          className="group flex items-center gap-3 py-3"
          aria-label="BidNow home"
        >
          <Logo size={16} />
          <span className="font-serif text-2xl font-black tracking-tight text-ink">
            Bid<span className="text-editorial">Now</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center md:flex" aria-label="Primary">
          <NavLink to="/auctions" className={navLinkClass}>
            Auctions
          </NavLink>
          {user ? (
            <>
              <NavLink to="/create" className={navLinkClass}>
                Sell Item
              </NavLink>
              {user.isAdmin && (
                <NavLink to="/admin" className={navLinkClass}>
                  Admin Panel
                </NavLink>
              )}
              <span className="mx-2 hidden border-l border-ink pl-4 font-mono text-xs uppercase tracking-widest text-neutral-500 lg:inline-block">
                <strong className="text-ink">{user.username} {user.isAdmin && '(Admin)'}</strong>
              </span>
              <button
                onClick={logout}
                className="btn-ghost text-neutral-500 hover:text-editorial"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
              <Link to="/register" className="btn-primary ml-3 !min-h-0 px-5 py-2.5">
                Sign Up
              </Link>
            </>
          )}
        </nav>

        {/* Mobile menu toggle — 44px tap target */}
        <button
          className="flex min-h-[44px] min-w-[44px] items-center justify-center text-ink md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <nav
          className="border-t border-ink bg-paper md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            <NavLink
              to="/auctions"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Auctions
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to="/create"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Sell Item
                </NavLink>
                {user.isAdmin && (
                  <NavLink
                    to="/admin"
                    className={navLinkClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    Admin Panel
                  </NavLink>
                )}
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                  }}
                  className="border-t border-divider px-4 py-3 text-left font-sans text-xs font-semibold uppercase tracking-widest text-editorial"
                >
                  Logout ({user.username})
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
