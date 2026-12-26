import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import Logo from '../components/ui/Logo';
import Badge from '../components/ui/Badge';
import Ticker from '../components/ui/Ticker';
import Ornament from '../components/ui/Ornament';
import {
  ArrowRight,
  Zap,
  Gavel,
  ShieldCheck,
  Radio,
  Plus,
  Menu,
  X,
} from 'lucide-react';

const TICKER_ITEMS = [
  'Vintage Rolex Submariner closes at ₹4.5L',
  'Live Now: 128 auctions happening right now',
  'Real-time bids in under 100ms',
  'New listings added every hour',
  'Winners declared automatically',
  'Auctions ending tonight',
];

const FAQS = [
  {
    q: 'How does real-time bidding work?',
    a: 'Every bid is sent instantly over a WebSocket connection. When you place a bid, everyone watching that auction sees it update immediately — no page refresh needed.',
  },
  {
    q: 'What happens when an auction ends?',
    a: 'The auction closes automatically at the set end time. The highest bid is declared the winner, and the result is shown to everyone.',
  },
  {
    q: 'Is my account secure?',
    a: 'Yes. Passwords are hashed, sessions are secured with JWT tokens, and every bid is linked to your account.',
  },
  {
    q: 'Can I sell my own items?',
    a: 'Anyone can create an auction. Set your starting bid, choose an end time, add a photo, and start receiving bids.',
  },
];

