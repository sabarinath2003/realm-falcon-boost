/**
 * Button — pill-shaped, high-contrast, multiple variants.
 * Props: variant ("primary"|"secondary"|"accent"|"danger"|"ghost"), size ("sm"|"md"|"lg"),
 *        onClick, disabled, children, className, type
 */
const variants = {
  primary:   'bg-[#1976D2] text-white hover:bg-[#1565C0] focus:ring-[#1976D2]',
  secondary: 'bg-[#4CAF50] text-white hover:bg-[#388E3C] focus:ring-[#4CAF50]',
  accent:    'bg-[#FAB005] text-gray-900 hover:bg-[#F59F00] focus:ring-[#FAB005]',
  danger:    'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  ghost:     'bg-transparent text-[#1976D2] border border-[#1976D2] hover:bg-[#1976D2]/10 focus:ring-[#1976D2]',
};

const sizes = {
  sm: 'px-3 py-1 text-xs',
  md: 'px-5 py-2 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  children,
  className = '',
  type = 'button',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      ].join(' ')}
    >
      {children}
    </button>
  );
}
