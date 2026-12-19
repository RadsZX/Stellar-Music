export function Button({
  children,
  className = '',
  icon: Icon,
  onClick,
  variant = 'quiet',
  type = 'button',
  ...props
}) {
  return (
    <button
      className={`button button--${variant} ${className}`.trim()}
      type={type}
      onClick={onClick}
      {...props}
    >
      {Icon && <Icon size={16} aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
