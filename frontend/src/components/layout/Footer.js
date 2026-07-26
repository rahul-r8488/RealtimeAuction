import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';

const Footer = () => {
    return (
        <footer className="border-t-4 border-double border-ink bg-paper">
            <div className="mx-auto max-w-screen-xl px-4">
                <div className="grid grid-cols-1 gap-0 border-l border-ink sm:grid-cols-2 lg:grid-cols-12">
                    <div className="border-r border-b border-ink p-6 lg:col-span-6 lg:border-b-0">
                        <div className="flex items-center gap-3">
                            <Logo size={14} />
                            <span className="font-serif text-xl font-black tracking-tight">
                                Bid<span className="text-editorial">Now</span>
                            </span>
                        </div>
                        <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-neutral-600">
                            Real-time auction platform. Every bid is live — no delays, no refresh needed.
                        </p>
                        <p className="label-meta mt-6 text-neutral-400">
                            Version 1.0
                        </p>
                    </div>

                    <div className="border-r border-b border-ink p-6 lg:col-span-3 lg:border-b-0">
                        <h3 className="label-meta text-neutral-500">Quick Links</h3>
                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link to="/auctions" className="btn-link">
                                    Auctions
                                </Link>
                            </li>
                            <li>
                                <Link to="/create" className="btn-link">
                                    Sell an Item
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className="btn-link">
                                    Sign Up
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="border-r border-b border-ink p-6 lg:col-span-3 lg:border-b-0">
                        <h3 className="label-meta text-neutral-500">Account</h3>
                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link to="/login" className="btn-link">
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link to="/auctions" className="btn-link">
                                    Auctions
                                </Link>
                            </li>
                            <li>
                                <Link to="/" className="btn-link">
                                    Home
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-ink">
                <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-2 px-4 py-4 sm:flex-row">
                    <p className="label-meta text-neutral-500">
                        © 2026 BidNow Realtime Auction Platform
                    </p>
                    <p className="label-meta text-neutral-500">
                        Powered by MongoDB & Socket.IO
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
