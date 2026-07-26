import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Newsprint Button — stark geometry, uppercase, widened tracking.
 *
 * Variants:
 *  - primary:   solid ink, inverts to paper on hover
 *  - secondary: ink outline, fills on hover
 *  - ghost:     borderless, grey wash on hover
 *  - link:      text-only, editorial red underline on hover
 *
 * Renders as <Link> when `to` is provided, otherwise <button>.
 */
const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  link: 'btn-link',
};

const Button = ({
  variant = 'primary',
  to,
  type = 'button',
  className = '',
  children,
  ...props
}) => {
  const classes = `${VARIANTS[variant] || VARIANTS.primary} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
