import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import AuctionCard from '../components/auction/AuctionCard';
import StatCard from '../components/ui/StatCard';
import { Gavel, Users, Trophy } from 'lucide-react';
import io from 'socket.io-client';

const socketUrl = process.env.REACT_APP_SOCKET_URL || 'http://localhost:4000';

const HomePage = () => {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();

  useEffect(() => {
    fetchAuctions();

    const socket = io(socketUrl);

    socket.on('auctionUpdated', (updatedAuction) => {
      setAuctions((prevAuctions) =>
        prevAuctions.map((a) => (a._id === updatedAuction._id ? updatedAuction : a))
      );
    });

    socket.on('auctionEnded', ({ auctionId, winner }) => {
      setAuctions((prevAuctions) =>
        prevAuctions.map((a) =>
          a._id === auctionId ? { ...a, isFinished: true, highestBidder: winner } : a
        )
      );
    });

    return () => {
      socket.off('auctionUpdated');
      socket.off('auctionEnded');
      socket.disconnect();
    };
  }, []);

  const fetchAuctions = async () => {
    try {
      const res = await api.get('/auctions');
      setAuctions(res.data);
    } catch (err) {
      console.error('Failed to fetch auctions', err);
    } finally {
      setLoading(false);
    }
  };

  const hasUserParticipated = (auction) => {
    if (!user || !auction.bids) return false;
    return auction.bids.some((bid) => {
      const bidUserId = typeof bid.user === 'string' ? bid.user : bid.user?._id;
      return bidUserId === user._id;
    });
  };

  const isUserWinning = (auction) => {
    if (!user || auction.isFinished) return false;
    const highestBidderId =
      typeof auction.highestBidder === 'string'
        ? auction.highestBidder
        : auction.highestBidder?._id;
    return highestBidderId === user._id;
  };

  const getStats = () => {
    const liveAuctions = auctions.filter((a) => !a.isFinished);
    const participatedAuctions = user ? auctions.filter(hasUserParticipated) : [];
    const winningAuctions = user ? auctions.filter(isUserWinning) : [];

    return {
      liveAuctions: liveAuctions.length,
      participated: participatedAuctions.length,
      winning: winningAuctions.length,
    };
  };

  const getFilteredAuctions = () => {
    switch (filter) {
      case 'live':
        return auctions.filter((a) => !a.isFinished);
      case 'participated':
        return user ? auctions.filter(hasUserParticipated) : [];
      case 'winning':
        return user ? auctions.filter(isUserWinning) : [];
      default:
        return auctions;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <div className="flex flex-col items-center gap-4 border border-ink bg-paper p-10">
          <div className="h-10 w-10 animate-spin border-4 border-ink border-t-transparent" />
          <p className="label-meta text-neutral-500">Fetching today's lots…</p>
        </div>
      </div>
    );
  }

  const stats = getStats();
  const filteredAuctions = getFilteredAuctions();

  const filters = [
    { key: 'all', label: 'All Lots', count: auctions.length },
    { key: 'live', label: 'Live Bidding', count: stats.liveAuctions },
    ...(user
      ? [
        { key: 'participated', label: 'Your Bids', count: stats.participated },
        { key: 'winning', label: 'You Lead', count: stats.winning },
      ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-paper pb-16 text-ink">
      <div className="mx-auto max-w-screen-xl px-4 py-10">
        {/* Section head */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b-4 border-double border-ink pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="label-meta text-neutral-500">Section A — The Marketplace</p>
            <h1 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
              Today's Auction Ledger
            </h1>
          </div>
          <p className="label-meta text-neutral-500">
            Live bidding room — WebSocket wire active
          </p>
        </div>

        {/* Stats ledger — collapsed borders */}
        <div className="mb-10 grid grid-cols-1 border-l border-t border-ink sm:grid-cols-3">
          <StatCard
            title="Live Lots"
            value={stats.liveAuctions}
            icon={<Gavel size={20} strokeWidth={1.5} />}
          />
          <StatCard
            title="You Participated"
            value={stats.participated}
            icon={<Users size={20} strokeWidth={1.5} />}
          />
          <StatCard
            title="You Lead"
            value={stats.winning}
            icon={<Trophy size={20} strokeWidth={1.5} />}
          />
        </div>

        {/* Filter rules */}
        <div className="mb-10 flex flex-wrap border-l border-t border-ink">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`min-h-[44px] border-r border-b border-ink px-5 font-sans text-xs font-semibold uppercase tracking-widest transition-colors duration-200 ${filter === f.key
                  ? 'bg-ink text-paper'
                  : 'bg-paper text-ink hover:bg-neutral-100'
                }`}
              aria-pressed={filter === f.key}
            >
              {f.label} <span className="font-mono">({f.count})</span>
            </button>
          ))}
        </div>

        {/* Lots grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAuctions.length > 0 ? (
            filteredAuctions.map((auction) => (
              <AuctionCard key={auction._id} auction={auction} />
            ))
          ) : (
            <div className="col-span-full border border-ink bg-paper py-20 text-center">
              <Gavel size={40} strokeWidth={1.5} className="mx-auto mb-4 text-neutral-400" />
              <p className="font-serif text-xl font-bold">No lots under this heading.</p>
              <p className="label-meta mt-2 text-neutral-500">
                Be the first to print a listing
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
