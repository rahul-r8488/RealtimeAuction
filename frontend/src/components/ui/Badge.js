import React from 'react';

const VARIANTS = {
    live: 'bg-editorial text-paper border border-editorial',
    ink: 'bg-ink text-paper border border-ink',
    line: 'bg-transparent text-ink border border-ink',
    muted: 'bg-divider text-neutral-600 border border-divider',
};

const Badge = ({ variant = 'line', className = '', children }) => (
    <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest ${VARIANTS[variant] || VARIANTS.line
            } ${className}`.trim()}
    >
        {children}
    </span>
);

export default Badge;
