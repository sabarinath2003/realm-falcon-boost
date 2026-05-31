/**
 * Card — rounded-lg with md shadow, optional header slot.
 * Props: title, subtitle, children, className, actions (node)
 */
export default function Card({ title, subtitle, children, className = '', actions }) {
  return (
    <div
      className={[
        'bg-white rounded-lg border border-gray-100',
        'shadow-[0_4px_16px_rgb(0_0_0_/_9%)]',
        'overflow-hidden',
        className,
      ].join(' ')}
      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
    >
      {(title || subtitle || actions) && (
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100">
          <div>
            {title && (
              <h3 className="text-base font-semibold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="px-6 py-4">{children}</div>
    </div>
  );
}
