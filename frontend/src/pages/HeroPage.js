import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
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
  'Breaking: Vintage Rolex Submariner closes at ₹4.5L',
  'Live Now: 128 lots on the block',
  'Socket.IO wires bids in under 100ms',
  'Extra! Extra! New listings every hour',
  'Verified winners declared automatically',
  'No reserve auctions ending tonight',
];

const FAQS = [
  {
    q: 'How does real-time bidding work?',
    a: 'Every bid travels over a live WebSocket wire. The moment your bid lands in the newsroom, every screen following the lot updates instantly — no refresh, no delay.',
  },
  {
    q: 'What happens when an auction closes?',
    a: 'The presses stop automatically at the printed end time. The highest verified bid is declared the winner and the result is set in ink on the ledger.',
  },
  {
    q: 'Is my account secure?',
    a: 'Yes. Credentials are hashed, sessions are sealed with JWT, and every bid is attributed to a verified byline. Forgery is not tolerated at this desk.',
  },
  {
    q: 'Can I list my own items?',
    a: 'Any subscriber can publish a lot. Set your opening bid, print the closing time, supply a photograph, and the floor is yours.',
  },
];

const HeroPage = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* ================= MASTHEAD ================= */}
      <header className="border-b-4 border-double border-ink">
        {/* Nameplate */}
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
              Today's Lots
            </Link>
            {user ? (
              <>
                <Link
                  to="/create"
                  className="px-4 py-2 font-sans text-xs font-semibold uppercase tracking-widest transition-colors hover:text-editorial"
                >
                  List Item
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
                  Subscribe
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
                Today's Lots
              </Link>
              {user ? (
                <>
                  <Link
                    to="/create"
                    className="border-b border-divider px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest"
                    onClick={() => setMenuOpen(false)}
                  >
                    List Item
                  </Link>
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
                    Subscribe
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </header>

      {/* ================= HERO — FRONT PAGE ================= */}
      <section className="newsprint-texture border-b border-ink">
        <div className="mx-auto grid max-w-screen-xl grid-cols-1 lg:grid-cols-12">
          {/* Lead story — 8 cols */}
          <div className="border-ink p-6 sm:p-10 lg:col-span-8 lg:border-r">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge variant="live">
                <Radio size={10} strokeWidth={2} aria-hidden="true" />
                Live Wire
              </Badge>
              <span className="label-meta text-neutral-500">
                WebSocket Bidding Engine — Special Report
              </span>
            </div>

            <h1 className="font-serif text-5xl font-black leading-[0.9] tracking-tighter sm:text-6xl lg:text-8xl xl:text-9xl">
              BID IN REAL TIME. WIN WHAT YOU LOVE.
            </h1>

            <p className="drop-cap mt-8 max-w-2xl text-justify font-body text-base leading-relaxed text-neutral-700 sm:text-lg">
              The gavel falls faster than the ink dries. BidNow wires every offer
              across a live socket the instant it is placed, turning the ancient
              theater of the auction house into a morning edition you can hold in
              your browser. Rare collectibles, fine electronics, and one-of-a-kind
              lots — reported, bid, and won before your coffee cools.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/auctions" className="btn-primary w-full sm:w-auto">
                Read Today's Lots
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              {!user && (
                <Link to="/register" className="btn-secondary w-full sm:w-auto">
                  Become a Subscriber
                </Link>
              )}
            </div>
          </div>

          {/* Sidebar — 4 cols */}
          <aside className="border-t border-ink lg:col-span-4 lg:border-t-0">
            <div className="border-b border-ink p-6">
              <h2 className="label-meta text-neutral-500">The Bulletin Board</h2>
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-ink">
                    <Zap size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold">Instant Sync</p>
                    <p className="font-mono text-xs text-neutral-500">Sub-100ms updates</p>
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

            {/* Lot of the day */}
            <div className="p-6">
              <h2 className="label-meta text-neutral-500">Lot of the Day</h2>
              <div className="hard-shadow-hover mt-4 border border-ink bg-paper">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-ink bg-neutral-200">
                  <div className="halftone pointer-events-none absolute inset-0 z-10 opacity-10" />
                  <img
                    src="/images/hero_artwork.png"
                    alt="Featured auction lot — editorial illustration"
                    className="h-full w-full object-cover grayscale transition-all duration-300 hover:sepia-[50%]"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute left-3 top-3 z-20">
                    <Badge variant="live">On the Block</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-serif text-lg font-bold leading-snug">
                    Tonight's Featured Collection
                  </p>
                  <p className="label-meta mt-2 text-neutral-500">
                    Fig. 1.1 — Current highest bid:
                    <span className="text-editorial"> ₹45,000</span>
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <Ticker items={TICKER_ITEMS} />

      {/* ================= HOW IT WORKS — INVERTED ================= */}
      <section className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto max-w-screen-xl px-4 py-16">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-paper pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="label-meta text-neutral-400">Section B — Process</p>
              <h2 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
                How the Presses Run
              </h2>
            </div>
            <p className="label-meta text-neutral-400">
              Three steps to the front page
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-paper md:grid-cols-3">
            {[
              {
                n: '01',
                title: 'Subscribe',
                body: 'Register your byline. Thirty seconds of paperwork grants you a seat in every auction room we print.',
              },
              {
                n: '02',
                title: 'Place Your Bid',
                body: 'Watch the wire and strike. Your offer is telegraphed to every reader the moment it leaves your desk.',
              },
              {
                n: '03',
                title: 'Win the Lot',
                body: 'When the clock runs out, the highest verified bid is set in ink. The lot is yours — no reprints.',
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

      {/* ================= MARKET DATA STRIP ================= */}
      <section className="border-b border-ink bg-paper">
        <div className="mx-auto max-w-screen-xl px-4">
          <div className="grid grid-cols-2 border-l border-ink lg:grid-cols-4">
            {[
              { k: '128', v: 'Lots on the block' },
              { k: '100ms', v: 'Bid wire latency' },
              { k: '24/7', v: 'Newsroom open' },
              { k: '₹4.5L', v: 'Record hammer price' },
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

      {/* ================= FAQ — CORRECTIONS & CLARIFICATIONS ================= */}
      <section className="border-b border-ink">
        <div className="mx-auto max-w-screen-xl px-4 pb-16">
          <div className="mb-8 text-center">
            <p className="label-meta text-neutral-500">Corrections & Clarifications</p>
            <h2 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
              Questions From Our Readers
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

      {/* ================= FINAL CTA — LATE EDITION ================= */}
      <section className="newsprint-texture">
        <div className="mx-auto max-w-screen-xl px-4 py-20 text-center">
          <Badge variant="ink" className="mx-auto">Late Edition</Badge>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-black leading-[0.95] tracking-tighter sm:text-5xl lg:text-6xl">
            THE GAVEL FALLS SOON. TAKE YOUR SEAT.
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-neutral-600">
            The block is live and the room is filling. Read today's lots or print
            your own listing — the next headline bid could carry your byline.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/auctions" className="btn-primary w-full sm:w-auto">
              Enter the Auction Room
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            {!user && (
              <Link to="/register" className="btn-secondary w-full sm:w-auto">
                Print Your Byline
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroPage;
