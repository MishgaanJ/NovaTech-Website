import './Button.css';

/**
 * Reusable button. Renders an <a> when `href` is given, otherwise a <button>.
 * Variants: primary | secondary | ghost. Sizes: md | lg.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon className="btn__icon" size={18} aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
