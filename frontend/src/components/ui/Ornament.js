import React from 'react';

/**
 * Ornamental section divider — three serif fleurons between rules.
 * Used to separate major sections like a printed broadsheet.
 */
const Ornament = ({ className = '' }) => (
    <div
        className={`flex items-center justify-center gap-6 py-8 ${className}`.trim()}
        aria-hidden="true"
    >
        <span className="h-px flex-1 bg-ink" />
        <span className="font-serif text-2xl tracking-[1em] text-neutral-400 select-none">
            &#x2727;&#x2727;&#x2727;
        </span>
        <span className="h-px flex-1 bg-ink" />
    </div>
);

export default Ornament;