const HeroPage = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [featuredAuction, setFeaturedAuction] = useState(null);
  const [featuredLoading, setFeaturedLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    api.get('/auctions?status=live')
      .then(({ data }) => {
        if (isMounted) setFeaturedAuction(data[0] || null);
      })
      .catch((error) => {
        console.error('Failed to load featured auction:', error);
      })
      .finally(() => {
        if (isMounted) setFeaturedLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= HEADER ================= */}
      <header className="border-b-4 border-double border-ink">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-3" aria-label="BidNow home">
            <Logo size={18} />
            <span className="font-serif text-3xl font-black tracking-tight sm:text-4xl">
              Bid<span className="text-editorial">Now</span>
            </span>
          </Link>

          <nav className="hidden items-center md:flex" aria-label="Primary">
            <Link
              to="/auctions"
              className="px-4 py-2 font-sans text-xs font-semibold uppercase tracking-widest transition-colors hover:text-editorial"
            >
              Auctions
            </Link>
            {user ? (
              <>
                <Link
                  to="/create"
                  className="px-4 py-2 font-sans text-xs font-semibold uppercase tracking-widest transition-colors hover:text-editorial"
                >
                  Sell Item
                </Link>
                <button
                  onClick={logout}
                  className="btn-ghost text-neutral-500 hover:text-editorial"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 font-sans text-xs font-semibold uppercase tracking-widest transition-colors hover:text-editorial"
                >
                  Login
                </Link>
                <Link to="/register" className="btn-primary ml-3 !min-h-0 px-5 py-2.5">
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          <button
            className="flex min-h-[44px] min-w-[44px] items-center justify-center md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="border-t border-ink md:hidden" aria-label="Mobile">
            <div className="flex flex-col">
              <Link
                to="/auctions"
                className="border-b border-divider px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest"
                onClick={() => setMenuOpen(false)}
              >
                Auctions
              </Link>
              {user ? (
                <>
                  <Link
                    to="/create"
                    className="border-b border-divider px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sell Item
                  </Link>
                  {user.isAdmin && (
                    <Link
                      to="/admin"
                      className="border-b border-divider px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest"
                      onClick={() => setMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="px-4 py-3 text-left font-sans text-xs font-semibold uppercase tracking-widest text-editorial"
                  >
                    Logout ({user.username})
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="border-b border-divider px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest text-editorial"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="newsprint-texture border-b border-ink">
        <div className="mx-auto grid max-w-screen-xl grid-cols-1 lg:grid-cols-12">
          <div className="border-ink p-6 sm:p-10 lg:col-span-8 lg:border-r">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge variant="live">
                <Radio size={10} strokeWidth={2} aria-hidden="true" />
                Live Bidding
              </Badge>
              <span className="label-meta text-neutral-500">
                Real-time auction platform
              </span>
            </div>

            <h1 className="font-serif text-5xl font-black leading-[0.9] tracking-tighter sm:text-6xl lg:text-8xl xl:text-9xl">
              BID IN REAL TIME. WIN WHAT YOU LOVE.
            </h1>

            <p className="mt-8 max-w-2xl font-body text-base leading-relaxed text-neutral-700 sm:text-lg">
              BidNow sends every bid instantly over a live connection. Rare collectibles, electronics, and unique items — bid and win in real time.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/auctions" className="btn-primary w-full sm:w-auto">
                Browse Auctions
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              {!user && (
                <Link to="/register" className="btn-secondary w-full sm:w-auto">
                  Sign Up
                </Link>
              )}
            </div>
          </div>

          <aside className="border-t border-ink lg:col-span-4 lg:border-t-0">
            <div className="border-b border-ink p-6">
              <h2 className="label-meta text-neutral-500">Features</h2>
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-ink">
                    <Zap size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold">Instant Sync</p>
                    <p className="font-mono text-xs text-neutral-500">Updates in under 100ms</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-ink">
                    <Gavel size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold">Verified Bids</p>
                    <p className="font-mono text-xs text-neutral-500">Automatic winners</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-ink">
                    <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold">Secure Auth</p>
                    <p className="font-mono text-xs text-neutral-500">JWT protected</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h2 className="label-meta text-neutral-500">Featured Item</h2>
              {featuredAuction ? (
                <Link
                  to={`/auctions/${featuredAuction._id}`}
                  className="hard-shadow-hover group mt-4 block border border-ink bg-paper"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-ink bg-neutral-200">
                    <div className="halftone pointer-events-none absolute inset-0 z-10 opacity-10" />
                    <img
                      src={featuredAuction.imageUrl}
                      alt={featuredAuction.title}
                      className="h-full w-full object-cover grayscale transition-all duration-300 group-hover:scale-105 group-hover:sepia-[50%]"
                    />
                    <div className="absolute left-3 top-3 z-20">
                      <Badge variant="live">Featured</Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="truncate font-serif text-lg font-bold leading-snug">
                      {featuredAuction.title}
                    </p>
                    <p className="label-meta mt-2 text-neutral-500">
                      Current bid:
                      <span className="text-editorial">
                        {' '}₹{featuredAuction.currentBid.toLocaleString('en-IN')}
                      </span>
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="mt-4 border border-ink bg-paper p-4">
                  <p className="font-serif text-lg font-bold leading-snug">
                    {featuredLoading ? 'Loading featured item…' : 'No live auctions yet'}
                  </p>
                  {!featuredLoading && (
                    <Link to="/auctions" className="label-meta mt-2 inline-block text-editorial underline">
                      Browse all auctions
                    </Link>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <Ticker items={TICKER_ITEMS} />

      {/* ================= HOW IT WORKS ================= */}
      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-screen-xl px-4 py-16">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-paper pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="label-meta text-neutral-400">How It Works</p>
              <h2 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
                Three Simple Steps
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-paper md:grid-cols-3">
            {[
              {
                n: '01',
                title: 'Create Account',
                body: 'Sign up in seconds. Once registered, you can bid on any auction and sell your own items.',
              },
              {
                n: '02',
                title: 'Place Your Bid',
                body: 'Browse live auctions and place your bid. Your offer is sent to everyone in real time.',
              },
              {
                n: '03',
                title: 'Win the Item',
                body: 'When time runs out, the highest bid wins. The item is yours — simple and fast.',
              },
            ].map((step) => (
              <div
                key={step.n}
                className="group border-r border-b border-paper p-8 transition-colors duration-200 hover:bg-neutral-900"
              >
                <p className="font-serif text-6xl font-black text-editorial">
                  {step.n}
                </p>
                <h3 className="mt-4 font-serif text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-neutral-400">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-screen-xl px-4">
          <div className="grid grid-cols-2 border-l border-ink lg:grid-cols-4">
            {[
              { k: '128', v: 'Active Auctions' },
              { k: '100ms', v: 'Bid Speed' },
              { k: '24/7', v: 'Always Open' },
              { k: '₹4.5L', v: 'Highest Bid' },
            ].map((stat) => (
              <div
                key={stat.v}
                className="border-r border-b border-ink p-6 text-center transition-colors duration-200 hover:bg-neutral-100 sm:p-8"
              >
                <p className="font-serif text-4xl font-black leading-none sm:text-5xl">
                  {stat.k}
                </p>
                <p className="label-meta mt-3 text-neutral-500">{stat.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ornament className="mx-auto max-w-screen-xl px-4" />

      {/* ================= FAQ ================= */}
      <section className="border-b border-ink">
        <div className="mx-auto max-w-screen-xl px-4 pb-16">
          <div className="mb-8 text-center">
            <p className="label-meta text-neutral-500">FAQs</p>
            <h2 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto max-w-3xl border-l border-t border-ink">
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="border-r border-b border-ink">
                  <button
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-200 hover:bg-neutral-100"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    aria-expanded={open}
                  >
                    <span className="font-serif text-lg font-bold sm:text-xl">
                      {faq.q}
                    </span>
                    <Plus
                      size={20}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45 text-editorial' : ''
                        }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-divider p-5 font-body text-sm leading-relaxed text-neutral-600">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="newsprint-texture">
        <div className="mx-auto max-w-screen-xl px-4 py-20 text-center">
          <Badge variant="ink" className="mx-auto">Ready to Start?</Badge>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-black leading-[0.95] tracking-tighter sm:text-5xl lg:text-6xl">
            START BIDDING TODAY
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-neutral-600">
            Browse live auctions or list your own item. Join the community and start bidding in real time.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/auctions" className="btn-primary w-full sm:w-auto">
              Browse Auctions
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            {!user && (
              <Link to="/register" className="btn-secondary w-full sm:w-auto">
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroPage;
