import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';

/**
 * Newsprint AuctionCard — a classified lot clipping.
 * Sharp border, halftone-grained grayscale photo (sepia on hover),
 * hard offset shadow lift, mono data ledger at the foot.
 */
const AuctionCard = ({ auction }) => {
  const isEnded = auction.isFinished || new Date(auction.endTime) <= new Date();

  const getTimeLeft = () => {
    const now = new Date();
    const endTime = new Date(auction.endTime);
    const difference = endTime - now;

    if (difference <= 0 || auction.isFinished) return 'Ended';

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ${hours % 24}h`;
    } else if (hours > 0) {
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      return `${hours}h ${minutes}m`;
    } else {
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      return `${minutes}m`;
    }
  };

  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `₹${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `₹${(price / 1000).toFixed(1)}K`;
    }
    return `₹${price}`;
  };

  return (
    <Link
      to={`/auctions/${auction._id}`}
      className="hard-shadow-hover group block border border-ink bg-paper"
    >
      {/* Photograph — halftone grain, grayscale until hover (sepia flash) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-ink bg-neutral-200">
        <div className="halftone pointer-events-none absolute inset-0 z-10 opacity-10" />
        <img
          src={auction.imageUrl}
          alt={auction.title}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition-all duration-300 group-hover:scale-105 group-hover:sepia-[50%]"
        />
        <div className="absolute left-3 top-3 z-20">
          {isEnded ? (
            <Badge variant="muted">Ended</Badge>
          ) : (
            <Badge variant="live">
              <span className="h-1.5 w-1.5 bg-paper" aria-hidden="true" />
              Live Bidding
            </Badge>
          )}
        </div>
      </div>

      {/* Copy */}
      <div className="p-5">
        <h3 className="mb-1 truncate font-serif text-xl font-bold leading-snug text-ink transition-colors group-hover:text-editorial">
          {auction.title}
        </h3>
        <p className="mb-3 line-clamp-2 font-body text-sm leading-relaxed text-neutral-600">
          {auction.description}
        </p>

        <p className="label-meta mb-4 text-neutral-500">
          Listed by{' '}
          <span className="text-ink">{auction.seller?.username || 'Unknown'}</span>
        </p>

        {/* Ledger row */}
        <div className="flex items-end justify-between border-t border-ink pt-4">
          <div>
            <p className="label-meta text-neutral-500">
              {isEnded ? 'Final Bid' : 'Current Bid'}
            </p>
            <p className="mt-1 font-serif text-2xl font-black leading-none text-ink">
              {formatPrice(auction.currentBid)}
            </p>
          </div>
          <div className="text-right">
            <p className="label-meta text-neutral-500">Time Left</p>
            <p className="mt-1 font-mono text-sm font-semibold text-editorial">
              {getTimeLeft()}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AuctionCard;
