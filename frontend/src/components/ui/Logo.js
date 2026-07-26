import React from 'react';
import { Gavel } from 'lucide-react';

/**
 * Newsprint Logo — gavel mark inside a sharp bordered box.
 * Inverted variant flips ink/paper for dark (inverted) sections.
 */
const Logo = ({ size = 18, inverted = false, className = '' }) => (
    <span
        className={`flex items-center justify-center border transition-colors duration-200 ${inverted
                ? 'border-paper bg-paper text-ink'
                : 'border-ink bg-ink text-paper'
            } ${className}`.trim()}
        style={{ width: size + 14, height: size + 14 }}
        aria-label="BidNow logo"
        role="img"
    >
        <Gavel size={size} strokeWidth={1.5} />
    </span>
);

export default Logo;
