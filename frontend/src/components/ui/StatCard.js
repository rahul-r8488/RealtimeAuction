import React from 'react';

/**
 * Newsprint StatCard — ledger cell. Designed to sit inside a
 * collapsed-border grid (parent supplies border-l/border-t,
 * each cell supplies border-r/border-b).
 *
 * The bordered icon box inverts on hover — mechanical snap, no easing flourish.
 */
const StatCard = ({ title, value, icon }) => {
  return (
    <div className="group flex items-center gap-4 border-r border-b border-ink bg-paper p-6 transition-colors duration-200 hover:bg-neutral-100">
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center border border-ink text-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-paper">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="label-meta truncate text-neutral-500">{title}</p>
        <p className="mt-1 font-serif text-4xl font-black leading-none text-ink">
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
