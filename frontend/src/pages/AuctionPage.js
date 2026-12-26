import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import io from 'socket.io-client';
import { Gavel, Clock, Trophy, AlertCircle, ArrowLeft } from 'lucide-react';
import Badge from '../components/ui/Badge';

const socketUrl = process.env.REACT_APP_SOCKET_URL || 'http://localhost:4000';

const AuctionPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [auction, setAuction] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    fetchAuction();

    const newSocket = io(socketUrl);
    setSocket(newSocket);

    newSocket.emit('joinAuction', id);

    newSocket.on('bidUpdate', (updatedAuction) => {
      if (updatedAuction._id === id) {
        setAuction(updatedAuction);
      }
    });

    newSocket.on('auctionEnded', ({ auctionId, winner }) => {
      if (auctionId === id) {
        setAuction((prev) =>
          prev ? { ...prev, isFinished: true, highestBidder: winner } : prev
        );
      }
    });

    newSocket.on('error', (err) => {
      setError(err);
      setTimeout(() => setError(''), 4000);
    });

    return () => {
      newSocket.emit('leaveAuction', id);
      newSocket.off('bidUpdate');
      newSocket.off('auctionEnded');
      newSocket.off('error');
      newSocket.disconnect();
    };
  }, [id]);

  useEffect(() => {
    if (!auction) return undefined;

    const updateTimeLeft = () => {
      const endTime = new Date(auction.endTime);
      if (Number.isNaN(endTime.getTime())) {
        setTimeLeft('Unavailable');
        return;
      }

      const difference = endTime.getTime() - Date.now();
      if (difference <= 0 || auction.isFinished) {
        setTimeLeft('Closed');
        return;
      }

      const totalSeconds = Math.floor(difference / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const clock = [hours, minutes, seconds]
        .map((part) => String(part).padStart(2, '0'))
        .join(':');

      setTimeLeft(days > 0 ? `${days}d ${clock}` : clock);
    };

    updateTimeLeft();
    const timer = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [auction?.endTime, auction?.isFinished]);

  const fetchAuction = async () => {
    try {
      const res = await api.get(`/auctions/${id}`);
      setAuction(res.data);
    } catch (err) {
      setError('Auction not found.');
    }
  };

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    if (!user) return setError('You must be logged in to place a bid.');

    const numericBid = parseInt(bidAmount, 10);
    if (isNaN(numericBid) || numericBid <= auction.currentBid) {
      return setError('Your bid must exceed the current bid.');
    }

    if (socket && socket.connected) {
      socket.emit('placeBid', {
        auctionId: id,
        bidAmount: numericBid,
        userId: user._id,
      });
      setBidAmount('');
      setError('');
    } else {
      // Fallback to HTTP REST API if Socket.IO is disconnected / Vercel Serverless
      try {
        const res = await api.post(`/auctions/${id}/bid`, { bidAmount: numericBid });
        setAuction(res.data);
        setBidAmount('');
        setError('');
      } catch (err) {
        setError(err.response?.data?.msg || 'Error placing bid via API.');
      }
    }
  };

  if (!auction) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-ink">
        <div className="flex flex-col items-center gap-4 border border-ink bg-paper p-10">
          <div className="h-10 w-10 animate-spin border-4 border-ink border-t-transparent" />
          <p className="label-meta text-neutral-500">Loading auction...</p>
        </div>
      </div>
    );
  }

  const isAuctionOver =
    auction.isFinished || new Date(auction.endTime) < new Date();

  return (
    <div className="min-h-screen bg-paper py-10 text-ink">
      <div className="mx-auto max-w-screen-xl px-4">
        {/* Breadcrumb rule */}
        <div className="mb-8 flex items-center justify-between border-b border-ink pb-4">
          <Link
            to="/auctions"
            className="btn-link inline-flex items-center gap-2"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            Back to Auctions
          </Link>
          <p className="label-meta hidden text-neutral-500 sm:block">
            Auction #{String(auction._id).slice(-6).toUpperCase()}
          </p>
        </div>

        <div className="grid gap-0 border border-ink lg:grid-cols-12">
          {/* Photograph — 6 cols */}
          <div className="border-b border-ink lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
              <div className="halftone pointer-events-none absolute inset-0 z-10 opacity-10" />
              <img
                src={auction.imageUrl}
                alt={auction.title}
                className="h-full w-full object-cover grayscale"
              />
              <div className="absolute left-4 top-4 z-20">
                {isAuctionOver ? (
                  <Badge variant="muted">Closed</Badge>
                ) : (
                  <Badge variant="live">
                    <span className="h-1.5 w-1.5 bg-paper" aria-hidden="true" />
                    Live
                  </Badge>
                )}
              </div>
            </div>
            <p className="label-meta border-t border-ink p-3 text-neutral-500">
              Item image
            </p>
          </div>

          {/* Details — 6 cols */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
            <p className="label-meta mb-3 text-neutral-500">
              Seller:{' '}
              <span className="text-ink">{auction.seller?.username || 'Unknown'}</span>
            </p>
            <h1 className="mb-5 font-serif text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              {auction.title}
            </h1>
            <p className="mb-8 text-justify font-body text-base leading-relaxed text-neutral-600">
              {auction.description}
            </p>

            {/* Bid ledger */}
            <div className="mb-6 grid grid-cols-2 border-l border-t border-ink">
              <div className="border-r border-b border-ink p-5">
                <p className="label-meta flex items-center gap-1.5 text-neutral-500">
                  <Gavel size={13} strokeWidth={1.5} aria-hidden="true" /> Current Bid
                </p>
                <p className="mt-2 font-serif text-3xl font-black leading-none sm:text-4xl">
                  ₹{auction.currentBid.toLocaleString()}
                </p>
              </div>
              <div className="border-r border-b border-ink p-5">
                <p className="label-meta flex items-center gap-1.5 text-neutral-500">
                  <Clock size={13} strokeWidth={1.5} aria-hidden="true" /> Time Left
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-editorial sm:text-3xl">
                  {timeLeft}
                </p>
              </div>
            </div>

            {error && (
              <div
                className="mb-5 flex items-center gap-2 border border-editorial bg-paper px-4 py-3 font-sans text-sm text-editorial"
                role="alert"
              >
                <AlertCircle size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Bid form or result */}
            {!isAuctionOver ? (
              <form onSubmit={handleBidSubmit} className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-neutral-500">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`Higher than ${auction.currentBid}`}
                    className="input-newsprint pl-8"
                    required
                    disabled={!user}
                    aria-label="Bid amount"
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={!user}>
                  Place Bid
                </button>
              </form>
            ) : (
              <div className="border border-ink bg-divider p-6">
                <h3 className="mb-2 flex items-center gap-2 font-serif text-xl font-bold">
                  <Trophy size={20} strokeWidth={1.5} aria-hidden="true" /> Auction Ended
                </h3>
                <p className="font-body text-sm leading-relaxed text-neutral-700">
                  Winner:{' '}
                  <strong className="text-ink">
                    {auction.highestBidder?.username || 'No winner'}
                  </strong>{' '}
                  — final price{' '}
                  <strong className="text-editorial">
                    ₹{auction.currentBid.toLocaleString()}
                  </strong>
                </p>
              </div>
            )}

            {!user && !isAuctionOver && (
              <p className="label-meta mt-4 text-center text-neutral-500">
                <Link to="/login" className="text-editorial underline decoration-2 underline-offset-4">
                  Sign in
                </Link>{' '}
                to place a bid
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionPage;
