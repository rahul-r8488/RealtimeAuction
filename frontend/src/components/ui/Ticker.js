import React from 'react';

/**
 * Newsprint Ticker — horizontal scrolling crawl on an ink bar.
 * Mimics a breaking-news / stock-ticker strip. Pure CSS marquee
 * (GPU-accelerated transform), content duplicated for a seamless loop.
 *
 * items: array of strings (or React nodes) to scroll.
 */
const Ticker = ({ items = [], className = '' }) => {
    const sequence = [...items, ...items];

    return (
        <div
            className={`relative overflow-hidden border-y border-ink bg-ink py-2.5 text-paper ${className}`.trim()}
            role="marquee"
            aria-label="Live auction ticker"
        >
            <div className="flex w-max animate-marquee items-center whitespace-nowrap">
                {sequence.map((item, i) => (
                    <span
                        key={i}
                        className="flex items-center font-mono text-xs uppercase tracking-widest"
                    >
                        <span className="px-6">{item}</span>
                        <span className="text-editorial" aria-hidden="true">
                            &#x2727;
                        </span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Ticker;
